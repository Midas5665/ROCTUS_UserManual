---
title: Relations
---

## What is a relation?

A **relation** describes how two [resources](resources.md) are connected. For
example, a relation called "Can use" might link a teacher to the rooms they may
teach in, or a relation called "Distance" might store how many minutes it takes
to travel between two sites. Constraints can read relations, so they let you
write rules such as "a teacher may only use a room they are related to".

A relation has a **name**, a **type**, optional behaviour switches, and a set of
**links**. Each link joins two resources. The Relations screen is where you
define the relation types and fill in their links.

:::note

Relations are part of the **Model** group in the sidebar. Open them from the
sidebar, from **Go → Relations**, or with **Mod+8**.

:::

## The Relations screen

The screen is split into a list on the left and an editor on the right.

- The list shows every relation with a note such as "Boolean, 4 links" or
  "Integer, 2 links". Use the search box to filter by name and the sort control
  to change the order.
- **Add relation** opens an empty editor. On a new project, the empty list also
  offers **Add your first relation** and **Import relations**.
- Tick the checkboxes next to relations to delete several at once from the
  selection bar. A single relation can also be deleted from the **⋯** menu in
  its editor.
- The **⋯** menu next to **Add relation** holds **Import...** and
  **Export as Spreadsheet (.csv)** for moving links in and out of the project.

Select a relation in the list to edit it. **Cancel** closes the editor; ROCTUS
asks before throwing away unsaved changes.

## Creating a relation

1. Open **Relations** (Mod+8) and click **Add relation**.
2. Enter a **Relation name**, for example "Can use" or "Distance".
3. Choose the **Type**:
   - **Boolean** — two resources are either linked or not, for example "Can
     use".
   - **Integer** — every link also has a whole number, such as minutes between
     two places. Numbers can be from 0 to 1,000,000 and are optional; a link
     without a number shows "?" in the table.
4. Optionally fill in a **Description**.
5. Turn on the switches that fit the relation:

   | Switch | Meaning |
   | --- | --- |
   | **Different each way** | The link counts in one direction only, such as "reports to" or "can teach in" (teacher → room). Leave it off when the link applies both ways, such as "is near". |
   | **No loops** | Only shown when **Different each way** is on. Following the links can never lead back to where you started, as in who reports to whom. Links that would form a loop are rejected when you save. |

6. Fill in the links in the **Links** section (see below).
7. Click **Save**. The relation appears in the list.

Once saved, the relation is given a **Code** automatically from its name. The
code is shown read-only in the editor; its info icon shows how constraints can
read the relation, for example
`a.isRelated("canUse", b)` or `value("distance", a, b)`.

:::tip Changing a relation later

- Turning **Different each way** off makes the relation apply in both
  directions. If any pair currently differs between the two directions, ROCTUS
  asks how to merge them before switching:
  - **Link both ways** (Boolean relations): an empty cell means "not linked",
    not a stored false, so if either direction is linked, the pair is linked
    both ways.
  - **Use larger** (Integer relations): the larger of the two numbers is kept
    for both directions; if only one direction has a link, its number is used
    for both.
  Choosing Cancel leaves **Different each way** on. An undirected relation
  cannot represent a one-sided link or two different numbers, so keep
  **Different each way** on if you need either.
- Changing **Integer** to **Boolean** asks before removing the link numbers, as
  they cannot be kept on a Boolean relation.

:::

## Filling in links

The **Links** section works as a table, as a list or as a graph. Use the view
switch in its header to change between them. If there are more than 40
resources, the list view opens first because a table would be too large.

When resource labels exist, the table and graph also show label filters:

- In the **Table** view, use **Rows** and **Columns** to show only resources
  with a chosen label.
- In the **Graph** view, the filters are called **From** and **To** for a
  relation that is different each way, and **Between** and **and** otherwise.

### Table view

The table has one row and one column per resource. The cell where they meet
holds the link:

- For a **Boolean** relation, tick the checkbox to link the two resources.
- For an **Integer** relation, type the number. Clear the field to keep a link
  without a number.
