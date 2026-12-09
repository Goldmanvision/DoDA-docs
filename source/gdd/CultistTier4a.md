# Cultist Tier 4a: Assassin (melee)

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Fast stealth enemies. The melee variant of Tier 4: everything Tier 4b has, with a sword in place of the pistol (GDD-728).

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 4a cultist robe, black (shared with Tier 4b)](../assets/images/blackcultist.png)

:::
::: tier-gear
## Alchemy vials

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only. Each drop holds 0 to 2 vials in total across all types (GDD-706).

![ref:](@tiervials:4)

## Weapons and equipment

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:Dagger](../assets/images/dagger.png)
![ref:Sword](../assets/images/sword.png)

:::
:::

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Identity | Fast stealth enemies, the same as Tier 4b except that the pistol is replaced with a sword. The owner's design references for the feel are the Black Ops in Half-Life and the Elite Guard in Return to Castle Wolfenstein. | GDD-499, GDD-503, GDD-728 |
| Weapons | Dual wields a dagger and a sword. It has no pistol. | GDD-727, GDD-728 |
| Alchemy belt | Smoke and flash grenades in the form of potion vials, which it throws at the player. It carries every vial type in randomized amounts, 0 to 2 vials dropped in total across all types (GDD-702, GDD-706). | GDD-499, GDD-702, GDD-706, GDD-728 |
| Mobility | Faster than the player. Jumps onto elevations and over obstacles. Stays hidden until it can attack. | GDD-500, GDD-728 |
| Tactics | Always attacks in groups and is highly coordinated. Tries to lure, trap, corner and flank the player. | GDD-500, GDD-728 |
| Toughness | Two or three shots. | GDD-501, GDD-728 |
| Drops | 0 to 1 smoke or flash grenade and a dagger if it was not disarmed. Whether it drops 9mm ammunition or a sword is not decided, since it has no pistol. | GDD-501, GDD-728 |

## Design notes

- Tier 4 is split into Tier 4a, this page, and Tier 4b, the page with the dagger and Beretta M92 (GDD-727). Tier 4a has everything Tier 4b has, except that the pistol is replaced with a sword (GDD-728).
- Design references for the feel only: the Black Ops in Half-Life and the Elite Guard in Return to Castle Wolfenstein (GDD-503).

## Image notes

- blackcultist.png: the Tier 4 robe image (GDD-710). Tier 4a shares it with Tier 4b (GDD-727).
- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-499, GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- dagger.png: Dagger, reference image only. Basis: GDD-499. Placeholder, to be replaced with in-game photographs (GDD-704).
- sword.png: Sword, reference image only. Basis: GDD-727, GDD-728, GDD-729.

## Open items

- Numeric values (GDD-483).
- The sword: its type and its attacks.
- How Tier 4a closes the distance and fights without a pistol, and how the melee / ranged preference flag (GDD-718) applies to it.
- Drops and ammunition. Tier 4b drops 20 rounds of 9mm ammunition (GDD-501) and has 4 magazines of starting ammunition (GDD-629). Tier 4a has no pistol.

## Navigation

- Previous tier: [Cultist Tier 3a: Magician](CultistTier3a.html) and [Cultist Tier 3b: Necromancer](CultistTier3b.html)
- Next tier: [Cultist Tier 5](CultistTier5.html)
- Variant: [Cultist Tier 4b: Assassin (ranged)](CultistTier4.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)
