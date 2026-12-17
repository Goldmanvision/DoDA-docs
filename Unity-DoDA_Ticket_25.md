# Ticket 25 - Unity Inventory Logic and Tests

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: APPROVED, NOT STARTED (December 17, 2026)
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

All items under Basis (GDD-946).

## Open questions

- What the auto-drop option changes, and the base capacity with nothing worn (GDD-949).
- How cells are enabled right to left within a partial last row, to be confirmed against the GDD-946 text before work starts.
- The auto-sort order and the repack order.
- Whether rotation is in 90 degree steps only.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection.
