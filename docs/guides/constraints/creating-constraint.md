---
title: Creating a constraint
---

## What are constraints?

Constraints are defined as requirements that are used to determine the validity of a schedule measured through a penalty score. Through these, a user may be able to model a rule such as "No two activities can use the same resource at the same time". While we provide a selection of template rules that can be customized, our accessible constraint programming language allows for the creation of constraints for every specific need.

There are two types of constraints: hard, which are binary rules that instantly fail any non-abiding schedule, and soft, which apply a score penalty when not respected.

## Creating your own constraint


![constraintBasic](../../../images/constraint/constraintBasic.png)

By pressing "add constraint", you are prompted to customize one chosen template; the options can range from penalty scores, scaling, to which resources and group selections it affects. Additionally, you can opt for the solver/evaluator to not consider that constraint when optimizing your schedule.


![templateList](../../../images/constraint/templateList.png)

![exampleConstraint](../../../images/constraint/exampleConstraint.png)

Every project is automatically supplied with a few constraint types; if you wish to create your own you must go to the **Types** section (Constraint types in the Go menu, Mod+9) and click **Add constraint type**. Here you will have your chance to build and describe whatever constraint fits your situation. To enable, tune or disable a type for the open schedule, use **In this schedule** (Mod+0).


![yourOwnConstraint](../../../images/constraint/yourOwnConstraint.png)

