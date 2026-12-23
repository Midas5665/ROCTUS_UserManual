---
title: Creating a schedule
---

## What is a schedule?

We define a schedule as an arrangement in time of the activities in the project’s domain model; the validity of a schedule consists of whether the arrangement of activities and allocation of resources to them abide by all enabled hard constraints of the domain model. The final stage when using ROCTUS, this is where you will assemble all previously created components.

## Creating a new schedule

A project needs a saved time frame before it can have a schedule; see
[Time](../model/timeslots.md).

1. In the sidebar under **Schedules**, click **+ new**. ROCTUS creates a new
   schedule from the project's time frame and opens it.
2. To switch between schedules, open the **schedule name** menu in the top bar
   and pick one, or press **Alt+↑** / **Alt+↓**.
3. To rename the current schedule, open the schedule name menu and choose
   **Rename schedule**.
4. To delete a schedule, click the **×** next to its name in the sidebar and
   confirm. Deleting a schedule does not delete the project's activities,
   resources or time set-up; other schedules remain.

Several schedules can share the same model, time frame and constraints, so you
can compare different ways of arranging the same activities.

## Assembling your schedule


![mainImage](../../../images/scheduleScreen/mainImage.png)

:::tip

Depending on the timeframe, you can press the arrows right below the filter button to go through all the available days. From the keyboard, use **Alt+←** and **Alt+→** for the previous/next week or day, and **Alt+T** to jump back to today. **Alt+↑** and **Alt+↓** switch between schedules.

:::

Looking at this image, you will notice a few things: on the left bar we have all of our created activities and on the right bar the problems the application has found in our current allocation of activities, an option to check which constraints we've selected. On the top bar we have access to the solver, a filter for what we see and time perspective selector. Through the filter we can single out instances of components and their state (for example, days where the capacity of a resource is a specific value).


![placing](../../../images/scheduleScreen/placing.png)

Let's start with the first problems shown; the activities are not placed. Simply drag and drop them wherever on the layout. An evaluator will show you whether the placement is feasible and the penalty score it would bring. Speaking of penalty scores, you can toggle on and off your constraints from the constraints section of the right-side bar.

:::tip

You can place multiple activities in overlapping timeslots (of course, if it's allowed by your constraints!).

:::


![sameTimePlacements](../../../images/scheduleScreen/sameTimePlacements.png)

Now for the next problems: your activities don't have resources assigned. If not placed, left click an activity, otherwise right click it; you will be prompted with a small menu in which you can assign a specific valid resource.


![rightClickAnActivity](../../../images/scheduleScreen/rightClickAnActivity.png)

These are the basics to assembling your own schedule. Next up, we will check out the solver.
## Exporting a schedule

To export the schedule and its allocated activities in either a CSV or iCal format, simply press the Schedule title on the top bar and select your option (next to the settings gear).

If a filter is active on the schedule, the export only includes what is
currently shown, and the menu item is marked **(filtered)**. Clear the filter
first to export the whole schedule. To export the project itself (model, time
set-up, constraints and schedules), use the project name menu → **Export**.
