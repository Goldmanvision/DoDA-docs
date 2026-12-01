# Prototype Controls and Weapon Handling

Status: WIP. Evidence: Project Files copy of `KEYCONF` and the weapon include list in `zscript.txt`, plus owner statements. `KEYCONF` was compared with the GitHub branch `feature/workbench-data-bridge` on 2026-12-01. The bindings table matches it, and the UI controls section was added from it. The local repository (`E:\Dev\doda-core`, commit `11409f98`) was compared on 2026-12-01 and its `KEYCONF` matches the branch.

## Overview

The prototype separates carrying a weapon from aiming it. While a weapon is held, the camera and weapon stay centered with no crosshair. Holding right mouse switches to a deadzone aim mode, which the files bind to a deadzone state set to 1 while held and 0 on release. This matches the owner's aim-box description. Weapons are handled by hand: reloading, racking and fire-mode changes each have their own input. The player-facing description is on [Player Character](PlayerCharacter.html).

## Key bindings

| Action | Default key | Mechanism in KEYCONF |
| --- | --- | --- |
| Use | F | +use |
| Left lean | Q | +user1 |
| Right lean | E | +user2 |
| Reload | R | +reload |
| DoDA aim mode | Right mouse | Deadzone state 1 while held, 0 on release |
| Equip left hand weapon | Z | doda_equip_left |
| Equip right hand weapon | X | doda_equip_right |
| Cycle left-hand fire mode | C | +user3 |
| Cycle right-hand fire mode | B | netevent DoDA_CycleRightFireMode |
| Weapon secondary and swap hands | V | doda_weapon_secondary |
| Toggle akimbo | N | netevent DoDA_ToggleAkimbo |
| Toggle dual wield | No default key | netevent DoDA_ToggleDualWield |
| Select B92 pistols | 2 | slot 2 |
| Select shotgun | 3 | slot 3 |
| Select MP5KSD | 4 | slot 4 |
| Holster | 1 | use DoDAHolster |

Legacy aliases also exist for a pistol swap, a manual fire mode and a pistol swap lock, with no default keys.

## FOIMS-X UI controls

The branch `KEYCONF` also defines a separate DoDA UI Controls section. Each action is an alias that only prints a message saying the control requires an eligible gameplay input context. The SemanticUIInput region of `zscript.txt` includes `DoDA/UI/DoDAInputActions.zs`, which was not read.

| Action | Default key |
| --- | --- |
| FOIMS-X open and close | O |
| Action 1, primary and select | Enter |
| Action 2, back and close | Escape |
| UI clear selection | Backspace |
| UI previous entry | Up arrow |
| UI next entry | Down arrow |
| UI previous five entries | Page Up |
| UI next five entries | Page Down |
| UI first entry | Home |
| UI last entry | End |
| UI next category | Tab |

## Weapon classes

The WeaponSystem region includes HandState, DetachableMagazineState, HandSwapController, SpriteAnimator, WeaponBase, AkimboInputHandler, Casing, Tracer, Holster, PistolBase, B92Left, B92Right, Shotgun, MP5KSD, MP5ModeHandler and AmmoDispenser. The CVARINFO file sets the default aim sensitivity to 0.20.

## Owner statements not found in the files

- No crosshair while a weapon is held, a crosshair in a centered aim box while right mouse is held, and edge-of-box camera turning in Unity.
- The shotgun is loaded one shell at a time with R, and the secondary action racks it or changes the MP5 fire mode.
- Akimbo is pistol-only and fires each pistol independently. Dual wield keeps one weapon active, and crossing the aim-box midpoint swaps the active hand.
- The owner wrote Beretta M92 and MP5. The code names are B92 and MP5KSD.

## Open items

- Compare the weapon code bodies with the local repository. `KEYCONF`, `CVARINFO` and the include list were checked against the local `E:\Dev\doda-core` at `c97e60e` on December 1, 2026, see below.
- The legacy aim-box limits are 12.0 yaw and 8.0 pitch, and the hand-swap thresholds that scale with the yaw limit are recorded below. Unity values are undecided.

## Local comparison, December 1, 2026 (commit c97e60e)

Source: local `E:\Dev\doda-core`, branch `feature/workbench-data-bridge`, HEAD `c97e60e`. The local `KEYCONF` has 142 lines and 4,874 bytes. The local `CVARINFO` has 31 lines and 916 bytes.

### Verified in the local repository

