# Sobriety

Status: WIP. Basis: Workbench data and an owner decision of October 8, 2026 on alcohol and sobriety. All stages, settings and shift rules are inactive and are starting values. Nothing here is verified in Unity.

## Overview

Alcohol is modeled through the Intoxication condition stat. Intoxication goes up when a person finishes a drink and falls at a fixed rate every strategic minute. The higher it climbs, the more it impairs them. The catalog divides the scale into four stages. Each stage sets a skill multiplier, and the top stage knocks the person unconscious until their intoxication falls back below a wake threshold. See [Personnel Conditions](PersonnelConditions.html) for the stat itself.

Sobriety also ties to Loyalty. When a person's Loyalty is low, they may turn up for a shift already impaired, which the design calls a sign that their Loyalty is dwindling. Loyal staff arrive sober.

## Stages

See the [Sobriety Stages Catalog](SobrietyStagesCatalog.html).

| Stage | From | Skill multiplier | Can drive | Notes |
| --- | --- | --- | --- | --- |
| Sober | 0 | 1 | Yes | No impairment |
| Buzzed | 15 | 0.5 | No | Skills at half strength. Asks a friend to drive |
| Drunk | 45 | 0.25 | No | Skills halved again. Asks a friend to drive |
| Heavily Intoxicated | 75 | None | No | Unconscious until intoxication falls below the wake threshold |

## Settings

See the [Sobriety Settings Catalog](SobrietySettingsCatalog.html).

| Setting | Value | Meaning |
| --- | --- | --- |
| Intoxication decay | 0.2 points per strategic minute | Points of intoxication lost each minute. A starting value |
| Wake threshold | 60 points | An unconscious person wakes when intoxication falls below this value. A starting value |

At those starting values, someone who passes out at 75 wakes after about 75 strategic minutes, once intoxication has fallen below 60.

## Arriving for a shift

Shift rules set the worst stage a person may arrive in, based on Loyalty. See the [Sobriety Shift Rules Catalog](SobrietyShiftRulesCatalog.html).

| Loyalty from | Worst arrival stage |
| --- | --- |
| 0 | Drunk |
| 25 | Buzzed |
| 50 | Sober |

## Open items

- Everything in this section is inactive and marked as a starting value.
- How intoxication combines with traits, training and equipment is open.
- Drinks are recreation activities available off duty at bars, restaurants and resorts, see [Recreation and Places](RecreationAndPlaces.html). Whether the player can prevent or respond to drinking is not defined.
- How the driving restriction connects to transport during a mission is not defined.
