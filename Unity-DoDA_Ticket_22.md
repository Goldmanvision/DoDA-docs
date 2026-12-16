# Ticket 22 - Player Movement, Stance and Lean in the TestRoom

Date proposed: December 16, 2026
Date approved: December 16, 2026
Status: IMPLEMENTED / ACCEPTED (December 16, 2026)
Implementation: Implemented in Unity-DoDA commit 768fc5f and pushed to origin/main on December 16, 2026. See Implementation record.
Acceptance: Accepted by the owner on December 16, 2026 (GDD-954).
Depends on: none beyond the existing TestRoom scripts listed under Basis

## Deliverable

A Unity-DoDA change that gives the TestRoom player a CharacterController body and these movement states: walk (the default speed), run, sprint, crouch, and lean left or right. Speeds, heights and lean amounts are serialized values that the owner tunes in the Unity Inspector.

## Basis

- Existing scripts (read-only listing of December 16, 2026): `Assets/DoDA/TestRoom/Scripts/TestRoomPlayerMover.cs` (76 lines), `ReticleAim.cs` (58 lines) and `FieldInputRouter.cs` (117 lines, with the Field and UI input modes).
- Input: Input System package 1.20.1 with the active input handler set to the Input System only, and the asset `Assets/InputSystem_Actions.inputactions`.
- The TestRoom Main Camera is at local height 1.6 (scene diff of December 16, 2026).
- The world, player and object scale are not set, so every number in this ticket is a placeholder.
- The wider player and inventory phase is recorded in GDD-945 to GDD-949 and in the Development Plan.
- Inspection of December 16, 2026 (GDD-951): the Player object holds a Transform, a CharacterController (height 1.8, radius 0.4, center y 0.9, slope limit 45, step offset 0.3, skin width 0.08) and `TestRoomPlayerMover`, with one child, Main Camera.
- `TestRoomPlayerMover` has one `moveSpeed` of 4 and gravity of -20. It applies camera pitch only when the mouse moves.
- `FieldInputRouter` defines its own Move (WASD), Look (mouse delta), Aim (right mouse) and ToggleMode (Tab) actions in code. `ReticleAim`, `TestRoomPlayerMover` and `FoimsXOverlayController` use it. The `InputSystem_Actions` asset is unused: no `PlayerInput`, no generated wrapper, and its Player map already has Crouch (C) and Sprint (Left Shift).
- The only assembly definitions are under `Assets/DoDA/Data`, and the existing test assembly references only `DoDA.Data`. The TestRoom scripts have no assembly definition.

## Proposed work and acceptance criteria

1. Read-only inspection of `TestRoomPlayerMover`, `ReticleAim`, `FieldInputRouter`, the input actions asset and the Player object components. The findings are recorded before any code change. Done when the findings are in the register.
2. Body: the Player has a CharacterController capsule with serialized height, radius, step offset and slope limit, gravity, and collision with the TestRoom statics and props. The camera stays first person. Current scene values are kept: height 1.8, radius 0.4, step 0.3, slope 45 degrees. Eye height is 1.6 standing.
3. Speeds: walk is the default speed. One input toggles between walk and run. Sprint is the fastest speed. Placeholders: walk 2.0, run 4.0, sprint 6.0 (units per second). Sprint works only while standing and moving, and ends when movement stops or the player crouches.
4. Crouch is a toggle. The capsule and eye height change to placeholders of 1.1 and 1.0, with a speed multiplier of 0.5. Standing up is blocked when the space above is not clear.
5. Lean is hold-to-activate, left and right, as a camera offset and roll with a wall check so the camera cannot pass through geometry. Placeholders: 0.4 offset, 12 degrees roll.
6. Settings: serialized modes for sprint, crouch and lean (Hold or Toggle) with defaults sprint Hold, crouch Toggle, lean Hold. The in-game control options screen is not part of this ticket.
7. Logic: the stance, speed and lean rules are in a class with no engine dependency, in a new runtime assembly definition (working name `DoDA.Gameplay`) with a matching EditMode test assembly, because the existing test assembly references only `DoDA.Data` and the TestRoom scripts have no assembly definition. Every rule has a test. The full suite passes, including the existing 61 tests.
8. Input: `FieldInputRouter` reads its actions from the `InputSystem_Actions` asset through a serialized asset reference, keeps its public members and the Field and UI mode handling, and no longer defines its own actions. The Player map gains Aim (right mouse), ToggleMode (Tab), a walk and run toggle, and lean left and right. Crouch (C) and Sprint (Left Shift) already exist. The Look binding processors are read first so mouse feel does not change unexpectedly. The aim box, mouse look and the FOIMS-X overlay still work. The owner assigns the asset to the router in the TestRoom scene once; that scene change is committed only when the owner requests a scene commit.
9. A manual TestRoom check by the owner of walk, run, sprint, crouch, lean and the aim box. Done when the owner reports the result.

## Scope amendment (December 16, 2026)

The owner decided that the new input actions use the Unity Input System asset and not code-defined actions in the router (GDD-952). The router stays as a thin layer so that `ReticleAim`, `TestRoomPlayerMover` and the FOIMS-X overlay keep their input calls. Items 7 and 8 above carry the amended text. The existing `moveSpeed` of 4 matches the proposed run speed, so with walk as the default the player will move more slowly at first until the speeds are tuned.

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
- New input actions live in the `InputSystem_Actions` asset and the router becomes a thin layer over it (GDD-952).

