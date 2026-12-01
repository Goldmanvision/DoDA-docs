# Prototype Map Sequence

Status: WIP. Evidence: `MAPINFO` compared with the GitHub branch `feature/workbench-data-bridge` on 2026-12-01, plus the owner walkthrough. The local repository (`E:\Dev\doda-core`, commit `11409f98`) was compared on 2026-12-01: its `MAPINFO` has uncommitted additions, one DoomEdNums entry `11001 = "suitguy"` and two blank lines, and the `MAP01`, `MAP04` and `MAP05` wads are modified locally. The map files were not inspected. See Legacy Prototype Overview.

## Overview

The prototype was a short chain of levels that taught three kinds of play: reporting and picking a mission at headquarters, an encounter where fighting is the wrong choice, and an encounter that requires clearing hostiles. The owner describes the sequence as four levels with a test map at the end. The MAPINFO file defines five maps in a loop. The two accounts overlap but still differ in level count and in some names, and this page keeps both.

## MAPINFO chain

| Map | Title in MAPINFO | Next map |
| --- | --- | --- |
| MAP01 | FBI:DDA GARAGE - NYC | MAP02 |
| MAP02 | FBI:DDA OFFICES - NYC | MAP03 |
| MAP03 | TULPA LOBBY | MAP04 |
| MAP04 | TULPA RAID | MAP05 |
| MAP05 | CAVERN MOUTH | MAP01 |

All five maps use the sky SKY1. MAP05 loops back to MAP01. This table follows `MAPINFO` on the GitHub feature branch. The Project Files copy that earlier versions of this page used had different titles for MAP03 to MAP05: TULPA LOBBT, TULPA AMBUSH and ON-SITE FORENSICS.

## Owner walkthrough

| Beat | Map and name | What the player does |
| --- | --- | --- |
| 1 | MAP01 DoDA HQ | Talk to the informant and leave by the car |
| 2 | MAP02 DoDA HQ Debrief | Log information at FOIMS-X and exit automatically |
| 3 | MAP01 DoDA HQ | Select a mission at FOIMS-X and leave by the car |
| 4 | MAP03 Tulpa Lobby | Avoid combat, since Avery is outnumbered and short of ammo, talk to the informant and leave by the car |
| 5 | MAP04 Tulpa Attack | Eliminate all hostiles, talk to the informant and leave by the freight elevator |
| 6 | MAP05 The Cavern | Investigate a sloped outdoor test map with heavy combat, gather evidence and return to DoDA |

Avery's first non-human hostile appears in the last beat. The prototype used a Pain Elemental for that encounter.

## Differences to preserve

- The owner counts 4 levels, with MAP05 as a test map. MAPINFO defines 5 maps, and the walkthrough has 6 beats because MAP01 appears twice.
- The names differ: HQ, HQ Debrief, Tulpa Attack and The Cavern in the walkthrough, against GARAGE, OFFICES, TULPA RAID and CAVERN MOUTH in the current MAPINFO. Tulpa Lobby matches.

## Open items

- Which names and level count apply to Unity. The data-driven map formats and maps are on [Territories and Maps](TerritoriesAndMaps.html).
- Compare MAPINFO with the local repository, since map titles may differ from the map files. The GitHub branch was compared on 2026-12-01.
