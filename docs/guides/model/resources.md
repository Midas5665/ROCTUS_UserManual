---
title: Resources
---

## What is a resource?

We define resources as a set of interchangeable objects (such as people, spaces or tools) hav-
ing a set of attributes; the built-in attributes are capacity, threshold
of exhaustion and type. A resource's capacity can either be fixed or cumulative, in which you count the usage of said resource over a period of time.

## Creating a resource

<!-- TODO screenshot: basicResourceCreator -->
At its core, a resource is only defined by a name, code, type and capacity. However, you are allowed to add resource to resource dependencies, and the capacity can be defined by extra rules; they can be applied daily or on specific days. When defining resource requirements, you can opt for specific resources or general labels.

Let's take an example: In the videogame Minecraft, the player can trade with creatures called Villagers for useful materials and tools. Among those Villagers there is a blacksmith variant who will always have access to iron ingots and at least one tool for trading depending on how many ingots it has. Thus, we have a fixed resource requirement (ingots) and a dependent one (trading tool). We can model them as such:

<!-- TODO screenshot: fixedRequirement and dependentRequirement next to each other -->
When choosing dependent resource requirements, you can only choose from resources that are guaranteed to be owned (such as wheat and iron ingots).

<!-- TODO screenshot: zoomedInDepReq -->
