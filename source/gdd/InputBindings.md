# Input Bindings

Status: WIP. Basis: owner statements on December 1, 2026. Nothing here is implemented or verified in Unity. The legacy prototype bindings are on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) and were not compared with these.

## Owner-set keys

| Key | Action | Notes |
| --- | --- | --- |
| V | Swap the active hand. In single weapon mode, the special weapon action | In dual wield, V swaps the active hand |
| C | Toggle dual wield | |
| B | Toggle akimbo | Akimbo is a dual wield submode |
| Q | Tap to activate the left weapon. Hold to lean left and aim the left weapon | |
| E | Tap to activate the right weapon. Hold to lean right and aim the right weapon | |
| TAB | Open TAPLINE | Objectives and inventory. The TAPLINE design is undecided |
| 1 | Select equipment or weapon slot 1 | |
| 2 | Select equipment or weapon slot 2 | |
| 3 | Select equipment or weapon slot 3 | |
| 4 | Secondary special weapon action | Clear a jam, set the fire mode |
| Z | Go prone or hide | |
| Left Ctrl | Tap to crouch | |
| Left Ctrl, held | Go prone or hide | Same result as Z |

Left click fires outside akimbo, and right click aims with the deadzone aim box. In dual wield, V swaps the active hand, right click aims the active weapon and left click fires it. The akimbo mouse behavior is on [Spellcasting Architecture](SpellcastingArchitecture.html). A number key changes the active weapon. A spell hand counts as a selectable weapon, so the slot keys apply to spells as well.

## Weapon slots and spell hands

- The player binds the weapon slots from TAPLINE, which opens with TAB.
- A spell from the Spellbook can be bound to a weapon slot. The number key for that slot selects the spell hand, and the spell hand wields whatever spell is bound there.
- Example from the owner: a fire spell bound to slot 1, a pistol bound to slot 2 and an electrical spell bound to slot 3.
- A spell hand can pair with a weapon in dual wield and in akimbo. The pairing rule for weapons is unchanged: pistols, SMGs and one-handed sawed-off shotguns.
- Proposed, not decided: the player's data holds a slot table, and each entry is a weapon or a spell. The hands read it.

## Hands and leaning

- Tap Q to activate the left weapon, and tap E to activate the right weapon. V has the same function and swaps the active hand.
- Hold Q to lean left and aim the left weapon. Hold E to lean right and aim the right weapon.
- The player can lean in all stances. Single weapon aim mode is active while a lean is held. With only one weapon held, the player aims with that weapon whichever way they lean.
- In dual wield, V swaps the active hand. Right click aims the active weapon, and left click fires it.
- Outside akimbo, left click fires and right click aims with the deadzone aim box.
- A number key changes the active weapon, in the right or the left hand. It selects whatever the player bound to that slot, a weapon or a spell.
- Only compatible pairs can be dual wielded: pistols, SMGs and one-handed sawed-off shotguns.

The weapons catalog holds a weapon type (PISTOL, SHOTGUN and SMG so far) and tags, but no dual wield field, and it has no sawed-off shotgun. The catalog is unchanged.

## Stances

Crouch is a tap of Left Ctrl. Prone or hide is either Z or a held Left Ctrl. Going prone can hide the player from NPC sight where crouching still leaves the player visible. Concealment comes from the height of geometry and props: a low wall may hide a crouching player, while a lower wall or an embankment may hide only a prone player. The player can lean in all stances. The heights, the NPC eye height and the sight rules are not defined.

## Proposed Unity actions

This is a proposal only. The action names follow the table above.

| Action | Binding | Input type |
| --- | --- | --- |
| HandSwap | V | Button |
| ActivateLeft and LeanAimLeft | Q | A tap and a hold on the same key |
| ActivateRight and LeanAimRight | E | A tap and a hold on the same key |
| ToggleDualWield | C | Button |
| ToggleAkimbo | B | Button |
| OpenTapline | TAB | Button |
| SelectSlot1 to SelectSlot3 | 1 to 3 | Button |
| SpecialAction2 | 4 | Button |
| ProneHide | Z | Button |
| Crouch and ProneHide | Left Ctrl | A tap and a hold on the same key. Check the Input System package manual for tap and hold interactions |

## Tap and hold timing

The tap and hold timings for Left Ctrl, Q and E must be tunable in the Unity Inspector. The values are undecided. This is a proposal for how the input component exposes them.

