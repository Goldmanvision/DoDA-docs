# Ticket 17 - Author the ROSE Evidence Flags and Vase Rules

Date proposed: December 14, 2026
Date approved: December 14, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Complete (one commit, pushed)
Acceptance: Accepted December 14, 2026
Depends on: Ticket 14 (accepted, GDD-898), Ticket 15 (accepted, GDD-902), Ticket 16 (accepted, GDD-907)

## Deliverable

Authored data in doda-core: is_rose set to true on all 12 rows of evidence_type_instances.csv, and 111 rows in evidence_vase_rules.csv naming the vase types that may hold each ROSE evidence instance, with the rules export regenerated.

## Basis

Ticket 14 built the is_rose column, evidence_vase_rules.csv, their validation and the export, and left the seeding of ROSE evidence rows to the owner. Ticket 15 added the Workbench editor tabs and Ticket 16 authored the 18 vase types. On December 14, 2026 the owner kept the Ticket 14 flag design, agreed that every evidence instance can be a ROSE, and approved the vase lists below on the condition that they can be edited later. The vase lists are design data supplied through the owner, not evidence about Unity behavior. The digital list was narrowed after the owner questioned Car Trunk for digital evidence.

## Proposed ROSE flags

All 12 existing instances in evidence_type_instances.csv are set to is_rose = true: EVI_HANDWRITTEN_NOTE, EVI_HANDWRITTEN_LETTER, EVI_TYPED_DOCUMENT, EVI_SIGNED_TYPED_DOCUMENT, EVI_PHOTO_SUSPECT, EVI_PHOTO_VICTIM, EVI_PHOTO_CRIME, EVI_PHOTO_CRIME_SUSPECT, EVI_PHOTO_CRIME_VICTIM, EVI_HARD_DRIVE_CONTRABAND, EVI_INTERNET_TRAFFIC_LOG and EVI_ILLEGAL_INTERNET_TRAFFIC_LOG. No new evidence instances are added.

## Proposed allowed vase types

| Evidence | Instances | Allowed vase types | Rules |
|---|---|---|---|
| Paper | note, letter, typed document, signed typed document | VASE_DESK, VASE_BOOKSHELF, VASE_FILE_CABINET, VASE_FILE_BOX, VASE_DRESSER, VASE_CABINET, VASE_SAFE, VASE_CHEST, VASE_LUGGAGE, VASE_BODY_POCKETS, VASE_CAR_GLOVEBOX | 4 x 11 = 44 |
| Photographic | the five photo instances | VASE_DESK, VASE_DRESSER, VASE_FILE_CABINET, VASE_FILE_BOX, VASE_SAFE, VASE_CHEST, VASE_LUGGAGE, VASE_BODY_POCKETS, VASE_CAR_GLOVEBOX, VASE_HIDDEN_CACHE | 5 x 10 = 50 |
| Digital: hard drive | EVI_HARD_DRIVE_CONTRABAND | VASE_DESK, VASE_CABINET, VASE_SAFE, VASE_CHEST, VASE_LUGGAGE, VASE_LOCKER, VASE_HIDDEN_CACHE | 7 |
| Digital: logs | EVI_INTERNET_TRAFFIC_LOG, EVI_ILLEGAL_INTERNET_TRAFFIC_LOG | VASE_DESK, VASE_FILE_CABINET, VASE_FILE_BOX, VASE_SAFE, VASE_HIDDEN_CACHE | 2 x 5 = 10 |

Total 111 rules, every rule active with empty notes. No vase type exists for a computer or server, so digital logs have no such home; adding one is a separate step.

## Proposed work and acceptance criteria

1. Set is_rose to true on all 12 rows of evidence_type_instances.csv. No other column changes.
2. Add the 111 rules above to evidence_vase_rules.csv, each active, using only the 18 vase type IDs from vase_types.csv.
3. Validation reports 0 errors, and no active ROSE evidence instance lacks an active allowed vase type.
4. Regenerate generated/data/rose_vase_rules.json and generated/data/evidence_type_instances.json. The expected rose_vase_rules counts are 18 vase types, 12 ROSE evidence instances and 111 rules, and the contract version stays 2026-12-12.1.
5. The full test suite passes. Test changes are limited to tests that assert the old all-false or empty data, and each change is recorded.
6. One doda-core commit on feature/workbench-data-bridge that stages only the named data files, the regenerated exports and any recorded test changes. The existing 17 unrelated working-tree entries stay unstaged.
7. The existing code, ZScript catalog, Unity project and department export are unchanged. The staleness finding of GDD-893 is rechecked before the commit.

