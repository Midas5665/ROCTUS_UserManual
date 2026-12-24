---
title: Resources
---

## What is a resource?

We define resources as a set of interchangeable objects (such as people, spaces or tools) hav-
ing a set of attributes; the built-in attributes are capacity, threshold
of exhaustion and type. A resource's capacity can either be fixed or cumulative, in which you count the usage of said resource over a period of time.

## Creating a resource


![basicResourceCreator](../../../images/resourceScreen/basicResourceCreator.png)

At its core, a resource is only defined by a name, code, type and capacity. However, you are allowed to add resource to resource dependencies, and the capacity can be defined by extra rules; they can be applied daily or on specific days. When defining resource requirements, you can opt for specific resources or general labels.

Let's take an example: In the videogame Minecraft, the player can trade with creatures called Villagers for useful materials and tools. Among those Villagers there is a blacksmith variant who will always have access to iron ingots and at least one tool for trading depending on how many ingots it has. Thus, we have a fixed resource requirement (ingots) and a dependent one (trading tool). We can model them as such:


| Fixed requirement | Dependent requirement |
| --- | --- |
| ![fixedResourceRequirement](../../../images/resourceScreen/fixedResourceRequirement.png) | ![dependentRequirement](../../../images/resourceScreen/dependentRequirement.png) |

When choosing dependent resource requirements, you can only choose from resources that are guaranteed to be owned (such as wheat and iron ingots).


![zoomedInDepReq](../../../images/resourceScreen/zoomedInDepReq.png)

## Relations

Resources can be connected to each other with **relations**, such as "Can use"
between a teacher and a room or "Distance" between two places. In the resource
editor, the **Relations** section lists the resource's links, grouped by
relation, and lets you add or remove linked resources without leaving the
resource. A relation that is different each way is split into links **from this
resource** and **to this resource**.

To create a relation type or edit links for many resources at once, open the
[Relations](relations.md) screen (Mod+8). Constraints can read these links by
the relation's code.

