# Ticket 28 - Player Interaction

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: ACCEPTED (December 19, 2026): built, 252 EditMode tests passed and the manual tests passed (GDD-1012)
Depends on: Ticket 22 (input and the aim box), Ticket 23 (the aim ray and the hand circle) and Ticket 27 (the first use, pickup)

## Deliverable

A TestRoom interaction system. The player interacts with the object in front of them with the F key, or by holding right mouse to aim the box crosshair at an object and left-clicking while right mouse stays held. The reach is a half-reach hand movement, with the hand circle as the placeholder for the sprite.

## Basis

The source is the owner statements of December 11 and 16, 2026. The register records for these statements were not checked when this page was written.
- F interacts. Q and E are lean controls and not weapon selection.
- With empty hands, the player can hold right mouse to aim the box crosshair at an object and left-click, while still holding right mouse, to interact.
- Interaction uses a half-reach animation, inspired by the keycard animation in Duke Nukem 3D. If the hands are occupied, the occupied hand briefly lowers and then rises empty. This repeats until the player fires or looks away from the interactable. (Superseded on December 19, 2026: see the Amendment and GDD-1034.)
- The aim ray, the aim box, the reticle and the hand circle exist from Tickets 03, 22 and 23.

## Proposed work and acceptance criteria

1. Read-only inspection of the input actions, the aim ray code and the hand circle. Done when the findings are in the register.
2. An interactable contract in DoDA.Gameplay or the TestRoom: a name, whether it can be used now, and what happens when used. A few TestRoom test interactables (for example a switch that changes a color, and a Ticket 27 pickup).
3. Targeting: the interactable in front of the player within a placeholder reach, found with the aim ray. With the aim box open, the reticle position chooses the target.
4. Input: F interacts. Right mouse held with empty hands plus a left click interacts. Both paths reach the same code. The new action lives in the InputSystem_Actions asset (GDD-952).
5. Half-reach: the hand circle moves partway toward the target position and back. With occupied hands, the occupied hand lowers and then rises empty, repeating until the player fires or looks away (replaced by the four-step sequence, see the Amendment). The state rules are plain C# logic with EditMode tests for start, repeat, fire cancel, look-away cancel and finish.
6. The full EditMode suite passes. Done when the owner reports a manual check of F, the aim and click path, an occupied hand and a look-away cancel.

## Explicit exclusions

- Final sprites and animations.
- Interaction with NPCs, doors, containers and dialog beyond the test interactables.
- Using inventory items.
- Sound beyond what already exists.

## Decisions already recorded

- F is the interact key, and Q and E stay lean controls.
- Aim and click with right mouse held and empty hands.
- The half-reach animation and the occupied-hand rule described under Basis.
- New input actions use the InputSystem_Actions asset (GDD-952).

## Open questions

- The placeholder reach distance, and what counts as looking away.
- Which hand reaches, and how it relates to the hand circle letters R, L and C (GDD-971, GDD-972).
- How the half-reach timing is tuned and whether it is per weapon or per hand.
- Whether the register records for the interaction statements need to be added or amended.

## Inspection findings and decisions (December 18, 2026)

Inspection (GDD-1009): Interact already exists in the input asset on F with a Hold interaction, and the router exposes InteractPressed from Ticket 27. The hand circle is HandIndicator, an IMGUI disc created at runtime whose center the shot also uses. TestRoomShooter fires on every left click and has no weapon-held state. GDD-863 calls the half-reach hint an undecided second idea, while this page plays it as the interaction animation.

Decisions approved by the owner (GDD-1010):

- H is the holster key and toggles between hands and weapon, as a new Holster action in the input asset. Empty hands means holstered.
- With the right mouse held, a left click interacts while holstered and fires while a weapon is out. The reach stays at 2.5 m.
- The half-reach state rules are built once with a setting for when the animation starts, on F or click or while looking at an interactable. The default follows this page (on F or click). The final trigger stays open.

Questions that stay open are in GDD-1011.

## Result (December 19, 2026)

Accepted by the owner (GDD-1012). The owner reported all manual tests successful, and the EditMode run passed 252 of 252 tests, including the 11 new HalfReachLogic tests. Unity-DoDA commit 
9644260
.

Built: the half-reach timing rules (HalfReachLogic), the IInteractable contract, the PlayerInteraction controller, a test switch, WorldItem as the first interactable, a Holster action on H, a fire block while holstered, and the hand circle reach and lower-and-rise placeholder.

Limitations and the animation trigger question that stays open are in GDD-1011 and GDD-1013.

## Amendment (December 19, 2026)

Owner decisions recorded in GDD-1034. They replace the repeating lower-and-rise described under Basis and in item 5.

- One animation per F press. It no longer repeats while the player keeps looking at the target.
- With the hand occupied, the animation has four steps: the hand lowers to put the held item away; it rises empty and the interaction happens at the top; it lowers to put the new item away; it rises holding what the player held before. The empty hand shows as a gray circle with the letter E (placeholder).
- Looking away before the interaction raises the held item back and skips the other steps. After the interaction the sequence always plays through.
- Firing is blocked from the first step to the last. Firing no longer cancels the sequence.
- The empty-hand reach is unchanged. With the WhileLooking trigger, the occupied-hand sequence starts only on a press.
- Timing is placeholder: lowers take 0.35 s (reachBackSeconds) and raises 0.25 s (reachOutSeconds), about 1.2 s in all. Tuning stays open.

Built in Unity-DoDA commit 74b573f. The owner reported all tests successful on December 19, 2026.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection.
