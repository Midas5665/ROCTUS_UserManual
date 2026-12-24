---
title: Getting started
---

Opening ROCTUS shows the home screen. Projects you have opened before appear on
the left, templates appear below them, and the main area lists your recent
projects.

![titleScreen](../images/mainScreen/titleScreen.png)

From here you can:

- **Open a recent project** — click its card.
- **Create a new project** — click **New project** in the left sidebar. ROCTUS
  creates an empty project called "Untitled project" and opens it.
- **Start from a template** — click a template card under **Start from a
  template**. Templates come with a model, time set-up and constraints already
  filled in, so you can explore or adapt them.
- **Import a project** — click **Import project...** and pick a `.json` or
  `.roctus` file, or drop the file anywhere on the home screen.

Let's create an empty project for now. After clicking **New project**, the
project workspace opens:

![MainPage](../images/mainScreen/MainPage.png)

## The project workspace

The workspace has the same layout on every screen:

- **Top bar** — the ROCTUS home button, the **project name** menu (Save,
  Export, Import into project..., Restore from backup..., New project), the
  **schedule name** menu (switch schedules, Export as CSV, Export as iCal,
  Rename schedule), **Settings**, and **Undo**, **Redo** and **Versions** on
  the right.
- **Sidebar** — the screens of the project, grouped into **Model**
  (Activities, Resources, Groups, Time, Labels, Attributes, Relations),
  **Constraints** (Types, In this schedule) and **Schedules** (your timetables
  and **New schedule**).
- **Main area** — the screen you selected, for example the timetable grid or
  the list of activities.
- **Status bar** — along the bottom of a schedule, showing the penalty, hard
  violations, unplaced activities, solver state and other evaluation details.

:::tip[Hot tips]

- **Settings** lets you customise the application visually and functionally:
  light, dark and high-contrast schemes, custom colours, text size, fonts,
  motion, focus outlines and keyboard shortcuts. See [Settings](settings.md).
- Press **Mod+K** to open the [command palette](command-palette.md) and find
  any action by name. **Mod** means **Ctrl** on Windows and Linux, and **Cmd**
  on macOS.
- Hover the buttons in the top bar and sidebar to see their keyboard
  shortcuts.

:::

## Overview of all steps

Building a timetable in ROCTUS has six main steps. Each step links to its own
guide; follow them in this order when starting from scratch.

| Step | What you do | Guide |
| --- | --- | --- |
| 1. Create a project | Create an empty project, start from a template, or import an existing project. | This page |
| 2. Set up time | Define the **time frame** (which days the timetable covers) and create **slot layouts** (the blocks of time in a day that activities can start in). | [Time](guides/model/timeslots.md) |
| 3. Describe the model | Add **labels** to tag and group things, then create **resources** (rooms, teachers, equipment), **relations** that connect resources (for example which teacher can use which room), and **activities** (lessons, meetings, shifts). | [Labels](guides/model/labels.md), [Resources](guides/model/resources.md), [Relations](guides/model/relations.md), [Activities](guides/model/activities.md) |
| 4. Add constraints | Use the built-in **constraint types**, or write your own rules in the constraint language. Rules can be **hard** (must never be broken) or **soft** (add a penalty). | [Creating a constraint](guides/constraints/creating-constraint.md) |
| 5. Build a schedule | Create a schedule, place activities on the timetable, assign resources, and watch the live evaluation and penalty. | [Creating a schedule](guides/schedules/creating-schedule.md) |
| 6. Optimise and review | Lock the placements that must not move, run the **solver**, compare its proposals, and keep the solution you prefer. | [Running the solver](guides/schedules/running-solver.md) |

### Every page in this manual

- **Getting started pages:**
  - [Home](/) — what ROCTUS is and where to find each topic.
  - [Getting started](getting-started.md) — this page: the workspace, all
    steps and common workflows.
  - [Concepts](concepts.md) — the vocabulary used throughout the manual:
    projects, activities, occurrences, resources, relations, labels, time
    frames, constraints, schedules and the solver.
  - [Settings](settings.md) — appearance, text, motion, keyboard shortcuts and
    project autosave.
  - [Command palette and keyboard shortcuts](command-palette.md) — find any
    command by typing, and see every default shortcut.
- **Model guides:**
  - [Labels](guides/model/labels.md) — coloured tags and groups built from
    them.
  - [Resources](guides/model/resources.md) — rooms, people, tools, capacities
    and requirements.
  - [Relations](guides/model/relations.md) — links between resources, such as
    who can use what or how far apart two places are.
  - [Activities](guides/model/activities.md) — the units you place in time.
  - [Time](guides/model/timeslots.md) — time frames, slot layouts and slots.
