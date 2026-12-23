---
title: Constraint examples
---

Caps the number of different resources (of a specific role) assigned across all occurrences of an activity to limit (e.g., ensuring a course uses at most 1 instructor across all its sessions). Can act as a hard or soft constraint (both).
```
rule max_distinct_resources(acts: activitySet, role: text, limit: int) both
  message "{a.code} uses more than {limit} distinct {role}s" {
  forall(a in acts) distinct(o in a.occurrences) o.resource(role) <= limit
}
```

Soft penalty objective that minimizes resource fragmentation by penalizing every extra distinct resource assigned to an activity beyond the first one.

```
rule minimise_distinct_resources(acts: activitySet, role: text) soft {
  sum(a in acts) max(distinct(o in a.occurrences) o.resource(role) - 1, 0)
}
```

Caps the simultaneous capacity/load of a resource at any single time period to limit (e.g., preventing double-booking when limit = 1).
```
rule max_sharing(res: resourceSet, limit: int) both
  message "{r.code} is used by more than {limit} occurrences at {p.index}" {
  forall(r in res, p in all.periods) load(r, p) <= limit
}
```
Soft penalty objective that discourages overlapping usage of a resource, penalizing each concurrent occurrence beyond 1 in any time period.
```
rule minimise_sharing(res: resourceSet) soft {
  sum(r in res, p in all.periods) max(load(r, p) - 1, 0)
}
```

Enforces that whenever two different occurrences share the same resource at overlapping times, their parent activities must have the exact same value for a given attribute attr (e.g., two classes sharing a room simultaneously must belong to the same department or subject).
```
rule sharing_condition(res: resourceSet, attr: text) both
  message "{o1.activity.code} and {o2.activity.code} share {r.code} but differ on {attr}" {
  forall(r in res, o1 in all.occurrences.using(r), o2 in all.occurrences.using(r)
         where o1 != o2 && overlaps(o1, o2))
    o1.activity.attr(attr) == o2.activity.attr(attr)
}
```

Enforces a minimum buffer of periods between any two non-overlapping occurrences that use the same resource (e.g., room turnaround/cleaning time or teacher travel time).
```
rule min_gap(res: resourceSet, periods: int) both
  message "{o1.activity.code} and {o2.activity.code} on {r.code} are closer than {periods} periods" {
  forall(r in res, o1 in all.occurrences.using(r), o2 in all.occurrences.using(r)
         where o1 != o2 && o1.start < o2.start)
    gap(o1, o2) >= periods
}
```

Restricts every time period occupied by an activity's occurrences to fall strictly within a specified set of allowed periods (e.g., time-window availability).

```
rule slot_restriction(acts: activitySet, allowed: periodSet) both
  message "{o.activity.code} is placed outside its allowed periods" {
  forall(a in acts, o in a.occurrences) forall(p in o.periods) p in allowed
}
```

Prevents any two occurrences belonging to activities with the same owner from overlapping in time (e.g., preventing scheduling conflicts for a single student group or organizer).
```
rule no_overlap_same_owner(acts: activitySet) both
  message "{o1.activity.code} and {o2.activity.code} overlap for {o1.activity.owner.code}" {
  forall(a in acts, o1 in a.occurrences, o2 in all.occurrences
         where o1 != o2 && a.hasOwner && o2.activity.hasOwner
               && a.owner == o2.activity.owner)
    !overlaps(o1, o2)
}
```