```csharp
// Proposed. The values are set in the Inspector and are not decided.
[SerializeField, Min(0f)] private float holdSeconds;
[SerializeField, Min(0f)] private float tapMaxSeconds;
```

## Open items

- X has no assignment. Z and X were open as hand inputs in earlier drafts, and the hands now use Q and E.
- Obstacle heights for each stance, the NPC eye height and the sight rules.
- What V does in akimbo.
- Which weapon classes a spell hand can pair with. The owner said it can pair with a weapon.
- The TAPLINE binding screen, how many slots exist, and whether bindings are kept per player.
- How a number key picks the hand. It changes the active weapon, taken here as the weapon in the active hand.
- The tap and hold timing values for Left Ctrl, Q and E.
- The lean distance and angle, and whether a wall blocks a lean.

## Owner decisions, December 1, 2026 (slot count, akimbo and stance scale)

### Decided

- There are 4 weapon slots for now. The count is provisional.
- Akimbo mode: entered with the B key, see the section Hand keys, tip-toe and legacy carry-over below. Holding V in akimbo mode gives the akimbo aim box, where both weapons are aimed as one with deadzone decoupled aim, like aim mode for a single weapon. An earlier statement was that releasing V exits akimbo mode and returns the player to the previous mode. Whether that still holds with B as the entry key is unconfirmed.
- Crouch is half the player's height and prone is a quarter of the player's height. Both must be tunable in the Unity Inspector.
- The tap and hold timings for Left Ctrl, Q and E are set in the engine. Placeholder variables are used until the values are chosen.

### Proposed, not decided

```csharp
// Placeholders. The values are set in the Inspector and are not decided.
[SerializeField, Min(0f)] private float tapMaxSeconds;
[SerializeField, Min(0f)] private float holdSeconds;
[SerializeField, Range(0.05f, 1f)] private float crouchHeightFraction = 0.5f;
[SerializeField, Range(0.05f, 1f)] private float proneHeightFraction = 0.25f;
```

- The number keys select slots 1 to 4. The owner gave the slot count but did not state the key mapping.

### Still open

- The TAPLINE binding screen.
- Lean distance, angle and wall blocking.
- Obstacle heights per stance, the NPC eye height and the sight rules. The stance heights above are the starting inputs for these.
- Whether the slot count stays at 4.

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.

## Legacy evidence for open items, December 1, 2026

The values below come from the legacy ZScript in `E:\Dev\doda-core` at `c97e60e`, read as written. They are in map units and are evidence, not decisions. Unity units and scale differ.

- Lean distance: the legacy default is 20.0, clamped between 8.0 and 40.0, in steps of 2.0, with smoothing of 0.25 per update. Only scroll down was wired.
- Lean angle and wall blocking: `LeanInput.zs` and `LeanController.zs` contain neither. Other files were not read.
- Lean input: held, with no tap. Q and E together cancel the lean. What Unity does when both are pressed is undecided.
- Hand selection by reticle side: the legacy hold band is 30 percent of the yaw limit on each side.

See [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) for the full reading.

## Hand keys, tip-toe and legacy carry-over, December 1, 2026

### Decided

- B enters akimbo. C enters dual wield. N is unassigned.
- V is the switch and special weapon action, and the hand swap in dual wield. Holding V in akimbo mode gives the akimbo aim box, which aims both weapons as one.
- Reticle-side hand selection in dual wield carries over from the legacy prototype, including the hysteresis hold band.
- Releasing Q or E exits the lean.
- Holding Q and E together raises the player slightly, by a few real-world inches, in any stance. This is called tip-toe or lean up.
- The legacy hardcoded weapon slots are replaced by the bindable slot system.

### Proposed, not decided

```csharp
// Placeholder. The value is set in the Inspector and is not decided.
[SerializeField, Min(0f)] private float tipToeRaiseMeters;
```

### Still open

- Whether B and C are holds or toggles.
- Whether releasing V exits akimbo mode, as an earlier statement said, or only the akimbo aim box.
- The size of the hysteresis band and the aim box. The legacy band is 30 percent of the yaw limit on each side. The legacy yaw limit is 12.0, so the band is 3.6 on each side. The legacy pitch limit is 8.0.
- How tip-toe interacts with crouch, prone, cover heights and NPC sight, and how fast the raise happens.
- What the special weapon action does for each weapon.
- Whether the legacy pistol swap lock, which blocks automatic hand selection but not the manual swap, carries over to Unity.

See [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) for the legacy source reading.
