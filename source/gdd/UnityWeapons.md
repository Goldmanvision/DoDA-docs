# Unity Weapons

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Time and Saves](UnityTimeAndSaves.html), [Unity Player and Input](UnityPlayerAndInput.html) and [Data Delivery Contract](DataDeliveryContract.html). The owner approved the design below as proposals on December 11, 2026 (GDD-808 to GDD-811). Parts marked open are not decided.

## Source GDD pages

- [Weapons, Vehicles and Collection Gear](WeaponsVehiclesAndCollectionGear.html) and [Weapons Catalog](WeaponsCatalog.html).
- [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html), weapon sections only.
- The Workbench export `weapon_catalog.json` (schema `doda.weapon_catalog`, tool version 0.3.0, generated 2026-12-10, `runtimeImplemented` false).

## What the data holds today

The export has 5 weapons and all five are inactive.

| Weapon | Type | Carry mode | Fire modes |
| --- | --- | --- | --- |
| Beretta M92 | Pistol | Holsterable | None listed |
| Pump-Action Shotgun | Shotgun | Holsterable | None listed |
| MP5kSD | SMG, tagged suppressed | Holsterable | SEMI, BURST, AUTO. Default SEMI. Burst of 3 |
| Dagger | Melee | Held only | None |
| Sword | Melee | Held only | None |

- The first three came from an owner decision of 2026-10-08. The Dagger and Sword were added 2026-12-10 (GDD-746, GDD-749). Held-only weapons can be picked up, held, used and dropped but not stored or holstered.
- Each row has `engineClass`, which is null on all five. It is a GZDoom class name and has no meaning in Unity.
- The catalog has no damage, ammunition, magazine size, reload type, recoil, action slots, dual wield tag or delivery type.
- Rules in the JSON say the player, agents and hostiles share the catalog, and that agent weapon choice is one randomized weapon per agent, designed later.

## Stale source text

- The Weapons, Vehicles and Collection Gear page says there are three weapons. The catalog has five.
- The Prototype Controls and Input Bindings pages still say V changes fire mode and that akimbo is pistol-only. The newer rules are on [Unity Player and Input](UnityPlayerAndInput.html).
- Register rows GDD-361 to GDD-375 show several of the older weapon key rules as pending.

## Data design

Approved as proposals, recorded as GDD-808.

- Reading: a `WeaponCatalogDef` is read from the JSON with `JsonUtility`, as in the Foundation spike. A weapon definition is read-only data, looked up by `weaponId`.
- JSON nulls load as defaults. A null `burstRounds` becomes 0 and a null `defaultFireMode` becomes an empty string. Fire mode strings are parsed to an enum after loading, and an unknown value is reported as an error.
- Unity-only values live in a `WeaponTuningDef` ScriptableObject keyed by `weaponId`: damage, fire interval, recoil, spread, magazine size and the projectile values below. They stay in the Inspector until they settle, the same rule as `PlayerTuningDef`.
- Prefabs, animations, sounds and tracer visuals are referenced from the Unity side by `weaponId`. The `engineClass` column is ignored in Unity.
- Runtime state is a plain C# `WeaponInstance`: rounds in the magazine, chamber, jammed flag and current fire mode. Fire mode is stored on the instance, so it follows the weapon when hands swap (GDD-811).
- A `WeaponController` (MonoBehaviour) takes trigger intents (press, release, reload, rack). It does not know whether a player or an AI sent them.

## Firing and projectiles

Approved as proposals, recorded as GDD-809 and GDD-810. This replaces the earlier first-pass hitscan proposal.

- All firearms fire projectiles with tracer effects, as particle effects or sprites. Hitscan is used only for some spells and interactions.
- Swept projectiles: each physics step moves the bullet and casts from its previous position to its new one against a layer mask. The first hit ends the bullet. This avoids a fast, small bullet passing through a thin collider between steps.
- One `ProjectileSystem` simulates the bullets as a list of small plain records (position, velocity, age, owner). Only the visuals are separate objects, taken from a pool.
- The tracer is cosmetic: a particle effect, a sprite or a Trail Renderer chosen per weapon in `WeaponTuningDef`. Gameplay hits come from the sweep. A reused Trail Renderer is cleared before reuse.
- Aim convergence: first cast from the camera along the reticle to find the aimed point, then fire the projectile from the muzzle toward that point.
- Hitscan spells and interactions use the same hit result and damage interface as projectiles. A weapon or spell has a delivery type of hitscan or projectile.
- Muzzle velocity, gravity, lifetime, range and tracer prefab are placeholders in `WeaponTuningDef`.

## Fire modes, reload and action slots

Rules come from [Unity Player and Input](UnityPlayerAndInput.html) (GDD-800, GDD-801, GDD-806).

- The fire mode state machine is a plain class. SEMI fires once per press, BURST fires up to `burstRounds` rounds, and AUTO fires at the interval while the button is held.
- Reload: tap R reloads the weapon with the lowest magazine fraction. Hold R racks the weapon and clears jams, oldest jam first.
- Each weapon holds three ability IDs (primary, secondary, tertiary). Fire mode is the default tertiary ability on weapons with a fire selector.
- The `ActionSlotResolver` picks which ability runs for the hand mode and input.

## Deferred to other entries

- Vehicles (2 types, with team limits of 4 and 6), collection gear and equipment are mission and management data, and are proposed for the management track. This is not yet approved.
- Hostile weapon use and agent loadouts belong to the hostiles and AI entry.

## Tests

EditMode, no scene: the catalog loader (nulls, unknown fire mode, missing fields), the fire mode state machine for SEMI, BURST and AUTO, the reload target and jam queue, the swept projectile step against a fake hit function, and the aim convergence math.

## Open items

Recorded as GDD-813.

- Whether the Workbench drops or renames `engineClass`.
- What a tap on R does while a reload is in progress.
- Whether vehicles, collection gear and equipment move to the management track.
- The delivery type field and the three action slot fields, the dual wield tag and the fire mode default. These are Workbench catalog changes and are not approved.
- Weapon damage, ammunition, magazine size, recoil, spread and projectile values.
- The MP5kSD cock action and what the special action does for pistols.
- Whether the Dagger and Sword use the same action slots, and how melee hits are resolved.
- The weapon prefab, animation and tracer assets, which do not exist yet.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [Physics.Raycast](../../en/ScriptReference/Physics.Raycast.html)
- [Physics.Linecast](../../en/ScriptReference/Physics.Linecast.html)
- [LayerMask](../../en/ScriptReference/LayerMask.html)
- [ObjectPool<T>](../../en/ScriptReference/Pool.ObjectPool_1.html)
- [Trail Renderer component](../../en/Manual/class-TrailRenderer.html)
- [TrailRenderer.Clear](../../en/ScriptReference/TrailRenderer.Clear.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal the closest match is a Data Table or Data Asset for authored weapon stats and a Gameplay Ability for each action slot. The `WeaponTuningDef` ScriptableObject plays the Data Asset role. In GZDoom, weapon behavior sat in DECORATE or ZScript state code, with hitscan attacks such as A_FireBullets and projectile actors spawned for tracers. Here the behavior is plain C# classes, and the catalog only names which behaviors a weapon uses.