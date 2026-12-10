# Cultist Tier 3b: Necromancer

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 3b cultist necromancer, black robe](../assets/images/blackcultist.png)
![ref:Tier 3b cultist necromancer, yellow cloak](../assets/images/yellowcultist.png)

:::
::: tier-gear
## Alchemy vials



![ref:](@tiervials:3)

## Weapons and equipment

![ref:Dagger](../assets/images/dagger.png)

## Spells

![ref:](@tierspells:3b)

:::
:::

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html), together with [Cultist Tier 3a: Magician](CultistTier3a.html). Shared drops, ammunition and headshot rules are on the Cultist Enemy Classes page.

Working description: cultist necromancer. Raises the dead and leeches health (GDD-711).

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Class | Cultist necromancer, Tier 3b. | GDD-711 |
| Raising the dead | Raises the dead. What it raises, how many and under what limits are not recorded. | GDD-711 |
| Health leech | Leeches health from another living human or creature within range, taking it from any NPC or player with no regard for allies. When near death it leeches from anything alive within range. How much is leeched and the other limits are not recorded. | GDD-711, GDD-719, GDD-720 |
| Robes | A black robe (blackcultist.png) under a yellow cloak (yellowcultist.png). | GDD-711 |
| Alchemy belt | Cosmetic and lore only, like Tier 1. The vials hold narcotic elixirs, and it carries no gameplay vials. | GDD-715 |
| Weapons | A dagger of eldritch metal, the metal the Mi-go mine from Earth, used as a magical melee weapon and conduit. No firearms. | GDD-493, GDD-498 |
| Ranged attack | Single-target and area-of-effect spells, fired in volleys. | GDD-493, GDD-498 |
| Melee | A dagger slash, only when the player is within melee range. | GDD-498 |
| Positioning | Keeps its distance and stands in place while firing. | GDD-498 |
| Movement | Can levitate. While levitating it oscillates, moves in vertical circles and slides left and right between volleys. | GDD-494, GDD-498 |
| Behavior | Does not hide or retreat, and does not heal with health vials. It can heal through leech life. When aware of the player it actively hunts the player. | GDD-494, GDD-719 |
| Toughness | Difficult to kill and takes many shots. A headshot deals noticeably higher damage than a body shot but does not kill instantly, for both the levitating and walking versions. | GDD-494, GDD-543 |
| Grouping | Alone or in groups. They do not coordinate attacks, and all relentlessly hunt the player when alerted. | GDD-497 |
| Drops | None. A defeated cultist explodes into clouds of dark magical energy and splashes of black ichor. | GDD-496 |
| Spells | Raise dead, leech life, necrotic gas (area of effect), psychic damage and telekinesis (launches throwable objects on the level or map). It has no forcefield. The spell properties are provisional placeholders (GDD-717). | GDD-716, GDD-720 |
| Near death | Tanks damage and leeches life from anything alive within range when near death. | GDD-719, GDD-720 |

The rows from Weapons to Drops were recorded for Tier 3 before the split. Which of them apply to this sub-class, to the other, or to both is not decided.

## Spell properties

Placeholder values in relative terms, shown for every spell this tier can cast. They are provisional, and the final values are tweakable values set in Unity (GDD-483, GDD-703, GDD-717). Projectile drop is how far the path of a spell falls as it travels, set by its weight and velocity (GDD-740). Mana cost is what the player pays to cast the spell. Spells have no cooldowns (GDD-740). Columns for projectile speed, area radius, effect duration, explosive impulse, animation time, and mana per cast or per second appear once values are set (GDD-741).

@spelltable:3b

## Design notes

- Tier 3 has an alchemy belt like Tier 1: cosmetic and lore only, with narcotic elixirs and no gameplay vials (GDD-715). This replaces the earlier decision that Tier 3 has no belt (GDD-711, GDD-712).
- When near death, the necromancer tanks damage and leeches life from anything alive within range, including allies (GDD-719, GDD-720). It no longer casts forcefield.

## Image notes

- dagger.png: Dagger, reference image only. Basis: GDD-493. Placeholder, to be replaced with in-game photographs (GDD-704).
- blackcultist.png: the black robe worn under the cloak. Supplied by the owner. The file name indicates the colour.
- yellowcultist.png: the yellow cloak worn over the robe. Supplied by the owner. The file name indicates the colour.
- raisedead.png: Raise dead spell icon placeholder, supplied by the owner (GDD-716).
- leechlife.png: Leech life spell icon placeholder, supplied by the owner (GDD-716).
- necroticgas.png: Necrotic gas (area of effect) spell icon placeholder, supplied by the owner (GDD-716).
- psychicdamage.png: Psychic damage spell icon placeholder, supplied by the owner (GDD-716).
- telekinesis.png: Telekinesis spell icon placeholder, supplied by the owner (GDD-716).

Both uniform images are in the Uniform section at the top of the page, with the robe on the left and the cloak on the right. Costume details are not recorded (GDD-482). Added December 9, 2026.

## Open items

- What the necromancer raises, how many, and whether raised dead drop anything.
- How much health the necromancer leech takes, its limits, the near-death threshold and range, how much damage it tanks, whether it uses the leech life spell, and how it picks targets. Leech works only on a living human or creature (GDD-719, GDD-720).
- Whether the Tier 3 belt has a pouch, and what it holds.
- Which of the shared rows above apply to 3a, to 3b or to both, and whether the levitating and walking versions map to the two sub-classes (GDD-495).
- Numeric values (GDD-483).

## Navigation

- Previous tier: [Cultist Tier 2a: Ranger (sharpshooter)](CultistTier2.html) and [Cultist Tier 2b: Ranger (akimbo)](CultistTier2b.html)
- Sibling: [Cultist Tier 3a: Magician](CultistTier3a.html)
- Next tier: [Cultist Tier 4a: Assassin (melee)](CultistTier4a.html) and [Cultist Tier 4b: Assassin (ranged)](CultistTier4.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)
