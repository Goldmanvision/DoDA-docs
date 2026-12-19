# Ticket 27 - World Pickup and Drop, Gear-Driven Capacity and Auto-Drop Option

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: ACCEPTED (December 18, 2026): built, tested and accepted by the owner (GDD-1007); committed locally, not pushed (GDD-1008)
Depends on: Tickets 24, 25 and 26

## Deliverable

TestRoom props that carry item data can be picked up into the inventory and dropped back to the floor. Wearing or removing gear changes the capacity. When capacity shrinks, the inventory repacks first and drops only what does not fit, if the game option for automatic dropping is on.

## Basis

- The owner wants the player to carry objects in a slot-based inventory before the ROSE, VASE and TOST tasks (GDD-945).
- Changing clothing that leaves more contents than the new gear allows repacks into the remaining cells and drops only the excess onto the floor. A game option can turn the automatic dropping on or off (GDD-946, GDD-949).
- Pickup needs a trigger. The full interaction system is Ticket 28, so this ticket uses a temporary test command.

## Proposed work and acceptance criteria

1. Read-only inspection of the TestRoom props, physics layers and the Ticket 25 and 26 types. Done when the findings are in the register.
2. Pickup: a TestRoom prop with item data, looked at within a placeholder distance, is removed from the world and added to the inventory by a temporary command. A pickup that does not fit leaves the prop in the world.
3. Drop: a selected inventory item becomes a physics prop in front of the player at a placeholder point.
4. Gear: wearing an item with slot values raises the capacity, and removing it lowers it, using the Ticket 25 logic.
5. Shrink: with the auto-drop option on, the overflow items drop to the floor after the repack. With it off, the behavior is the open question below.
6. The game option exists as a serialized setting. The in-game options screen is not part of this ticket.
7. Done when the owner reports a manual check of pickup, drop, wearing and removing gear, and a shrink with overflow.

## Explicit exclusions

- The interaction animation and the final interaction rules (Ticket 28).
- Final art, sounds and drop animation.
- A weight limit.
- Saving and loading.

## Decisions already recorded

- Repack first, then drop only what does not fit (GDD-946).
- A game option controls the automatic dropping (GDD-946).
- One worn item per category, with belt sub-categories (GDD-947).

## Open questions

- What the auto-drop option changes, and what happens to the overflow when it is off (GDD-949).
- The base capacity with nothing worn, and the final footprint and slot values (GDD-949).
- Which temporary command picks up, until Ticket 28 replaces it.
- Whether the inventory is saved.

## Inspection findings and decisions (December 18, 2026)

Inspection (GDD-1003): Interact is bound to F in the InputSystem_Actions asset but FieldInputRouter does not read it yet. TestRoomShooter shows the ray cast pattern for targeting. There is no pickup or drop code, no prefabs and no custom physics layers. Ticket 27 item 4 (gear changes capacity) was built in Ticket 26 (GDD-998).

Decisions approved by the owner (GDD-1004):

- The auto-drop option is a serialized setting. On drops the overflow with no prompt; off shows the warning prompt first. Both repack first. This is a working reading of GDD-949.
- Temporary pickup: F, a ray from the camera center or the aim reticle, 2.5 m placeholder reach. A pickup that does not fit leaves the prop; a partial stack leaves a prop with the remainder.
- Drop selected drops the whole stack as a generated colored physics cube in front of the player. Overflow drops the same way.
- The loadout moves into a shared player inventory component. Existing TestRoom props stay untouched and test pickups spawn at runtime.

Questions that stay open are in GDD-1005.

## Evidence checklist

- [x] Each numbered item above has recorded evidence (GDD-1003, GDD-1006 to GDD-1008).
- [x] Limitations and unresolved questions are recorded (GDD-1005, GDD-1006, GDD-1007).

## Result (December 18, 2026)

Accepted by the owner on December 18, 2026 (GDD-1007). EditMode: 241 tests passed, 0 failed (TestResults_20261218_231804.xml). The owner reported the manual check of pickup, drop, wearing and removing gear, and a shrink with overflow as passed.

A fixture loader defect that stopped every fixture item from being worn was found in this check and fixed (GDD-1006, Unity-DoDA 9d90fdc). The Ticket 27 code is Unity-DoDA d206309 (GDD-1008). Nothing is pushed.

Limits: the manual steps were reported as one pass and not itemized, the aimed pickup path and both auto-drop cases were not reported separately, no test covers the fixture loader, and the open questions in GDD-1005 stay open.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection.
