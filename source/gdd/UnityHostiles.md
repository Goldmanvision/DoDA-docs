# Unity Hostiles

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Time and Saves](UnityTimeAndSaves.html), [Unity Player and Input](UnityPlayerAndInput.html) and [Unity Weapons](UnityWeapons.html). The owner approved the design below as proposals on December 11, 2026 (GDD-814 to GDD-816). Parts marked open are not decided.

## Source GDD pages

- [Cultist Enemy Classes](CultistEnemyClasses.html) and the tier pages: [1a](CultistTier1a.html), [1b](CultistTier1.html), [2a](CultistTier2.html), [2b](CultistTier2b.html), [3a](CultistTier3a.html), [3b](CultistTier3b.html), [4a](CultistTier4a.html), [4b](CultistTier4.html), [5](CultistTier5.html), [6](CultistTier6.html) and [7](CultistTier7.html).
- [Hostiles Catalog](HostilesCatalog.html) and [Hostiles and Missions](HostilesAndMissions.html).
- The Workbench export `hostile_catalog.json` (schema `doda.hostile_catalog`, tool version 0.2.0, generated 2026-12-10).

## What the data holds today

- The export has one row per cultist variant, for example `HOSTILE_CULTIST_1_A`, with `cultistClass`, `cultistVariant`, `weaponId`, `tierId`, `authoredOnly`, `placeholder` and `active`. The Hostiles Catalog page counts 11 data rows.
- Every row read so far is inactive, with `weaponId`, `tierId` and `engineClass` null. No balance values are authored.
- Cultist rank (1 to 7) is separate from mission tiers (GDD-468, GDD-471), so rank comes from `cultistClass`, not from `tierId`.
- The Unity project has no hostile, enemy, AI or health scripts. The AI Navigation package 2.0.16 and the AI module are installed. The Behavior package is not listed in the manifest.

## Loadouts by tier

From the tier pages. Weapons are in the order the page lists them.

| Tier | Weapons and equipment |
| --- | --- |
| 1a | Dagger |
| 1b | .38 revolver, dagger |
| 2a | Beretta M92, .38 revolver |
| 2b | Two Beretta M92 pistols |
| 3a, 3b | Eldritch dagger, spells |
| 4a | Dagger, sword |
| 4b | Dagger, Beretta M92 |
| 5 | Beretta M92, dagger, Kevlar shield |
| 6 | Beretta M92, sword, dagger, Kevlar shield, Kevlar vest |
| 7 | Sword, dagger, spells. No firearms |

The owner decided that a hostile has first, second and third weapon columns, for up to 3 weapons (GDD-815). Tier 6 lists a shield and a vest in addition to three weapons, so whether shield and body armor are weapon entries or separate equipment fields is open. The weapon catalog has no .38 revolver and no shield entry yet.

## Data design

Approved as proposals, recorded as GDD-814.

- A `HostileCatalogDef` is read from the JSON with `JsonUtility` and looked up by `hostileId`, with null defaults as for weapons. Cultist rank is derived from `cultistClass`.
- Numbers live in a `HostileTuningDef` ScriptableObject keyed by `hostileId`: health, speed, perception distance and field of view, alert radius and delay, melee switch distance, starting magazines, shield durability and drop chances. They stay in the Inspector until they settle. The approved vial drop schema stays in the Workbench.
- Loadout: until the Workbench catalog has the three weapon columns, `HostileTuningDef` holds the same three weapon slots. Hostile weapons are the same `WeaponDef` entries the player uses.
- Runtime state is a plain C# `HostileState`: health, weapon instances, magazines, shield and armor, undead flag, alert state and the ammunition risk roll. It reuses `WeaponInstance` and is serializable for the save design.
- The AI sends the same trigger intents the player sends to the `WeaponController`. A Tier 2b hostile uses both pistols the same way.

## Hits, shields and damage

- Each hostile rig has separate colliders for head, torso, arms and weapon hand, and legs, each with a `HitZone` component. The swept projectile reports the collider it hit, which gives the zone.
- Headshot behavior is a per-tier rule in data: instant kill, higher damage, two or three headshots, or no bonus (see [Cultist Enemy Classes](CultistEnemyClasses.html)). A hit to the weapon hand can disarm.
- Every hit carries a damage type. A shield blocks hits only inside a front arc and wears down, and fire, necrotic and psychic damage bypass it. Armor is plain state with durability.
- Drops are rolled on each kill from the tuning data (GDD-536).

## Brain, perception and movement

