---
title: Troubleshooting
---

This page covers common problems and how to solve them. If a screen shows a
message, read it first: ROCTUS tries to explain what went wrong and where.

## ROCTUS does not start or cannot connect

When ROCTUS opens, it shows **Starting ROCTUS...** (desktop app) or
**Connecting to the backend...** (browser) while it waits for the backend.

- **Desktop app** — if it reports **The backend could not start.**, close
  ROCTUS completely and open it again. Make sure no other program is using the
  data folder or port the backend needs.
- **Browser** — if it reports that it cannot reach the backend, check that the
  backend is running, then click **Retry connection**. The connection is
  checked again without closing the page.
- **Unsupported browser** — the browser version is too old or lacks a feature
  ROCTUS needs. Use a current version of Chrome, Edge, Firefox or Safari, or
  use the desktop application.

If a project is open and the connection is lost, a warning appears above the
workspace. Retry the connection before making more changes.

## A project shows "not found" on the home screen

A recent project marked **not found** has been moved, renamed or deleted from
disk since it was last opened. Use **Remove from list** in its **⋯** menu to
clear the entry, or restore the project file to its old location and reopen
ROCTUS. If you have an exported project file, use **Import project...** to
bring it back.

## I cannot create a schedule

The **+ new** button under **Schedules** in the sidebar is disabled until the
project has a saved time frame. The sidebar explains this with a link to
**Time**. Open [Time](guides/model/timeslots.md), create and save a time
frame, and then return to **Schedules**.

## The time frame will not save

The time frame editor reports the reason above the controls. The usual causes
are:

