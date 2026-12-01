# Ticket 02 - FOIMS-X Overlay and Personnel Directory

Date approved: November 26, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Installed in Unity-DoDA on main, uncommitted (model, sample data, view state, overlay controller, UI files, setup menu, router patch)
Acceptance: ACCEPTED by user November 26, 2026 (record NA-206); Editor and standalone checks were user-reported without per-check detail

## Deliverable

In the Ticket 01 TestRoom scene, Tab opens a full-screen FOIMS-X overlay (UI Toolkit) showing a Personnel directory: a list plus a selected-person detail pane with a status badge and Workload and Skill bars. Data comes from sample Personnel V1 snapshots through a replaceable adapter. Tab closes it. SampleScene stays unchanged.

## Behavioral reference

The existing DoDA FOIMS-X Personnel V1 (ZScript in doda-core, branch feature/workbench-data-bridge) is the behavioral reference only. The Unity version is new C# with no ZScript reuse. Reference facts: records carry PersonIdText (canonical key), DisplayName, Status, Skill, Workload and a three-part assignment (assignment ID, task ID, task title) that must be all blank or all filled; selection is keyed by PersonIdText, never row index.

## Locked work and acceptance criteria

### 1. Overlay and input ownership

Tab opens and closes the overlay, replacing the Ticket 01 stand-in toggle. Opening shows the cursor.

Pass: opening suppresses movement, mouselook and the aim box; closing restores them with no input jump. Tab is not double-handled by UI focus navigation.

### 2. Personnel V1 model, validation and adapter

C# model mirroring the V1 record and snapshot metadata (ApiVersion, RevisionText, StrategicMinutesText, Count), loaded through an adapter interface from documented sample data (invented, marked as such).

Pass: a valid snapshot populates; blank or duplicate person IDs, blank names, invalid Status values and mixed assignment triples are rejected with a named reason.

### 3. Directory list and detail

List rows show name, status (AVAILABLE green, ASSIGNED yellow, UNAVAILABLE red, else UNKNOWN) and assignment classification (UNASSIGNED, ASSIGNED, INVALID). The detail pane shows name, status badge, assignment, Skill and Workload as bars with numbers, and the task title when assigned.

Pass: at least 8 sample records covering every status and assignment combination display correctly. Workload bar range 0-100 (authored). Skill range 0-100 is an ASSUMPTION pending a source.

### 4. Selection and navigation

Mouse click, plus Up/Down, PageUp/PageDown (5 rows), Home/End, Enter to select, Backspace to clear.

Pass: selection survives refresh and re-sort by PersonIdText; no automatic fallback selection; a selected person missing from a new snapshot shows the "selected person disappeared" state.

### 5. View states

Unavailable, invalid version, empty, stale (a rejected snapshot after an accepted one keeps the last accepted data), selected-person-disappeared, and populated. Temporary test controls switch between sample snapshots.

Pass: each state is visibly distinct and behaves as the reference describes.

### 6. Verification

Editor checks, then Windows x64 Mono build; repeat items 1-5 outside the Editor, check resolution and scaling, and record differences from Editor Play Mode.

## Explicit exclusions

Facilities, Catalog and Assignments panels; extended condition bars (injury, fatigue, stress, loyalty and similar); simulation; assignment or task editing; native bridge and DoDA.zs integration; Workbench integration; save/load; final art; in-world (world-space) FOIMS-X; VR and controllers. Scope changes require separate review.

## Assumptions to verify before implementation

- Skill range 0-100 is assumed; the sources read do not state it.
- The behavioral reference was read from the GitHub branch, not the local working tree; local parity is unchecked.
- The Status mapping (0 AVAILABLE, 1 ASSIGNED, 2 UNAVAILABLE) comes from the GitHub renderer.
- UI Toolkit was chosen from Unity documentation pages for other versions; confirm against the installed 6.3 Manual before implementation.
- Whether Tab is consumed by UI Toolkit focus navigation is untested.
- Sample personnel data is invented; no authored personnel records exist in the Content Workbench CSVs.

## Implementation guards

Inspect repository rules, branch/worktree state, installed packages and UI configuration first. Preserve existing local changes, including the uncommitted Ticket 01 work. No commit, push, branch switch or cleanup without separate authorization. Every CLI block copies its output to the clipboard.

## Evidence checklist

- [x] Implementation installed and changed files identified. (Part 1 and Part 2 installs hash-verified; see NA-203.)
- [x] Editor overlay and input-ownership checks passed. (User-reported, Editor Play Mode; see NA-203.)
- [x] Editor data validation checks passed. (User-reported, Editor Play Mode; see NA-203.)
- [x] Editor list, detail and bar checks passed. (User-reported, Editor Play Mode; see NA-203.)
- [x] Editor selection and navigation checks passed. (User-reported, Editor Play Mode; see NA-203.)
- [x] Editor view-state checks passed. (User-reported, Editor Play Mode; see NA-203.)
- [x] Windows x64 Mono ticket build completed. (build-summary.txt shows result=Succeeded with Mono2x; see NA-205.)
- [x] Standalone ticket checks passed; differences recorded. (User-reported all tests successful; no differences or per-check detail reported; see NA-205.)
- [x] Ticket acceptance explicitly reviewed. (User accepted Ticket 02 on November 26, 2026 with named gaps; see NA-206.)

## Implementation record

Recorded November 26, 2026 (register record NA-203).

- Installed in two hash-verified parts in E:\Dev\Unity-DoDA on main, uncommitted: Personnel model and validator, invented sample data, view state, UI Toolkit overlay controller, UXML and USS, an Editor setup menu, and a ModeChanged event added to the Ticket 01 FieldInputRouter.
- Editor results (user-reported, no per-check notes): all five Editor criteria passed.
- Assumptions in the implementation: API version 1 only; only a negative Status is rejected; Skill range 0-100; sample data invented.
- Not done: ticket acceptance review and commit decision. (Build and standalone checks recorded in NA-205.)

## Standalone build record

Recorded November 26, 2026 (register record NA-205).

- Build: Windows x64 Mono player of TestRoom.unity in E:\Dev\Unity-DoDA-builds\ticket02\20261126-021942; build-summary.txt shows result=Succeeded and Mono2x.
- Standalone checks: user-reported All tests successful, no per-check detail.
- Not reported: window size and scaling, row clicks, the footer diagnostic, Editor-versus-standalone differences.
- Not done: ticket acceptance review and commit decision.

## Acceptance record

Recorded November 26, 2026 (register record NA-206).

- The user accepted Ticket 02 in chat at 02:50 EST with named gaps: no per-check detail, resolution and scaling not reported, Editor-versus-standalone differences not reported, Skill range assumed.
- Selection highlight slightly too tall; deferred as placeholder UI.
- Follow-ups are proposals only: Ticket 01 aim-box edge-turn change, expanded CSV schema imports, Unity FOIMS-X catalog navigation, then a tick-based game clock (debug rate 1 second = 1 minute).
- Not done: commit decision.

## Commit record

Recorded November 26, 2026 (register record NA-211).

- Committed on main as d889ef4aad22 (parent 2c2487c95ac2) together with Tickets 01 and 03 in one commit of 57 added files. The original local hashes (9f118ad1cf3b, parent 9dd64352349c) were replaced when Git LFS was removed before the first push (NA-214). Pushed to https://github.com/Goldmanvision/Unity-DoDA on November 27, 2026.
- Earlier "commit decision not done" lines on this page are superseded by this record.

## Export status

This ticket text was exported to the DoDA documentation by a guarded local export (register record NA-202). It is not an implementation record.
