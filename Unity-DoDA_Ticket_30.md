# Ticket 30 - Vase Take and Return in the TestRoom

Date proposed: December 19, 2026
Date approved: December 19, 2026 (GDD-1026)
Status: ACCEPTED (December 19, 2026, GDD-1036): built in Unity-DoDA commit 253edd7 (GDD-1035) and accepted by the owner. Approved and scope locked December 19, 2026 (GDD-1026).
Depends on: Ticket 29 (accepted December 19, 2026, GDD-1025: ROSE items with footprint and weight), Ticket 26 (the inventory screen), Ticket 27 (the player inventory) and Ticket 28 (the interactable contract)

## Deliverable

In the TestRoom, the player takes a ROSE from a vase with F and its model leaves the vase. The empty space becomes an interaction volume. Using it opens a dual panel, the player inventory beside the inventory of that space, where the player can place a ROSE back. The return is recorded as right, wrong space or dropped. There is no scoring and no carousel.

## Basis

- The instant F take (GDD-859) stays. The carousel puzzle (GDD-861) is dropped to keep elements diegetic and in the first person view (GDD-1016).
- After a take, the player interacts with the empty space, which shows the player inventory and the vase inventory for that space. Each test vase has 3 ROSEs, so each needs 3 interaction volumes (GDD-1016).
- A ROSE takes room and weight (GDD-1015). A dropped ROSE counts as incorrectly returned (GDD-1015).
- In the scene, VASE_TABLE holds rose_A1 to rose_A3 (hard drives, item ITEM_ROSE_HARD_DRIVE, 2 by 3) and VASE_DESK holds rose_B1 to rose_B3 (signed typed documents, item ITEM_ROSE_SIGNED_DOCUMENT_BINDER, 3 by 4) (GDD-1016).

## Proposed work and acceptance criteria

1. Read-only inspection of the ROSE and vase objects in the scene, the Data components, the Ticket 26 screen code and the Ticket 28 interaction code. Done when the findings are in the register.
2. Take: using F on a ROSE places its item in the player inventory and hides its model. If there is no room, a message shows and the ROSE stays.
3. Spaces: each ROSE leaves an interaction volume at its original position, one per ROSE, 3 per test vase. An empty space shows its prompt through the interactable contract.
4. Dual panel: using an empty space opens the player inventory beside the grid of that space, in UI mode like the inventory screen. The player drags a ROSE into the space grid or out of it. The model returns to the space when the ROSE is placed.
5. Return record: a ROSE placed in its own space is right, in another space is wrong space, and a dropped ROSE is dropped. Plain logic with EditMode tests keeps the record. A test label shows the counts.
6. The full EditMode suite passes. Done when the owner reports a manual check of take, no room, return to the right space, return to a wrong space and drop.

## Explicit exclusions

- The carousel and any camera change.
- TOST, sending evidence, photos and the level exit block.
- Penalties, points and hints.
- Final sprites and sounds. An empty vase shows a text message in place of the grunt in GDD-862.

## Decisions already recorded

- The carousel is dropped, the F take stays, and the empty space opens a dual panel (GDD-1016).
- A dropped ROSE counts as incorrectly returned (GDD-1015).

## Open questions

- The footprints are 2 by 3 (hard drive) and 3 by 4 (log binder) per ROSE (GDD-1019). The owner is leaning toward one shared grid for all the empty ROSE spaces of a vase, with the ROSEs returned in the same order and the same footprints, but is not sure (GDD-1020).
- Whether a ROSE in a wrong space is accepted and recorded or refused, and whether the order rule of GDD-861 still applies.
- Where the space volumes are authored, and the remaining questions in GDD-1018, GDD-858, GDD-860 and GDD-930.

## Approval notes (December 19, 2026)

Recorded in GDD-1026. The scope is locked as this page reads.

- GDD-1020 asked for the shared grid questions to be settled before approval. The owner approved without settling them, so the shared grid idea stays open and tentative.
- The build uses one grid per empty ROSE space, sized to the footprint of its ROSE (GDD-1019). Adopting a shared grid later is a scope change that needs the owner.
- The questions in the Open questions section stay open, including wrong space accepted or refused, the order rule, where the space volumes are authored, and the remaining questions in GDD-858, GDD-860, GDD-930 and GDD-1018.
- The scene has a third vase type, VASE_FILE_CABINET, beside the VASE_TABLE and VASE_DESK named above. The inspection (item 1) settles how the vases and the six ROSE objects pair up.

## Inspection findings (December 19, 2026)

Recorded in GDD-1027 (part 1; part 2 follows).

- VASE_TABLE is the target of rose_A1 to rose_A3 (hard drives) and VASE_DESK of rose_B1 to rose_B3 (signed typed documents). VASE_FILE_CABINET exists in the scene and no ROSE targets it.
- RoseObject and VaseObject hold only ids and a vase reference; neither is an interactable, and IInteractable lives in the TestRoom assembly, not the Data assembly.
- PlayerInteraction ignores trigger colliders, so a space volume needs a normal collider; its message method is private.

