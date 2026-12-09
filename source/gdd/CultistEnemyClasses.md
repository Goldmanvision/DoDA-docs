# Cultist Enemy Classes

Status: WIP. Evidence: owner decisions in the GDD register (GDD-461, GDD-471 to GDD-480 and GDD-482) and read-only scans of the doda-core repository (GDD-467, GDD-468 and GDD-470). Nothing here is implemented or verified in Unity, and no Workbench change is approved. Only Tier 1 is defined so far.

## Overview

The cult enemies are ranked in seven classes. In the design documentation they are called only Cultist Tier 1 to Cultist Tier 7, and no class names are locked in (GDD-461). The seven tier names in [Story and Setting](StoryAndSetting.html) are working titles that may change (GDD-442). Whether the Servitors of the Other Gods name belongs to Tier 1 only or to the whole conglomerate is still open (GDD-462).

Cultist tiers rank enemy strength only. They do not coincide with mission tiers, mission numbers, maps or levels, and high and low tier cultists can appear in any map, level or mission tier (GDD-471).

## Tier 1

| Attribute | Decision | Record |
| --- | --- | --- |
| Weapon | A .38 revolver, used as a ranged attack. | GDD-472 |
| Melee | A pistol whip and a kick. | GDD-472 |
| Combat use | Fires at range and closes in to use melee when the target is near. | GDD-475 |
| Toughness | Weak. Dies in one or two hits. | GDD-474 |
| Speed | Moves slower than the player. | GDD-476 |
| Perception | Average. Notices targets at a normal distance, like the player view. | GDD-477 |
| Grouping | Appears alone or in groups, depending on the mission or location. Groups tend to cluster, converse and play idle cultist-interaction animations. | GDD-478 |
| Alerting | When a cultist in a cluster notices the player or an agent, it alerts the cultists nearby after a short delay. The alert spreads through the cluster. | GDD-479 |
| Morale | Fights to the end and never flees. | GDD-480 |
| Drops | A defeated cultist drops between zero and three .38 rounds. | GDD-473 |
| Alchemy belt | Cosmetic and lore only. The vials hold narcotic elixirs the cultist drinks, and the belt pouch holds .38 bullets. | GDD-472 |
| Audio | Open. | GDD-481 |
| Appearance | The costuming is already handled. The costume accessory purchases will be completed in January 2027. No costume details are recorded here. | GDD-482 |

## Relationship to the data

This section describes the current repository state. It is not a design decision.

- The hostile source table has the columns hostile_id, display_name, engine_class, weapon_id, tier_id, authored_only, placeholder, source_reference, description, sort_order and active. It has no health, speed, perception, behavior, melee or drop columns (GDD-467).
- A hostile has a single weapon_id, and the weapon catalog has no .38 revolver (GDD-472).
- The Workbench rule requires a hostile tier_id to match a mission tier (GDD-468). Cultist tiers are a separate ranking (GDD-471), so a cultist strength rank would need its own field.
- Balance values such as hit points and damage are not authored (HOST-OPEN-02, GDD-468).
- Any new hostile field, weapon entry or rule change is a proposal and needs a separate approved ticket. No ticket exists yet.

See the [Hostiles Catalog](HostilesCatalog.html), the [Weapons Catalog](WeaponsCatalog.html) and the [Mission Tiers Catalog](MissionTiersCatalog.html).

## Open items

- Numeric values: hit points, damage, speed, perception distance and field of view, the melee switch distance, the alert radius and delay, and group sizes.
- Whether the alert chains from cultist to cultist, what breaks a cluster, and which idle animations exist.
- Whether the pouch bullets have any gameplay effect, how the zero to three count is chosen, and who may pick the ammo up.
- Whether the no-flee and drop decisions apply to higher tiers.
- Tier 1 audio: speech, callouts or wordless noises (GDD-481).
- How a mission or location chooses which cultists spawn, and how cultist strength affects the mission dice (HOST-OPEN-05).
- Cultist Tiers 2 to 7 are not defined.
- Whether Servitors of the Other Gods names Tier 1 or the whole conglomerate (GDD-462).

## Related pages

- [Hostiles and Missions](HostilesAndMissions.html)
- [Progression Tiers](ProgressionTiers.html)
- [Story and Setting](StoryAndSetting.html)
