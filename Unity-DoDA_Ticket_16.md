# Ticket 16 - Author the Initial Vase Types

Date proposed: December 12, 2026
Date approved: December 12, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Not started
Acceptance: Not accepted
Depends on: Ticket 15 (accepted, GDD-902)

## Deliverable

Eighteen vase type rows in doda-core data_authoring/source/vase_types.csv, valid under the Ticket 14 validators, included in generated/data/rose_vase_rules.json, and listed in the Vase Types page and tab delivered by Ticket 15.

## Basis

The owner supplied a candidate list of vase types on December 12, 2026. It was reviewed to remove duplicates (stash_box was listed twice), combine overlapping types, and rename ambiguous names. The owner approved those corrections on December 12, 2026 ("go with your corrections. types that can be combined and renamed should be"), and asked that types that can be combined and renamed be combined and renamed. The table currently has a header and zero rows. Header: vase_type_id,display_name,description,sort_order,active.

## Proposed vase types

| sort_order | vase_type_id | display_name | description |
|---|---|---|---|
| 10 | desk | Desk | A desk or writing table, including its drawers. |
| 20 | table | Table | Any freestanding table, including coffee tables. |
| 30 | bookshelf | Bookshelf | A shelf unit for books and papers. |
| 40 | dresser | Dresser | A chest of drawers, including nightstands and loose drawer units. |
| 50 | cabinet | Cabinet | A cabinet or cupboard with doors. |
| 60 | closet | Closet | A closet or wardrobe. |
| 70 | file_cabinet | File Cabinet | A filing cabinet with drawers for records. |
| 80 | file_box | File Box | A portable box or carton for files and papers. |
| 90 | locker | Locker | A locker, including weapon lockers. |
| 100 | safe | Safe | A safe, including weapon safes. |
| 110 | chest | Chest | A lidded storage container, including trunks, footlockers, lockboxes, stash boxes and weapon boxes. |
| 120 | luggage | Luggage | A suitcase, briefcase, bag or similar carried luggage. |
| 130 | refrigerator | Refrigerator | A refrigerator or freezer. |
| 140 | coffin | Coffin | A coffin or sarcophagus. |
| 150 | body_pockets | Body Pockets | The pockets and carried items of a dead or incapacitated person. |
| 160 | car_trunk | Car Trunk | The trunk or cargo area of a vehicle. |
| 170 | car_glovebox | Car Glovebox | The glove box or interior compartment of a vehicle. |
| 180 | hidden_cache | Hidden Cache | A concealed hiding place that is not a normal container. |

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

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed text exported December 12, 2026 with records GDD-903 and NA-234. Approved and scope locked December 12, 2026 with records GDD-904 and NA-235. No code written.
