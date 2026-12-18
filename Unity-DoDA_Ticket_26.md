# Ticket 26 - Temporary Inventory Screen

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: accepted by the owner (December 17, 2026, GDD-1001). Inspection: GDD-996. Decisions: GDD-997, GDD-998. Results: GDD-999, GDD-1000. Commits: GDD-1002.
Depends on: Ticket 25 (inventory logic) and the existing Field and UI input modes

## Deliverable

A temporary inventory screen in the TestRoom that shows the grid from Ticket 25 and lets the owner move, rotate, auto-sort and auto-stack items. It exists to check the inventory rules by hand. It is not the final screen.

## Basis

- The inventory grid rules are in GDD-946: unused cells are hidden, the last row is centered and cells are enabled right to left.
- The TestRoom already switches between a Field mode and a UI mode with exclusive input ownership (Tickets 01 and 22). The FOIMS-X overlay uses it.
- UI technology: UI Toolkit, chosen after the inspection (GDD-997).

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
- Tab opens the temporary screen in the field as the stand-in for TAPLINE; FOIMS-X is only at designated terminals, typically DoDA HQ locations (owner, GDD-997).
- UI Toolkit with its own UIDocument, PanelSettings, UXML and USS, added by a menu item. FieldInputRouter gets a UiOwner property and the FOIMS-X controller shows only when it owns UI mode (GDD-997).
- Interaction: click an item to select it, click an enabled cell to move it, R rotates, no drag. A move that does not fit is refused with a short message. Auto-sort and Auto-stack buttons (GDD-997).
- Worn items are in this ticket (owner, GDD-998, which reverses the deferral to Ticket 27 in GDD-997): a worn items table, Wear selected and Unequip, capacity as base plus worn, and a confirmation before items are dropped onto a floor list. Real floor drops stay with Ticket 27. Assumptions: GDD-999.
- Fixture: colored multi-cell placeholder items defined in code plus the catalog items, with a Reset button. No Workbench data change (GDD-997).

## Open questions

- Resolved (GDD-998): worn items are in this ticket, which reverses decision 5 of GDD-997.
- Resolved (GDD-997): Tab opens the temporary screen. Open: the placeholder key that opens the FOIMS-X overlay in the TestRoom now that Tab is taken (proposed F1).
- Resolved (GDD-997): UI Toolkit.
- Open (GDD-998, GDD-999): whether a belt pouch needs a belt to be worn and whether taking off a belt takes its attachments with it; the held items part of the equipped table, which waits for the TAPLINE design; the base capacity with nothing worn (GDD-949), which is a fixture value of 20.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Results (December 17, 2026)

- Item 1, inspection: GDD-996.
- Items 2 to 6: built (GDD-999). The owner reported the first test successful (GDD-998).
- Added at the owner request (GDD-998): click-and-drag, a move onto the clicked cell, a worn items table with wear and unequip, and a warning before items are dropped (GDD-999).
- Automated tests: the owner reported all tests successful; no result file was shared (GDD-1000).
- Committed in Unity-DoDA (GDD-1002).

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection.

Item 1 done December 17, 2026 (GDD-996). Owner decisions: GDD-997, GDD-998. Built and checked by the owner the same day (GDD-999, GDD-1000). Accepted by the owner (GDD-1001). Committed in Unity-DoDA (GDD-1002).
