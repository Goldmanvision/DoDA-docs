# Cultist Enemy Classes

Status: WIP. Evidence: owner decisions in the GDD register (GDD-461 to GDD-635, cultist-related rows) and read-only scans of the doda-core repository (GDD-467, GDD-468 and GDD-470). Nothing here is implemented or verified in Unity, and no Workbench change is approved. Tiers 1 to 7 are defined at a broad, relative level only (GDD-483).

## Overview

The cult enemies are ranked in seven classes. In the design documentation they are called Cultist Tier 1 to Cultist Tier 7. The owner set a class name for each on December 9, 2026 (GDD-711): servitor, ranger, magician and necromancer (Tier 3a and 3b), assassin, guard, man-at-arms and warlock. The seven tier names in [Story and Setting](StoryAndSetting.html) are working titles that may change (GDD-442). Whether the Servitors of the Other Gods name belongs to Tier 1 only or to the whole conglomerate is still open (GDD-462).

Cultist tiers rank enemy strength only. They do not coincide with mission tiers, mission numbers, maps or levels, and high and low tier cultists can appear in any map, level or mission tier (GDD-471).

This pass records broad, relative data only. Numeric values such as hit points, damage, speed, perception distance, alert radius and delay, and group sizes are defined later in Unity (GDD-483). Where a tier records a numeric range, it is the owner's stated figure.

## Tiers

Each tier has its own page with its attribute table, design notes, reference images and open items.

| Tier | Identity | Toughness | Headshots | Records |
| --- | --- | --- | --- | --- |
| [Cultist Tier 1a: Servitor (melee)](CultistTier1a.html) | Tier 1 variant with a dagger and no pistol | Not recorded | Not recorded | GDD-722 |
| [Cultist Tier 1b: Servitor (ranged)](CultistTier1.html) | Untrained grunts, the Servitors | One or two hits | Instant kill | GDD-472 to GDD-480 |
| [Cultist Tier 2a: Ranger (sharpshooter)](CultistTier2.html) | Trained special forces | One or two shots | Instant kill | GDD-484 to GDD-492 |
| [Cultist Tier 2b: Ranger (akimbo)](CultistTier2b.html) | Variant of Tier 2 that dual-wields two Beretta M92 pistols | Not recorded | Not recorded | GDD-721 |
| Cultist Tier 3: [3a Magician](CultistTier3a.html), [3b Necromancer](CultistTier3b.html) | Magicians and necromancers | Many shots | Higher damage, no instant kill | GDD-493 to GDD-498, GDD-543 |
| [Cultist Tier 4a: Assassin (melee)](CultistTier4a.html) | Melee stealth variant with a poisoned dagger and sword and no pistol | Two or three shots | Instant kill | GDD-727, GDD-728, GDD-730 |
| [Cultist Tier 4b: Assassin (ranged)](CultistTier4.html) | Fast stealth enemies | Two or three shots | Instant kill | GDD-499 to GDD-501 |
| [Cultist Tier 5: Guard](CultistTier5.html) | Shield bearers | One to three hits unshielded | Instant kill, except into the raised shield | GDD-504 to GDD-510, GDD-544 to GDD-556, GDD-571 to GDD-576 |
| [Cultist Tier 6: Man-at-Arms](CultistTier6.html) | Armored special enemies | Many hits | Two or three headshots kill | GDD-514 to GDD-528, GDD-540 |
| [Cultist Tier 7: Warlock](CultistTier7.html) | Undead boss-level warlocks | Undecided, a lot of damage | No bonus, no instant kill | GDD-530 to GDD-535, GDD-539 to GDD-542, GDD-545 |
## Shared rules

- A headshot instantly kills Tier 1, Tier 2, Tier 4 and Tier 5 cultists (GDD-502, GDD-544). The Tier 5 raised-shield exception is in its table.
- Tier 3 takes noticeably higher damage from a headshot, with no instant kill (GDD-543). Tier 6 takes two or three headshots to kill (GDD-523). Tier 7 has no headshot bonus (GDD-545).
- Weapon disarming and locational damage are a primary reason for moving from GZDoom to Unity. The game needs to register where a shot projectile lands (GDD-487).

## Vial colors

The vials that cultists drop and carry on their alchemy belts are color coded. The color meanings are set in `records\vial-roles.csv`, and the build draws each image and caption from that register, so changing a color there updates every page. Colors are owner decisions (GDD-700). Reference images only.

![ref:](@vial:health-potion)
![ref:](@vial:concussion-bang)
![ref:](@vial:flashbang)
![ref:](@vial:smoke-gas)
![ref:](@vial:poison-gas)

## Drops and pickups

