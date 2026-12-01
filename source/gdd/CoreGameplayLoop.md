# Core Gameplay Loop

Status: WIP. Basis: owner statements and the October 2026 design decision records. These are design intentions. They are not verified as implemented in Unity.

## Overview

The game repeats a cycle between the field and headquarters. Avery takes a mission, plays it in first person, and brings back Evidence. At HQ the player logs what happened at a FOIMS-X terminal, decides what to do next, and assigns personnel to tasks and missions. Those personnel then work autonomously. Evidence is both the measure of progress and a currency, so the player is always pushed to produce more of it than one person can. That is why delegation is necessary and not optional.

## Field missions

The prototype shows three different kinds of mission play, and they should stay distinct. One is reporting and mission selection at HQ. Another is an encounter where fighting is the wrong choice, because Avery is outnumbered and short of ammunition. The third is an encounter that requires clearing every hostile. Each ends at an exit such as a car or an elevator. See [Prototype Map Sequence](PrototypeMapSequence.html).

## Delegation

Personnel can take most of the missions Avery can take. They attempt the objectives on their own and are less efficient than the player at combat, finding evidence and finishing objectives. Their missions can end in failure, incapacity or death. The design separates two cases. When the player enters a mission, the game loads a map and Avery plays it. When agents are deployed, their operation is resolved through stats and dice, with no map to play.

## Evidence and progression

- Lifetime Evidence decides which tier the player qualifies for. Spendable Evidence buys Leads, and spending never lowers the lifetime total.
- The player starts with 900 Evidence, and the tutorial is intended to provide the remaining 100. The six lifetime thresholds are 1,000, 10,000, 100,000, 1 million, 10 million and 100 million.
- Tiers unlock automatically once every requirement is met. The game signals this through text and dialogue, not a tier announcement.
- Tiers 1 to 5 are intended to use generated content. Tier 6 is authored endgame content. See [Progression Tiers](ProgressionTiers.html) and [Tier 6 Gate and Capstone](Tier6GateAndCapstone.html).
- The first ordinary Lead costs 100 Evidence. Each later paid Lead costs 10 percent more than the previous one, rounded half up to whole points.
- An operational territory offers missions from every unlocked tier, weighted equally. The intent is that the player delegates lower-tier missions and takes the higher ones personally. The stated target is 10 to 20 generated operational territories by the end of Tier 5, subject to change.

## Opening sequence

The design records describe a free tutorial mission, then a purchased mission, then a lull that teaches passive Evidence gathering through agent investigations and FOIMS-X.

## Support and funding

Congressional Support links mission performance to expansion and hiring capacity. Lifetime Evidence, Preparedness and recent mission success feed a weighted score, which maps to hidden support levels. Funding is a recurring budget tied to the current level and can fall, which could force layoffs or smaller operations. Granted territories are permanent. The weights, thresholds and grants in the data are proposals seeded inactive, not final balance. The scoring is explained on [Congressional Support](CongressionalSupport.html). See [Congressional Support Levels Catalog](CongressionalSupportLevelsCatalog.html). The Lead pricing and starting Evidence values are in the territory settings, see [Territories and Maps](TerritoriesAndMaps.html).

## Evidence loss

Processed Evidence earns credit the department keeps. If Evidence worth 100 points fails after 25 percent was processed, the department keeps 25 points and records 75 as lost. A loss also triggers one-time deductions to Public Trust and Congressional Support.

## Open items

- The capstone unlock trigger and the map and objectives for Tier 6.
- The budget-cycle length and the success-rate window.
- How many of these rules the Unity build implements.
