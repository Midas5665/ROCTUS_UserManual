---
title: Constraint language and types
---

## 1. Lexical structure

- Source is UTF-8 text. Whitespace separates tokens and is otherwise ignored.
- Comments: `// …` to end of line, `/* … */` block (no nesting).
- Identifiers: `[A-Za-z_][A-Za-z0-9_]*`. Case-sensitive. Keywords cannot be identifiers.
- Integer literals: `[0-9]+`. `int` values range over 64-bit integers except the minimum
  (`-2^63`); reaching it is an overflow. Decimal literals: `[0-9]+\.[0-9]+`. No exponent form in v1.
- Boolean literals: `true`, `false`.
- String literals: double-quoted, `\"` and `\\` escapes, no newlines.
- Keywords: `rule hard soft both message forall exists count sum min max distinct filter
  where in let union intersect diff all true false if then else`.
- Operators and punctuation: `( ) { } , : . = => || && ! == != < <= > >= + - * / %` (`=` is used by `let`).

Every token carries a `SourceSpan` (`line`, `column`, `endLine`, `endColumn`, 1-based, inclusive
start / exclusive end). Diagnostics report spans, never offsets.

## 2. Rule header

```
rule <code> ( <param> (, <param>)* ) [hard | soft | both] [message <string>] { <body> }
param := <name> : <type>
```

- `<code>` becomes `ConstraintDefinition.code`; it must match `^[A-Za-z0-9._-]+$` (the API rule).
  The service rejects a header code that differs from the request code (`E_CODE_MISMATCH`).
- Parameters are **the** source of `constraint_definition_param` rows: name → `code`, type →
  `value_type`, position → `sort_order`. Duplicate names are `E_DUPLICATE_PARAM`.
- Mode defaults to `both` and becomes `ConstraintDefinition.kind`.
- `message` is a template rendered per violation (§8). Default: `"<code> violated"`.

### 2.1 Parameter types

| DSL type | `ConstraintParamType` | Bound by | Notes |
| --- | --- | --- | --- |
| `int` | `INT` | `params_json` | 64-bit |
| `double` | `DOUBLE` | `params_json` | decimal; `BigDecimal` in Java, `float` in MiniZinc |
| `bool` | `BOOL` | `params_json` | |
| `text` | `TEXT` | `params_json` | used for attribute codes, roles, label codes |
| `resource` | `RESOURCE` | `params_json` (id) | |
| `period` | `PERIOD` | `params_json` (id) | |
| `activity` | `ACTIVITY` | `params_json` (id) | |
| `occurrence` | `OCCURRENCE` | `params_json` (id) | |
| `resourceSet` | `RESOURCE_SET` | `Selector` with `ownerKind = RESOURCE` | |
| `periodSet` | `PERIOD_SET` | `Selector` with `ownerKind = PERIOD` | |
| `activitySet` | `ACTIVITY_SET` | `Selector` with `ownerKind = ACTIVITY` | |
| `occurrenceSet` | `OCCURRENCE_SET` | `Selector` with `ownerKind = OCCURRENCE` | |
| `table<Code>` | `TABLE` *(new)* | `params_json` (data code) | `ConstraintData` of kind `TABLE` on the timetable; `Code` names its schema (§7.3) |

Label lookups (`.hasLabel(code)`, `.withLabel(code)`) validate constant codes against project labels of the receiver's owner kind (`RESOURCE`, `PERIOD`, `ACTIVITY`, `OCCURRENCE`).

For a `TABLE` parameter, the instance binds a `ConstraintData` code through
`params_json`. `V1__init.sql` stores `value_type = 'TABLE'` and a nullable `table_schema`.

## 3. Types

```
Type := bool | int | num | text
      | resource | period | activity | occurrence
      | set<T>            (T a domain type)
      | table<Code>
```

- `int` widens to `num` implicitly. Nothing else converts implicitly.
- `==`/`!=` are defined for every type; ordering `< <= > >=` only for `int`, `num`, `period`
  (by timeline index) and `text` (lexicographic).
- `set<T>` only for `T ∈ {resource, period, activity, occurrence}`; nested sets are *later*.
- Every expression node carries exactly one `Type`; the checker infers bottom-up and reports
  `E_TYPE` with the expected and actual type.

## 4. Body typing by mode

| Mode | Body type | Hard instance (`weight == null`) | Soft instance (`weight != null`) |
| --- | --- | --- | --- |
| `hard` | `bool` | satisfied = body | **rejected** (`B_MODE`) |
| `soft` | `int` or `num`, must be `≥ 0` at runtime | **rejected** (`B_MODE`) | raw = body |
| `both` | `bool` | satisfied = body | raw = number of failing binder tuples of the outermost `forall` (body without a top-level `forall` counts as one tuple) |

