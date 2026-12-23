---
title: Running the solver
---

## What is a solver?

A solver is a tool used for optimisation problems such as resource allocation
and scheduling. In the context of ROCTUS, it attempts to find the best
solution given the current constraints and entities.

## Preparing the timetable

Before running the solver, check the bottom status bar of the schedule. It
shows the current penalty, hard violations, structural findings and whether
the solver is ready.

- Fix **hard violations** and place or assign anything that is still missing;
  see [Creating a schedule](creating-schedule.md). If the status bar says
  **Solver blocked**, see [Troubleshooting](../../troubleshooting.md).
- Decide which activities must stay where they are. Every activity can be
  **locked** or unlocked by pressing the lock icon on the activity itself.
  Locked activities are "immutable" to the solver: it optimises the schedule
  without moving them.

![solver](../../../images/scheduleScreen/solver.png)

## Starting a run

Press the **Run solver** button or **Mod+Enter**. The solver panel opens with
its options:

- **Objective**
  - **Minimize penalty** — looks for the timetable with the lowest total
    penalty from enabled soft constraints.
  - **Find a feasible timetable** — focuses on speed and looks for any
    timetable that satisfies the enabled hard constraints.
- **Time limit (seconds)** — how long the solver may search. Leave it empty to
  use the project's default time limit.
- **Start run** begins solving; **Cancel** leaves the options without running.

Locked activities always stay where they are, as noted in the panel.

## While the solver is running

The panel and status bar report progress live. You can see how many solutions
have been found and the best penalty so far. **Stop searching** ends the run
early and keeps every solution found up to that point. **Cancel run** gives up
the run.

## Reviewing the result

When the solver finishes, the result is a **proposal** shown over the current
timetable. It is not applied until you keep it.

![solverWin](../../../images/scheduleScreen/solverWin.png)

- If several solutions were found, the panel lists them with their penalty and
  whether each one meets or breaks hard rules. Click one to inspect it, or use
  **Compare side by side**. If a better solution than the one you are viewing
  exists, ROCTUS offers it — note that the newest solution is not always the
  best one.
- Turn on the preview to see the proposal laid over the timetable. Review the
  list of placement and resource changes, and click a change to jump to it on
  the schedule.
- Choose **Keep solution** to apply the proposal, or **Discard** to leave the
  timetable as it was.

If the proposal breaks a hard rule, ROCTUS asks you to confirm before keeping
it; **Confirm and keep anyway** applies it only when you deliberately accept
the violation. If you edit the timetable after the solver finished, the
proposal becomes **out of date** and can no longer be kept — run the solver
again to get a fresh one.

If the solver reports that no feasible timetable exists, you can click
**Explain why** to ask ROCTUS for the likely cause. The search for an
explanation can take up to half a minute.

:::tip

A proposal only fits the timetable it was computed for. Finish editing
activities, resources and constraints before a run, or expect to run the
solver again after changes.

:::
