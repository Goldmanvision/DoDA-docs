# Ticket 16 - Author the Initial Vase Types

Date proposed: December 12, 2026
Date approved: December 12, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Complete (one commit)
Acceptance: Accepted December 12, 2026
Depends on: Ticket 15 (accepted, GDD-902)

## Deliverable

Eighteen vase type rows in doda-core data_authoring/source/vase_types.csv, valid under the Ticket 14 validators, included in generated/data/rose_vase_rules.json, and listed in the Vase Types page and tab delivered by Ticket 15.

## Basis

The owner supplied a candidate list of vase types on December 12, 2026. It was reviewed to remove duplicates (stash_box was listed twice), combine overlapping types, and rename ambiguous names. The owner approved those corrections on December 12, 2026 ("go with your corrections. types that can be combined and renamed should be"), and asked that types that can be combined and renamed be combined and renamed. The table currently has a header and zero rows. Header: vase_type_id,display_name,description,sort_order,active.

## Proposed vase types

| sort_order | vase_type_id | display_name | description |
|---|---|---|---|
| 10 | VASE_DESK | Desk | A desk or writing table, including its drawers. |
| 20 | VASE_TABLE | Table | Any freestanding table, including coffee tables. |
| 30 | VASE_BOOKSHELF | Bookshelf | A shelf unit for books and papers. |
| 40 | VASE_DRESSER | Dresser | A chest of drawers, including nightstands and loose drawer units. |
| 50 | VASE_CABINET | Cabinet | A cabinet or cupboard with doors. |
| 60 | VASE_CLOSET | Closet | A closet or wardrobe. |
| 70 | VASE_FILE_CABINET | File Cabinet | A filing cabinet with drawers for records. |
| 80 | VASE_FILE_BOX | File Box | A portable box or carton for files and papers. |
| 90 | VASE_LOCKER | Locker | A locker, including weapon lockers. |
| 100 | VASE_SAFE | Safe | A safe, including weapon safes. |
| 110 | VASE_CHEST | Chest | A lidded storage container, including trunks, footlockers, lockboxes, stash boxes and weapon boxes. |
| 120 | VASE_LUGGAGE | Luggage | A suitcase, briefcase, bag or similar carried luggage. |
| 130 | VASE_REFRIGERATOR | Refrigerator | A refrigerator or freezer. |
| 140 | VASE_COFFIN | Coffin | A coffin or sarcophagus. |
| 150 | VASE_BODY_POCKETS | Body Pockets | The pockets and carried items of a dead or incapacitated person. |
| 160 | VASE_CAR_TRUNK | Car Trunk | The trunk or cargo area of a vehicle. |
| 170 | VASE_CAR_GLOVEBOX | Car Glovebox | The glove box or interior compartment of a vehicle. |
| 180 | VASE_HIDDEN_CACHE | Hidden Cache | A concealed hiding place that is not a normal container. |

All rows are active (true).

## Renames and merges from the owner list

- drawer, nightstand became dresser (a drawer is part of other furniture; ambiguous).
- coffee_table became table.
- gun_locker became locker; gun_safe became safe (what a container holds is not part of its type; the evidence rules can express it).
- storage_trunk, footlocker, locked_box, gun_box, stash_box (listed twice) became chest (locking is a property, and storage_trunk was easily confused with car_trunk).
- sarcophagus became coffin.
- npc_inventory became body_pockets ("inventory" is a UI term).
- hidden_stash became hidden_cache.
- file_cabinet, file_box, luggage, car_trunk and car_glovebox are unchanged.

## ID amendment (December 12, 2026)

The read-only inspection found that the Ticket 14 validator requires every vase_type_id to match [A-Z][A-Z0-9_]* (uppercase letters, digits and underscores, starting with a letter), so the lowercase IDs first proposed in this ticket would all be rejected. Changing the validator is excluded from this ticket. The owner approved replacing the IDs with uppercase IDs that carry a VASE_ prefix on December 12, 2026. Display names, descriptions and sort orders are unchanged. The lowercase names in the renames and merges section below are the owner-list names; each maps to the VASE_ ID with the same name in the table above (for example, desk to VASE_DESK).

## Proposed work and acceptance criteria

1. Read-only inspection first: the ID rules in the Ticket 14 validators, and whether any existing test assumes vase_types.csv is empty.
2. Write the 18 rows exactly as listed above to vase_types.csv.
3. Every row passes the Ticket 14 validators. If a validator rejects any ID, stop and report; do not rename.
4. The rules export regenerates and the generated JSON contains the 18 vase types; the contract version is unchanged.
5. The Workbench registry loads the 18 rows (checked in code or tests; the GUI is not required to be opened, and any limitation is recorded).
6. The full existing test suite passes. Any test that fails because the table is no longer empty is reported to the owner before it is changed.
7. One doda-core commit on feature/workbench-data-bridge, and docs records.

## Explicit exclusions

- Evidence vase rules and ROSE flags on evidence instances.
- Any Unity change.
- Changes to validators, the export format, ROSE-01 or ROSE-02.
- The recommended additions (computer, shelf, trash_bin, toolbox, mailbox, bed, altar, display_case), which the owner has not approved.

## Decisions (locked December 12, 2026)

The owner approved the ticket and accepted the four recommended decisions on December 12, 2026.

