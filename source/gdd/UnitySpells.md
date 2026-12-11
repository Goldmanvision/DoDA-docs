# Unity Spells

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Player and Input](UnityPlayerAndInput.html), [Unity Weapons](UnityWeapons.html) and [Unity Hostiles](UnityHostiles.html). The owner approved the design below as proposals on December 11, 2026 (GDD-819 to GDD-822). Parts marked open are not decided.

## Source GDD pages

- [Mysticism](Mysticism.html), [Spell Data Model](SpellDataModel.html) and [Spellcasting Architecture](SpellcastingArchitecture.html).
- [Spells Catalog](SpellsCatalog.html) and [Tier Spells Catalog](TierSpellsCatalog.html), and the spell tables on the Cultist tier pages (3a, 3b and 7).
- The Workbench export `spell_catalog.json` (schema `doda.spell_catalog`, tool version 0.1.0, generated 2026-12-10, `runtimeImplemented` false). It holds the 8 spells and a nested `tierSpells` list.

## What the data holds today

All 8 spells are inactive and every number is a placeholder (`numberStatus` is `PLACEHOLDER`).

| Spell | Delivery | Effect | Damage type | Damage | Range | Mana | Projectile drop |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Fire | Projectile | Direct | Heat | Medium | Medium | Medium | Low |
| Lightning | Hitscan | Direct | Electrical | High | Medium | High | Low |
| Psychic damage | Hitscan | Direct | Psychic | Medium | Long | Medium | None |
| Leech life | Beam | Effect over time | Necrotic | Low | Short | Medium | High |
| Raise dead | Hitscan | Direct | None | Not applicable | Medium | Very high | Not applicable |
| Necrotic gas | Projectile | Area damage over time | Necrotic | Low | Medium | High | High |
| Forcefield | Self | Effect over time | None | Not applicable | Self | Medium | Not applicable |
| Telekinesis | Projectile | Direct | Force | Medium | Long | Low | Low |

The export also lists 15 tier assignments that link spells to cultist class and variant. The delivery values the owner did not state are assistant proposals (SPELL-OPEN-02), and the Workbench list also has Spray, which no spell uses yet.

## Rules already decided

- Spells have no cooldowns. Mana is spent per cast and per second, and an empty pool must recharge to the cheapest spell's cost before that spell can cast (GDD-740).
- The player has one mana pool that scales with magic research and with magic-related evidence and artifacts. Cultists get a separate pool per spell, as a balancing trial (GDD-740).
- Each spell lists an animation time, so casts do not cancel or fire every frame. Entities use spells situationally, with no hand-authored attack patterns (GDD-740).
- The spell numbers are tuned in Unity (GDD-743). The Workbench warns on `PLACEHOLDER` and errors when a row is `SET` with a blank required number (GDD-755).
- All spells can be cast one-handed, and a spell can pair with a dual-wield-compatible weapon (December 1, 2026).

## Stale source text

- The Spellcasting Architecture page still shows Z and X as hand selectors, Rigidbody projectiles that damage on `OnCollisionEnter`, and a cooldown check in the cast sequence. Z is now prone or hide, firearm and spell projectiles use the swept system, and spells have no cooldowns.
- The Mysticism page proposes five tables. Only the spells and tier_spells tables exist in the Workbench (GDD-755).
- The Mysticism spell-charged item route was replaced by the open-hand casting design (GDD-261).

## Data design

Approved as proposals, recorded as GDD-819.

- A `SpellCatalogDef` is read from `spell_catalog.json` with `JsonUtility`, keyed by `spellId`, with the nested `tierSpells` list linking hostiles to spells. Null numbers load as defaults, and enum strings are parsed after loading.
- Numbers live in a `SpellTuningDef` ScriptableObject keyed by `spellId`: animation time, mana per cast, mana per second, projectile speed, area radius, effect duration, explosive impulse and the visual effect references. A shared rating table turns Low to Very high into default numbers that can be adjusted in one place.
- Each delivery type is a small class: projectile, hitscan, beam, spray and self. Each effect type (direct, over time, area damage over time) applies through the shared hit and damage interface, with a damage type tag so fire, necrotic and psychic damage bypass shields.
- A plain C# `SpellCaster` handles press and release intents. It checks the hand, mana and an animation lock. The AI sends the same intents as the player.
- Spell visuals use the particle system. Fire and other light-emitting spells register as temporary lights, so casting raises light exposure (GDD-816).

## Mana

Recorded as GDD-821.