- Every row of the key bindings table and the FOIMS-X UI controls table matches the local `KEYCONF`.
- The legacy aliases for a pistol swap, a manual fire mode and a pistol swap lock exist in the local `KEYCONF` with no default keys.
- The local `CVARINFO` has the `DODA_UI_ACTIONS_V1` section with the user variable `doda_debug_ui_input`. This is consistent with the branch copy described on the overview page. The two were not compared byte for byte.

### Legacy bindings and the December 1 Unity decisions

The legacy bindings are evidence, not approved design. The Unity input decisions are on [Input Bindings](InputBindings.html).

| Key | Legacy `KEYCONF` | Unity decision |
| --- | --- | --- |
| Q and E | Left and right lean | Tap selects the left or right weapon. Hold leans and aims it. Releasing exits the lean. Both held together raise the player slightly (tip-toe) |
| Z and X | Equip left or right hand weapon | Legacy hand inputs do not carry over as a pair: Unity X toggles swap lock; see Input Bindings for Z |
| V | Weapon secondary and swap hands | Switch and special weapon action, and the hand swap in dual wield. Holding it in akimbo mode gives the akimbo aim box, which aims both weapons as one |
| N | Toggle akimbo | Unassigned in Unity. Akimbo is the B key and dual wield is the C key |
| Right mouse | Deadzone aim mode | Aims with the deadzone aim box |
| 1 to 4 | Fixed: holster, B92 pistols, shotgun, MP5KSD | Slots bound from TAPLINE, 4 for now |
| Tab | FOIMS-X next category | Opens TAPLINE |

### Still open

- Tab is used by the legacy FOIMS-X UI and by the TAPLINE decision. Whether they apply in different input modes is undecided.
- How `LeanInput.zs` handles Q and E was read on December 1, 2026, see Legacy source reading below.

## Legacy source reading, December 1, 2026

Source: local `E:\Dev\doda-core` at `c97e60e`, files `LeanInput.zs`, `LeanController.zs`, `HandSwapController.zs`, `AkimboInputHandler.zs` and `HandState.zs`, read as written. The code was not run, so which behaviors were playable is unconfirmed. This is legacy evidence, not approved Unity design.

### Lean

- Q and E are read as held buttons. Lean follows the key while held and returns to center on release. It is not a toggle and has no tap behavior. Q and E together cancel the lean.
- The view moves sideways by the lean amount times the lean distance, with smoothing of 0.25 per update. The default distance is 20.0 map units, clamped between 8.0 and 40.0, changed in steps of 2.0. Only the scroll-down input is wired, and scroll up is disabled in `LeanInput.zs`, so the distance can be reduced but not increased.
- These two files contain no tilt and no wall check, and they do not refer to stance. Other files were not read.
- When a lean starts, the matching hand is locked. Q locks the left hand and E locks the right. The lock ends when the lean ends.

### Hand swap

- Lean lock has the highest priority, unless the swap input is pressed in the same update.
- The swap input switches to the opposite hand. While deadzone aim is held, that choice is locked against automatic selection until deadzone aim ends. The input is a console variable read in `WeaponBase.zs`, and a press is detected when the value goes from up to down. `KEYCONF` binds V to the weapon secondary action.
- With deadzone aim held and no lock, the hand follows the reticle. A gap of 30 percent of the yaw limit to the right selects the right hand, and 30 percent to the left selects the left hand. The band between holds the current hand. The yaw limit is 12.0, set in `DoDAPlayerBase.zs`, so the hold band is 3.6 on each side.
- Outside deadzone aim, the hand does not change by itself.
- A pistol swap lock toggle exists. Its effect is not in this file.

### Akimbo and dual wield

- N toggles akimbo. Entry needs both B92 pistols in inventory with one of them readied, and fails otherwise. The right pistol becomes the ready weapon and the left is drawn on a second weapon layer.
- Exit restores the weapon of the hand it was entered from.
- Akimbo clears on death, respawn, map load or unload, and when the ready weapon is not a pistol.
- Dual wield exists only as a mode value. Its toggle prints that it is not implemented in this proof.
- Holding Z or X and pressing a slot key sends a hand weapon request. The handler only prints it as a routing proof. Nothing is assigned.

### Comparison with the Unity decisions

