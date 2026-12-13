# Ticket 15 - Workbench Editors for Vase Types and Evidence Vase Rules

Date proposed: December 12, 2026
Status: APPROVED / SCOPE LOCKED
Date approved: December 12, 2026
Implementation: Not started
Acceptance: Not accepted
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

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed text exported December 12, 2026 with records GDD-899 and NA-232. Approved and scope locked December 12, 2026 with records GDD-900 and NA-233. No code written.
