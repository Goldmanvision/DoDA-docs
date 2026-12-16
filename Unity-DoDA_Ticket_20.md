# Ticket 20 - Wire the Unity ROSE Inspector to the Workbench Rules Export

Date proposed: December 15, 2026
Date approved: December 15, 2026
Status: ACCEPTED
Implementation: Done: code committed and pushed as Unity-DoDA 750d453 (GDD-932, GDD-935); item 8 manual check reported passed by the owner; TestRoom scene committed and pushed as e493940 with the ignore rule 6a9097b (GDD-937, GDD-938).
Acceptance: Accepted December 16, 2026 (GDD-939)
Depends on: Ticket 14 (accepted, GDD-898), Ticket 15 (accepted, GDD-902), Ticket 16 (accepted, GDD-907), Ticket 17 (accepted, GDD-915)

## Deliverable

A Unity-DoDA change that adds an evidenceInstanceId dropdown to RoseObject and makes the existing Pick vase Inspector check each ROSE-to-vase link against the Workbench export generated/data/rose_vase_rules.json, using a copy of that file inside the Unity project. This is the authoring-time part of ROSE-01 only.

## Basis

GDD-896 defines ROSE-01 as scene links and runtime placement, selection and pickup of vases, and GDD-870 puts scene placement and individual ROSE-to-vase links in the Unity Editor, not the Workbench. GDD-886 planned an evidenceInstanceId field on RoseObject as a later separate Unity code step. Tickets 14 to 17 delivered the Workbench side: 18 vase types, 12 ROSE evidence instances and 111 allowed-vase rules, exported at contract version 2026-12-12.1.

Read-only inspections on December 15, 2026 (i214, i215, i217, i219) found the Unity side at Unity-DoDA main, commit 04bffa6 (December 12, 2026). RoseObject has one serialized field, targetVase, and no evidence field. RoseObjectEditor has the Pick vase control and calls RoseVaseValidator.Validate with a null rules argument, so the editor always shows that Workbench rules are not loaded. RoseVaseValidator already treats null as rules not loaded and an empty collection as no vase type allowed. VaseObject has a vaseTypeId string, blank on the test vases (GDD-892). The export holds allowedVaseTypesByEvidence as an object keyed by evidence ID with a sorted list of vase type IDs, and a flat evidenceVaseRules array whose rows have evidenceInstanceId, vaseTypeId, active and notes. The export rules block reports sceneLinksImplemented and runtimePickupImplemented as false.

## Proposed work and acceptance criteria

1. Precondition: the modified Assets/Scenes/TestRoom.unity, which should hold the GDD-892 vase fixtures, is committed alone in its own Unity commit after the owner confirms that the scene change is those fixtures.
2. Add a copy of generated/data/rose_vase_rules.json under Assets/DoDA/Data/ (folder name to be fixed at implementation), byte-identical to the doda-core file at contract version 2026-12-12.1.
3. Add a serialized string field evidenceInstanceId to RoseObject (default empty) with a read-only property. The existing targetVase field and its serialized name stay unchanged, so existing scene links survive.
4. Add a loader that reads the copy and returns, per evidence ID, the allowed vase type IDs from allowedVaseTypesByEvidence. A missing, unreadable or invalid file, or a contract version other than 2026-12-12.1, leaves the rules as not loaded (null) and shows a message; it never fails silently.
5. RoseObjectEditor shows evidenceInstanceId as a dropdown filled from the active ROSE evidence IDs in the export, and falls back to a plain text field when the rules are not loaded. It passes the allowed list for the chosen evidence to RoseVaseValidator.Validate instead of null.
6. A blank evidence ID is reported with a new RoseVaseIssues flag and message (No evidence type is set). Existing flags, their values and messages stay unchanged.
7. New EditMode tests cover the loader (valid file, missing file, bad JSON, wrong contract version, evidence with no entry), the new field name and default, the blank-evidence flag, and an allowed and a disallowed vase type for one evidence ID. The 19 existing EditMode tests still pass. The owner runs the tests in Unity and supplies the result file.
8. Manual check in TestRoom: with an evidence ID and a vase type ID set on one ROSE and its vase, the Inspector shows no vase-type warning for an allowed pair and VaseTypeNotAllowed for a disallowed pair. The result is recorded, and any scene edits made for the check are committed separately from the code.
9. One Unity commit stages only the named scripts, their .meta files, the tests and the rules copy. The remaining unrelated working-tree entries stay unstaged. No doda-core file, export or Workbench code changes.

