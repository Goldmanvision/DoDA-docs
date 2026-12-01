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
- Record the aim-box size and the yaw limit. The legacy hand-swap thresholds are recorded below, but the yaw limit they scale with was not read.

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
| Q and E | Left and right lean | Tap selects the left or right weapon. Hold leans and aims it |
| Z and X | Equip left or right hand weapon | Not mentioned in the Unity decisions |
| V | Weapon secondary and swap hands | Swaps the active hand. In akimbo, holding it aims both weapons |
| N | Toggle akimbo | Not mentioned in the Unity decisions |
| Right mouse | Deadzone aim mode | Aims with the deadzone aim box |
| 1 to 4 | Fixed: holster, B92 pistols, shotgun, MP5KSD | Slots bound from TAPLINE, 4 for now |
| Tab | FOIMS-X next category | Opens TAPLINE |

### Still open

- Tab is used by the legacy FOIMS-X UI and by the TAPLINE decision. Whether they apply in different input modes is undecided.
- How `LeanInput.zs` handles Q and E, such as tap, hold or toggle, was not read.

## Legacy source reading, December 1, 2026

Source: local `E:\Dev\doda-core` at `c97e60e`, files `LeanInput.zs`, `LeanController.zs`, `HandSwapController.zs`, `AkimboInputHandler.zs` and `HandState.zs`, read as written. The code was not run, so which behaviors were playable is unconfirmed. This is legacy evidence, not approved Unity design.

### Lean

- Q and E are read as held buttons. Lean follows the key while held and returns to center on release. It is not a toggle and has no tap behavior. Q and E together cancel the lean.
- The view moves sideways by the lean amount times the lean distance, with smoothing of 0.25 per update. The default distance is 20.0 map units, clamped between 8.0 and 40.0, changed in steps of 2.0. Only the scroll-down input is wired, and scroll up is disabled in `LeanInput.zs`, so the distance can be reduced but not increased.
- These two files contain no tilt and no wall check, and they do not refer to stance. Other files were not read.
- When a lean starts, the matching hand is locked. Q locks the left hand and E locks the right. The lock ends when the lean ends.

### Hand swap

- Lean lock has the highest priority, unless the swap input is pressed in the same update.
- The swap input switches to the opposite hand. While deadzone aim is held, that choice is locked against automatic selection until deadzone aim ends. Where the input comes from was not read. `KEYCONF` binds V to the weapon secondary action.
- With deadzone aim held and no lock, the hand follows the reticle. A gap of 30 percent of the yaw limit to the right selects the right hand, and 30 percent to the left selects the left hand. The band between holds the current hand. The yaw limit value was not read.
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
- Legacy akimbo is a toggle on N. The Unity decision is to hold V, returning to the previous mode on release.
- Legacy hand selection can follow the reticle side in deadzone aim. Whether that also applies in Unity is undecided.

See [Input Bindings](InputBindings.html).
