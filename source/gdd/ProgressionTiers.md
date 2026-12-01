# Progression Tiers

Status: WIP. Basis: Workbench data from the feature branch of doda-core (mission tiers, plot milestones, plot items, upgrades) and the October 8 design decision records. All rows are inactive. Nothing here is verified in Unity.

## Overview

The campaign is divided into six mission tiers. The player climbs through them by earning lifetime Admissible Evidence, the running total of everything the department has ever processed. Spending Evidence never lowers that total, so progress only moves forward. Each tier has a starting threshold. When the player has reached it and met every requirement, the tier unlocks automatically. The game signals this through text, dialogue and messages and does not make a tier announcement.

Tiers 1 to 5 are intended to use generated content, and Tier 6 is authored end-game content. Lower tiers stay available as new ones unlock. A territory offers missions from every tier the player has unlocked, weighted equally, so the player can hand lower-tier missions to personnel and take the harder ones personally. Before Tier 1 there is a tutorial. The player starts with 900 Evidence, and the tutorial is meant to supply the remaining 100. See [Core Gameplay Loop](CoreGameplayLoop.html) for the loop and [Evidence Processing and Loss](EvidenceProcessingAndLoss.html) for how Evidence is earned.

## The six tiers

See the [Mission Tiers Catalog](MissionTiersCatalog.html).

| Tier | Starts at lifetime Evidence | Content |
| --- | --- | --- |
| Tier 1 | 1,000 | Generated. The first mission tier |
| Tier 2 | 10,000 | Generated |
| Tier 3 | 100,000 | Generated |
| Tier 4 | 1,000,000 | Generated |
| Tier 5 | 10,000,000 | Generated |
| Tier 6 | 100,000,000 | Authored end game. See [Tier 6 Gate and Capstone](Tier6GateAndCapstone.html) |

## Earning progress

There are two ways to count Evidence. Lifetime Evidence decides which tier the player has reached. Spendable Evidence buys Leads, and spending it does not reduce the lifetime total. The first ordinary Lead costs 100 Evidence and each later one costs 10 percent more. See [Territories and Maps](TerritoriesAndMaps.html) for the settings and [Evidence Types and Resources](EvidenceTypesAndResources.html) for the resources.

## Upgrades and tracks

An upgrade belongs to a department track and can be named by a tier requirement. The upgrades table currently has a header and no rows, so no upgrade is authored. See the [Upgrades Catalog](UpgradesCatalog.html) and [Facilities and Capabilities](FacilitiesAndCapabilities.html) for the tracks.

## Open items

- Every tier row is inactive.
- What generated content means for Tiers 1 to 5 is not defined. See the generator contract on [Territories and Maps](TerritoriesAndMaps.html).
- No upgrades are authored.
- The tutorial content that supplies the last 100 Evidence is not defined.
