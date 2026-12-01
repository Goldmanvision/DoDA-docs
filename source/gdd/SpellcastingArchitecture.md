# Spellcasting Architecture

Status: WIP. This page is a design and architecture plan for a new Unity-only feature. The C# below is proposed design, not implemented code. No Unity work has started. Unity documentation links show the API the design relies on and are not DoDA design decisions.

## Overview

The player casts spells with an open, unarmed hand. A Spellbook, shown through the TAPLINE interface, selects one spell per hand. Both hands can cast, or one hand can cast while the other holds a weapon. The first target is a one-hand elemental projectile spell, such as a fireball, for the FPS combat tests. Weapon enchantment spells, which imbue weapons with spell effects, come later. See [Mysticism](Mysticism.html) for the wider magic design and [Player Character](PlayerCharacter.html) for the player.

## Owner decisions

- Spellbook and spellcasting are new features exclusive to Unity. The ZScript prototype had neither, and its hand handling is reference only, see [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html).
- Both hands can cast, or one hand can cast while the other holds a weapon.
- The Z and X hand selectors are used for spellcasting.
- An open hand means no weapon in that hand.
- Firing is by tapping the mouse button for the hand. In akimbo mode the left mouse button fires the left hand and the right mouse button fires the right hand. An Inspector option swaps the two buttons.
- When unarmed, holding a single weapon, or in dual wield, the right mouse button aims with the crosshair and aim box, as it does now in `FieldInputRouter`.
- Dual wield differs from akimbo. Akimbo is a submode of dual wield in which the player fires with the left and right mouse buttons.
- Documentation and an architecture plan come before any more Unity work. The documentation includes code snippets and method definitions.

Owner statement about the prototype, not yet a Unity decision: the hand swap key was V while the player was in dual wield mode, and left and right click activated or fired the left and right hand.

## Unity project baseline

This comes from a read-only listing of `E:\Dev\Unity-DoDA` and a read of the three field scripts on December 1, 2026.

| Item | Value |
| --- | --- |
| Editor version | 6000.3.29f1 |
| Input System package | 1.20.1 |
| Render pipeline | Universal Render Pipeline 17.3.0 |
| Test Framework | 1.6.0 |
| DoDA folders | `Assets\DoDA\FoimsX` and `Assets\DoDA\TestRoom`, each with Scripts and Editor |
| Namespaces | The three field scripts use `DoDA.TestRoom`. Other scripts were not read |
| Assembly definitions | None found, so scripts compile into the default assembly |
| Physics layers | Only the built-in layers are named |
| Scenes | `SampleScene` and `TestRoom` |

### Existing field scripts

The wider project structure is on [Unity Architecture Overview](UnityArchitectureOverview.html).

| Script | What it does |
| --- | --- |
| `FieldInputRouter` | Builds its own input actions in code: Move on W, A, S and D, Look on mouse delta, Aim on the right mouse button and ToggleMode on Tab. Has a Field and UI mode, and exposes `Move`, `AimHeld`, `LookDelta` and a `ModeChanged` event. Marked as a Ticket 01 test script |
| `ReticleAim` | Shows an aim box and reticle only while `AimHeld` is true. Exposes `AimActive` and `EdgeTurn`, the mouse movement the box clamp absorbed. Reworked in Ticket 03 |
| `TestRoomPlayerMover` | Moves a `CharacterController` and turns the player. With the aim box active it turns from `EdgeTurn`, and otherwise from mouse look. Finds the camera among its children |

The project also has a default `InputSystem_Actions.inputactions` asset with Player and UI maps. The three scripts do not read it.

## Proposed building blocks

| Block | Kind | Responsibility |
| --- | --- | --- |
| `HandSlot` | enum | Names the Left and Right hands |
| `HandContentKind` | enum | Open, Weapon or Spell |
| `SpellDefinition` | ScriptableObject | Authored data for one spell |
| `Spellbook` | MonoBehaviour | Known spells and the selected spell per hand |
| `HandController` | MonoBehaviour | What each hand holds, driven by the Z and X selectors |
| `HandInput` | MonoBehaviour | Reads the hand inputs and respects the Field and UI mode |
| `SpellCaster` | MonoBehaviour | Checks, aims and launches a cast |
| `SpellProjectile` | MonoBehaviour | Moves a projectile and reports hits |

