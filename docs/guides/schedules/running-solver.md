---
title: Running the solver
---

## What is a solver?

A solver is a tool used for optimization problems such as resource allocation and scheduling. In the context of ROCTUS, it will attempt to find the best solution given current constraints and entities.

## Running the solver

To start things off, note that every activity can be locked or unlocked by pressing the icon on the activity itself; this makes said activity "immutable" to the solver, and it will attempt to optimize the schedule without touching those activities. 


![solver](../../../images/scheduleScreen/solver.png)

When pressing the "Run Solver" button, you will be prompted with the choice of the solver's objective and its time limit. The objective can be either "find a feasible solution" which focuses on speed, or "minimize penalty" which focuses on finding the best solution. If not given a time in seconds, the solver will resort to a default value defined in the project. 

Upon successful completion of the solver, the user will be shown a proposal schedule, which they can choose to keep or discard.

![solverWin](../../../images/scheduleScreen/solverWin.png)
