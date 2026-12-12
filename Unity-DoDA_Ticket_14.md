# Ticket 14 - Workbench ROSE Flag and Vase Rules

Date proposed: December 12, 2026
Status: APPROVED / SCOPE LOCKED
Date approved: December 12, 2026
Implementation: Complete (commits 1 to 5 done; commit 5 added the contract version)
Acceptance: Accepted December 12, 2026
Depends on: None recorded

## Deliverable

Workbench authoring, validation and export in doda-core for ROSE evidence and the vase types that may hold it, as designed in GDD-886: an is_rose column on evidence_type_instances.csv, a vase types table, a table of allowed vase types for each ROSE evidence type, and an export that Unity can read in a later step.

## Basis

The owner approved the design as a proposal on December 12, 2026 (GDD-886). It is the data shape for the approved change request GDD-877 and answers the question in GDD-872 of how Workbench rules name the allowed vase types for each evidence type. The Workbench holds types and rules only. Individual ROSE-to-vase links, scene positions and prefab IDs stay in the Unity Editor (GDD-870). The Unity vase picker (GDD-879, GDD-885, GDD-887) already checks a vase target against an allowed list but has no data to load.

## Proposed work and acceptance criteria

1. Add an is_rose column to evidence_type_instances.csv, written as lowercase true or false like the existing active column. Every existing row is false. Any other value is a validation error.
2. Add vase_types.csv with vase_type_id, display_name, description, sort_order and active. It starts with no rows.
3. Add evidence_vase_rules.csv with evidence_instance_id, vase_type_id, active and notes, keyed by both IDs.
4. Validation errors: duplicate IDs; a rule whose evidence instance does not exist or is not a ROSE; a rule whose vase type is unknown, or an active rule whose vase type is inactive.
5. Validation warning: an active ROSE evidence instance with no active allowed vase type.
6. An export with vaseTypes, roseEvidence, allowedVaseTypesByEvidence and a contract version, in the style of the existing rules modules.
7. Tests for each validation rule and for the export. The full existing test suite passes after each commit.
8. The existing evidence instance behavior, the editor, the exports and the ZScript catalog are unchanged apart from the new column.

## Explicit exclusions

- Any Unity change, including an evidenceInstanceId field on RoseObject and reading the export.
- Scene placement, prefab IDs and individual ROSE-to-vase links (GDD-870).
- The return penalty, the order rules and several ROSEs in one vase (GDD-860, GDD-861).
- Transfer rules (GDD-876, GDD-889) and any-of objectives (GDD-878, GDD-888).
- Seeding vase types or ROSE evidence rows. The owner supplies those.

## Decisions (locked December 12, 2026)

The owner approved the ticket and accepted the five recommended decisions on December 12, 2026.

- Module: the is_rose column change goes in the existing evidence instance rules module. The vase types table, the evidence vase rules table, their validation and the export go in a new module in doda-core, following the one-module-per-rules-slice pattern of the network and authored mission rules.
- GUI editors: not in this ticket. The two new tables are edited as CSV for now, and editors are a separate later ticket.
- Export: its own JSON file, not a section of an existing export.
- Staleness: resolved on December 12, 2026 (GDD-893). The department freshness check hashes only the files in the exporter table list, and evidence_type_instances.csv does not appear by name in the department exporter, so the new column does not make the department export stale and needs no Export All or pk3 rebuild. The evidence rules export (generated/data/evidence_type_instances.json) is separate and is regenerated through the rules exports. The first step of commit 1 confirms the table list directly.
- Branch: feature/workbench-data-bridge.

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Staleness check recorded December 12, 2026 in GDD-893. Commit 1 of 4 done December 12, 2026 in doda-core, commit c6182d725cc6ab1124ca58e7de5abddc8761907b on feature/workbench-data-bridge (GDD-894): the is_rose column was added to evidence_type_instances.csv just before active, with validation that accepts only true or false (case-insensitive), the isRose field in the evidence export, the registry field, and tests. Every existing row is false. The full suite ran 1,542 tests before and 1,544 after, all passing. Commit 2 of 4 done December 12, 2026, doda-core commit ddd584a388e915dbdb76cc575a05339abc9755e3 (GDD-895): vase_types.csv (header only), its validation in the new module doda_rose_vase_rules.py, wiring into the Workbench and headless validation, and tests; the suite went from 1,544 to 1,554 tests. Commit 3 of 4 done the same day, doda-core commit 376504e1bc05bb8f20e9002f0f5261a38f80aa03 (GDD-895): evidence_vase_rules.csv (header only), its errors and the no-active-allowed-vase-type warning, and tests; the suite went from 1,554 to 1,567 tests. All runs passed. Commit 4 of 4 done the same day, doda-core commit eb83fc755e3d68089cd451623cf109b63fbaa015 (GDD-896): the export to the separate file generated/data/rose_vase_rules.json (schema doda.rose_vase_rules), its wiring as a gated entry in the rules exports, the export command of doda_rose_vase_rules.py, and 9 new tests; the suite went from 1,567 to 1,576 tests, all passing. The export of the real data holds 0 vase types, 0 ROSE evidence instances and 0 rules, because no vase types or rules are authored yet. A fifth commit, doda-core commit bcccd828741d6bd69b546f742a839fa2eb332a8f (GDD-897), added the contractVersion field to the export, 2026-12-12.1, which item 6 requires and commit 4 had omitted; the export test now checks it, the real export was regenerated, and the suite stayed at 1,576 tests, all passing. Acceptance is not done.

## Acceptance record

Accepted by the owner on December 12, 2026 (GDD-898). The owner replied "yes / approved / go" to the acceptance request, with no conditions. The evidence was reviewed against items 1 to 8: items 1 to 5 by commits 1 to 3, item 6 by commits 4 and 5, item 7 by the tests added in each commit and a full suite that passed after every commit (1,542 tests before the work and 1,576 after), and item 8 by the commits changing no ZScript catalog, editor or other export code beyond the new column and the added module wiring. Limitations accepted with the ticket: the Workbench GUI was not opened and Export All was not run; the new tables are empty so exported rows exist only in unit tests; the is_rose parser, the column position, the rule that an inactive vase type is an error only for an active rule, and the contract version value 2026-12-12.1 were assistant choices; the full suite ran once after the final edits and only the focused export tests ran before the last commit. Unresolved: ROSE-01 (scene links and runtime placement, selection and pickup of vases) and ROSE-02 (player-facing handling of an active ROSE evidence instance with no allowed vase type; validation currently warns). Unity changes and GUI editors for the new tables remain separate later work.

## Export status

Proposed text exported December 12, 2026 with records GDD-890 and NA-230. Approved and scope locked December 12, 2026 with records GDD-891 and NA-231. No code written.