## Proposed types and methods

The proposed namespace is `DoDA.Spellcasting`. No assembly definitions exist yet, so the new scripts would compile into the same default assembly as `DoDA.TestRoom`.

### Hand model

```csharp
public enum HandSlot { Left, Right }

public enum HandContentKind { Open, Weapon, Spell }

public sealed class HandController : MonoBehaviour
{
    public HandContentKind GetContent(HandSlot hand);

    // Allowed only when the hand is open or already holds a spell.
    public bool TryEquipSpell(HandSlot hand);

    public bool TryEquipWeapon(HandSlot hand, string weaponId);

    // Returns the hand to the open, unarmed state.
    public void Open(HandSlot hand);

    // Exchanges the contents of the two hands (dual wield only).
    public void SwapHands();

    public event System.Action<HandSlot, HandContentKind> ContentChanged;
}
```

### Hand input

```csharp
public sealed class HandInput : MonoBehaviour
{
    [SerializeField] private FieldInputRouter router;

    // Inspector option: the left button fires the right hand and the right button fires the left hand.
    [SerializeField] private bool swapMouseButtons;

    // Default bindings: left button, right button, Z, X and V.
    // The right button fires the right hand only in akimbo mode. Otherwise it is the aim button.
    // All events are suppressed unless router.Mode is Field.
    public event System.Action<HandSlot> FirePressed;
    public event System.Action<HandSlot> FireReleased;
    public event System.Action<HandSlot> SelectorPressed;
    public event System.Action SwapHandsPressed;

    public bool IsFireHeld(HandSlot hand);

    // True in the akimbo submode of dual wield.
    public bool AkimboActive { get; }
}
```

### Spell data

The [Spell Data Model](SpellDataModel.html) page splits authored spell data from Unity runtime data. This combined type is the first sketch and is likely to be split.

```csharp
public enum SpellDeliveryKind { Projectile }

[CreateAssetMenu(menuName = "DoDA/Spell Definition")]
public sealed class SpellDefinition : ScriptableObject
{
    public string SpellId;
    public string DisplayName;
    public SpellDeliveryKind Delivery;
    public SpellProjectile ProjectilePrefab;

    // Placeholders. No values are decided.
    // The approved schema direction leaves out cooldowns, costs and effect values, so these
    // Unity-only fields would move to a runtime profile, see Spell Data Model.
    public float ProjectileSpeed;
    public float CooldownSeconds;
    public int ResourceCost;
}
```

### Spellbook

```csharp
public sealed class Spellbook : MonoBehaviour
{
    public IReadOnlyList<SpellDefinition> KnownSpells { get; }

    public SpellDefinition GetSelected(HandSlot hand);

    // Selects one spell for one hand. The spell must be known.
    public bool TrySelect(HandSlot hand, SpellDefinition spell);

    public void Clear(HandSlot hand);

    public event System.Action<HandSlot, SpellDefinition> SelectionChanged;
}
```

### Aiming, casting and projectile

```csharp
public interface IAimSource
{
    // Camera forward, or a ray through the reticle while the aim box is active.
    Ray GetAimRay();
}

public sealed class SpellCaster : MonoBehaviour
{
    public bool CanCast(HandSlot hand, out string reason);

    // Checks the hand and the selected spell, then launches it.
    public bool TryCast(HandSlot hand);

    Vector3 GetAimOrigin(HandSlot hand);
}

[RequireComponent(typeof(Rigidbody))]
public sealed class SpellProjectile : MonoBehaviour
{
    public void Launch(Vector3 direction, float speed, GameObject owner);

    void OnCollisionEnter(Collision collision);
}
```

## Cast sequence

