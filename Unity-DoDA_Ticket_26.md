# Ticket 26 - Temporary Inventory Screen

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: APPROVED, NOT STARTED (December 17, 2026)
Depends on: Ticket 25 (inventory logic) and the existing Field and UI input modes

## Deliverable

A temporary inventory screen in the TestRoom that shows the grid from Ticket 25 and lets the owner move, rotate, auto-sort and auto-stack items. It exists to check the inventory rules by hand. It is not the final screen.

## Basis

- The inventory grid rules are in GDD-946: unused cells are hidden, the last row is centered and cells are enabled right to left.
- The TestRoom already switches between a Field mode and a UI mode with exclusive input ownership (Tickets 01 and 22). The FOIMS-X overlay uses it.
- The project holds a UI Toolkit folder under Assets. The UI technology for this screen is chosen after inspection.

## Proposed work and acceptance criteria

1. Read-only inspection of the input router, the FOIMS-X overlay and the existing UI assets. Done when the findings are in the register.
2. The screen opens and closes with a key, switches to UI mode while open, and returns input to the player when closed. Done when the owner checks that input ownership stays exclusive.
3. The grid draws from Ticket 25: enabled and hidden cells, the centered partial last row, and each item as its footprint.
4. Items can be selected, moved and rotated with the mouse and a key. A move that does not fit is refused and the item stays where it was.
5. Auto-sort and auto-stack buttons call the Ticket 25 logic.
6. A fixture inventory with a few placeholder items loads for the check. Done when the owner reports the result of a manual check.

## Explicit exclusions

- Final art, layout and animation.
- Picking up from and dropping to the world (Ticket 27).
- Weight, which the model does not have.
- Saving and loading.

## Decisions already recorded

- The grid shape and the auto-sort and auto-stack features (GDD-946).
- The screen is temporary (approved order of work, GDD-945).

## Open questions

- Whether the screen shows the worn items in this ticket or in Ticket 27.
- The key that opens it.
- The UI technology, from the inspection.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection.
