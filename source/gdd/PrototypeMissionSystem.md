# Prototype Mission System

Status: WIP. Evidence: Project Files copy of `zscript.txt`, `LANGUAGE` and `MAPINFO`, plus the owner walkthrough. `zscript.txt` and `MAPINFO` were compared with the GitHub branch `feature/workbench-data-bridge` on 2026-12-01. `LANGUAGE` was compared with the same branch on 2026-12-01 and matched, apart from line endings. The local repository (`E:\Dev\doda-core`, commit `11409f98`) was compared on 2026-12-01: its `LANGUAGE` matches the branch, and its `zscript.txt` has one uncommitted added include of `suitguy.zs` that does not touch the mission code.

## Overview

A mission in the prototype has an objective, an extraction point and a debrief. The player completes the objective, which unlocks extraction, leaves through the extraction point, and then sees a debrief that records the mission before the game returns to the field. Missions are driven by a mission director and manager, tracked in mission and campaign state, and fed by an evidence ledger. Placed objects in the map, such as terminals, pickups and extraction points, report back to that system.

## Files

The MissionSystem region includes MissionIds, ObjectiveIds, MissionDefs, MissionState, CampaignState, EvidenceLedger, LastMissionReport, MissionManager, MissionDirector and DebugTrigger. The MissionSystem-Things region includes MissionPickupMarkers, MissionPickupBase, ObjectivePickup, MissionPickup, MissionInteractable, MissionTerminal, ExtractionInteractable and DeployMissionInteractable.

## Map editor numbers

| DoomEdNum | Class |
| --- | --- |
| 9301 | DoDAMissionInteractable |
| 9302 | DoDAExtractionInteractable |
| 9303 | DoDADeployMissionInteractable |
| 9304 | DoDAMissionPickup |
| 9305 | DoDAMissionTerminal |
| 9306 | DoDAMissionObjectivePickup |
| 9307 | DoDAB92Right |
| 9308 | DoDAB92Left |
| 9309 | DoDAShotgun |
| 9401 | DoDAMP5KSD |

## LANGUAGE strings

| Key | Text |
| --- | --- |
| DODA_MISSION_01_OBJECTIVE | talk to INFORMANT. |
| DODA_MISSION_02_OBJECTIVE | collect evidence from TERMINAL. |
| DODA_MISSION_03_OBJECTIVE | secure the SECONDARY FILE. |
| DODA_EXTRACTION_LOCKED | Extraction LOCKED - complete your objective first. |
| DODA_EXTRACTION_AUTHORIZED | Extraction is now AUTHORIZED. |
| DODA_MISSION_COMPLETE | Mission complete - exfiltrate now. |
| DODA_DEBRIEF_CONFIRMED | DEBRIEF - mission recorded. |
| DODA_RETURNING_TO_FIELD | Returning to field... |

## How it fits the walkthrough

The three objective strings match the informant, terminal and file objectives in the owner walkthrough. The car and freight-elevator exits in that walkthrough correspond to extraction interactables. The walkthrough's HQ debrief at a FOIMS-X terminal matches the debrief strings, and the player's mission selection at FOIMS-X matches the deploy interactable. These matches are inferred from names and are not verified in the code.

## Open items

- Confirm the mission-to-map assignment in the local repository.
- Relate these legacy missions to the authored mission catalogs, see [Authored Missions Catalog](AuthoredMissionsCatalog.html) and [Workbench Data Review](workbench-data-review.html).