1. The player presses a hand selector, Z or X, and the `HandController` makes that hand hold a spell if it is open.
2. The player uses the Spellbook to choose the spell for that hand.
3. In akimbo mode, tapping the mouse button for that hand raises `HandInput.FirePressed`, which calls `SpellCaster.TryCast`. Which button fires outside akimbo is an open item.
4. `TryCast` confirms the hand holds a spell, the spell is selected, and the cooldown and cost allow it.
5. The caster takes the aim ray from an `IAimSource`, instantiates the projectile prefab at the hand origin and calls `Launch`.
6. The projectile ignores its owner's colliders, moves, and on collision applies its effect and destroys itself.

## Right mouse button modes

The right mouse button is the aim button in `FieldInputRouter`, and the prototype also bound right mouse to its deadzone aim mode. The owner resolved the conflict by mode:

- Unarmed, single weapon held, or dual wield: right mouse aims with the crosshair and aim box.
- Akimbo, a submode of dual wield: left mouse fires the left hand and right mouse fires the right hand, so right mouse does not aim.
- Which button fires outside akimbo was not stated and is open.

The input that switches into akimbo and dual wield in Unity is not decided.

## Unity references

- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html) and [ScriptableObject](../../en/ScriptReference/ScriptableObject.html) for the component and data types, with the Manual page [ScriptableObject](../../en/Manual/class-ScriptableObject.html).
- [Object.Instantiate](../../en/ScriptReference/Object.Instantiate.html) and [Object.Destroy](../../en/ScriptReference/Object.Destroy.html) for creating and removing projectiles.
- [Rigidbody](../../en/ScriptReference/Rigidbody.html) and [Rigidbody.AddForce](../../en/ScriptReference/Rigidbody.AddForce.html) for movement.
- [MonoBehaviour.OnCollisionEnter](../../en/ScriptReference/MonoBehaviour.OnCollisionEnter.html) and [MonoBehaviour.OnTriggerEnter](../../en/ScriptReference/MonoBehaviour.OnTriggerEnter.html) for hit detection.
- [Physics.Raycast](../../en/ScriptReference/Physics.Raycast.html), [Camera.ScreenPointToRay](../../en/ScriptReference/Camera.ScreenPointToRay.html) and [Physics.IgnoreCollision](../../en/ScriptReference/Physics.IgnoreCollision.html) for aiming and ignoring the owner.
- [LayerMask](../../en/ScriptReference/LayerMask.html), [Layers](../../en/Manual/Layers.html) and [Colliders overview](../../en/Manual/CollidersOverview.html) for hit rules.
- [Prefabs](../../en/Manual/Prefabs.html), [Serialization](../../en/Manual/script-serialization.html), [Creating scripts](../../en/Manual/creating-scripts.html) and [Assembly definitions](../../en/Manual/assembly-definitions-intro.html) for project structure.
- [Input System package](../../en/Manual/com.unity.inputsystem.html) for the hand selector and fire actions.

## Open items

- Whether Z and X select a hand by holding, tapping or toggling. The prototype held its selectors, and the Unity behavior is undecided.
- The input that toggles akimbo and dual wield in Unity, and whether akimbo allows spells or only weapons. The prototype limited akimbo to pistols.
- What dual wield does in Unity beyond the owner statement that it differs from akimbo, and whether V swaps hands there as it did in the prototype.
- What happens when both hands cast at once, and whether a casting hand and a weapon hand can fire together.
- The aim source: camera forward or a ray through the reticle. `ReticleAim` does not implement an aim ray yet.
- Whether the hand inputs live in a new `HandInput` component or in `FieldInputRouter`, which is marked as a test script.
- Where spell data comes from, authored ScriptableObjects or a Workbench export.
- Spell values: element, damage, speed, cooldown, resource model and cost.
- Assembly definitions. Scripts outside any assembly definition compile into the default assembly, so adding one later needs a plan. Check the Manual page before deciding.
- Physics layers and hit rules for projectiles. Only built-in layers are named.
- Where the TAPLINE Spellbook is drawn. The project has a UI Toolkit folder, and the design is undecided.
- Whether casting requires training or a qualification. `TRAIN_MAGIC` is inactive in the data.
- How weapon enchantment spells later attach to a weapon without changing the hand model.

