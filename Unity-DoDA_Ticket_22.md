# Ticket 22 - Player Movement, Stance and Lean in the TestRoom

Date proposed: December 16, 2026
Date approved: December 16, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Not implemented.
Acceptance: Not accepted
Depends on: none beyond the existing TestRoom scripts listed under Basis

## Deliverable

A Unity-DoDA change that gives the TestRoom player a CharacterController body and these movement states: walk (the default speed), run, sprint, crouch, and lean left or right. Speeds, heights and lean amounts are serialized values that the owner tunes in the Unity Inspector.

## Basis

- Existing scripts (read-only listing of December 16, 2026): `Assets/DoDA/TestRoom/Scripts/TestRoomPlayerMover.cs` (76 lines), `ReticleAim.cs` (58 lines) and `FieldInputRouter.cs` (117 lines, with the Field and UI input modes).
- Input: Input System package 1.20.1 with the active input handler set to the Input System only, and the asset `Assets/InputSystem_Actions.inputactions`.
- The TestRoom Main Camera is at local height 1.6 (scene diff of December 16, 2026).
- The world, player and object scale are not set, so every number in this ticket is a placeholder.
- The wider player and inventory phase is recorded in GDD-945 to GDD-949 and in the Development Plan.

## Proposed work and acceptance criteria

1. Read-only inspection of `TestRoomPlayerMover`, `ReticleAim`, `FieldInputRouter`, the input actions asset and the Player object components. The findings are recorded before any code change. Done when the findings are in the register.
2. Body: the Player has a CharacterController capsule with serialized height, radius, step offset and slope limit, gravity, and collision with the TestRoom statics and props. The camera stays first person. Placeholders: height 1.8, radius 0.3, step 0.3, slope 45 degrees, eye height 1.6 standing.
3. Speeds: walk is the default speed. One input toggles between walk and run. Sprint is the fastest speed. Placeholders: walk 2.0, run 4.0, sprint 6.0 (units per second). Sprint works only while standing and moving, and ends when movement stops or the player crouches.
4. Crouch is a toggle. The capsule and eye height change to placeholders of 1.1 and 1.0, with a speed multiplier of 0.5. Standing up is blocked when the space above is not clear.
5. Lean is hold-to-activate, left and right, as a camera offset and roll with a wall check so the camera cannot pass through geometry. Placeholders: 0.4 offset, 12 degrees roll.
6. Settings: serialized modes for sprint, crouch and lean (Hold or Toggle) with defaults sprint Hold, crouch Toggle, lean Hold. The in-game control options screen is not part of this ticket.
7. Logic: the stance, speed and lean rules are in a class with no engine dependency, covered by EditMode tests for every rule. The full suite passes, including the existing 61 tests.
8. Input: new actions in `InputSystem_Actions`, active only in Field mode and ignored in UI mode. The aim box turning still works.
9. A manual TestRoom check by the owner of walk, run, sprint, crouch, lean and the aim box. Done when the owner reports the result.

## Explicit exclusions

- The sprite, the hidden skeleton and animation.
- Stamina, health and any player stats. Sprint will use stamina when player stats exist.
- Jumping, vaulting and climbing.
- Sound, weapons, the shot, the inventory and pickup.
- Pushing physics props by walking.
- The in-game control options screen.
- The ROSE, vase and TOST work.

## Decisions (owner replies, December 16, 2026)

- Walk is the default speed and an input toggles between run and walk. Sprint is the fastest, hold or toggle.
- Crouch is a toggle and lean is hold-to-activate. Both can be switched in control settings.
- Sprint will expend stamina, but player stats are not implemented yet.
- Use Unity-standard placeholder numbers and tune them in Unity once the scale is set.
- The player body is a capsule CharacterController in first person for now (GDD-948).

## Open questions

- Key bindings for each action, proposed at implementation from the inspection findings.
- Whether lean is allowed while crouched (proposed: yes) and while sprinting (proposed: no).
- All numbers depend on the world scale, which is not set.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed and approved text written December 16, 2026 with records GDD-945 to GDD-950. Not implemented.