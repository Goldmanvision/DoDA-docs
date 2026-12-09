# Cultist Tier 2a: Ranger (sharpshooter)

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Trained special forces.

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 2a cultist robe, green](../assets/images/greencultist.png)

:::
::: tier-gear
## Alchemy vials

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only. Each drop holds 0 to 2 vials in total across all types (GDD-706).

![ref:](@tiervials:2)

## Weapons and equipment

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:.38 hammerless](../assets/images/38hammerless.png)
![ref:Beretta M92](../assets/images/berettam92.png)

:::
:::

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Identity | Military or law-enforcement trained, using rehearsed combat tactics. Tier 1 are grunts and untrained henchmen, and Tier 2 are trained special forces. | GDD-491 |
| Weapons | A Beretta M92 in a shoulder holster and a .38 revolver in a hip holster. It switches to the revolver before reloading the Beretta. | GDD-484 |
| Disarming | If the Beretta is disarmed it switches to the revolver. If the revolver is also disarmed it runs for cover and sneaks around looking for another M92 or .38 revolver. | GDD-484 |
| Melee | Pistol whip and kick, as Tier 1. Used when it has no weapon in hand and no time to find one, and the player is visible and within melee range. | GDD-484, GDD-487 |
| Mobility | Crouches, strafes, dodges, rolls and moves in a serpentine path. Hides behind cover and sneaks. Harder to hit than Tier 1. | GDD-485 |
| Toughness | Goes down with one or two shots, like Tier 1. | GDD-486 |
| Accuracy | More accurate than Tier 1 but fires more slowly. | GDD-486 |
| Speed | As fast as the player. | GDD-489 |
| Perception | Higher than Tier 1. | GDD-489 |
| Tactics | Several Tier 2 cultists in combat use flanking techniques. | GDD-489 |
| Alerting | Prioritizes killing the player before alerting others. Gunfire alerts cultists within earshot that are not ordered to stand in position. | GDD-490 |
| Healing | Retreats at low health to drink the healing potions on its belt. | GDD-490 |
| Alchemy belt | Holds healing potions, and also flashbang and smoke gas vials, in randomized amounts, 0 to 2 vials dropped in total across all types (GDD-702, GDD-703, GDD-706). It does not drink the narcotic potions of Tier 1. | GDD-486, GDD-487, GDD-491, GDD-702, GDD-703, GDD-706, GDD-707 |
| Drops | 9mm ammunition (0 to 15 rounds), 0 to 2 healing potions and .38 ammunition (0 to 3 rounds). | GDD-488 |
| Grouping | Alone or in groups. The first encounters are with one at a time, and later with fire teams and squads. | GDD-492 |

## Design notes

- Tier 2 is split into Tier 2a, this page, and Tier 2b, a variant that dual-wields two Beretta M92 pistols (GDD-721). The Tier 2 attributes below describe Tier 2a.

## Image notes

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-486, GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- 38hammerless.png: .38 hammerless, reference image only. Basis: GDD-484. Placeholder, to be replaced with in-game photographs (GDD-704).
- berettam92.png: Beretta M92, reference image only. Basis: GDD-484. Placeholder, to be replaced with in-game photographs (GDD-704).

The robe image in the Uniform section at the top of the page is the Tiers 2a and 2b cultist image (greencultist.png), supplied by the owner (GDD-723). It replaces greycultist.png. The file name indicates a green robe. Costume details are not recorded (GDD-482).

## Open items

- Which Tier 2 attributes Tier 5 carries over before the shield breaks (GDD-506).
- Numeric values (GDD-483).

## Navigation

- Previous tier: [Cultist Tier 1a: Servitor (melee)](CultistTier1a.html) and [Cultist Tier 1b: Servitor (ranged)](CultistTier1.html)
- Next tier: [Cultist Tier 3a: Magician](CultistTier3a.html) and [Cultist Tier 3b: Necromancer](CultistTier3b.html)
- Variant: [Cultist Tier 2b: Ranger (akimbo)](CultistTier2b.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)