## Explicit exclusions

- Runtime placement, selection and pickup of vases, the F key interaction, inventory and the two vase states (the rest of ROSE-01, blocked on the open interaction design in GDD-863 and GDD-864).
- ROSE-02, the return penalty, wrong-order rules and several ROSEs in one vase (GDD-860, GDD-861, GDD-864).
- New vase types, new evidence instances and any doda-core or Workbench change.
- Changing sceneLinksImplemented or runtimePickupImplemented in the export, which describe runtime behavior.
- The Workbench move into Unity-DoDA (a separate ticket, GDD-926) and the CLI gaps from GDD-910.

## Decisions (owner replies, December 15, 2026)

- All recommendations approved: the scope is the authoring-time part of ROSE-01 only, with runtime pickup staying open; Unity reads a copy of the export under Assets/DoDA/Data/ with a contract version check.
- Evidence input is a dropdown filled from the export.
- A plain text fallback when the export is missing, so the rules-not-loaded message keeps working (an assistant addition, approved with the ticket).
- The owner approved the ticket and locked its scope on December 15, 2026 (GDD-927).
- Parsing method decided at implementation (December 15, 2026): the loader reads the flat vaseTypes, roseEvidence and evidenceVaseRules arrays with UnityEngine.JsonUtility and rebuilds the allowed lists, instead of using Newtonsoft; it matched allowedVaseTypesByEvidence for all 12 active evidence IDs (111 pairs, 0 mismatches) (GDD-932).

## Open questions

- Parsing method: allowedVaseTypesByEvidence is an object keyed by evidence ID. The Unity lock file lists com.unity.nuget.newtonsoft-json 3.2.1 but manifest.json does not list it directly, and the assembly reference was not checked. The method is chosen and recorded at implementation; the flat evidenceVaseRules rows are an alternative that would need the loader to repeat the active-flag rules.
- How the copy is refreshed after the Workbench regenerates the export (manual copy or a small script) is not decided.
- Item 1 was completed on December 15, 2026: the TestRoom scene diff was read (i222, i223) and held more than the GDD-892 fixtures (green physics ball props, Landmark_ball_green_giant in place of Landmark_Green, and two package-sourced components on the light and camera). The owner confirmed that everything in the scene stays, and the scene was committed whole and alone as Unity-DoDA 5698d3c and pushed (GDD-928).

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed text written December 15, 2026 with records GDD-925 and NA-252. Approved and scope locked December 15, 2026 with records GDD-927 and NA-253. Items 2 to 7 implemented and tested December 15, 2026 (GDD-932). Code committed and pushed as Unity-DoDA 750d453 (GDD-935). Item 8 manual check reported passed by the owner on December 15, 2026 after vaseTypeId was set on both vase objects; the saved scene state was read from the file (GDD-935). The TestRoom scene edits are not yet committed (owner approved a separate scene commit, GDD-936). Not accepted.

## Update December 16, 2026: scene commit and model packs (GDD-937, GDD-938)

- The TestRoom scene was committed as Unity-DoDA `e493940` and pushed to `origin/main` together with the ignore rule `6a9097b`.
- The owner decided the model and texture packs under `Assets/DoDA/models` and `Assets/DoDA/All.dae` stay in local and cloud storage and are not committed (GDD-937).
- The scene references eight of those assets. A clone without the packs shows missing meshes and materials on the added furniture and book props. Keep each `.meta` file with its asset.
- No license file was found in the packs, so redistribution terms are not established.
- Ticket 20 was accepted by the owner on December 16, 2026 (GDD-939).
