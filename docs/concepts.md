---
title: Concepts
---

This page explains the words ROCTUS uses. You do not need to memorise them,
but knowing them makes the rest of the manual much easier to follow.

## Project

A **project** is the container for everything related to one timetable: its
model (labels, resources, relations, activities), its time set-up, its
constraints and its schedules. Projects are saved automatically and can be
exported as a single file.

## Activity and occurrence

An **activity** is a unit to be arranged in time, such as a lesson, a meeting
or a hospital shift. It has a name, a unique code, a duration, a type, a time
layout and requirements for resources.

An **occurrence** is one instance of an activity in a schedule. An activity
with four weekly lessons has four occurrences; each occurrence has its own
placement (day, time and resources). Some rules and labels apply to activities
and others to individual occurrences.

## Resource and requirement

A **resource** is anything an activity needs in order to happen: a room, a
teacher, a machine, a vehicle or a piece of equipment. Resources have a code,
a type, a capacity and optional availability rules (which days and times they
can be used).

An **activity requirement** says that an activity needs a resource to fill a
role. A requirement can be satisfied by a **fixed resource** (a named room or
person), by any resource carrying a **label**, or by a **dependent
requirement** that is filled automatically based on other resources. When a
requirement is filled, we say the resource is **assigned** to the occurrence.

## Relation

A **relation** connects two resources in a named way, such as "Can use"
between a teacher and a room, or "Distance" between two sites. Each connection
between two resources is a **link**. A relation can be **Boolean** (resources
are linked or not) or **Integer** (each link carries a whole number, such as
travel minutes). It can also be **different each way** (the link counts in one
direction only) and **acyclic** (following links never returns to the start).

Relations are defined on the [Relations](guides/model/relations.md) screen and
can be read by constraints. A relation has a **code** that rules use to refer
to it, for example `a.related("canUse")` or `distance(a, b)`.

An **attribute** is a named custom field attached to a resource, activity,
occurrence, period or relation, with a type such as text, number or true/false.
Attributes are managed on the **Attributes** screen.

## Label and group

A **label** is a coloured tag you assign to an entity to say what kind of
thing it is: resources, activities, time periods or occurrences can all carry
labels. Labels can have a **parent label**, forming a hierarchy — for example
"Essential Trades" can be a child of "Trades", and a rule that targets
"Trades" also includes "Essential Trades".

A **group** is a set of entities defined by combining labels. For example, the
intersection of the labels "Currency" and "Material" might contain only
"Iron". Groups are a convenient way to say "all of these rooms" or "all of
these activities" when defining constraints. See
[Labels](guides/model/labels.md).

## Time frame, time slot and layout

These three terms describe the temporal side of a timetable:

- A **time frame** is the scope of the project in time: the date range, the
  days of the week, or the numbered duration that the schedule covers. It
  decides which days exist and which days are left out.
- A **time slot** (or *period*) is a fixed block of time in a day, such as
  08:45–10:30, that activities can be placed in. Slots are defined in minutes,
  not by arbitrary clock times.
- A **time slot layout** is a named set of slots assigned to weekdays (or to
  every day), for example "Lectures" or "Hourly classes". A project can have
  several layouts, and a layout can be limited to particular dates.

The **timeline** is the ordered list of all periods produced by combining the
time frame with the layouts. See [Time](guides/model/timeslots.md).

## Constraint

A **constraint** is a rule that the timetable must respect, or a preference
that costs penalty points when it is not respected.

- A **hard constraint** must always be satisfied. Violating it makes a
  schedule invalid.
- A **soft constraint** contributes a **penalty** when it is violated. A lower
  penalty means a better timetable.
- A **both** constraint can be used either way: as a hard rule or, through a
  weighted instance, as a soft penalty.

A **constraint template** (or *constraint definition*) is the reusable rule,
written in the constraint language or supplied by ROCTUS. A **constraint
instance** is one use of a template in a timetable, with its specific
parameters, optional weight and scaling, and an on/off setting telling the
solver whether to consider it. See
[Creating a constraint](guides/constraints/creating-constraint.md).

## Evaluation, penalty and violations

Whenever the timetable changes, ROCTUS **evaluates** it against the enabled
constraint instances. The result contains the **total penalty** (the sum of
soft penalties), the list of **hard violations**, and **structural** findings
such as unplaced activities and unfilled requirements. The status bar at the
bottom of the schedule screen summarises these numbers.

## Schedule and solver

A **schedule** (also called a *timetable*) is one arrangement of activities
in time with resources assigned. A project can have several schedules built on
the same time frame and model.

The **solver** is the automatic optimiser. Given the enabled constraints and
the current timetable, it either searches for any feasible schedule or tries
to **minimise the penalty**. Activities that are **locked** stay exactly where
they are. When the solver finishes, its result is a **proposal**: you can
preview, compare and keep it, or discard it and leave the schedule unchanged.
See [Running the solver](guides/schedules/running-solver.md).

## Versions and export

ROCTUS keeps a **history** of changes so you can undo and redo actions. It can
also save named **versions** of a project, which you can restore later, and
**autosave** versions while you edit.

Schedules can be **exported** as CSV or iCal files. Projects can be exported as
a single file and imported on another computer.

:::tip

If a term in another page is unfamiliar, come back here. The
[Getting started](getting-started.md) page shows how all of these pieces fit
together when you build a timetable.

:::
