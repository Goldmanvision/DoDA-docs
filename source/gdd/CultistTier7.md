# Cultist Tier 7: Warlock

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 7 cultist robe, blue (shared with Tiers 6 and 7)](../assets/images/bluecultist.png)

:::
::: tier-gear
## Alchemy vials



![ref:](@tiervials:7)

## Weapons and equipment

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:Dagger](../assets/images/dagger.png)
![ref:Sword](../assets/images/sword.png)

## Spells

![ref:](@tierspells:7)

:::
:::

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Undead boss-level warlocks.

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Identity | A rarer, late-game variant of Tier 6 that uses magical attacks. A boss-level enemy and the most dangerous and difficult to kill of the cultist tiers. | GDD-530, GDD-531, GDD-534 |
| Status | All Tier 7 cultists are undead. | GDD-532 |
| Loadout | Discards the Beretta M92, the shield and the body armor. It dual-wields the sword and dagger and uses magical attacks. No firearms. | GDD-539, GDD-541 |
| Alchemy belt | Cosmetic and lore only, like Tiers 1 and 3. The vials hold narcotic elixirs, and it carries no gameplay vials. | GDD-698, GDD-702, GDD-737, GDD-739 |
| Discarded gear | The discarded Beretta M92 and body armor are props, not pickups. | GDD-542 |
| Magic | Limited mana for casting, unlike Tier 3. It swaps between melee and projectile magic attacks. | GDD-530 |
| Toughness | Takes a lot of damage. How that is achieved, including hit count, headshot count and other protection, is undecided. | GDD-534 |
| Headshots | Same damage as a body shot. No bonus and no instant kill. | GDD-545 |
| Drops | The sword, shield and dagger only. | GDD-535, GDD-542 |
| Spells | Fire and lightning attacks cast through its bladed weapons, the sword and dagger, which act as conduits. The melee attacks launch short-range magic projectiles, and which attacks launch which element is set after photography. It also casts necrotic gas, forcefield and leech life. Leech life works only on a living human or creature and ignores allies. | GDD-716, GDD-718, GDD-719, GDD-740 |

## Spell properties

Placeholder values in relative terms, shown for every spell this tier can cast. They are provisional, and the final values are tweakable values set in Unity (GDD-483, GDD-703, GDD-717). Projectile drop is how far the path of a spell falls as it travels, set by its weight and velocity (GDD-740). Mana cost is what the player pays to cast the spell. Spells have no cooldowns (GDD-740). Columns for projectile speed, area radius, effect duration, explosive impulse, animation time, and mana per cast or per second appear once values are set (GDD-741).

@spelltable:7

## Design notes

- Tier 7 is a hybrid of Tiers 3a, 3b and 6. It casts the spells of both Tier 3 subclasses and keeps the Tier 6 melee kit (GDD-718).
- The owner may recolor the Tier 7 uniform to purple or yellow. This is under consideration and not decided. The page shows the shared blue Tiers 6 and 7 robe until a new image is supplied (GDD-718).

## Image notes

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- dagger.png: Dagger, reference image only. Basis: GDD-539, GDD-541. Placeholder, to be replaced with in-game photographs (GDD-704).
- sword.png: Sword, reference image only. Basis: GDD-539, GDD-541. Placeholder, to be replaced with in-game photographs (GDD-704).
- fire.png: Fire spell icon placeholder, supplied by the owner (GDD-716).
- lightning.png: Lightning spell icon placeholder, supplied by the owner (GDD-716).
- necroticgas.png: Necrotic gas spell icon placeholder, supplied by the owner (GDD-716, GDD-718).
- forcefield.png: Forcefield spell icon placeholder, supplied by the owner (GDD-717, GDD-718).
- leechlife.png: Leech life spell icon placeholder, supplied by the owner (GDD-716, GDD-718).

The robe image in the Uniform section at the top of the page is the Tiers 6 and 7 cultist image (bluecultist.png, added December 9, 2026), supplied by the owner. Tiers 6 and 7 share one image. The file name indicates a blue robe. Costume details are not recorded (GDD-482).

## Open items

- Whether the sacrifice sentence means Tier 6 cultists sacrifice themselves to become Tier 7, and which Tier 6 attributes carry over (GDD-532, GDD-533).
- How Tier 7 toughness is achieved (GDD-534).
- Mana values and how Tier 7 swaps between melee and projectile magic (GDD-530).
- Whether the Tier 7 belt shows empty or broken vials, and whether the player can hit them (GDD-698, GDD-702).
- How much health Tier 7 leech life takes, its limits, and how a cultist chooses a target. It works only on a living human or creature, and allies are not excluded (GDD-719).
- Whether the Tier 7 uniform is recolored purple or yellow. It would need a new image of its own (GDD-718).

## Navigation

- Previous tier: [Cultist Tier 6](CultistTier6.html)
- Next tier: none
- [Cultist Enemy Classes](CultistEnemyClasses.html)