## Open questions

- Key bindings for each action, proposed at implementation from the inspection findings.
- Whether lean is allowed while crouched (proposed: yes) and while sprinting (proposed: no).
- All numbers depend on the world scale, which is not set.

## Evidence checklist

- [x] Each numbered item above has recorded evidence (see Implementation record, GDD-953).
- [x] Limitations and unresolved questions are recorded (GDD-953, GDD-956, GDD-959, GDD-960).
## Implementation record (December 16, 2026)

Status: implemented and accepted by the owner (GDD-953, GDD-954). Unity-DoDA commit 768fc5f9dc18290411569ca0ab624d1ceaabc5b0 on main (parent dfb88d0), made locally on December 16, 2026. It was pushed to origin/main later on December 16, 2026.

### What was built
- Runtime assembly DoDA.Gameplay (Assets/DoDA/Gameplay/Runtime): PlayerMovementLogic (stance, speed, lean and tip-toe rules with no engine dependency), PlayerMovementSettings (serialized placeholder values) and PressTimer (tap and hold detection for one key).
- EditMode test assembly DoDA.Gameplay.Tests: PlayerMovementLogicTests and PressTimerTests.
- TestRoomPlayerMover: CharacterController body driven by the logic class, a sideways sphere probe so a lean cannot pass through geometry, and a sphere check so tip-toe does not rise into a ceiling.
- FieldInputRouter: reads the InputSystem_Actions asset through a serialized reference (GDD-952) and has separate tap and hold timing for Left Ctrl, Q and E.
- ReticleAim: a ForceAim property so the aim box shows while leaning or tip-toeing (GDD-955).
- InputSystem_Actions.inputactions: new Player map actions for the movement controls.
- TestRoom scene: the asset assignment and the Inspector values.

### Values as built (placeholders pending world scale)
- Speeds: walk 2, run 4, sprint 6 units per second; crouch speed multiplier 0.5, prone 0.25.
- Heights: standing 1.8, crouch 0.5 and prone 0.25 of standing; standing eye height 1.6.
- Lean: offset 0.4, roll 0 (owner decision), speed 8, chord window 0.06 seconds.
- Tip-toe: standing raise 0.5 (tuned by the owner on December 16, 2026 and committed with the scene in e05e305; the code default is 0.1), crouched view 0.9 of standing eye height, prone view at crouch eye height.
- Tap and hold timing: 0.25 seconds each for Left Ctrl, Q and E.
- Modes: sprint Hold, crouch Toggle, lean Hold. Lean while sprinting is off by default. Lean is allowed in every stance.

### Differences from the approved text
- Item 4: crouch is half of standing height and prone a quarter, as the Input Bindings page sets, instead of the 1.1 and 1.0 placeholders.
- Item 5: lean roll is 0 instead of 12 degrees (GDD-955).
- Open questions closed as built: lean while crouched is allowed; lean while sprinting is off by default.
- Added at the owner's request: prone, tip-toe, the aim box on lean and tip-toe, the chord window, per-key timing and Inspector tooltips.

### Amendments approved during implementation
- Aim box while leaning and tip-toeing, no camera tilt; ReticleAim.cs, a Ticket 03 file, was changed (GDD-955).
- Tip-toe rises by stance; standing ledge peek left open (GDD-956).
- Lean chord window and tip-toe lockout (GDD-957).
- Per-key tap and hold timing and Inspector tooltips (GDD-958).

### Evidence
- Unity Test Runner, EditMode, results file written 06:24:21 EST on December 16, 2026: 97 tests, 97 passed, 0 failed (61 existing plus 36 new).
- Owner Play check on December 16, 2026: crouch tap, prone by hold, Q and E lean, Q+E tip-toe without flick, the aim box and the Inspector tooltips worked. Walk, run and sprint results were not itemized in the report.
- Values saved in the scene at commit 768fc5f: tipToeRaise 0.1, crouchTipToeEyeFraction 0.9, leanRollDegrees 0, leanOffset 0.4. The newest fields (chord window, per-key timing) were not yet serialized in the scene, so the script defaults apply.

### Limitations and not done
- All values are placeholders until the world scale is set; the standing Tip Toe Raise is 0.5 for now and will be tuned as play continues (GDD-963).
- Q and E tap and hold values are reserved for the weapon tickets; movement does not use them.
- Unity does not read the Workbench input catalog export yet.
- Not built: the standing ledge peek, NPC sight exposure while leaning, the sprite and skeleton, stamina, weapons and inventory.
- Unity editor-generated changes were committed separately on December 16, 2026 (Unity-DoDA bf83365 and 200ac42, GDD-961, GDD-962). ProjectSettings.asset and UnityConnectSettings.asset stay uncommitted because they carry Unity account identifiers (GDD-961).
## Export status

Proposed and approved text written December 16, 2026 with records GDD-945 to GDD-950. Implementation and acceptance recorded December 16, 2026 in GDD-953 to GDD-960.