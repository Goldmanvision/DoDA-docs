# Ticket 31 - Code Clean-up and Documentation

Date proposed: December 19, 2026
Date approved: December 19, 2026 (GDD-1039)
Status: APPROVED / SCOPE LOCKED (December 19, 2026, GDD-1039)
Depends on: Ticket 30 (accepted December 19, 2026, GDD-1036) and every earlier ticket, because it touches their code

## Deliverable

A behavior-preserving clean-up and documentation pass over the Unity-DoDA C# code, script reference pages in the documentation site, and the documentation updates that are due.

## Basis

The owner asked on December 19, 2026 that all C# scripts be clean, non-redundant, well commented and documented, and that the GDD be updated. The baseline measured with script i428 (GDD-1037):
- 71 files and 11,370 lines. 714 of 804 public members have no comment above them. There are 175 // lines and no /// lines. There are no TODO markers and no commented-out code.
- Repeated code: InventoryScreenController and RoseReturnPanel share 17 repeated 6-line blocks, FoimsXTicket02Build and FoimsXTicket03Build share 11, PlayerInteraction and PlayerInventory share 2, and a few test files repeat small blocks.
- Debug.Log: the editor build scripts use it most. FieldInputRouter and RoseReturnSystem have 3 runtime calls each.
- Assets/TutorialInfo is Unity starter template code, not DoDA code.

## Proposed work and acceptance criteria

1. A documentation standard page: /// XML summaries on every public type and member in runtime and editor code, // comments only where the reason is not obvious, and for tests a class summary with comments on non-obvious tests. Done when the page exists and is linked from the contents.
2. Pass 1, the Data assembly (runtime, editor and tests). Done when the EditMode suite passes and the commit is recorded.
3. Pass 2, the Gameplay assembly, with the same done rule.
4. Pass 3, the FoimsX assembly: the shared code of FoimsXTicket02Build and FoimsXTicket03Build moves into one helper and both menu entry points stay. Same done rule.
5. Pass 4, the TestRoom assembly: the shared grid drawing and drag code of InventoryScreenController and RoseReturnPanel moves into one helper, and the runtime Debug.Log calls are reviewed one by one. Done when the EditMode suite passes and the owner reports a manual check of the inventory screen and the return panel.
6. The remaining repeated blocks (PlayerInteraction and PlayerInventory, and the test files) are removed where that is clean, or recorded as kept with a reason.
7. Script reference pages for Data, Gameplay, FoimsX and TestRoom: each script, its purpose and its tests. Links to Unity Manual and Scripting API pages use verified relative paths under the sibling en directory only, and the pages do not treat Unity documentation as a DoDA design decision.
8. GDD updates: development plan entries, and a correcting record for the wrong reported_at, affected_path, limitations and follow_up values of GDD-1032 and GDD-1033 that states the old and the new values.
9. The EditMode suite passes after every pass and the test count does not drop. Each pass is its own commit, and nothing is pushed until the owner asks.

## Explicit exclusions

- Any behavior change. A change that alters behavior is a separate ticket.
- Generated and package code.
- The Assets/TutorialInfo template files. Removing them is a separate question.
- The Python Workbench code in doda-core.
- New features and final art.

## Decisions already recorded

Owner decisions of December 19, 2026 (GDD-1038), all recommendations accepted:
- Tests get a class summary and comments only on non-obvious tests, not a /// on every test method.
- The shared grid drawing and drag code of the Ticket 26 screen and the return panel is extracted into one helper, with a manual check afterward.
- The shared code of the FoimsX Ticket 02 and 03 build scripts is extracted and both entry points stay.
- The TutorialInfo template is out of scope.
- Editor build-script Debug.Log messages stay, and the runtime calls are reviewed one by one.

## Open questions

- Whether the TutorialInfo template files should be removed.
- Which assembly holds the shared grid helper.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed December 19, 2026 with records GDD-1037 and GDD-1038. Approved as written by the owner on December 19, 2026 (GDD-1039). The first item of the ticket is the documentation standard page.

## Progress (December 19, 2026)

- Item 1 done (GDD-1040): the documentation standard page, source/code-documentation-standard.md, linked from the contents page.
- Item 2 done (GDD-1041): pass 1, the Data assembly. XML documentation comments only, four local commits (4fc9cef, 62b415c, 1a837e8, f8ae740), EditMode suite 281 passed and 0 failed, Data tests still 85.
- Item 2 completed (GDD-1042): the three Inspector fields without a Tooltip got one (Unity commit ea1ffef, attribute only); EditMode suite 281 passed and 0 failed. The open question about them is closed.
- Item 3 done (GDD-1043): pass 2, the Gameplay assembly (runtime and tests). XML documentation comments only, two local commits (1836e1d, b8662c0), EditMode suite 281 passed and 0 failed, Data tests 85, Gameplay tests 196. Open: whether to rename 44 test methods to the Subject_Condition_Result form.
- Item 4 done (GDD-1044): pass 3, the FoimsX assembly (XML documentation comments only, Unity commit a04ab68) and the shared build helper FoimsXTicketBuild (Unity commit b02a033; the Ticket 02 and 03 menu entries are kept). EditMode suite 281 passed and 0 failed, Data tests 85, Gameplay tests 196; both builds ran once after the refactor and succeeded. Open: there are no PlayMode tests yet.
- Item 4 completed (GDD-1045): the three FoimsX build classes were checked and all 7 public, protected and internal declarations carry a summary; no Unity change was needed.