- **Constraint guides:**
  - [Creating a constraint](guides/constraints/creating-constraint.md) — using
    templates, instances, weights and scaling.
  - [Constraint language and types](guides/constraints/constraint-language.md) —
    the full DSL reference for writing custom rules.
  - [Constraint examples](guides/constraints/constraint-examples.md) —
    ready-to-use rules for common scheduling needs.
- **Schedule guides:**
  - [Creating a schedule](guides/schedules/creating-schedule.md) — the schedule
    screen, placing activities and fixing problems.
  - [Running the solver](guides/schedules/running-solver.md) — objectives,
    time limits, locked activities and keeping a proposal.
- **Help:**
  - [Troubleshooting](troubleshooting.md) — common problems and their fixes.

## Common workflows

### Workflow: build a timetable from scratch

1. Click **New project** on the home screen.
2. Open **Time** (Mod+5), create a time frame, pick or build a layout, and click
   **Save**. See [Time](guides/model/timeslots.md).
3. Optional but recommended: open **Labels** (Mod+6) and create the tags you
   will use for resources, activities, periods and occurrences.
4. Open **Resources** (Mod+3) and add the rooms, people and equipment the
   timetable needs.
5. Optional: open **Relations** (Mod+8) and define the links between resources
   your rules depend on, for example who can use which room or the minutes
   between two places. See [Relations](guides/model/relations.md).
6. Open **Activities** (Mod+2) and add the lessons, meetings or tasks to place.
7. Open **Constraint types** (Mod+9) to review the built-in rules and create
   the constraints this timetable needs. Enable them under **Constraints in
   this schedule** (Mod+0).
8. Create a schedule from **Schedules** in the sidebar, place activities, and
   assign resources. See
   [Creating a schedule](guides/schedules/creating-schedule.md).
9. Press **Mod+Enter** to run the solver, review the proposal, and keep the
   solution. See [Running the solver](guides/schedules/running-solver.md).

### Workflow: start from a template or an existing project

- On the home screen, pick a card under **Start from a template** to create a
  new project with a ready-made model, time set-up and constraints.
- To continue work someone shared with you, click **Import project...**, or
  drop the `.json` / `.roctus` file onto the home screen.
- To merge data from another file into the project you already have open, use
  the project name menu → **Import into project...**. Review the changes and
  choose whether existing items keep the project's values or are updated from
  the file.

### Workflow: improve or repair an existing timetable

1. Open the schedule and check the bottom status bar: it shows the penalty,
   hard violations and unplaced activities.
2. Fix blocking problems first — place unplaced activities, assign required
   resources, and clear any constraints listed in the problems panel.
3. For activities the solver must not move, lock them with the lock icon on
   the activity.
4. Run the solver with **Minimize penalty** to improve the timetable, or
   **Find a feasible timetable** to find any valid arrangement quickly.
5. Preview and compare the proposals. When you keep one, the schedule is
   updated; if you discard it, the timetable stays as it was.

### Workflow: save, share and restore

- **Save the project** — project name menu → **Save**, or **Mod+Z** /
  **Mod+Shift+Z** to undo and redo edits. Autosave also saves versions
  automatically when you pause editing (see [Settings](settings.md)).
- **Save a named version** — **Versions** in the top bar lets you save a version
  with an optional title and restore any earlier version.
- **Export the project** — project name menu → **Export** writes a project file
  you can import elsewhere.
- **Export a schedule** — schedule name menu → **Export as CSV** or
  **Export as iCal**. If a filter is active, the export is marked as filtered.
- **Restore a backup** — project name menu → **Restore from backup...**
  replaces the current project with a chosen project file.

### Workflow: work faster

- Press **Mod+K** and type part of a command, such as "solver", "labels" or
  "export", then press **Enter**. See
  [Command palette and keyboard shortcuts](command-palette.md).
- Use **Mod+1** to **Mod+0** to jump between Schedule, Activities, Resources,
  Groups, Time, Labels, Attributes, Relations, Constraint types and Constraints
  in this schedule.
- Change any shortcut in [Settings → Keyboard](settings.md#keyboard).

:::tip Check the guides before you need them

The Model guides take only a few minutes to read and explain the ideas that
constraints and the solver depend on. If something behaves unexpectedly, see
[Troubleshooting](troubleshooting.md).

:::