- Mana is a plain C# `ManaPool`: spend per cast, drain per second for sustained spells, and the empty-pool rule from GDD-740.
- The pool recharges by passive regeneration and by health potions. Both amounts are set in tuning.
- The player has one pool. A hostile holds a pool per spell (the GDD-740 trial), and a hostile can cast only one spell at a time (GDD-819).
- The maximum mana of the player and the research scaling formula are open.

## Delivery, hits and telekinesis

- Projectile spells share the swept projectile system with firearms (W8 to W10), with spell visuals from the particle system. They do not use Rigidbody collision callbacks.
- Hitscan spells (lightning, psychic damage, raise dead) hit the whole body. They do not use hit zones or headshot rules (GDD-822).
- Telekinesis works like the Half-Life 2 Gravity Gun (GDD-820): click once to pull an object and hold it, and click again to push and launch the held object. It is separate behavior. It moves physics objects (Rigidbody props) and applies an impulse to launch them, and it does not use the swept projectile system. It needs a small hold state: idle, holding an object, and launch.

## Hands, slots and hostiles

- A spell hand is a weapon-slot entry. The slot table (bound from TAPLINE) holds a `weaponId` or a `spellId`, and the number key of the slot selects it. A spell hand has the same three action slots as a weapon, and its primary action casts.
- A spell hand can pair with a weapon, and a spell hand can pair with another spell hand, in dual wield or akimbo (GDD-822). Dual-wield compatibility is a runtime value on the weapon whose starting value comes from the weapon tag (GDD-804), so the future enchantment can change it.
- The first combat-test spell is Fire, cast one-handed, and it is an approved starting spell, not a learned one (GDD-822).
- A hostile picks its spell with a scoring `SpellChooser` inside the engage state, from that hostile's own tier spell rows. The choice looks at range, target, mana and the situation, such as leech life when near death or forcefield under fire.
- Tier 7 casts through its sword and dagger, so its spell origin is the tip of the weapon. A hostile casts one spell at a time.

## Tests

EditMode, no scene: the catalog loader (nulls, unknown enum strings, missing spell IDs), the rating table, the mana pool (spend, per-second drain, empty-pool recharge threshold, regeneration and potion restore), the animation lock, the telekinesis hold state transitions, the spell chooser for a tier, the hostile one-spell-at-a-time rule, and slot table resolution for a weapon or a spell.

## Deferred and open items

Recorded as GDD-824.

- Training, permission, preparation, tomes, charged items and the TAPLINE research route are deferred. They belong with the management track and the TAPLINE interface. The first slice lists every unlocked spell in the Spellbook.
- Mana: the regeneration and potion amounts, the player's maximum and research scaling, whether a health potion restores mana alone or alongside health, and whether the per-spell hostile pools stay now that a hostile casts one spell at a time.
- Telekinesis: pull range, the object mass limit, which props can be moved, the hold point behavior, the damage of a launched object, how a hostile uses it, and whether the catalog delivery value changes from Projectile.
- Spell values, the visual effects, the spell animations and the spray behavior, which no current spell uses.
- Which weapon classes pair with a spell hand, the number of slots, and the TAPLINE binding screen.
- The Workbench change for the enchantment that changes dual-wield compatibility, which is not defined.
- The stale Spellcasting Architecture page text.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [Physics.Raycast](../../en/ScriptReference/Physics.Raycast.html)
- [Physics.OverlapSphere](../../en/ScriptReference/Physics.OverlapSphere.html)
- [Rigidbody](../../en/ScriptReference/Rigidbody.html)
- [Rigidbody.AddForce](../../en/ScriptReference/Rigidbody.AddForce.html)
- [LineRenderer](../../en/ScriptReference/LineRenderer.html)
- [ParticleSystem](../../en/ScriptReference/ParticleSystem.html)
- [Light](../../en/ScriptReference/Light.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal, the closest match is the Gameplay Ability System: a spell is an ability with a cost, an effect and a tag, and the mana pool is an attribute. The `SpellTuningDef` ScriptableObject is the data asset, and the Niagara counterpart is the particle system. In GZDoom, spells would be weapons or actor states that spend a mana inventory item, with hitscan and projectile attacks such as A_FireBullets and A_SpawnProjectile. The Gravity Gun style telekinesis resembles a physics-pickup mod, and in Unity it is a Rigidbody held at a point in front of the player and then given an impulse.

## Update, December 11, 2026: slow-motion passive spell

Recorded as GDD-849.

- A passive spell type, still to be decided, slows the global tick rate by a percentage when the player enables the aim box or aims down sights. The camera, aim box and aiming stay in real time, and player movement speed follows the global tick rate.
- Open: the spell type, the slow-down percentage and any cost or limit.