| Attribute | Decision | Record |
| --- | --- | --- |
| Drop chance | Completely random. No fixed drop table and no guaranteed drop. Each kill rolls its drop. The per-tier drop lines above give what each tier may drop. | GDD-536, GDD-557 |
| Final numbers | The drop numbers and ranges on this page and the tier pages are provisional. The final values are tweakable values set in Unity. | GDD-703 |
| Drop types | Health items, grenade vials, ammunition, equipped and stored weapons, dagger, sword, shield, body armor and various evidence types. Drops are not ammo only. | GDD-558, GDD-559 |
| Disarmed weapons | A revolver or Beretta drops only if it is not damaged or inoperable from being disarmed. | GDD-559 |
| Sword and armor | For now only Tier 6 and Tier 7 carry the sword and body armor (provisional). Every tier is photographed with and without body armor in case that changes. | GDD-560 |
| Player pickup | The player can pick up and use the sword and body armor dropped by Tier 6 and Tier 7. They cannot be put in inventory or holstered like standard weapons. | GDD-561 |
| Held items | Switching weapons while holding a picked-up sword, shield or dagger drops the held item. Body armor is exempt. | GDD-562, GDD-563 |
| Armor on dropped vests | Random armor health, assumed to be damaged from combat. | GDD-569 |
| Ammunition supply | The cult distributes supplies carefully. Cultists carry enough ammunition for one or two altercations and run out during a firefight. | GDD-537 |

## Enemy ammunition and magazines

| Attribute | Decision | Record |
| --- | --- | --- |
| Starting ammo (provisional) | Measured in magazines' worth of rounds. Tier 1 has 1, Tier 2 has 2, Tier 3 has no firearm, Tier 4 has 4, and Tiers 5 and 6 have 4 each. The range is 1 to 4. Tier 7 has no firearm. | GDD-629, GDD-539 |
| Capacity | The amounts are both the starting amount and the capacity. An enemy starts full, but may arrive partly used if a battle was already under way. | GDD-630 |
| Using dropped magazines | Enemies can use a magazine the player dropped during a sprint reload, if their weapon uses that ammunition. | GDD-619 |
| Pickup | The enemy extracts the rounds it can use, and the magazine disappears when empty. Magazines are not counted individually, only the rounds inside. | GDD-622, GDD-624 |
| When it goes for one | A deliberate AI behavior when ammunition is low or at half capacity. | GDD-625 |
| Safety | Only when safe, based on distance, whether or not the player is shooting at it. A completely empty enemy with no means of attack goes even when it is not safe. | GDD-626, GDD-627 |
| Risk roll | If some safe conditions are not met, the enemy has a random chance to go anyway. The roll happens once per magazine, when it first decides it needs ammunition, and the result holds until the magazine is gone. | GDD-627, GDD-628 |

## Cultists and other factions

- Cultists can fight other hostile NPCs. Maps and prefab locations spawn cultists next to factions they are hostile to, such as monsters, tulpas, mindswapped beings and biological automatons. These fight at level load while the player is elsewhere, so the player may find a battle in progress or its aftermath (GDD-631).
- The ammunition of cultists in a battle already under way is set by the live fight alone, and nothing is set in advance. NPC ammunition is persistent and must be tracked even when the NPC is not engaged with the player (GDD-632).
- That persistence lasts while the level is loaded. Levels are selected from FOIMS-X at DoDA HQ (the hub map) and generated at runtime. If the player leaves a map or level before completing the mission objectives, the NPCs reset to their initial values (GDD-633).

## Relationship to the data

This section describes the current repository state. It is not a design decision.

- The hostile source table has the columns hostile_id, display_name, engine_class, weapon_id, tier_id, authored_only, placeholder, source_reference, description, sort_order and active. It has no health, speed, perception, behavior, melee or drop columns (GDD-467).
- A hostile has a single weapon_id, and the weapon catalog has no .38 revolver (GDD-472). Tiers 2, 4, 5 and 6 carry two or three weapons, and the catalog's coverage of the Beretta M92, dagger, sword and shield has not been checked.
- The Workbench rule requires a hostile tier_id to match a mission tier (GDD-468). Cultist tiers are a separate ranking (GDD-471), so a cultist strength rank would need its own field.
- Balance values such as hit points and damage are not authored (HOST-OPEN-02, GDD-468). Vial drop totals and allowed vial types are the approved exception (GDD-709, [Hostiles Catalog](HostilesCatalog.html#approved-vial-drop-schema)).
- Any new hostile field, weapon entry or rule change is a proposal and needs a separate approved ticket. No ticket exists yet.

See the [Hostiles Catalog](HostilesCatalog.html), the [Weapons Catalog](WeaponsCatalog.html) and the [Mission Tiers Catalog](MissionTiersCatalog.html).

## Open items

- Numeric values: hit points, damage, speed, perception distance and field of view, the melee switch distance, the alert radius and delay, group sizes, mana, the undead chance and the shield-break damage amount.
- Whether the alert chains from cultist to cultist, what breaks a cluster, and which idle animations exist.
- How the random drop roll fits the per-tier drop lines, including the no-drop Tier 3 and the Tier 7 sword, shield and dagger.
- Whether lower tiers wear body armor, and whether armored variants of Tiers 1 to 5 exist (GDD-560, GDD-570, both provisional).
- The full list of magical attacks and their shield and armor behavior (GDD-564, GDD-572).
- How the provisional ammunition-by-tier amounts (GDD-629) relate to one or two altercations (GDD-537).
- How a mission or location chooses which cultists spawn, and how cultist strength affects the mission dice (HOST-OPEN-05).
- Whether NPCs have voiced lines or only subtitled lines (GDD-529).
- Tier-specific open items are on each tier page.
## Related pages

- [Hostiles and Missions](HostilesAndMissions.html)
- [Progression Tiers](ProgressionTiers.html)
- [Story and Setting](StoryAndSetting.html)