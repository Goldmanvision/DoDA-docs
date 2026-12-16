# Ticket 21 - Multi-Object Editing and Searchable Pickers for the ROSE and Vase Inspectors

Date proposed: December 15, 2026
Date approved: December 15, 2026
Status: ACCEPTED
Implementation: Done: code committed and pushed as Unity-DoDA cb8056e (GDD-940); 61 of 61 EditMode tests passed; item 8 manual check reported passed by the owner.
Acceptance: Accepted December 16, 2026 (GDD-944)
Depends on: Ticket 20 (accepted December 16, 2026, GDD-939)

## Deliverable

A Unity-DoDA change that lets the owner select several ROSE objects, or several vase objects, and set their shared fields in one edit, and that replaces the plain vase type and evidence pickers with pickers that have a search field.

## Basis

GDD-870 puts scene placement and individual ROSE-to-vase links in the Unity Editor. Ticket 20 added the evidenceInstanceId field and dropdown to RoseObject and passes the Workbench export's allowed list to the validator (GDD-932). On December 15, 2026 the owner asked to select multiple ROSEs at a time and set their vase and vase type, said the vase type dropdown needs a search field because it will have many entries, and confirmed that multi-selected objects must be editable (GDD-929). The export lists 18 active vase types, so a plain dropdown is long.

## Proposed work and acceptance criteria

1. Precondition: Ticket 20 is committed as one Unity commit and its item 8 manual check is reported, so this ticket builds on a recorded state.
2. RoseObjectEditor supports multi-object editing. With several ROSEs selected, the vase link and the evidence ID are editable together through SerializedProperty. Differing values show as mixed, one edit applies to every selected ROSE, and the change is one undo step.
3. The vase object Inspector supports multi-object editing of the vase type in the same way. The vase object's script, field name and editor are read-only inspected first and fixed at implementation; no existing serialized field name changes.
4. The vase type picker and the evidence picker become searchable dropdowns (the Unity AdvancedDropdown, whose search field is confirmed in the Editor at implementation). The vase type list comes from the active vaseTypes in the Workbench export copy, shown by display name with the ID, in export sort order. When the rules are not loaded, each falls back to a plain text field.
5. With several ROSEs selected, validation is evaluated per ROSE and the Inspector reports issue counts across the selection (for example, how many of the selected ROSEs show VaseTypeNotAllowed). Single selection behaves as in Ticket 20.
6. A vase object with a blank vaseTypeId is reported with its own RoseVaseIssues flag (next free value 32) and a message, No vase type is set, instead of the VaseTypeNotAllowed message that Ticket 20 shows for it. Existing flags, values and messages stay unchanged. This item amends the locked scope with the owner approval of December 15, 2026 (GDD-934).
7. New EditMode tests cover the pure logic: building picker items from the export, the search filter, the mixed-value resolution across a selection, and the blank vase type flag and message. The existing 35 tests keep passing.
8. Manual check in TestRoom with the owner's fixtures (VASE_A table, VASE_B desk, ROSE_A hard drives, ROSE_B document binders): select several ROSE_A objects, set vase and evidence in one edit, confirm mixed-value display and a single undo, and search the vase type picker.
9. One Unity commit stages only the named scripts, their .meta files and the tests. The unrelated working-tree entries stay unstaged. No doda-core file, export or Workbench change.

## Explicit exclusions

- Any change to the evidence-to-vase-type compatibility rules, their contract or the Workbench (open question GDD-930).
- Runtime placement, selection and pickup of vases, the F key interaction, inventory and the two vase states (rest of ROSE-01).
- ROSE-02, the return penalty, wrong-order rules and several ROSEs in one vase.
- New vase types or evidence instances.
- Setting the vase type of a linked vase from the ROSE Inspector (see open questions).

## Decisions (owner replies, December 15, 2026)

