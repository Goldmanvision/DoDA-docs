# Effect Levels

Status: WIP. Basis: the Effect Levels table in the Workbench data on the feature branch of doda-core and the October 8 decision records. All 49 rows are inactive. Nothing here is verified in Unity.

## Overview

Recreation, eating and drinking are described with named levels, such as Low, High or Full, so that designers can tune one table and not edit every activity. Each effect has its own scale, and each scale has the same seven levels: Minimal, Very Low, Low, Moderate, High, Very High and Full. An activity says, for example, that its stress reduction is Moderate. This page says what Moderate means for that effect. See [Recreation and Places](RecreationAndPlaces.html) for the activities, [Care and Recovery](CareAndRecovery.html) for care, and [Sobriety](Sobriety.html) for intoxication.

There are seven scales. Four have values and three are not set yet.

## Scales with values

Stress reduction and fatigue cost are rates per strategic minute. Hunger restore and intoxication gain are percentages of a full range. The owner approved the ladder for stress reduction and fatigue cost. See the [Effect Levels Catalog](EffectLevelsCatalog.html).

| Level | Stress reduction per minute | Fatigue cost per minute | Hunger restored, percent of Nutrition range | Intoxication gained, percent of range |
| --- | --- | --- | --- | --- |
| Minimal | 0.05 | 0.02 | 5 | 5 |
| Very Low | 0.1 | 0.05 | 10 | 10 |
| Low | 0.2 | 0.1 | 20 | 15 |
| Moderate | 0.35 | 0.2 | 35 | 20 |
| High | 0.5 | 0.35 | 50 | 25 |
| Very High | 0.75 | 0.5 | 80 | 30 |
| Full | 1 | 0.75 | 100 | 35 |

Hunger restored is the share of the full Nutrition range given back when a meal finishes. Intoxication gained is the share of the intoxication range added by one drink. A Full intoxication gain, such as shots, is 35 percent of the range, so no single drink goes through the whole range. See [Sobriety](Sobriety.html).

## Scales not yet set

Three scales have all seven levels defined and no values.

| Scale | What it means |
| --- | --- |
| Energy restore | Percent of the full energy range restored when the activity finishes |
| Stress gain | Percent of the full Stress range added once, after a random delay following the activity |
| Hunger loss | Percent of the Nutrition range lost, used for drinks |

The activities already name these levels. For example, a movie matinee has a Low stress gain and a beer has a Low hunger loss, but the numbers that make those levels mean something are blank.

## A worked example

A matinee runs 100 strategic minutes with a Moderate stress reduction and a Very Low fatigue cost. At 0.35 per minute, it removes 35 units of Stress over the film. At 0.05 per minute, it adds 5 units of fatigue. The Low stress gain that comes later has no value yet, so the net effect on Stress cannot be worked out.

## Open items

- Energy restore, stress gain and hunger loss have no values.
- The range for each stat, which turns a rate or a percentage into a real amount, is on [Personnel Conditions](PersonnelConditions.html) and is not repeated here.
- The stress gain delay is a random range in the activity data and is not defined here.
- All levels are inactive.