- Legacy V toggles to the opposite hand. The Unity decision keeps V as the hand swap and adds aim mode for both weapons while it is held in akimbo.
- Legacy hold Q or E leans and locks the matching hand. The Unity decision keeps this and adds tap to activate the weapon. The tap behavior and timings are new.
- Legacy akimbo is a toggle on N. In Unity, B enters akimbo, C enters dual wield, and holding V in akimbo mode gives the akimbo aim box. Holding V enters Akimbo Aim; releasing V returns to regular Akimbo without the aim box. B and C are mode toggles. An earlier version of this page said akimbo is hold V. That was a misreading, corrected on December 1, 2026.
- Legacy hand selection follows the reticle side in deadzone aim. The owner decided on December 1, 2026 that this carries over to Unity in dual wield.

See [Input Bindings](InputBindings.html).

## Owner decisions on the legacy comparison, December 1, 2026

### Decided by the owner

- All legacy weapon behaviors, except spells, were active in the prototype. This is an owner statement. It was not checked by running the build.
- Legacy weapon slots held hardcoded weapons through the GZDoom binds. Unity replaces this with the bindable slot system recorded on [Input Bindings](InputBindings.html).
- Reticle-side hand selection in dual wield carries over from legacy to Unity, including its hysteresis hold band.
- Releasing Q or E exits the lean.
- Holding Q and E together raises the player slightly, by a few real-world inches, like standing on tip-toe. It works in any stance. Legacy cancelled the lean in this case instead.
- B enters akimbo, C enters dual wield, and N is unassigned. V is the switch and special weapon action, and the hand swap in dual wield. Holding V in akimbo mode gives the akimbo aim box.

### Purpose of this legacy documentation

The owner wants the legacy behaviors documented thoroughly so that important details are not forgotten during Unity development. Examples named by the owner are reticle-side hand selection, aim box hysteresis, and Q and E held together.

### Still open

- Resolved: B toggles Akimbo and C toggles dual wield.
- Resolved: releasing V closes only Akimbo Aim and leaves regular Akimbo active.
- The size of the Unity hysteresis band. The legacy band is 30 percent of the yaw limit on each side, which is 3.6 with the legacy yaw limit of 12.0.
- The Unity aim-box size. The legacy limits are 12.0 yaw and 8.0 pitch, so the box is 24 by 16 degrees in total.
- What the special weapon action does for each weapon. The owner statements above give racking the shotgun and changing the MP5 fire mode. The legacy code racks the shotgun and cocks the MP5KSD; see Legacy request gate and weapon handlers below.

## Legacy deadzone HUD and parameter sources, December 1, 2026

Source: local `E:\Dev\doda-core` at `c97e60e`, files `UI\FieldAgent\HUDDeadzone.zs`, `HUDDeadzoneBridge.zs` and a read-only search of the `DoDA` source tree. The code was read as written and not run. These are legacy values, not Unity decisions.

### Aim box values

- The yaw limit is 12.0. It is set in `CharacterClasses\DoDAPlayerBase.zs`, and `HUD.zs` and `WeaponBase.zs` read it through `GetDeadzoneYawLimit`. The HUD passes it to `Tan`, so the unit is degrees.
- The player base file clamps requested yaw to plus or minus the limit and passes the excess to the view, see Legacy deadzone input and swap pipeline below.
- The hand-selection hold band is 30 percent of the yaw limit on each side, which is 3.6.
- The pitch limit is 8.0, set in the same place. The aim box is 24 degrees wide and 16 degrees tall in total.

### How the aim box is drawn

- The box and reticle are drawn only while deadzone aim is active.
- The box is a thin green outline, 2 pixels wide, at low opacity. It is centered in the view window. Its half-width is the tangent of the yaw limit times the focal length, and its half-height uses the pitch limit the same way.
- The reticle is a small red X with arms of 4 pixels, drawn as lines 2 pixels thick.
- The projection uses a 4:3 reference field of view. Negative yaw is screen-right and positive pitch is screen-down. The reticle position uses the tangent of the yaw and pitch gaps.
- The lean offset is passed to the draw function but is not used inside it. `HUDDeadzoneBridge.zs` only reads the lean offset from the player.

### Swap input and gating

- The swap input is the console variable `doda_swap_beretta`, read in `WeaponBase.zs`. A press is detected when the value goes from up to down.
- The manual-swap resolution and the secondary and manual-control calls require that Akimbo is not active. The initial desired-hand calculation runs before that gate, but the later request gate also requires that Akimbo is not active, so no swap request is sent in Akimbo.
- The pistol swap lock rejects non-manual requests at its lock check. Manual requests bypass that check, not all subsequent request checks. The legacy physical key mapping is not established by this check.
- `WeaponBase_bak.zs` sits in the same folder with similar swap code. It is treated as a backup copy, not as current behavior.

### Still open

