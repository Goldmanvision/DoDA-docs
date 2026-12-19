# Ticket 29 - Item Weight and ROSE Items

Date proposed: December 19, 2026
Date approved: December 19, 2026 (GDD-1019)
Status: ACCEPTED (December 19, 2026): built, 254 EditMode tests passed and the manual tests passed (GDD-1025); committed locally, not pushed
Depends on: Ticket 24 (the item schema and export), Ticket 25 and Ticket 26 (the inventory and its screen) and Ticket 27 (world items)

## Deliverable

Items and ROSE types carry a weight in kilograms. The weight and footprint flow from the Workbench through the export into Unity. A dropped world item uses its weight as its physics mass, and the inventory screen shows the carried weight as information only, with no limit.

## Basis

- A ROSE takes inventory room and has weight (GDD-1015, answering part of GDD-858).
- One weight value on each object drives both storage use and physics (GDD-848). Weight never limits carrying (GDD-946, GDD-1015).
- Placeholder weights in kilograms are accepted in GDD-868: 3.5-inch floppy 0.02, CD-R 0.015, 3.5-inch hard drive 0.7, paper sheet 0.005, photo print 0.005, paper file box 2, van 1800.
- Each ROSE evidence type references a row in the items table for its footprint and weight (GDD-1015).
- The items table is data_authoring/source/items.csv in doda-core; it has no weight column today, and Unity has no item weight field (GDD-1017).

## Proposed work and acceptance criteria

1. Read-only inspection of the Workbench item schema, rules and export, the evidence type and ROSE flag rules from Tickets 14 and 17, the Unity item data classes, and the inventory screen. Done when the findings are in the register.
2. Workbench: a weight column in kilograms on items, validated as not negative, with the export contract version raised and the export regenerated. The existing five items get placeholder weights.
3. ROSE link: each ROSE evidence type references an active item row. The Workbench checks the reference.
4. Unity: the item data and the loader read the weight, the copy script brings the new export in, and EditMode tests cover it.
5. World items use the item weight as their physics mass. The inventory screen shows the total carried weight, with no limit.
6. Test items for the ROSEs in the scene: a hard drive and a log binder with the placeholder footprints in Ticket 30 and placeholder weights.
7. The full Unity EditMode suite and the Workbench tests pass. Done when the owner reports a manual check of the carried weight label and a dropped item.

## Explicit exclusions

- Any carrying limit based on weight.
- HQ storage capacity, the Support and Funding reward and the TOST transfer rules.
- The Workbench editor page for items (deferred from Ticket 24).
- Final item values.

## Decisions already recorded

- ROSE room and weight, the item row link and no weight limit (GDD-1015).
- Placeholder weights (GDD-868).
- The scope of this ticket was approved by the owner as written (GDD-1019).
- The footprints of the two current ROSE types are 2 by 3 cells for the hard drive and 3 by 4 cells for the log binder (GDD-1019).

## Open questions

- The log binder weight, and the final footprint values (GDD-949, GDD-1018).
- The name of the ROSE link column, decided in the inspection.
- Whether the weight is shown in the inventory screen per item as well as in total.

## Inspection findings (December 19, 2026)

Findings are in GDD-1021: the items table and its export have no weight, all 12 evidence types are ROSEs while only two item shapes exist, and the ROSE and vase rules and the item catalog are separate contracts. The decisions this ticket still needs are in GDD-1022, mainly the direction of the ROSE to item link.

## Approved design decisions (December 19, 2026)

Recorded in GDD-1023, which resolves GDD-1022.

- The ROSE link is an optional rose_evidence_id column on items.csv; the evidence file and the ROSE and vase contract do not change.
- A ROSE evidence type with no item row is a warning, not an error.
- Weight is a weight_kg column exported as weightKg; the item catalog contract moves to 2026-12-19.1.
- Two placeholder ROSE items are added: a hard drive (2 by 3 cells, 0.7 kg) and a signed typed document binder (3 by 4 cells, 1.5 kg, undecided).
- The five existing items get placeholder weights; all new weights are tuning placeholders.

## Implementation result (December 19, 2026)

Recorded in GDD-1024. Local commits only; nothing is pushed.

- doda-core commit 55c67a8: weight_kg and rose_evidence_id on items, two placeholder ROSE items, item catalog contract 2026-12-19.1, 8 new Workbench tests.
- Unity-DoDA commit d82eb69: WeightKg and RoseEvidenceId on item data, dropped item mass from weight, Loadout.TotalWeightKg and the carried-weight label.
- Owner checks passed in the editor: compile, EditMode tests, label and dropped stack mass.
- Limits: placeholder weights, ten ROSE types without an item, no carry limit.