## Owner decisions, December 1, 2026

- A spell hand is a selectable weapon. It can be selected in either hand or in both hands.
- Each hand can use a different spell or the same spell.
- Akimbo can therefore include spells. This follows from the decision above and was not stated separately by the owner.
- Proposed, not decided: the spell chosen for each hand is runtime hand state, and is not a field on the authored spell record.
- This section replaces any open item above that asks whether akimbo permits spells.
- Still open: the toggle input for akimbo and dual wield, the fire button outside akimbo, hold, tap or toggle behavior for Z and X, and the V hand swap in Unity.

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.

## Owner decisions, December 1, 2026 (keys)

- C toggles dual wield, and B toggles akimbo. V swaps hands, or performs the special weapon action in single weapon mode. 4 is the secondary special weapon action: clear a jam, set the fire mode. These answer the open items for the akimbo and dual wield toggle input and for the V hand swap. See [Input Bindings](InputBindings.html).
- Z is now assigned to going prone or hiding. Earlier drafts left Z and X open as hand inputs, so which keys the hands use is unresolved.
- Still open: the fire button outside akimbo, and whether the number keys select the slot for one hand or both.

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.

## Owner decisions, December 1, 2026 (hands and mouse)

- The hands use Q and E. Tap Q activates the left weapon, and tap E activates the right weapon. V has the same function and swaps the active hand. Hold Q to lean left and aim the left weapon, and hold E to lean right and aim the right weapon.
- In dual wield, V swaps the active hand, right click aims the active weapon and left click fires it.
- Outside akimbo, left click fires and right click aims with the deadzone aim box.
- A number key changes the active weapon. Only compatible pairs can be dual wielded: pistols, SMGs and one-handed sawed-off shotguns.
- These answer the earlier open items for the fire button outside akimbo and for the Z and X hand inputs. Z is now prone or hide. See [Input Bindings](InputBindings.html).
- Still open: whether a spell hand can be paired with a weapon in dual wield or akimbo, the tap and hold timing, and how a lean combines with the aim box.

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.

## Owner decisions, December 1, 2026 (slots, lean and cover)

- The player binds the weapon slots from TAPLINE. A Spellbook spell can be bound to a weapon slot, and that slot's number key selects the spell hand, which wields the bound spell. For example, a fire spell in slot 1, a pistol in slot 2 and an electrical spell in slot 3.
- A spell hand can pair with a weapon in dual wield and in akimbo.
- The player can lean in all stances. Single weapon aim mode is active while a lean is held. With one weapon held, the player aims with it whichever way they lean.
- The tap and hold timings must be tunable in the Unity Inspector.
- Proposed, not decided: the slot bindings live in a slot table in the player's data. The spell chosen for a hand is still runtime hand state and is not a field on the authored spell record.
- Still open: which weapon classes a spell hand can pair with, how many slots exist, and the TAPLINE binding screen. See [Input Bindings](InputBindings.html).

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.

## Owner decisions, December 1, 2026 (spell pairing and dual wield compatibility)

### Decided

- All spells can be cast one handed.
- A spell can be paired with any dual wield compatible weapon.
- Dual wield compatibility is a dynamic boolean on the weapon, not a fixed property. The player can obtain a dual-wield-any-this-weapon enchantment, so the value can change at runtime. The enchantment itself is TBD.

### Proposed, not decided

- The earlier compatible classes (pistols, SMGs and one-handed sawed-off shotguns) become the starting values of the boolean. They are defaults, not a rule.
- The boolean is read from a runtime weapon state rather than from the authored weapon record, so the enchantment can change it.

### Still open

- The enchantment: how it is obtained, its scope, and whether it is permanent.
- Whether a spell paired with a spell is allowed. The owner said spells pair with compatible weapons.
- Whether the required projectile magical attack for FPS combat tests is an approved or learned spell. The owner has not answered this yet.

See [Input Bindings](InputBindings.html).

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.
