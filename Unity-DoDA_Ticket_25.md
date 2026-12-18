# Ticket 25 - Unity Inventory Logic and Tests

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: accepted by the owner (December 17, 2026, GDD-993). Decisions: GDD-990. Inspection: GDD-991. Results: GDD-992. Commits: GDD-994.
Depends on: Ticket 24 (item and gear schema and its loader)

## Deliverable

Inventory rules as plain C# logic with no engine dependency, in the DoDA.Gameplay assembly, with an EditMode test for every rule. The logic decides the grid, where items fit, how stacks merge, what happens when capacity shrinks, and how auto-sort and auto-stack arrange the items.

## Basis

The inventory model recorded on December 16, 2026 (GDD-946):
- Items have shape-conforming footprints with rotation.
- One stack per footprint, with a per-item stack limit.
- One grid sized to the maximum cells, with unused cells hidden.
- Capacity comes from worn items.
- The grid width is the square root of the capacity rounded up. The last row can be partial and is centered. Cells are enabled right to left.
- When capacity shrinks, the items are repacked first and only what does not fit is dropped.
- There is no weight limit.
- Auto-sort and auto-stack are provided.

## Proposed work and acceptance criteria

1. Read-only inspection of DoDA.Gameplay, DoDA.Gameplay.Tests and the Ticket 24 loader types. Done when the findings are in the register.
2. Grid: from a capacity, the logic gives the width, the number of rows, which cells are enabled and which are hidden, following GDD-946. Done when tests cover a perfect square, a partial last row, capacity 0 and capacity 1.
3. Placement: place, remove and rotate an item by its footprint, with collision against other items and against disabled cells. Rotation is in 90 degree steps (proposed). Done when tests cover fit, overlap, edges and rotation.
4. Stacks: one stack per footprint with a per-item limit, adding to an existing stack first and splitting at the limit. Done when tests cover merge, split and a full stack.
5. Capacity change: when capacity shrinks, the logic repacks and returns the items that do not fit as an overflow list. Dropping them into the world is Ticket 27. Done when tests cover a shrink with everything fitting, a shrink with overflow, and growth.
6. Auto-sort and auto-stack: deterministic, so the same items always give the same layout. Done when tests cover repeat runs and a mixed set of items.
7. The full EditMode suite passes, including the existing tests.

## Explicit exclusions

- The inventory screen (Ticket 26), pickup, drop and gear changes in the world (Ticket 27).
- What the auto-drop game option changes (GDD-949).
- A weight limit, which the model does not have.
- Saving and loading inventories.

## Decisions already recorded

All items under Basis (GDD-946). Added December 17, 2026 (GDD-990): the partial last row is centered on an integer grid with the odd leftover column on the left; auto-sort and repack put the largest footprint first, then item ID; rotation is in 90 degree steps for items whose canRotate is true.

## Open questions

- What the auto-drop option changes, and the base capacity with nothing worn (GDD-949).
- Cell enabling within a partial last row: built as the integer-grid rule of GDD-990 (centered, extra empty column on the left, cells fill from the right). The owner approval did not choose between two readings, and the owner then accepted Ticket 25 as built (GDD-993), so the reading stands unless the owner changes it.
- Resolved (GDD-990): largest footprint first, then item ID, for both auto-sort and repack.
- Resolved (GDD-990): 90 degree steps only, and only for items whose canRotate is true.

## Evidence checklist

- [x] Each numbered item above has recorded evidence (GDD-991, GDD-992).
- [x] Limitations and unresolved questions are recorded (GDD-990, GDD-992).

## Results (December 17, 2026)

- Item 1, inspection: GDD-991.
- Items 2 to 6, grid, placement and rotation, stacks, capacity change, auto-sort and auto-stack: built in InventoryGridLayout.cs, ItemShape.cs and Inventory.cs, with 55 new EditMode cases (GDD-992).
- Item 7, full suite: 219 of 219 passed, 0 failed (GDD-992).
- Decisions: GDD-990.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection.

Built and tested December 17, 2026 (GDD-991, GDD-992) after the owner decisions of GDD-990. Accepted by the owner December 17, 2026 (GDD-993). Commits: GDD-994. The open question on the auto-drop option and the base capacity stays open (GDD-949).
