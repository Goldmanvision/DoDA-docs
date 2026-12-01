# Personnel Conditions

Status: WIP. Basis: Workbench data from the feature branch of doda-core (condition stats and condition bands), drawn from the v107 personnel workbook and later owner decisions. All 10 stats and all 35 bands are inactive. Nothing here is verified in Unity.

## Overview

Every agent and analyst has a set of condition stats that describe their physical and mental state. Each stat is a number from 0 to 100, apart from hit points, which can reach 120. The stats move as the person works, gets hurt, goes hungry or recovers. How fast they move is not defined yet. Each stat is split into bands, which are named ranges such as Exhausted or Critical. A band can set a severity, apply an effect to the person's assignments, force them off duty, and suggest an action or a care service. A single summary stat, Health, gives the player an at-a-glance label.

The catalog defines the stats, their ranges and the thresholds. It does not hold a person's current values. Those belong to the simulation and the save state. The result is a chain of pressure and response. Assignments and workload create strain, strain lowers capacity, and care and rest restore it. See [Personnel](Personnel.html) for how conditions fit the wider picture and [Tasks](Tasks.html) for how assignments create workload.

## Stats

See the [Condition Stats Catalog](ConditionStatsCatalog.html). Direction says whether a high value is good or bad.

| Stat | Range | Starts at | High value is | Shown to the player |
| --- | --- | --- | --- | --- |
| Health | 0 to 100 | 100 | Good | Yes |
| Current Health Points | 0 to 120 | Equal to Base HP | Good | Detail view only |
| Base Health Points | 40 to 120 | Rolled when the person is created | Good | Detail view only |
| Injury | 0 to 100 | 0 | Bad | Yes |
| Fatigue | 0 to 100 | 0 | Bad | Yes |
| Nutrition | 0 to 100 | 100 | Good | Hidden, warnings only |
| Stress | 0 to 100 | 0 | Bad | Yes |
| Workload | 0 to 100 | 0 | Bad | Yes |
| Loyalty | 0 to 100 | 50 | Good | Yes |
| Intoxication | 0 to 100 | 0 | Bad | Yes |

Health is derived. It averages the stats that contribute to it, inverting the ones where a high value is bad, and it is presentation only. Current Health Points counts as a percentage of Base HP. Workload is derived from assignments, and a deployment is a separate state. Loyalty can change through care neglect, stress and department decisions. Intoxication is covered on [Sobriety](Sobriety.html).

## Death and incapacity

Death and incapacity are separate states.

- Dead appears only when Current Health Points is at or below zero. It never comes from the Health average. The description says death can be remediated later only through magic.
- Incapacitated is the Health band from 0 to 10. Another agent must retrieve the person if necessary.
- Injury of 70 or more incapacitates. The band is Critical, a hard block that forces the person off duty. Injury of 90 to 100 is Coma, a terminal severity that points to medical attention and is not a permanent state.
- Fatigue of 90 or more is Unconscious, a collapse that forces the person off duty.
- Stress of 90 or more is a Breakdown, which forces the person off duty and raises cult or defection risk.
- Nutrition of 0 is Cachexia, a hard block that does not force the person off duty.
- Workload of 90 or more blocks new tasks. The description says that level is sustainable for about one strategic week.

## Bands

The effect names are categories only: minor penalty, major penalty, a block on high-risk tasks, a block on new tasks, and a hard block. See the [Condition Bands Catalog](ConditionBandsCatalog.html).

| Stat | Band | Range | Effect on assignments |
| --- | --- | --- | --- |
| Fatigue | Energetic | 0 to 10 | None |
| Fatigue | Alert | 11 to 30 | None |
| Fatigue | Relaxed | 31 to 60 | Minor penalty |
| Fatigue | Exhausted | 61 to 89 | Major penalty |
| Fatigue | Unconscious | 90 to 100 | Hard block, forced off duty |
| Health | Incapacitated | 0 to 10 | None, Health is presentation only |
| Health | Very Unhealthy | 11 to 30 | None |
| Health | Unhealthy | 31 to 60 | None |
| Health | Healthy | 61 to 89 | None |
| Health | Very Healthy | 90 to 100 | None |
| Injury | None | 0 | None |
| Injury | Stable | 1 to 30 | Minor penalty |
| Injury | Minor | 31 to 60 | Major penalty |
| Injury | Severe | 61 to 69 | Major penalty |
| Injury | Critical | 70 to 89 | Hard block, forced off duty |
| Injury | Coma | 90 to 100 | Hard block, forced off duty |
| Nutrition | Cachexia | 0 | Hard block |
| Nutrition | Emaciation | 1 to 10 | Major penalty |
| Nutrition | Undernutrition | 11 to 30 | Major penalty |
| Nutrition | Malnutrition | 31 to 60 | Minor penalty |
| Nutrition | Hungry | 61 to 89 | None |
| Nutrition | Sated | 90 to 100 | None |
| Stress | Unburdened | 0 to 10 | None |
| Stress | Concerned | 11 to 30 | None |
| Stress | Burdened | 31 to 60 | Minor penalty |
| Stress | Burnout State | 61 to 75 | Major penalty |
| Stress | Traumatic Episode | 76 to 89 | Blocks high-risk tasks |
| Stress | Breakdown | 90 to 100 | Hard block, forced off duty |
| Workload | Idle | 0 to 10 | None |
| Workload | Primed | 11 to 30 | None |
| Workload | Focused | 31 to 60 | Minor penalty |
| Workload | Busy | 61 to 75 | Major penalty |
| Workload | Fully Engaged | 76 to 89 | Major penalty |
| Workload | Maximum Effort | 90 to 100 | Blocks new tasks |

The Health bands originally carried assignment effects. Those were removed, so Health only labels the person. The separate Dead state sits outside these ranges.

## Suggested actions

Bands also suggest what the player should do, such as resting, recovery, retrieval, healing, eating, therapy or taking the person off duty. Some name a care service, such as recovery, medical attention or psychological therapy. The care services are covered on [Care and Recovery](CareAndRecovery.html). See also the [Care Services Catalog](CareServicesCatalog.html).

## Terminology

Several labels are provisional. The Fatigue labels can change, and the Stress and Workload labels are editable. Traumatic Episode may be replaced with Acute Stress Reaction.

## Open items

- All stats and bands are inactive.
- The numeric size of each penalty, and the rates at which stats rise and fall, are not set.
- How the creation rules, loyalty changes and nutrition decay are applied at runtime is not defined.
- The effect levels catalog holds 49 further rows that are not summarized here. See the [Effect Levels Catalog](EffectLevelsCatalog.html).