- **A saved frame cannot change its kind.** A saved **Date range** stays a
  date range, and a saved **Days of the week** or **Duration** frame stays a
  generic frame. Use **Reset** to undo unsaved edits, or create a new project
  if you need the other kind. See
  [Time frame](guides/model/timeslots.md#creating-a-time-frame).
- **Days of the week are inconsistent.** With **Days of the week**, every week
  must have the same days picked from week 1 onwards. Make the selection the
  same in each week, or pick fewer weeks.
- **No day is picked.** Pick at least one day in the calendar before saving.
- **A layout only applies to dates outside the time frame.** In **Used on**,
  remove that date range or make it overlap the time frame.

A layout with a problem is named in the error, so you know which one to fix.
The **Save** button is disabled while an error is present.

## A relation will not save

The relation editor shows the reason in a notification when saving fails. The
usual causes are:

- **The two resources are already linked.** A relation can link the same pair
  of resources only once. Edit the existing link instead of adding it again.
- **A resource is linked to itself.** A link must join two different resources.
- **"Does not allow loops".** The relation has **No loops** turned on and the
  new link would close a loop. Remove or change the link that closes it, or
  turn **No loops** off.
- **"Does not have numbers".** Numbers can only be stored on an **Integer**
  relation. Change the type to Integer, or clear the number.
- **The name is empty.** Enter a relation name before saving.

If the editor shows unsaved changes when you select another relation or close
it, confirm that you want to discard them. See
[Relations](guides/model/relations.md).

## A constraint reports an unknown relation or distance

Rules read relations by the relation's **code** (not its display name). Open
[Relations](guides/model/relations.md), check the code in the relation editor,
and make sure the rule uses it exactly, including capitalisation. A rule that
calls `distance(a, b)` also needs a relation type named `distance` with numbers.
A deleted relation cannot be read by constraints until it is created again.

## Activities are not placed or need resources

The problems panel on the right of the schedule lists every issue, grouped into
**Hard**, **Soft** and **Structural** problems.

- **"... is not placed"** — drag the activity from the Unplaced list onto the
  timetable, or select it and use the keyboard shortcut to jump to a good slot.
  See [Creating a schedule](guides/schedules/creating-schedule.md).
- **"... needs a resource for ..."** — right-click a placed activity, or
  left-click one that is not placed, and assign a resource to each required
  role.

Structural findings such as unplaced activities and unfilled requirements are
not rule violations; they are listed so you can see what is left to do.

## The timetable has hard violations

Hard violations make the timetable invalid no matter what the penalty says.
They appear in **bold** in the status bar and in the problems list, where each
entry explains the rule and can take you to the activity or constraint
involved.

1. Click the problem to jump to the relevant activity or slot.
2. Move or unplace the activity, change its resource, or adjust its time.
3. Re-check the rule instance under **In this schedule**. If a constraint is
   not appropriate for this timetable, turn it off there or edit its
   parameters.

To understand why a custom rule is failing, open its template and read the
**message** next to the violation; it names the activity, resource or period
involved. See
[Constraint language and types](guides/constraints/constraint-language.md).

## The solver is blocked or finds no timetable

If the status bar says **Solver blocked**, the model is not ready to solve.
Check for:

- Errors in constraint templates. Open the template editor; diagnostics point
  at the line and column of the problem.
- Missing required data, such as a distance table used by a rule or a required
  resource that no resource can fill.
- Unresolved hard violations you expected the solver to fix. Locked
  activities and the current placement already break the rule, so no
  arrangement that keeps them can be valid.

If the solver runs but reports that no feasible timetable was found, try
removing or relaxing a hard constraint, unlocking activities so they can move,
or switching the objective to **Find a feasible timetable**.

## Keeping a solver proposal is refused

When you keep a proposal that breaks a hard rule, ROCTUS asks you to confirm.
Choose **Confirm and keep anyway** only if breaking the rule is intentional;
otherwise discard the proposal, fix the cause and run the solver again. A
proposal can also become **out of date** if you edit the timetable after the
solver finished — run it again before keeping it.

If the solver produced several solutions, review them before choosing: the
newest solution is not always the best one. See
[Running the solver](guides/schedules/running-solver.md).

## An export is missing activities

The schedule export includes only what is currently shown when a filter is
active; the menu item is marked **(filtered)**. Clear the filter in the
schedule's filter menu, then export again. To export the whole project
including all schedules and model data, use the project name menu →
**Export**.

## I lost changes or want an earlier version

- **Undo / Redo** — press **Mod+Z** / **Mod+Shift+Z**, or use the top bar
  buttons. The tooltip names the action that will be changed.
- **Versions** — open **Versions** in the top bar to save a named version or
  restore an earlier one. Restoring replaces your current unsaved changes, so
  save what you need first.
- **Autosave** — if autosave is on, ROCTUS keeps automatic versions when you
  pause editing. Adjust the delay in [Settings → Projects](settings.md#projects).
- **Restore from backup** — project name menu → **Restore from backup...**
  replaces the entire current project with a project file. Use **Export**
  first if you want to keep the current state.

## Keyboard shortcuts do not work

- A shortcut is ignored while you are typing in a text field, except for
  **Cmd** or **Ctrl** combinations.
- Check the shortcut in [Settings → Keyboard](settings.md#keyboard): it may be
  changed, turned off, or conflicting with another shortcut.
- Some shortcuts only work on a particular screen. For example, schedule
  navigation shortcuts need a schedule to be open, and the **Run solver**
  shortcut is available from the schedule screen.
- Press **Mod+K** to see which commands are available where you are right now.

## Settings do not save or show an error

The interface settings (Appearance, Text, Motion, Keyboard) are stored on this
computer; if a setting does not seem to stick, check that the app is allowed
to store local data. The **Projects** section is loaded from the backend. If it
shows an error, make sure the backend is connected, then use **Try again** (or
reopen the settings page). Use **Reset to defaults** in a section to return
that section to its original values.

## Getting more help

- Review [Concepts](concepts.md) for the meaning of a term.
- Check [Time](guides/model/timeslots.md),
  [Relations](guides/model/relations.md),
  [Creating a constraint](guides/constraints/creating-constraint.md) and
  [Creating a schedule](guides/schedules/creating-schedule.md) for the screen
  you are working on.
- Use [Settings](settings.md) to turn on a larger font, a different font or a
  high-contrast scheme if text is hard to read.