Part 2 is recorded in GDD-1028.

- FieldInputRouter lets a panel name itself as the UI owner through SetMode(mode, owner). The Ticket 26 screen shows only for the TAPLINE owner, so a ROSE return panel can use its own owner. Tab in any UI mode returns to Field mode, so the panel closes on ModeChanged.
- PlayerInventory has no public message hook, and an inventory entry has no identity or tag, so right space versus wrong space for identical ROSEs needs a design decision.
- The Ticket 26 screen is bound to the player loadout grid, and InventoryGridLayout.Create sizes a grid from a capacity, so an exact width and height may need a new overload.

Part 3 is recorded in GDD-1029. Item 1, the read-only inspection, is complete.

- InventoryGridLayout sizes a grid from a capacity only (6 cells gives 3 by 2), so an exact 2 by 3 or 3 by 4 space grid needs a new rectangle factory with tests.
- The Ticket 26 screen draws and drags inside one inventory and its helpers are private, so the dual panel is a new panel with two grid views and the accepted screen stays untouched.
- Every drop, including the overflow drop, passes through WorldItems.Spawn, which is where a dropped ROSE can be recorded.
- An inventory entry has no identity; tracking each ROSE piece by its own ItemDefinition instance needs a test before the build relies on it.

## Scope change (December 19, 2026)

Recorded in GDD-1030, which changes the scope locked in GDD-1026 and settles the shared grid idea of GDD-1020.

- Each vase has one grid with a footprint for each of its ROSEs (VASE_DESK: 3 book footprints; VASE_TABLE: 3 hard drive footprints). This replaces the grid per ROSE space wherever the Deliverable and items 3 to 5 speak of the grid of a space.
- A returned ROSE counts as right only at the position and rotation of the footprint it came from. A ROSE in another footprint, at another position or rotation, or in another vase is not right.
- The check is not player facing. The player gets no right or wrong feedback and learns the result at the debrief after the mission. The test label of counts stays as a development display.
- F on a space that holds a piece takes it out. A dropped ROSE still counts as incorrectly returned (GDD-1015).
- Still open: where each footprint position and rotation is authored (a placeholder row layout in scene order with rotation 0 is proposed), and what the world shows after a ROSE is placed.

Part 4 is recorded in GDD-1031.

- An item definition instance survives every inventory operation read (Add, TryPlace, Clone, Repack, AutoSort, AutoStack, SetCapacity), so each ROSE piece can be tracked by its own item definition copy.
- WorldItems.Spawn is the only place a world item is created, so a dropped ROSE is recorded there.
- The scene has a UIDocument for FOIMS-X and one on the inventory screen object; the return panel can add its root to the inventory screen document.

## Build decisions (December 19, 2026)

Recorded in GDD-1032.

- Target footprints come from a placeholder row layout in scene order with rotation 0 until the real positions are authored. The vase grids are 6x3 (hard drives) and 9x4 (book binders).
- A model shows at a ROSE location while a piece sits in it. A piece placed in the vase grid fills the next empty location in scene order, so the world reveals nothing about correctness.
- F on a shown model takes its piece out of the vase grid. F on an empty location opens the dual panel. R rotates the selected piece.
- The vase grid starts holding the pieces at their target footprints. The check compares X, Y and rotation exactly and is not player facing; a development-only label shows the counts.

Parts 5 to 7 are recorded in GDD-1033.

- The scene has 6 ROSE objects (3 hard drives for one vase, 3 signed document binders for another) and 3 vases. The catalog links each evidence type to a ROSE item (2x3 and 3x4).
- Only public Inventory methods are usable from TestRoom code. The Unity project has 3 uncommitted changes that are not part of Ticket 30.

## Build record (December 19, 2026)

Recorded in GDD-1035.

- Built and committed in Unity-DoDA commit 253edd7 on main, pushed to origin/main: changes to Inventory, InventoryGridLayout and InventoryScreenController, and new RoseReturnBook, VaseReturn, RoseLocation, RoseReturnPanel, RoseReturnSystem and VaseReturnTests.
- The commit leaves out the 3 unrelated uncommitted changes (TestRoom.unity and two ProjectSettings files).
- The owner reported all tests successful. No test count and no manual play result for the return flow are recorded yet.
- Still open: the real footprint positions (GDD-1032), and the unverified VASE_TABLE naming for the hard drives (GDD-1033).

## Result (December 19, 2026)

Accepted by the owner (GDD-1036). The owner reported all tests successful. Unity-DoDA commit 253edd7, recorded in GDD-1035.

Open after acceptance: the real footprint positions are not authored (GDD-1032), the VASE_TABLE naming for the hard drives is unverified (GDD-1033), and the open questions above that GDD-1030 and GDD-1032 did not settle.
