# Cultist Tier 6: Man-at-Arms

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Armored special enemies.

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 6 cultist robe, blue (shared with Tiers 6 and 7)](../assets/images/bluecultist.png)

:::
::: tier-gear
## Alchemy vials

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only. Each drop holds 0 to 2 vials in total across all types (GDD-706).

![ref:](@tiervials:6)

## Weapons and equipment

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:Beretta M92](../assets/images/berettam92.png)
![ref:](@img:kevlar-vest)
![ref:Kevlar shield](../assets/images/shield.png)
![ref:Dagger](../assets/images/dagger.png)
![ref:Sword](../assets/images/sword.png)

:::
:::

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Identity | A special enemy and the second-to-last cultist tier. It behaves like Tier 3 but wields no magic. | GDD-519 |
| Equipment | A Kevlar vest, and a shield strapped to the left arm. A dagger and a sword on its back. A Beretta M92 in a hip holster. | GDD-514, GDD-520 |
| Alchemy belt | Carries every vial type in randomized amounts, 0 to 2 vials dropped in total across all types. | GDD-698, GDD-702, GDD-706 |
| Draw | In combat it draws the sword with the right hand and the pistol with the left hand. | GDD-520 |
| Dagger | Used only if it is disarmed of the sword and the Beretta M92. | GDD-540 |
| Combat style | Randomized and unpredictable. Some close in for melee, some concentrate volleys of 9mm fire, some mix melee and ranged, and some charge with sword and shield. | GDD-522 |
| Coordination | Limited. It waits to fire if another cultist is in the way or in melee with the player. It does not throw flash or smoke grenades if other cultists are in the blast area. | GDD-521 |
| Toughness | Wears body armor and has been blessed by Tier 3 cultists. It takes a lot of hits to take down, but only two or three headshots to kill. | GDD-523 |
| Undead | A random chance that it is undead when the player encounters it. Alive and undead are cosmetic and animation changes only, with mechanically identical behavior. The live-action sprite performer adopts an undead position, movement and attacks for the undead sprites. | GDD-526, GDD-527 |
| Drops | Standard ammo, a potion, a grenade, a dagger, a shield and a sword. The sword, dagger and shield are special temporary pickups that cannot be added to inventory and can only be held and dropped. | GDD-525, GDD-561 |
| Set piece | Planned: the player can listen to a conversation between a living and an undead Tier 6. The living cultist gets frustrated because the undead can only grunt and moan. | GDD-528 |

## Design notes

- Every tier is photographed with and without body armor in case the owner changes the mapping (GDD-560).

## Image notes

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- berettam92.png: Beretta M92, reference image only. Basis: GDD-514, GDD-520. Placeholder, to be replaced with in-game photographs (GDD-704).
- kevlarvest.png: Kevlar vest, reference image only. Basis: GDD-514, GDD-520. Placeholder, to be replaced with in-game photographs (GDD-704).
- shield.png: Kevlar shield, reference image only. Basis: GDD-514, GDD-520. Placeholder, to be replaced with in-game photographs (GDD-704).
- dagger.png: Dagger, reference image only. Basis: GDD-514, GDD-520. Placeholder, to be replaced with in-game photographs (GDD-704).
- sword.png: Sword, reference image only. Basis: GDD-514, GDD-520. Placeholder, to be replaced with in-game photographs (GDD-704).

The robe image in the Uniform section at the top of the page is the Tiers 6 and 7 cultist image (bluecultist.png, added December 9, 2026), supplied by the owner. Tiers 6 and 7 share one image. The file name indicates a blue robe. Costume details are not recorded (GDD-482).

## Open items

- The chance that a Tier 6 cultist is undead (GDD-526).
- Whether NPCs have voiced lines or only subtitled lines, which affects the planned set piece (GDD-528, GDD-529).
- Whether Tier 6 body armor has an armor health value (GDD-560, GDD-570).

## Navigation

- Previous tier: [Cultist Tier 5](CultistTier5.html)
- Next tier: [Cultist Tier 7](CultistTier7.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)