- Mouse sensitivity and the trackball response value, and the rest of `DoDAPlayerBase.zs` between lines 45 and 135, which were not read.
- The unread code in `WeaponBase.zs` between the lines read, the source of the fire lock value, and the shotgun rack logic in `Shotgun.zs` lines 299 to 349.
- Which keys the console variables `doda_swap_beretta` and `doda_weapon_secondary` are bound to. The earlier reading recorded V as the secondary action key. Whether the swap variable is also on V was not rechecked.
- Whether `WeaponBase_bak.zs` is used at all.

## Legacy deadzone input and swap pipeline, December 1, 2026

Source: local `E:\Dev\doda-core` at `c97e60e`, files `CharacterClasses\DoDAPlayerBase.zs`, `WeaponSystem\WeaponBase.zs` and `WeaponSystem\Weapons\Pistols\PistolBase.zs`, read only in the line ranges named below. The code was read as written and not run. These are legacy values and behavior, not Unity decisions.

### Reticle input and limits

- The reticle yaw and pitch offsets live in `DoDAPlayerBase` and are the sole authority for the gap between the aim direction and the red dot.
- The limits are 12.0 for yaw and 8.0 for pitch, set once when the player starts, so they are the same for every weapon.
- Mouse input is smoothed to give a light trackball inertia: each update the smoothed value moves toward the raw value by a response factor, and the result is scaled by sensitivity. The sensitivity and response values were not read.
- Per the code comment, mouse right gives negative yaw and moves the dot right.
- Inside the box the reticle moves without turning the view. Only the input beyond a limit is passed on. The excess yaw is added to the view angle, and the excess pitch is added to the view pitch, clamped between minus 89.0 and 89.0.

### Swap pipeline in WeaponBase

- Each update reads the deadzone state, the yaw and pitch gaps and the yaw limit. Without a player agent the yaw limit falls back to 12.0.
- The inspected code first calculates a desired hand with the manual swap flag off, before the shown akimbo gating. The request gate that follows is closed in Akimbo, so this calculation does not lead to a swap request there.
- Three console variables are read, each with press detection from up to down: `doda_swap_beretta` for the hand swap, `doda_weapon_secondary` for the secondary action, and `doda_toggle_pistol_swap_lock` for the pistol swap lock.
- The lock is toggled only when the ready weapon is this weapon and a pistol is present.
- When not in akimbo and the swap is pressed, the hand is resolved again with the manual flag on. If a lean lock is active, the locked hand is updated to the new hand, so V during a lean changes which hand the lean holds.
- When not in akimbo, the secondary action calls `HandleSecondaryWeaponAction` and the swap calls `HandleManualWeaponControl`, both only if this weapon is the ready weapon. Deadzone aim becoming active calls `HandleDeadzoneAimActivated`. What these three functions do was not read.
- At the end the pistol receives `RequestHandSwap` with the requested hand and the manual flag only when the request gate is true, see Legacy request gate and weapon handlers below.

### Pistol swap lock

- In `RequestHandSwap`, non-manual requests are refused while the lock is on. Manual requests bypass this lock check only; other checks can still reject the request.
- A request for the hand already in use is ignored. The rest of the function was not read.
- The shown lock check blocks non-manual swap requests, not desired-hand calculation. Manual requests remain eligible for subsequent validation; successful execution is not guaranteed.

### Other read sites

- `GetDeadzonePitchGap` is also read in `WeaponBase.zs` at line 1160, in `MP5KSD.zs` and in `Debug\WeaponTestHarness.zs`. What these do with it was not read.
- `WeaponBase_bak.zs` was excluded from the pitch search. Whether it is used was not checked.

### Comparison with the Unity decisions

- Legacy uses separate variables for the hand swap and the secondary action. The Unity decision is that V is the switch and special weapon action and the hand swap in dual wield. How the two legacy variables map to V was not confirmed.
- Unity counterpart confirmed by the owner: X toggles swap lock. This does not establish that every legacy implementation detail carries over.

## Confirmed mode controls and evidence corrections, December 1, 2026

### Owner-confirmed Unity decisions

- B toggles Akimbo; C toggles dual wield; X toggles swap lock. N remains unassigned.
- While Akimbo is active, holding V enters Akimbo Aim and aims both weapons as one with the aim box.
- Releasing V returns to regular Akimbo without the aim box. It does not exit Akimbo or restore a previous single-weapon or dual-wield mode. Earlier statements to that effect are superseded.
- Tip-toe is available in every stance. Its height and speed remain undecided and require testing in Unity.

