# Ticket 01 - Test Room, Free Aim, and Sprite Import

Date approved: November 23, 2026
Status: APPROVED / SCOPE LOCKED (scope variance noted, pending review; see Scope variance below)
Implementation: Slice 1 (items 1-3) installed in Unity-DoDA and committed with Tickets 02 and 03 as d889ef4aad22 (NA-211, hash corrected in NA-214), pushed to GitHub; items 4-5 have no recorded work or evidence (see Status correction)
Acceptance: Editor checks for items 1-3 user-reported as passed (scope variant); sprite, standalone and acceptance review pending

## Deliverable

A separate Unity test scene where the player moves around a simple room, moves a reticle without turning the camera, and views a representative sprite imported using a documented recipe. Leave SampleScene unchanged as the known-good baseline.

## Locked work and acceptance criteria

### 1. Test room

Create a small room with a floor, walls, a spawn point, and visible landmarks using placeholder geometry.

Pass: player spawns in the room, moves, and collides with the walls.

### 2. Decoupled aiming

Mouse input moves a reticle within a bounded screen area. Camera rotation stays fixed during this test. At the boundary, the reticle clamps without dragging or turning the camera.

Pass: sweep the mouse in every direction; reticle follows and stops at its limits while camera orientation remains unchanged. Player movement remains available.

### 3. Input ownership

A temporary toggle switches between field input and a UI-only test mode. This stands in for FOIMS-X; it is not an actual FOIMS-X screen.

Pass: UI mode suppresses player movement and field reticle input. Returning to field mode restores controls without an input jump.

### 4. Sprite import recipe

Import one representative sprite. Document source and imported asset locations, pivot, pixels per unit, filtering, orientation, and relevant transparency settings.

Pass: import a second sprite using only the recipe. It displays at the intended scale and alignment without guesswork.

### 5. Standalone verification

Build the test scene for Windows x64 Mono and launch it outside the Editor.

Pass: repeat movement, aiming, input-switching, and sprite checks in the standalone player. Record differences from Editor Play Mode. Prior setup smoke tests do not satisfy these ticket-specific checks.

## Explicit exclusions

- Combat and weapon systems.
- Edge-driven camera turning.
- Actual FOIMS-X screens.
- Personnel/task simulation.
- Save/load systems.
- Workbench integration.
- NPC AI and VR.

Reticle clamping is approved for this test, not committed as the final aiming model. Scope changes require separate review.

## Implementation guards

Before preparing changes, inspect applicable repository rules, current branch/worktree identity, input configuration, installed packages, and relevant scene structure. Preserve existing local changes. Exact implementation files, bindings, tuning, and technical choices remain to be reviewed against the current project.

No commit, push, branch switch, cleanup, or overwriting of unrelated assets is authorized by scope approval alone. Future CLI blocks must include a copy-to-clipboard step.

## Evidence checklist

- [x] Implementation installed and changed files identified. (Slice 1 scripts installed and hash-verified; see NA-200.)
- [x] Editor movement and collision checks passed. (User-reported, Editor Play Mode; see NA-201.)
- [ ] Editor reticle clamp and fixed-camera checks passed. (Not tested as written: the tested build uses RMB aim, edge turn and mouselook; see Scope variance.)
- [x] Editor input ownership and no-jump checks passed. (User-reported, Editor Play Mode; see NA-201.)
- [ ] Second sprite imported from the recipe successfully.
- [ ] Windows x64 Mono ticket build completed.
- [ ] Standalone ticket checks passed; differences recorded.
- [ ] Ticket acceptance explicitly reviewed.

## Scope variance and implementation record

Recorded November 26, 2026 (register records NA-200 and NA-201).

- Installed: FieldInputRouter, TestRoomPlayerMover, ReticleAim and TestRoomSceneBuilder under Assets/DoDA/TestRoom in E:\Dev\Unity-DoDA (Unity 6000.3.29f1, Input System 1.20.1, URP 17.3.0), plus a generated Assets/Scenes/TestRoom.unity. SampleScene is unchanged. Nothing is committed.
- Scope variance: the tested build differs from locked item 2. Holding RMB shows the aim box; the box edge zone turns the player and camera; mouselook is active when the aim box is off; movement is facing-relative. Edge-driven camera turning is listed under Explicit exclusions, and scope changes require separate review. This variance is pending that review.
- Editor results (user-reported, no per-check notes): movement and wall collision, RMB aim with edge turn, mouselook with the aim box off, and the Tab Field/UI toggle without input jump all passed.
- Not done: sprite import recipe (item 4), Windows x64 Mono build and standalone checks (item 5), and ticket acceptance review.
- Limitations: results are user-reported; the Standalone scripting backend was not explicitly confirmed; the earlier blank-scene cause was not established.

## Status correction

Recorded November 26, 2026 (register record NA-212).

- Implementation is not paused. Slice 1 (items 1-3) is installed and committed on main as d889ef4aad22 with Tickets 02 and 03 (NA-211; the original hash 9f118ad1cf3b was replaced when Git LFS was removed, NA-214). It was pushed to GitHub on November 27, 2026.
- Tickets 02 and 03 were accepted separately. Ticket 01 acceptance has not been reviewed and is not established here.
- Item 4 (sprite import recipe) and item 5 (standalone verification) have no recorded work or evidence under this ticket. Windows build results recorded for Ticket 02 are not credited to Ticket 01 without review.
- The reticle clamp and fixed-camera checklist item remains untested as written, because of the scope variance recorded above.
- The Export status paragraph below is historical: its register records NA-200 and NA-201 have since been exported.

## Export status

This is a downloadable artifact, not a verified workstation installation or a local Markdown/CSV integration. Local exports remain pending confirmation of the active batch, exact target filenames, schemas, and current file identities under E:\Dev\Unity Hub\Documentation\Unity-DoDA.