`penalty = weight × scale(raw)` where `scale` is the instance `Scaling` (`LINEAR raw`,
`QUADRATIC raw²`, `STEP raw > arg ? 1 : 0`, `CAPPED min(raw, arg)`). A negative raw value at runtime
is a `RUNTIME_NEGATIVE_RAW` violation on the instance, not a crash. Negative weights are allowed.

## 5. Expressions

Precedence, lowest to highest. All binary operators are left-associative except `=>`
(right-associative).

| Level | Operators | Operand types → result |
| --- | --- | --- |
| 1 | `if c then a else b` | `bool`, `T`, `T` → `T` |
| 2 | `=>` | `bool, bool → bool` |
| 3 | `\|\|` | `bool, bool → bool` |
| 4 | `&&` | `bool, bool → bool` |
| 5 | `!` (prefix) | `bool → bool` |
| 6 | `== != < <= > >=`, `in` | see §3; `x in S` : `T, set<T> → bool` |
| 7 | `union intersect diff` | `set<T>, set<T> → set<T>` |
| 8 | `+ -` | `int/num` |
| 9 | `* / %` | `int/num`; `%` only `int`; `/` on `int` is integer division |
| 10 | `-` (prefix) | `int/num` |
| 11 | postfix `.field`, `.method(args)`, `f(args)` | §6, §7 |
| 12 | literals, identifiers, `( e )`, `{ e, … }`, quantifiers, `let` | |

Comparison chains (`a < b < c`) are a syntax error. Division by zero and arithmetic overflow are
runtime violations (`RUNTIME_ARITHMETIC`) on the instance; MiniZinc codegen guards `/` and `%`
with `if divisor == 0 then 0 else … endif` so both backends agree.

### 5.1 Quantifiers and aggregates

```
forall  ( binders [where cond] ) expr        → bool
exists  ( binders [where cond] ) expr        → bool
count   ( binders [where cond] )             → int
sum     ( binders [where cond] ) expr        → int|num
min     ( binders [where cond] ) expr        → int|num   (empty set → 0)
max     ( binders [where cond] ) expr        → int|num   (empty set → 0)
distinct( binders [where cond] ) expr        → int       (number of distinct values)
filter  ( binder  [where cond] )             → set<T>
binders := name in setExpr (, name in setExpr)*
```

- Each binder introduces a variable of the set's element type in scope for `where` and the body.
  Later binders may use earlier ones (`o2 in a.occurrences`).
- Shadowing a parameter or an outer binder is `E_SHADOW`.
- `forall` over an empty set is `true`; `exists` is `false`; `sum`/`count`/`distinct` are `0`.
- `distinct(...)` body type must be a domain type or `int`/`text`.
- `forall` and `exists` bodies consume a full expression. The unparenthesized body of `sum`, `min`,
  `max` and `distinct` consumes one unary expression; parenthesize a compound body, for example
  `sum(o in occs) (o.duration + 1)`. This lets a following comparison apply to the aggregate itself.
- `filter` has exactly one binder. `min` and `max` are aggregates when their first parenthesized
  item starts with `IDENT in`; otherwise they are native function calls.

### 5.2 `let`

```
let name = expr in body
```

Binds one immutable value; the type is inferred. `let` may nest.

### 5.3 Set expressions

- Literal: `{ e1, e2 }` with all elements of one domain type.
- Built-in universes: `all.resources`, `all.periods`, `all.activities`, `all.occurrences`
  (included and enabled only; excluded activities and their occurrences are not in `all.*`).
- `A union B`, `A intersect B`, `A diff B`.
- `filter(x in A where p)`.
- Set methods (§6): `.using(r)`, `.at(p)`, `.withLabel(l)`.

## 6. Field and method catalogue

Fields read **domain facts** (immutable project data) or **decisions** (current placement, or the
candidate/proposal overlay). Decision reads are what make a rule depend on solver variables; the type
checker records them as `Capability` (`START`, `RESOURCE_CHOICE`).

### `occurrence`

| Member | Type | Reads | Notes |
| --- | --- | --- | --- |
| `.activity` | `activity` | facts | |
| `.index` | `int` | facts | position within the activity |
| `.duration` | `int` | facts | number of periods |
| `.start` | `period` | **START** | unplaced occurrence: see §6.1 |
| `.end` | `period` | **START** | last covered period |
| `.periods` | `set<period>` | **START** | covered periods |
| `.isPlaced` | `bool` | START | |
| `.isLocked` | `bool` | facts | |
| `.resource(role: text)` | `resource` | **RESOURCE_CHOICE** | the resource filling the activity requirement whose code is `role`, or else whose resource label is `role`; fixed requirements read facts |
| `.resources` | `set<resource>` | RESOURCE_CHOICE | the resources filling the activity's requirements, and those filling what these resources need themselves (a bus and its driver); `.using`, `.at` loads and `load` count both |
| `.hasLabel(code: text)` | `bool` | facts | `E_UNKNOWN_LABEL` if no def with owner `OCCURRENCE` |
| `.attr(code: text)` | per `AttributeDef.valueType` | facts | `E_UNKNOWN_ATTR` if no def with target `OCCURRENCE` |