### Legacy evidence qualifications

- In the supplied PistolBase.zs excerpt at c97e60e, manual requests bypass the non-manual swap-lock check only. They are not guaranteed to succeed: other checks can reject them.
- In the supplied WeaponBase.zs excerpts, a desired hand is calculated before the shown akimbo gating. The later request gate requires that Akimbo is not active, so no hand swap request is sent in Akimbo in the inspected code. See Legacy request gate and weapon handlers on Prototype Controls and Weapon Handling.
- X is an approved Unity binding, not evidence that legacy used X for swap lock. Exact Unity lock implementation and interactions are not established solely by this binding decision.

### Evidence and remaining work

Owner decisions: December 1, 2026, 15:46, 15:57 and 15:59 EST. Legacy qualifications derive from the previously supplied read-only source excerpts; no additional source capture or runtime test was performed.

These decisions resolve the corresponding questions in GDD-326 and GDD-333 only where stated. Prior records retain their historical evidence and coverage. Unity aim-box dimensions, hysteresis values, detailed swap-lock interactions, tip-toe tuning and the uninspected legacy request gate remain open. Documentation integration does not claim implementation, manual document review or runtime validation.

See [Input Bindings](InputBindings.html).

## Legacy request gate and weapon handlers, December 1, 2026

Source: local `E:\Dev\doda-core`, branch `feature/workbench-data-bridge`, commit `c97e60e`. Read-only capture of `WeaponSystem\WeaponBase.zs` (SHA-256 6591D5A2), `Weapons\Shotguns\Shotgun.zs` (SHA-256 4985DC87) and `Weapons\SMGs\MP5KSD.zs` (SHA-256 2DDF53B1). The repository has untracked map autosave and backup files, which were not examined and are not tracked source changes. The code was read as written and not run. This is legacy evidence, not approved Unity design.

### Request gate

- The gate is true only when all of these hold: Akimbo is not active, a pistol is present, this weapon is the ready weapon, no weapon change is pending, the requested hand differs from the actual hand, the fire lock count is not above zero, and the weapon is not in the Reload state.
- When the gate is true, the pistol receives `RequestHandSwap` with the requested hand and the swap-pressed flag.
- Because the gate requires that Akimbo is not active, no hand swap request is sent in Akimbo in the inspected code. This resolves the question left open on this page about desired-hand calculation during Akimbo.
- Where the fire lock count is set was not read. A pipeline print function exists with an empty body.

### Handler functions

- The base class defines `HandleManualWeaponControl`, `HandleSecondaryWeaponAction` and `HandleDeadzoneAimActivated` as empty functions.
- In the base class update, the deadzone activation handler is called when aim has just become active and this weapon is ready, with no condition on Akimbo. The secondary action and the manual control handlers are called only when Akimbo is not active.
- The shotgun overrides all three. Its manual control calls its secondary action. The secondary action does nothing during an active rack animation and otherwise branches on the weapon state, such as low ready, rack wait, ready and a pending rack. Lines 299 to 349 of that logic were not captured, so the rack behavior is not recorded in full.
- When deadzone aim becomes active, the shotgun moves to the `LowerToLowReady` state if a rack is pending or the chamber is empty, unless it is already in the extended low-ready state family.
- The MP5KSD overrides only the manual control handler. It does nothing while reloading, in a burst, or in the fire, burst fire, reload or cock states. Otherwise, if the chamber is empty and the magazine has rounds, it enters the `Cock` state.
- The MP5KSD file has no override of the secondary action or the deadzone activation handler, so those do nothing for that weapon in the inspected code.
- No other non-backup `.zs` file in the `DoDA` folder declares or calls these handlers, apart from `WeaponBase.zs`.

### Comparison with owner statements

- The owner statement is that the secondary action racks the shotgun or changes the MP5 fire mode. The shotgun part matches the code. For the MP5KSD, the swap-variable control cocks the weapon, and no fire mode change appears in these handlers. The legacy table lists a separate key, B, that cycles the right-hand fire mode through its own event, and `MP5ModeHandler` was not read. How the owner statement maps to the code is unconfirmed.

### Not captured

- Binding routes: the search of the `DoDA` source folder returned no matches for the console variables or the toggle events, so the keys behind `doda_swap_beretta` and `doda_weapon_secondary` are not established by this capture.
- The part of `RequestHandSwap` after the lock check and the same-hand check, `MP5ModeHandler`, the source of the fire lock count, and the shotgun lines 299 to 349.

See [Input Bindings](InputBindings.html).
