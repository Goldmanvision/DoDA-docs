# Territories and Maps

Status: WIP. Basis: Workbench data from the feature branch of doda-core (territories, greater territories, tags, map formats, maps and territory settings) and owner decisions of October 2026. Almost every row is inactive and many values are undecided. Nothing here is verified in Unity.

## Overview

The game world is built in layers. At the top are greater territories, which are biome-like groupings such as Upstate New York or the Dreamlands. Their tags are meant to steer how generated maps look. Inside them sit operational territories, the places where the department has an office and sends its people. A mission in a territory is played on a map, and each map has a format that says what kind of level it is. Territory settings add a few numbers that tie the world to progression, such as the starting Evidence and the price of a Lead.

Three ideas are easy to confuse. A territory is a place the department operates in. A mission area is the stretch of a territory where a deployment happens. A map is a playable level. When the player enters a mission, the game loads a map. When agents are deployed, their operation is resolved through stats and dice and no map is loaded. See [Core Gameplay Loop](CoreGameplayLoop.html) and [Tasks](Tasks.html). The data defines the structure, but the generator that would turn tags and formats into maps is not defined yet.

## Greater territories

There are six greater territories. Each is described as a grouping label read by the mission-area map generator. See the [Greater Territories Catalog](GreaterTerritoriesCatalog.html).

| Greater territory | Contains | State |
| --- | --- | --- |
| Upstate New York | Ebon Falls | Authored |
| New York City | Manhattan, densely populated and different in presentation | Planned |
| New Mexico | Roswell | Authored |
| South Carolina | The Serena River Site | Authored |
| Maryland | Washington D.C. and Baltimore, as separate operational territories | Planned |
| The Dreamlands | Unknown Kaddath | Authored |

## Operational territories

There are four authored territories, all inactive. Population is blank on every one. See the [Territories Catalog](TerritoriesCatalog.html).

| Territory | Kind | HQ | Agents allowed | Notes |
| --- | --- | --- | --- | --- |
| Ebon Falls, New York | Starting | Ebon Falls DoDA Office | Yes | The starting territory |
| Roswell, New Mexico | Plot | Roswell DoDA Office | Yes | Unlocks through plot events |
| Unknown Kaddath | Player only | DoDA Unknown Kaddath Satellite Operations Center | No | Agents cannot be directed here. The HQ is in the Dreamlands |
| Serena River Site Nuclear Research Facility, South Carolina | Plot | Serena River DoDA Office | Yes | Used by the Tier 5 capstone chain. The site name is fictional, and the qualification needed to deploy agents there is undecided |

## Terrain tags

There are 20 draft tags in five categories. Tags are linked to greater territories through 27 link rows, which are not summarized here. The generator mapping from a tag to textures, enemies or prefabs is not defined. See the [Greater Territory Tags Catalog](GreaterTerritoryTagsCatalog.html) and the [Greater Territory Tag Links Catalog](GreaterTerritoryTagLinksCatalog.html).

| Category | Tags |
| --- | --- |
| Terrain | Forest, Desert, Swamp, Coastal |
| Climate | Cold, Arid, Humid, Temperate |
| Settlement | Urban, Suburban, Small Town, Rural |
| Institution | Industrial, Military, Government |
| Theme | Gothic, Cosmic, Hazardous, Surreal, Otherworldly |

## Map formats

A format says what a level is for. Four formats are for missions, one is a planned hub and one is a planned transit map. See the [Map Formats Catalog](MapFormatsCatalog.html).

| Format | Role | Description |
| --- | --- | --- |
| Briefing Room | Mission | A briefing room with one objective |
| Computer Lab | Mission | A computer lab with one objective |
| Stealth | Mission | A small stealth-style map with one objective |
| Assault | Mission | An assault-style map. It needs an objective to end the level |
| Outdoor Hub | Hub | A planned outdoor level with exits that lead to other maps |
| Private Jet | Transit | A planned static FBI jet map with a moving skybox, used as a plot device |

## Maps

Four base maps are registered, one for each mission format. All four are marked deployable by agents, and the data notes that the flag should change if a map is player-only. MAP04, the assault map, has no objective yet, so its level cannot end. See the [Maps Catalog](MapsCatalog.html). These data-authoring maps are not the prototype's maps. See [Prototype Map Sequence](PrototypeMapSequence.html).

| Map | Format | Has an objective | Agents can deploy |
| --- | --- | --- | --- |
| MAP01 | Briefing Room | Yes | Yes |
| MAP02 | Computer Lab | Yes | Yes |
| MAP03 | Stealth | Yes | Yes |
| MAP04 | Assault | No | Yes |

## Territory settings

The settings tie the world to progression. Only three are active. The rest are marked undecided or inactive. See the [Territory Settings Catalog](TerritorySettingsCatalog.html).

| Setting | Value | State |
| --- | --- | --- |
| Starting Evidence | 900 Evidence points | Active. The tutorial lets the player easily earn the rest of the way to the first tier threshold |
| Ordinary Lead base cost | 100 Evidence points | Active, a starting value expected to be tuned |
| Lead cost growth | 10 percent per purchase | Active, compounding, a starting value |
| Team size limit | 4 agents per mission area deployment | Inactive. May later vary by area or tier |
| Open mission area cap | Undecided | A department-wide cap that upgrades can raise |
| Mission persistence time | Undecided | How long Evidence and hostiles persist after a deployment |
| Max agent share per housing place | Undecided | Limit on how many of a territory's agents live in one place |
| Final gate settings | Partly decided | Minimum Preparedness 501, minimum operational territories 10 and a check interval of one budget cycle are decided. Capstone Lead cost and minimum funding are undecided. See [Tier 6 Gate and Capstone](Tier6GateAndCapstone.html) |
| Budget cycle length | Undecided | Two weeks is the working idea, not confirmed |
| Success rate window | Undecided | How many recent budget cycles the success rate covers |

## Open items

- Almost every territory, greater territory, tag, format, map and setting is inactive, and population is blank everywhere.
- Many setting values are undecided, including the budget cycle, the minimum funding and the capstone Lead cost. The decided gate values are recorded here and in the register, and the data file has not been changed.
- The generator contract is open. The data describes a mission-area map generator, while the plan for Unity is to assemble missions from prefabs, placement routines and Workbench data. The fields that bridge a mission, an objective, a prefab and a placement rule are not defined.
- The deployment qualification for the Serena River territory is undecided.
- The target of 10 to 20 generated operational territories by the end of Tier 5 is a design intent and is not in the data.