- Inspect first: read-only check of the validators and test assumptions, as in Tickets 14 and 15.
- Authoring method: a script writes the CSV rows (reproducible), not typing in the GUI. The owner may edit names and descriptions later in the Vase Types tab.
- ID problems: if a validator rejects an ID, stop and report instead of renaming.
- Branch: feature/workbench-data-bridge.

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Read-only inspection done December 12, 2026 (GDD-905): the Ticket 14 validator requires vase_type_id to match [A-Z][A-Z0-9_]*, so the IDs were amended to uppercase VASE_ IDs with the owner approval of the same day. No existing test depended on the table being empty. Implementation done the same day in one doda-core commit, 0b02f24d9e8853514eb79532d0ac8cacf2d16133 (GDD-906), on feature/workbench-data-bridge: the 18 rows were written to data_authoring/source/vase_types.csv exactly as listed in this ticket, with active true, and generated/data/rose_vase_rules.json was regenerated. The Ticket 14 validators loaded 18 vase types with 0 errors and 0 warnings. The export contains 18 vaseTypes and the contract version is unchanged at 2026-12-12.1. The full suite ran 1,595 tests (the same count as before; no tests were added) and passed. Evidence vase rules, ROSE flags, validators, the export format and Unity were not changed, and the 17 unrelated doda-core entries were not touched. Limitations: the GUI was not opened, so the rows have not been viewed in the Vase Types tab; the regenerated JSON differs from the earlier file in 2 lines beyond the added vase types, which were not inspected; the test output includes a printed line "RESULT: FAIL (catalog stale or missing)" that was not examined, although the suite reported success. Accepted December 12, 2026 (GDD-907).

## Acceptance record

Accepted by the owner on December 12, 2026 (GDD-907). The owner replied "yes / approved / go" to the acceptance request, with no conditions. The evidence was reviewed against the numbered items: the inspection that found the uppercase ID rule (GDD-905); 18 rows in vase_types.csv exactly as listed in this ticket, from VASE_DESK to VASE_HIDDEN_CACHE; the Ticket 14 validators loading 18 vase types with 0 errors and 0 warnings; the regenerated export with 18 vase types and contract version 2026-12-12.1 unchanged; and a full suite that ran 1,595 tests (the same count as before) and passed, in one doda-core commit, 0b02f24d9e8853514eb79532d0ac8cacf2d16133. Limitations accepted with the ticket: the GUI was not opened, so the rows have not been viewed in the Vase Types tab; two lines of the regenerated JSON beyond the added vase types were not inspected; a printed test line "RESULT: FAIL (catalog stale or missing)" was not examined although the suite passed. Evidence vase rules, ROSE flags on evidence instances, Unity reading the export, ROSE-01 and ROSE-02 remain separate later work.

## Export status

Proposed text exported December 12, 2026 with records GDD-903 and NA-234. Approved and scope locked December 12, 2026 with records GDD-904 and NA-235. Vase type IDs amended December 12, 2026 with records GDD-905 and NA-236. Implementation recorded December 12, 2026 with records GDD-906 and NA-237. Accepted December 12, 2026 with records GDD-907 and NA-238.

## Post-acceptance GUI check

Observed December 12, 2026, 11:55 PM EST (GDD-908). In the DoDA Content Workbench v0.13.0 the Vase Types tab lists 18 rows, VASE_DESK (sort 10) through the Hidden Cache row (sort 180), all active, sort order rising by 10, every ID with the uppercase VASE_ prefix. Five ID cells (File Cabinet, Refrigerator, Body Pockets, Car Glovebox, Hidden Cache) were truncated by the column width, so those full IDs were not read in the GUI. After Refresh and Validate All (23:54 to 23:55), the GUI validation loaded vase_types: 18 and evidence_vase_rules: 0 and finished with zero errors and 25 warnings, all in task_templates and task_template_flows; the network rules check passed with 0 errors and 17 warnings, none about vase types. No row was selected, so no description field was viewed. The printed "RESULT: FAIL (catalog stale or missing)" test line and the two unexamined JSON lines remain unexplained. This observation does not change the acceptance of Ticket 16.

## Post-acceptance findings

Recorded December 13, 2026 (GDD-909) for the open items of Ticket 16. (1) The printed line "RESULT: FAIL (catalog stale or missing)" comes from the ZScript catalog generator's --check mode, whose source was seen in a saved copy (schema_inputs.txt). The same sequence (RESULT: PASS, RESULT: PASS (catalog current), RESULT: PASS, then the FAIL line, then a suite exit code of 0) appears in the saved test logs under generated/_tests_tmp from October 13, 2026 onward (40 logs contain the FAIL line), so it predates Ticket 16. The test that triggers the FAIL case was not read, so calling it a deliberate negative case is an inference. (2) The two removed lines in the Ticket 16 diff of generated/data/rose_vase_rules.json were the generatedAtUtc timestamp and the empty "vaseTypes": [] line. The 129 added lines are the new timestamp, the opening of the array, 18 objects of 7 lines each and the closing bracket; the header, contractVersion 2026-12-12.1 and rules block are unchanged. (3) After Refresh and Validate All in the Workbench, the owner reported the Project Status panel as: Validation PASS, 0 errors, 25 warnings, report time 2026-12-13 04:55:27 UTC; export built 2026-12-10 11:45:04; Department export CURRENT and Catalog vs JSON CURRENT. The 25 warnings are all in task_templates and task_template_flows. (4) doda-core has 17 working-tree entries: the validation report generated/reports/content_validation_report.json, modified by the GUI validation and left uncommitted, and 16 untracked MAPS autosave and backup files. Not confirmed: whether vase_types.csv is an input to the department export. Acceptance of Ticket 16 is unchanged.
