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
- Record the aim-box size and the midpoint threshold value.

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