- The diagonal of the table is a dash (-), because a resource cannot be related
  to itself.

Click a row or column heading's filter to limit the table when there are many
resources. If more than 40 resources would be shown in rows or columns, ROCTUS
asks you to choose labels to show fewer or to use the list.

### List view

The list is handy when there are many resources but few links. It offers:

- Two search pickers for the two resources (**From** and **To**, or **Resource**
  and **Other resource** for a relation that is not different each way), and a
  number field for an Integer relation.
- **Add link** to add the pair. It is enabled only when two different resources
  are chosen and they are not linked already.
- A search box that filters the links by either resource's name, with links
  shown 50 per page.
- An **×** button on every row to remove that link.

### Graph view

The graph draws the resources as nodes and the links as lines between them.
Resources that belong together tend to settle close to each other.

- Click a resource to highlight only its links; the status line shows how many
  links it has. Click it again or click elsewhere to clear the highlight.
- Drag a resource to move it where you want it.
- Use the **Zoom in**, **Zoom out** and **Show everything** buttons. The mouse
  wheel scrolls the page as usual; hold **Ctrl** (or pinch) to zoom.
- Resources with no links are listed below the graph, or counted when there are
  many.

A graph with more than 300 links is not drawn; choose labels to show fewer
resources, or use the list.

### Copying links from a data table

If a constraint uses a data table with two text keys and a whole-number value
(such as a distance table), the editor's **⋯** menu lists **Copy links from
<name>**. The table is read as links between resources by code:

- The relation's type is set to **Integer**.
- **Different each way** is turned on if the table has different values in the
  two directions.
- Links that name a code no resource has are left out and listed in a message.

Nothing is stored until you click **Save**.

## Relations on a resource

You can also see and edit a resource's links from its own editor. Open
**Resources** (Mod+3), select a resource, and scroll to the **Relations**
section:

- Each relation with links for this resource has a heading, and a list of the
  linked resources. A relation that is different each way is split into **from
  this resource** and **to this resource**.
- Use **Add resource** next to a relation to link another resource, and the
  **×** button to remove a link. Integer relations show a number field next to
  each linked resource.
- To start using a relation that has no links yet, pick it from **Add
  relation**. Long lists are cut after six entries until you click **Show all**.
- If the project has no relations yet, the section shows **Go to Relations** to
  create the first one.

Changes made here are saved with the resource.

## Importing and exporting links

The **⋯** menu next to **Add relation** offers:

- **Import...** — opens the **Import relations** page. You can import a
  spreadsheet or a project package and review each relation and its links
  before applying them.
- **Export as Spreadsheet (.csv)** — downloads a CSV with one row per link.

The spreadsheet columns are:

| Column | Content |
| --- | --- |
| `type` | Required. The name or code of a relation |
| `from` | Required. The name or code of the first resource |
| `to` | Required. The name or code of the second resource |
| `number` | A whole number, for Integer relations |

The CSV export contains links only. Relations and resources named in an
imported spreadsheet that the project does not have yet are created.

## Using relations in constraints

Constraints can read links by the relation's **code**. In the constraint
language you can use:

- `a.related("code")` — the set of resources linked from `a`.
- `a.isRelated("code", b)` — whether `a` and `b` are linked.
- `distance(a, b)` — the integer value of a relation of type `distance` between
  two resources, `0` for the same resource.

See [Constraint language and types](../constraints/constraint-language.md) for
the full reference, and
[Creating a constraint](../constraints/creating-constraint.md) for how to use
these in a rule.

:::note Limits and validation

- A link cannot connect a resource to itself.
- A relation can link the same pair of resources only once.
- A relation that is not different each way counts the pair once, whichever
  order it is written in.
- A relation with **No loops** rejects links that would close a loop.
- Numbers can only be stored on an **Integer** relation.

If a constraint refers to a relation that has been deleted, the constraint can
no longer resolve it; recreate the relation with the same name or update the
constraint.

:::
