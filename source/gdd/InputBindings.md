# Input Bindings

Status: WIP. Basis: owner statements on December 1, 2026. Nothing here is implemented or verified in Unity. The legacy prototype bindings are on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) and were not compared with these.

## Owner-set keys

| Key | Action | Notes |
| --- | --- | --- |
| V | Hand swap, or the special weapon action in single weapon mode | What V does in dual wield and akimbo is not stated |
| C | Toggle dual wield | |
| B | Toggle akimbo | Akimbo is a dual wield submode |
| TAB | Open TAPLINE | Objectives and inventory. The TAPLINE design is undecided |
| 1 | Select equipment or weapon slot 1 | |
| 2 | Select equipment or weapon slot 2 | |
| 3 | Select equipment or weapon slot 3 | |
| 4 | Secondary special weapon action | Clear a jam, set the fire mode |
| Z | Go prone or hide | |
| Left Ctrl | Tap to crouch | |
| Left Ctrl, held | Go prone or hide | Same result as Z |

The mouse buttons and the right mouse modes are on [Spellcasting Architecture](SpellcastingArchitecture.html). A spell hand counts as a selectable weapon, so the slot keys apply to spells as well.

## Stances

Crouch is a tap of Left Ctrl. Prone or hide is either Z or a held Left Ctrl. What hiding does, and where it is allowed, is not defined.

## Proposed Unity actions

This is a proposal only. The action names follow the table above.

| Action | Binding | Input type |
| --- | --- | --- |
| HandSwap | V | Button |
| ToggleDualWield | C | Button |
| ToggleAkimbo | B | Button |
| OpenTapline | TAB | Button |
| SelectSlot1 to SelectSlot3 | 1 to 3 | Button |
| SpecialAction2 | 4 | Button |
| ProneHide | Z | Button |
| Crouch and ProneHide | Left Ctrl | A tap and a hold on the same key. Check the Input System package manual for tap and hold interactions |

## Open items

- Z was left open as a hand input in the earlier spellcasting drafts, along with X. Z is now prone or hide, so which keys the hands use, if any, is unresolved.
- What hiding means, and where it is allowed.
- What V does in dual wield and akimbo.
- The fire button outside akimbo.
- Whether the number keys select the slot for one hand or for both.
- Whether Left Ctrl needs a time limit to tell a tap from a hold.
