---
title: Labels
---

## What is a Label

We define a label as a colored user-assigned tag which can be assigned to an entity to
denote its type. Entities are denoted by resources, activities, time periods, and occurences. Multiple labels can be applied to an entity at once.

## Creating a Label

<!-- TODO screenshot: labelCreator -->
Pretty simple, a label can be denoted by a name, color, type of entity it represents, and parent label.

<!-- TODO screenshot: parentLabel -->
An example of a parent label, in which Essential Trades are a sub-label of Trades.

To account for the complexity of the model, we can perform operations on labels; thus we obtain groups.

<!-- TODO screenshot: basicGroupScreen -->
For example, consider the Currency and Material label. Iron is the only resource with both labels, so an intersection between these two labels will result in a group consisting only of Iron.

<!-- TODO screenshot: resultOfGroup -->
:::tip

Think of labels as the basic organizational block of your schedule. Plan your model around them, and it will be significantly easier to manage.

:::