## Explicit exclusions

- Any Unity change, scene placement, prefab IDs and individual ROSE-to-vase links (GDD-870).
- New evidence instances, new vase types (including a computer or server vase type) and edits to the 18 Ticket 16 vase types.
- ROSE-01 and ROSE-02 handling, the return penalty, order rules and several ROSEs in one vase.
- Workbench code changes and the CLI gaps from GDD-910.

## Decisions (locked December 14, 2026)

- Keep the Ticket 14 is_rose design and flag every existing instance (owner reply, December 14, 2026).
- Vase lists as in the table above, editable later through the Ticket 15 tabs or the CSV (owner reply, December 14, 2026).
- The owner approved the ticket and locked its scope on December 14, 2026 (GDD-913).

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Implemented December 14, 2026 in one doda-core commit, 6f921cefd38eb26b272a2d1ef514bf46f1a189e6 on feature/workbench-data-bridge (GDD-914): is_rose set to true on all 12 rows of evidence_type_instances.csv; 111 rules added to evidence_vase_rules.csv (paper 44, photographic 50, hard drive 7, traffic logs 10), all active; generated/data/rose_vase_rules.json and generated/data/evidence_type_instances.json regenerated. Validation passed, and the rose export counts are 18 vase types, 12 ROSE evidence instances and 111 allowed-vase entries at contract version 2026-12-12.1. The full suite ran 1595 tests, OK. Two tests in test_rose_vase_ui.py assumed every real evidence row was not a ROSE; a two-line fixture change in setUpClass (2 lines added) forces the copied rows to false, with no change to the checks. Rechecked December 14, 2026: no department module in the Workbench names evidence_type_instances, so the GDD-893 finding still holds and no Export All or pk3 rebuild was needed for this change. The commit was pushed to origin. Accepted December 14, 2026 (GDD-915). Limitations: the GUI was not opened to view the rows; Export All and a pk3 rebuild were not run; the 17 unrelated working-tree entries stay uncommitted; the vase lists are owner-approved design choices, not Unity evidence.

## Acceptance record

Accepted by the owner on December 14, 2026 (GDD-915). The owner replied "yes / approved / go" to the acceptance request, with no conditions. No GUI check of the rows was recorded before acceptance. The evidence was reviewed against items 1 to 7: items 1 and 2 by doda-core commit 6f921cefd38eb26b272a2d1ef514bf46f1a189e6 (12 rows flagged is_rose = true and 111 active rules added, unique pairs, only the 18 Ticket 16 vase IDs); item 3 by the validate command, which passed; item 4 by the regenerated exports (rose_vase_rules.json with 18 vase types, 12 ROSE evidence instances and 111 allowed-vase entries at contract version 2026-12-12.1, and evidence_type_instances.json with isRose true on all 12); item 5 by the full suite, which ran 1,595 tests, OK, with two tests in test_rose_vase_ui.py needing a two-line fixture change because they assumed non-ROSE real data; item 6 by one commit that staged only five files and was pushed to origin; item 7 by the unchanged code and the staleness recheck recorded in GDD-914. Limitations accepted with the ticket: the GUI was not opened to view the rows; Export All and a pk3 rebuild were not run; the vase lists are owner design choices, not Unity evidence; the test fixture change was an assistant choice. Unresolved: ROSE-01 (scene links and runtime placement), ROSE-02 (player-facing handling), Unity reading the export, no vase type for a computer or server, and the later CLI ticket from GDD-910.

## Export status

Proposed text written December 14, 2026 with record GDD-912. Approved and scope locked December 14, 2026 with record GDD-913. Implemented December 14, 2026 in doda-core commit 6f921ce (GDD-914). Accepted December 14, 2026 with records GDD-915 and NA-242.