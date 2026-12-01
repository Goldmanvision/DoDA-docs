# Hostiles and Missions

Status: WIP. Basis: Workbench data from the feature branch of doda-core (hostiles, authored missions, authored mission objectives) and the October 8 decision records. All rows are inactive, and the hostile rows are placeholders. Nothing here is verified in Unity.

## Overview

A mission is where the player takes control. It brings together a territory, a map, one or more objectives and the hostiles that oppose the player. The data defines the pieces separately, and it is thin. Four placeholder hostiles exist and one authored mission exists. Its objectives table is empty. Everything else about missions, such as how generated missions pick a map, an objective and a set of enemies, is a plan and not data. The structure that does exist is covered on other pages: territories, maps and map formats on [Territories and Maps](TerritoriesAndMaps.html), tiers on [Progression Tiers](ProgressionTiers.html), and the end-game chain on [Tier 6 Gate and Capstone](Tier6GateAndCapstone.html).

## Hostiles

There are four hostiles. They use Freedoom art as stand-ins. Each has fields for an engine class, a weapon, a tier and an authored-only flag, and those fields are blank or false for all four. The class name and weapon of the Sailor stay blank until confirmed. See the [Hostiles Catalog](HostilesCatalog.html).

| Hostile | Role | Notes |
| --- | --- | --- |
| Sailor | Primary hostile for now | Freedoom Phase 2 blue uniformed enemy |
| Zombie | Lower tier hostile | Freedoom placeholder |
| Shotgun Zombie | Lower tier hostile | Freedoom placeholder |
| Minigun Zombie | Lower tier hostile | Freedoom placeholder |

Weapons are separate. The three weapons in the data are inactive and have no engine class or combat values, see the [Weapons Catalog](WeaponsCatalog.html). No hostile is linked to a weapon or to a tier yet.

## Missions

A mission is either generated or authored.

- Generated missions are intended for Tiers 1 to 5. Their structure comes from a map format, a territory and the tags of the greater territory. The data does not say how a generated mission picks hostiles.
- Authored missions are for the end game. One exists: the first mission of the Tier 5 capstone chain. It is player-only, has no map, and unlocks Tier 6.

Objectives are what ends a mission. Three of the four base maps have one objective, and the assault map has none, so its level cannot end. The authored mission objectives table has columns for a mission, a name and whether the objective is required, and it has no rows. See the [Authored Missions Catalog](AuthoredMissionsCatalog.html) and the [Authored Mission Objectives Catalog](AuthoredMissionObjectivesCatalog.html).

Some mission limits sit in the territory settings. A team deployed to a mission area has at most 4 agents, which is inactive and may later vary. How long Evidence and hostiles persist after a deployment is undecided, and so is the cap on open mission areas.

## Open items

- The four hostiles are placeholders with no class, weapon or tier.
- Only one authored mission exists, and it has no map or objectives.
- No rule links generated missions to hostiles, objectives or tiers.
- The Unity side plans to assemble missions from prefabs, placement routines and Workbench data. The fields that connect a mission, an objective, a prefab and a placement rule are not defined.
- Mission persistence, the open mission area cap and the team size limit are undecided or inactive.