- The brain is a hand-written hierarchical state machine in plain C# (idle, alert, engage, take cover, flank, reload or rack, retreat and heal, melee, grab magazine, dead). Per-tier profiles switch states on or off. The Behavior package is reconsidered only if tiers 4 to 7 get cramped.
- Sight is distance plus field of view plus a line-of-sight raycast, scaled by the light exposure of the target (see the next section). Hearing is a sound event sent to listeners within earshot, and alerts chain between nearby cultists after a short delay (GDD-479, GDD-490).
- Movement uses a `NavMeshAgent` per hostile on a `NavMeshSurface` baked at runtime after a level is assembled. Large levels need an asynchronous or chunked bake.
- Levitating casters (tiers 3 and 7): the agent keeps the ground position and the model hovers by a visual offset with an oscillation animation.
- Factions: each hostile has a faction ID and a small hostility table in Unity data, so cultists can fight other NPC factions at level load (GDD-631). A Workbench faction catalog is not proposed here.
- Persistence: `HostileState` and corpses go into the checkpoint save, and are discarded when the level resets (GDD-633, GDD-635).

## Light and darkness perception

Approved as proposals, recorded as GDD-816. Unity has no built-in call that returns how bright a point is, so the game measures it.

- A central light service sums the light that reaches a point: an ambient base, plus each registered light's distance falloff, spot cone check and a line-of-sight test from the light to the target. A small component on each gameplay-relevant light registers it with the service.
- Authored dark or lit zones in prefab rooms can override the ambient value of the measurement. Light probes are not used, because they hold only baked indirect light and the levels are generated at runtime.
- The result is a continuous `LightExposure` value from 0 to 1 per target, with named bands: lit, dim and dark. The band cutoffs are placeholders.
- The service samples a few times per second, once per target and not once per NPC, and limits the line-of-sight tests to lights within range.
- Temporary lights raise exposure while they are active: muzzle flashes, flashlights, fire spells and flashbangs. Shooting in the dark therefore breaks stealth.
- NPC sight and detection speed are scaled by the exposure of the target, together with stance, movement and distance. A still target in the dark is hidden.
- All human NPCs share the same values, set in one `PerceptionTuningDef`, and there is no per-tier darkness sensitivity. Monsters and creatures have no darkness sensitivity.
- The player's cue is a darkened first-person sprite when the player is in darkness. A HUD stealth indicator is later.
- Lights live in Unity scenes and prefabs, and the Workbench is not involved at first.

## Tests

EditMode, no scene: the catalog loader (nulls, missing fields, unknown IDs), cultist rank from `cultistClass`, the headshot rule per tier, shield arc and bypass damage types, the magazine pickup decision and the once-per-magazine risk roll, the state machine transitions per tier profile, `HostileState` save and restore, the light exposure sum (falloff, spot cone, occlusion through a fake line-of-sight function, zone override, temporary light expiry and band cutoffs), and detection scaling by exposure.

## Deferred and open items

Recorded as GDD-818.

- Column names for the three weapon columns, the Workbench change that adds them, and whether shield and armor are weapon entries or separate equipment fields.
- Missing weapon catalog entries for the .38 revolver and the shield.
- Light values: the falloff formula, band cutoffs, sample rate, how detection scales with exposure, and the ambient light level per map or prefab room, which may need a future Workbench field.
- Whether undead cultists count as human NPCs for darkness, and what no darkness sensitivity means for the detection of monsters and creatures.
- The darkened first-person sprite details and the later HUD stealth indicator.
- Hostile spells (deferred to the spells entry) and mission spawning (deferred to the missions entry). All numeric values.
- The Tier 4a poison details, what the Tier 5 guard reverts to after its shield breaks, and whether a damaged shield can be picked up.
- The hostile prefab, rig, hit zone colliders and animations, which do not exist yet.
- The Hostiles and Missions page still describes four Freedoom placeholders, while the catalog has 11 variant rows.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [NavMeshAgent](../../en/ScriptReference/AI.NavMeshAgent.html)
- [NavMesh](../../en/ScriptReference/AI.NavMesh.html)
- [Physics.Raycast](../../en/ScriptReference/Physics.Raycast.html)
- [Physics.Linecast](../../en/ScriptReference/Physics.Linecast.html)
- [Light](../../en/ScriptReference/Light.html)
- [Collider](../../en/ScriptReference/Collider.html)
- [LayerMask](../../en/ScriptReference/LayerMask.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal, the closest match is an AI Controller with a Behavior Tree or State Tree, a Blackboard, and the AI Perception component. Here the first version is a plain C# state machine, which is simpler to learn and test, with perception written by hand. The NavMesh is the counterpart of Unreal's Nav Mesh Bounds Volume. In GZDoom, monster behavior sat in DECORATE or ZScript state code, with A_Look and A_Chase for sight and movement, and sound alerts used the engine's noise system. GZDoom's sector light level was readable by its scripts, while here the light service has to measure it. Hit zones are the new piece: GZDoom used a single hit box, and here each body part is its own collider.