### `activity`

| Member | Type | Notes |
| --- | --- | --- |
| `.code` | `text` | |
| `.occurrences` | `set<occurrence>` | included occurrences |
| `.owner` | `resource` | missing when the activity has no owner (§6.1) |
| `.hasOwner` | `bool` | |
| `.priority` | `int` | |
| `.hasLabel(code: text)` | `bool` | carries activity label `code` or a descendant; `E_UNKNOWN_LABEL` |
| `.attr(code)` | typed | target `ACTIVITY` |

### `resource`

| Member | Type | Notes |
| --- | --- | --- |
| `.code` | `text` | |
| `.capacity` | `int` | default capacity, rounded down |
| `.availability(p: period)` | `int` | rounded down: `0` outside the resource's validity dates, else the smallest capacity of the timetable's availability windows overlapping `p` on its day, else the default capacity |
| `.hasLabel(code: text)` | `bool` | carries resource label `code` or a descendant; `E_UNKNOWN_LABEL` |
| `.labels` | `set<text>` *(later)* | |
| `.related(relType: text)` | `set<resource>` | outgoing edges; undirected types include both ends. `E_UNKNOWN_RELATION`. See [Relations](../model/relations.md). |
| `.isRelated(relType: text, other: resource)` | `bool` | |
| `.attr(code)` | typed | target `RESOURCE` |

### `period`

| Member | Type | Notes |
| --- | --- | --- |
| `.index` | `int` | position in timeline order: day, start minute, layout, layout position |
| `.day` | `int` | days since the time frame's first day |
| `.minuteOfDay` | `int` | start offset in minutes |
| `.duration` | `int` | minutes |
| `.weekday` | `int` | ISO weekday of the day's date, 1 = Monday; frames without dates count their first day as Monday |
| `.hasLabel(code: text)` | `bool` | carries period label `code` or a descendant; `E_UNKNOWN_LABEL` |
| `.attr(code)` | typed | target `PERIOD` |

### `set<T>` methods

| Member | Receiver | Type | Notes |
| --- | --- | --- | --- |
| `.using(r: resource)` | `set<occurrence>` | `set<occurrence>` | RESOURCE_CHOICE |
| `.at(p: period)` | `set<occurrence>` | `set<occurrence>` | START; occurrences whose minute interval overlaps `p` |
| `.withLabel(code: text)` | `set<resource>` | `set<resource>` | members carrying resource label `code` (or a descendant); `E_UNKNOWN_LABEL` |
| `.size` | any set | `int` | |
| `.isEmpty` | any set | `bool` | |

### 6.1 Missing values

An unplaced occurrence has no `.start`, an unfilled pooled requirement has no `.resource(role)`, an
activity without an owner has no `.owner`, and an unset attribute has no `.attr(code)` value. Rules
must be total, so such a value is *missing*, and missing values follow these rules:

- `o.isPlaced` is `false`; `o.periods` and `o.resources` leave out what is missing.
- Fields, methods, set operations, arithmetic and comparisons on a missing operand are missing; a
  quantifier binder over a missing set selects no tuples.
- `&&` is false if either side is false, `||` is true if either side is true; otherwise a missing
  side makes the result missing. `!` keeps a missing value missing.
- A `where` condition that is missing does not select its tuple.
- `forall` is false if a body is false, else missing if a body is missing, else true; `exists` is true
  if a body is true, else missing if a body is missing, else false. So `!exists(…) b` and
  `forall(…) !b` always agree.
- A missing top-level rule body, or a missing body of the outermost `forall`, counts as satisfied:
  an incomplete timetable never violates a rule because of what is not decided yet.
- `sum`, `min`, `max` and `distinct` skip missing body values; `count` and `filter` skip tuples whose
  condition is missing.
- `overlaps`, `sameDay` and `gap` with an unplaced operand return `false`, `false` and `0`.

The evaluator reports unplaced occurrences and unfilled requirements separately (structural
`UNPLACED`, `UNASSIGNED_REQUIREMENT`) so a rule author does not have to.

## 7. Native functions

Natives have one Java implementation (`eval/Natives`) and one MiniZinc implementation
(`solver/minizinc/prelude.mzn`). Adding a native means adding both and a golden test.

