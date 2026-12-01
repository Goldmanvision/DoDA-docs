# Ticket 03 - Aim Box Edge-Turn Rework

Date approved: November 26, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Installed in Unity-DoDA on main, uncommitted (ReticleAim.cs and TestRoomPlayerMover.cs replaced)
Acceptance: ACCEPTED by user November 26, 2026 (record NA-210); Editor and standalone checks were user-reported without per-check detail

## Deliverable

In the Ticket 01 TestRoom scene, with the aim box held, the player turns only while the mouse keeps pushing outward against a clamped aim-box edge. Turning stops the same frame the mouse stops, even with the reticle resting at an edge or corner. SampleScene stays unchanged.

## Basis

Read-only inspection of the working tree (November 26, 2026, 02:51 and 02:54) shows: ReticleAim.cs computes EdgeTurn from the reticle position inside an outer edge zone (0.15 of the box), not from mouse movement; TestRoomPlayerMover.cs applies EdgeTurn as EdgeTurn x yawSpeed (120 deg/s) x deltaTime for yaw and EdgeTurn x pitchSpeed (90 deg/s) x deltaTime for pitch, so a resting reticle in the edge zone keeps turning the player. Aim-box-off mouselook uses the raw mouse delta x 0.1 with no deltaTime and already stops with the mouse. TestRoomPlayerMover.cs line 48 is the only consumer of EdgeTurn.

## Locked work and acceptance criteria

### 1. Turn from clamped movement

ReticleAim computes the turn from the part of each frame mouse movement that the clamp absorbed (position before clamping minus position after). The position-based edge-zone ramp is removed. TestRoomPlayerMover applies the value in degrees per mouse count with no deltaTime, like mouselook. Yaw gain and pitch gain are serialized test values starting at the existing mouselook value of 0.1.

Pass: a stationary mouse gives zero turn at any reticle position, including edges and corners.

### 2. Outward push turns, stop stops

Pass: outward movement at an edge turns in proportion to the movement and stops the same frame the mouse stops.

### 3. No false turning

Pass: inward movement and movement away from the edges give no turn.

### 4. Independent axes

Pass: yaw and pitch turn independently, and a corner push turns both. Pitch stays clamped to the existing limit.

### 5. Unchanged behavior

Pass: aim-off mouselook is unchanged. Releasing the aim button resets the reticle and the turn with no input jump.

### 6. Verification

Editor checks first, then a rebuilt Windows x64 Mono player using the existing Ticket 02 build helper. Repeat items 1-5 in the player and record differences from Editor Play Mode.

## Explicit exclusions

FOIMS-X overlay and Personnel directory; movement and collision; the look of the aim box and reticle; new input actions; CSV schema import work; catalog navigation; the game clock; final tuning of gains; changes to Ticket 02. Scope changes require separate review.

## Assumptions to verify before implementation

- The change covers both yaw and pitch (assumed from the request; approved as drafted).
- Starting gains of 0.1 degrees per mouse count are test values.
- The edgeZone, yawSpeed and pitchSpeed fields become unused; removing them changes the serialized TestRoom.unity, which is currently untracked.
- The cause is established from code inspection only; behavior in play was not measured.
- Ticket 01 documentation statements about its implementation status are outdated and unreviewed.

## Implementation guards

Inspect the current files and git status first. Preserve all existing local changes, including uncommitted Ticket 01 and Ticket 02 work. No commit, push, branch switch or cleanup without separate authorization. Every CLI block copies its output to the clipboard.

## Evidence checklist

- [x] Implementation installed and changed files identified. (Hash-verified install; see NA-208.)
- [x] Editor aim-box edge-turn checks passed. (User-reported All tests successful, Editor Play Mode, no per-check detail; see NA-208.)
- [x] Windows x64 Mono ticket build completed. (build-summary.txt shows result=Succeeded with Mono2x; player assembly contains edgeYawGain and not edgeZone; see NA-209.)
- [x] Standalone ticket checks passed; differences recorded. (User-reported all tests successful; window size and differences not reported; see NA-209.)
- [x] Ticket acceptance explicitly reviewed. (User accepted Ticket 03 on November 26, 2026 with named gaps; see NA-210.)

## Implementation record

Recorded November 26, 2026 (register record NA-208).

- Installed in Unity-DoDA on main, uncommitted: ReticleAim.cs (1973 bytes, SHA-256 prefix 50337F8F3DE3) and TestRoomPlayerMover.cs (3213 bytes, AA7B6F094DBC). Snapshot: E:\Dev\Unity-DoDA-backups\ticket003-code-20261126-134622.
- EdgeTurn is the mouse movement absorbed by the clamp, applied in degrees per mouse count (edgeYawGain and edgePitchGain, 0.1 each), no deltaTime. The edgeZone ramp and the yawSpeed and pitchSpeed fields were removed.
- Editor results (user-reported, no per-check notes): All tests successful.
- Not reported: Console compile output; whether gains were changed.
- Not done: Windows x64 build, standalone checks, acceptance review and commit decision.

## Standalone build record

Recorded November 26, 2026 (register record NA-209).

- Build: Windows x64 Mono player of TestRoom.unity in E:\Dev\Unity-DoDA-builds\ticket03\20261126-140012; build-summary.txt shows result=Succeeded, Mono2x, 0 errors, 0 warnings, 3.5 seconds. The exe is 667136 bytes.
- Player code check: Assembly-CSharp.dll (SHA-256 prefix 8CE23524C3B1) contains edgeYawGain and edgePitchGain and not edgeZone, yawSpeed or pitchSpeed.
- Standalone checks: user-reported All tests successful, no per-check detail.
- Not reported: window size and scaling, Editor-versus-standalone differences.
- Not done: ticket acceptance review and commit decision. (The earlier Implementation record line listing the build as not done is superseded by this record.)

## Acceptance record

Recorded November 26, 2026 (register record NA-210).

- The user accepted Ticket 03 in chat at 14:41 EST and stated that all tests passed.
- Named gaps: no per-check detail; window size, scaling and Editor-versus-standalone differences not reported; gains of 0.1 are untuned test values.
- Not done: commit decision. A commit scope proposal exists but is not approved.

## Commit record

Recorded November 26, 2026 (register record NA-211).

- Committed on main as d889ef4aad22 (parent 2c2487c95ac2) together with Tickets 01 and 02 in one commit of 57 added files. The original local hashes (9f118ad1cf3b, parent 9dd64352349c) were replaced when Git LFS was removed before the first push (NA-214). Pushed to https://github.com/Goldmanvision/Unity-DoDA on November 27, 2026.
- Earlier "commit decision not done" lines on this page are superseded by this record.

## Export status

This ticket text was exported to the DoDA documentation by a guarded local export (register record NA-207). It is not an implementation record.