- VASE_A is a table (VASE_TABLE), VASE_B is a desk with a bookshelf on it (VASE_DESK), ROSE_A items are hard drives (EVI_HARD_DRIVE_CONTRABAND), ROSE_B items are document binders (EVI_SIGNED_TYPED_DOCUMENT) (GDD-929).
- Multi-selected objects must be editable.
- The vase type dropdown needs a search field.
- The owner approved this ticket and locked its scope on December 15, 2026 (GDD-931, NA-254).
- On December 15, 2026 the owner approved adding the No vase type is set flag and message to the scope (item 6) after a read-only inspection showed that a blank vaseTypeId currently produces the VaseTypeNotAllowed message (GDD-933, GDD-934, NA-255).

## Open questions

- Compatibility rules: the owner believes all vase types should conceivably hold all ROSE types and is unsure whether the rules should stay, change or be removed. Under the current export VASE_TABLE is allowed for no evidence type and hard drives are not allowed on a table or bookshelf. Not decided (GDD-930).
- The owner asked to set the VASE and VASE_TYPE for several selected ROSEs. The approved scope sets the vase link and evidence ID from the ROSE Inspector and the vase type from the vase object Inspector. Whether the ROSE Inspector should also change the vase type of the linked vase is not decided.
- VaseObject has one serialized string field, vaseTypeId (read-only inspection of December 15, 2026, GDD-933); whether the vase object has a custom editor is not yet confirmed.
- Whether the AdvancedDropdown search field is enough, or a different picker is needed, is confirmed at implementation.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed and approved text written December 15, 2026 with records GDD-931 and NA-254. Scope amended December 15, 2026 with records GDD-934 and NA-255 (item 6 added). Not implemented.

## Update December 16, 2026: implementation (GDD-940, GDD-941)

- The code was committed and pushed as Unity-DoDA `cb8056e`: multi-object editing for the ROSE and vase Inspectors, searchable pickers, and the `NoVaseType` flag (32) with the message No vase type is set. 61 of 61 EditMode tests passed (35 existing, 26 new) and the owner reported the TestRoom manual check successful.
- Resolved at implementation: `VaseObject` had no custom editor, so `VaseObjectEditor` is new. The pickers use a custom popup with a search field (`SearchablePickerPopup`) instead of the Unity AdvancedDropdown, because its search could not be confirmed outside the Editor.
- Still undecided: whether the ROSE Inspector should set the vase type of a linked vase, and the compatibility rules question (GDD-930).
- Ticket 21 is not accepted. Acceptance needs an owner decision.

## Update December 16, 2026: TestRoom scene commit (GDD-942, GDD-943)

- The TestRoom.unity change that remained after the manual check was committed as Unity-DoDA `dfb88d0` (scene file only) and pushed to `origin/main`. The owner chose to commit it and designated it the new TestRoom.
- Compared with `cb8056e` the scene removes `Wall_East`, `Wall_North` and `Wall_West`, adds `Car_02` and `Car_03` prefab instances, enlarges the Floor with a different material, and moves props, landmarks and the camera field of view.
- The six ROSE components and two vase components keep their evidence IDs, vase types and links. The scene change is not part of the Ticket 21 scope and does not change its status.
- The scene references model and material assets stored outside git (GDD-937), so a clone without them shows missing meshes and materials on the cosmetic objects.
- Workflow decision (GDD-943): the owner tests textures and models in the new TestRoom while script work continues. Script commits stage named paths only, and scene commits happen only when the owner asks.

## Update December 16, 2026: acceptance (GDD-944)

- The owner accepted Ticket 21 on December 16, 2026. This replaces the earlier line in the implementation update that Ticket 21 was not accepted.
- Accepted scope: multi-object editing for the ROSE and vase Inspectors, searchable evidence and vase type pickers, and the `NoVaseType` flag (32) with the message No vase type is set, committed and pushed as Unity-DoDA `cb8056e`. 61 of 61 EditMode tests passed.
- Not decided by this acceptance: whether the ROSE Inspector should set the vase type of a linked vase, and the compatibility rules question (GDD-930). ROSE-02 and later work remain open.
- The TestRoom scene commit `dfb88d0` (GDD-942) is separate and is not part of the Ticket 21 scope.