| Signature | Type | Reads | Semantics |
| --- | --- | --- | --- |
| `overlaps(a: occurrence, b: occurrence)` | `bool` | START | same day and their minute intervals intersect (equals `a.periods ∩ b.periods ≠ ∅` within one layout) |
| `gap(a: occurrence, b: occurrence)` | `int` | START | periods strictly between them in timeline order; `0` if overlapping or adjacent |
| `sameDay(a: occurrence, b: occurrence)` | `bool` | START | `a.start.day == b.start.day` |
| `load(r: resource, p: period)` | `int` | START, RESOURCE_CHOICE | number of occurrences using `r` whose minute interval overlaps `p` |
| `abs(x)` | `int\|num` | | |
| `min(a, b)`, `max(a, b)` | `int\|num` | | |
| `lookup(t: table<Code>, k1, …)` | per table column | | §7.3; keys must be `text` or `int`; missing key is `RUNTIME_LOOKUP` |
| `distance(a: resource, b: resource)` | `int` | | the integer attribute `distance` of the relation of type `distance` between them, `0` for the same resource; an undirected type counts both ways. A pair without one is missing (§6.1), and the ruleset report warns with `W_MISSING_DISTANCE`. `E_NO_DISTANCE` when the project has no such relation type. See [Relations](../model/relations.md) |

### 7.3 Tables (`ConstraintData` of kind `TABLE`)

Payload shape:

```json
{ "schema": "distance", "keys": ["from", "to"], "value": "int",
  "rows": [["R1", "R2", 5], ["R2", "R1", 5]] }
```

The type checker resolves `table<Code>` to `keys` arity and `value` type from `VocabularyScope` when known (such as built-in `table<distance>` with 2 keys → `int`) and defers unknown schemas to **instance bind time**: such a `lookup` yields an opaque bind-time scalar that supports only `==` and `!=` (register the schema to use its value as `int`, `num`, `bool`, or `text`); a definition compiles without the table existing. `AUTOMATON` data is parked.

## 8. Messages

`message "…"` is a template. `{name}` interpolates a parameter or a binder of the outermost
`forall`, optionally followed by fields (`{a.code}`, `{o.start.index}`, `{limit}`). Unknown names are
`E_MESSAGE_REF`. Entities render as their code (an occurrence as `activity#index`); a missing value
renders as `?`.

A hard instance reports one message per failing tuple of the outermost `forall`, up to 50 per
instance; the exact number of failing tuples is in the instance result. A soft instance reports one
message per instance, rendered with its first failing tuple, and lists every entity bound in any
failing tuple as `involved` so the UI can highlight them. Structural findings keep at most 100
details per kind next to exact counts.

## 9. Grammar (EBNF)

```
rule        := "rule" RULE_CODE "(" [param {"," param}] ")" [mode] ["message" STRING] "{" expr "}"
RULE_CODE   := contiguous tokens matching /^[A-Za-z0-9._-]+$/ (not a bare keyword)
param       := IDENT ":" type
type        := "int" | "double" | "bool" | "text" | "resource" | "period" | "activity" | "occurrence"
             | "resourceSet" | "periodSet" | "activitySet" | "occurrenceSet" | "table" "<" IDENT ">"
mode        := "hard" | "soft" | "both"
expr        := ifExpr
ifExpr      := "if" expr "then" expr "else" expr | implies
implies     := or ["=>" implies]
or          := and {"||" and}
and         := not {"&&" not}
not         := "!" not | cmp
cmp         := setop [("==" | "!=" | "<" | "<=" | ">" | ">=" | "in") setop]
setop       := add {("union" | "intersect" | "diff") add}
add         := mul {("+" | "-") mul}
mul         := unary {("*" | "/" | "%") unary}
unary       := "-" unary | postfix
postfix     := primary {"." IDENT ["(" [args] ")"]}
primary     := INT | DEC | STRING | "true" | "false" | IDENT ["(" [args] ")"]
             | "(" expr ")" | "{" [args] "}" | quantifier | letExpr | "all" "." IDENT
quantifier  := ("forall" | "exists") "(" binders ["where" expr] ")" expr
             | ("sum" | "min" | "max" | "distinct") "(" binders ["where" expr] ")" unary
             | "count" "(" binders ["where" expr] ")"
             | "filter" "(" binder ["where" expr] ")"
binders     := IDENT "in" expr {"," IDENT "in" expr}
 binder     := IDENT "in" expr
letExpr     := "let" IDENT "=" expr-without-unparenthesized-in "in" expr
args        := expr {"," expr}
```

In `let`, the first unparenthesized `in` separates the value from the body; parenthesize a value
expression that itself uses the set-membership operator.
