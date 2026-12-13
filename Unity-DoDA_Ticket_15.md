# Ticket 15 - Workbench Editors for Vase Types and Evidence Vase Rules

Date proposed: December 12, 2026
Status: APPROVED / SCOPE LOCKED
Date approved: December 12, 2026
Implementation: Complete (one commit; the planned tabs commit was merged into it)
Acceptance: Accepted December 12, 2026
Depends on: Ticket 14 (accepted, GDD-898)

## Deliverable

Workbench pages and editor tabs in doda-core for vase_types.csv and evidence_vase_rules.csv, so the owner can author vase types and the allowed vase types for each ROSE evidence instance in the GUI instead of editing CSV by hand.

## Basis

Ticket 14 (accepted, GDD-898) delivered the two tables, their validation and the export, and deferred GUI editors to a later ticket. The is_rose field already appears in the evidence instance editor registry from Ticket 14 commit 1. The two tables are empty, and the owner supplies the rows.

## Proposed work and acceptance criteria

1. Register two pages and their table definitions in doda_page_registry.py, with columns matching the CSV headers. sort_order is an integer and active a boolean. notes is multiline text.
2. Install two editor tabs through the existing network editor mechanism, following the pattern of the other rules tables.
3. Make edit-time validation use the Ticket 14 validators on the candidate rows. A bad ID, duplicate, unknown evidence instance, non-ROSE evidence or inactive vase type blocks the save with the same error text as the command line.
4. Check how saving a row relates to export staleness. The first step of the work is a read-only check of whether the freshness check covers the two new CSVs, and how the GUI regenerates generated/data/rose_vase_rules.json. Any change this needs is limited to that registration.
5. Tests: registry consistency, pages and columns, and that validation blocks each bad-row case. Tests must work with empty tables, because existing wiring tests that assume real rows would otherwise fail.
6. The full existing test suite passes after each commit. Existing editors, exports and the ZScript catalog are unchanged.

## Explicit exclusions

- Any Unity change, including reading the export.
- Seeding vase types, rules or ROSE evidence rows. The owner supplies them.
- Changes to the export format, the validation rules, or ROSE-02.
- Dropdown or picker widgets, unless the existing editors already provide them.

## Decisions (locked December 12, 2026)

The owner approved the ticket and accepted the five recommended decisions on December 12, 2026.

- Inspect first: begin with a read-only check of the editor mechanics and the staleness question (item 4), as in Ticket 14.
- Page group: put both pages in the same group as the Evidence Type Instances page, so authoring stays together.
- ID fields: use plain text IDs validated on save, like the other editors, not new reference widgets.
- Edit-time validation: reuse the Ticket 14 validators on candidate rows. No second copy of the rules.
- Branch: feature/workbench-data-bridge.

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Read-only inspection done December 12, 2026 (GDD-901): the freshness check covers only the department export and the ZScript catalog, so no freshness registration is needed; Export All and the rules export already regenerate generated/data/rose_vase_rules.json through doda_headless.export_rules; validate_candidate copies every registered table, so registering the two tables lets one added call give cross-table edit-time validation. Implementation done the same day in one doda-core commit, 5685e8fe00286703c185ffd22be59a95dfad45db (GDD-901), on feature/workbench-data-bridge: the Vase Types and Evidence Vase Rules pages and tables in the Content group, the check_registry additions, the validate_candidate call, the two editor tabs after the Evidence Type Instances tab, and 19 new tests; the suite went from 1,576 to 1,595 tests, all passing. The planned second commit for the tabs was merged into this one because the existing test_editor_coverage requires every registry table to have an editor. Accepted December 12, 2026 (GDD-902).

## Acceptance record

Accepted by the owner on December 12, 2026 (GDD-902). The owner replied "yes / approved / go" to the acceptance request, with no conditions. The evidence was reviewed against items 1 to 6: items 1 and 2 by the registry pages and tables and the two editor tabs in doda-core commit 5685e8fe00286703c185ffd22be59a95dfad45db; item 3 by the validate_candidate call to the Ticket 14 validators and tests of each blocking case, including the cross-table cases; item 4 by the read-only inspection recorded in GDD-901; item 5 by 19 new tests that work with empty tables; and item 6 by a full suite that passed at 1,595 tests (1,576 before) and a commit that touches only the registry, the editor and the new test file. Limitations accepted with the ticket: the GUI was not opened, and the checks are source-based or run through validate_candidate, so an actual editor save was not exercised; the tables are empty, so the editors have not been used on real rows; the planned two commits became one because the existing editor coverage test requires every registry table to have a tab; the suite counts were computed by the script. Unity changes and the owner supplying vase type and ROSE evidence rows remain separate later work.

## Export status

Proposed text exported December 12, 2026 with records GDD-899 and NA-232. Approved and scope locked December 12, 2026 with records GDD-900 and NA-233. No code written.
