# Cultist Tier 1b: Servitor (ranged)

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Servitors of the cult (working title, GDD-461).

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 1 cultist robe, dark brown](../assets/images/darkbrowncultist.png)

:::
::: tier-gear
## Alchemy vials

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only.

![ref:](@tiervials:1)

## Weapons and equipment

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:.38 hammerless](../assets/images/38hammerless.png)
![ref:Dagger](../assets/images/dagger.png)

:::
:::

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Weapon | A .38 revolver, used as a ranged attack. | GDD-472 |
| Melee | A pistol whip and a kick. | GDD-472 |
| Combat use | Fires at range and closes in to use melee when the target is near. | GDD-475 |
| Dagger | Carries a dagger, a replica of the daggers carried by the higher-tier cultists. | GDD-718 |
| Combat preference | A randomized melee / ranged preference flag, a bool. One value stands and fires the .38 at range. The other charges and slashes or stabs with the dagger in melee. When the flag is rolled, the odds, and whether the pistol whip and kick still apply are not recorded. | GDD-718 |
| Toughness | Weak. Dies in one or two hits. | GDD-474 |
| Speed | Moves slower than the player. | GDD-476 |
| Perception | Average. Notices targets at a normal distance, like the player view. | GDD-477 |
| Grouping | Appears alone or in groups, depending on the mission or location. Groups tend to cluster, converse and play idle cultist-interaction animations. | GDD-478 |
| Alerting | When a cultist in a cluster notices the player or an agent, it alerts the cultists nearby after a short delay. The alert spreads through the cluster. | GDD-479 |
| Morale | Fights to the end and never flees. | GDD-480 |
| Drops | A defeated cultist drops between zero and three .38 rounds. | GDD-473 |
| Alchemy belt | Cosmetic and lore only. The vials hold narcotic elixirs the cultist drinks, and the belt pouch holds .38 bullets. It carries no gameplay vials (GDD-703). | GDD-472, GDD-703 |
| Audio | Open. | GDD-481 |
| Appearance | The costuming is already handled. The costume accessory purchases will be completed in January 2027. No costume details are recorded here. | GDD-482 |

## Design notes

- Costuming is already handled. The accessory purchases are due in January 2027 (GDD-482).
- Tier 1 is split into Tier 1a, a variant with a dagger and no pistol, and Tier 1b, this page, with the .38 revolver, dagger and alchemy belt (GDD-722). The attributes below describe Tier 1b.

## Image notes

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-472, GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- 38hammerless.png: .38 hammerless, reference image only. Basis: GDD-472. Placeholder, to be replaced with in-game photographs (GDD-704).
- dagger.png: Dagger, reference image only. Basis: GDD-718. Placeholder, to be replaced with in-game photographs (GDD-704).

The robe image in the Uniform section at the top of the page is the Tier 1 cultist image (darkbrowncultist.png, added December 9, 2026), supplied by the owner. The file name indicates a dark brown robe. Costume details are not recorded (GDD-482).

## Open items

- Audio: speech, callouts or wordless noises (GDD-481).
- Whether the pouch bullets have any gameplay effect, and how the zero to three count is chosen.
- Whether Servitors of the Other Gods names Tier 1 only or the whole conglomerate (GDD-462).
- Numeric values (GDD-483).
- How the melee / ranged preference flag (GDD-718) fits with the existing rule that a Tier 1 cultist fires at range and closes in for melee when the target is near (GDD-475), when the flag is rolled, and the odds of each value.
- Whether the Tier 1 replica dagger can be dropped or picked up. The Drops row lists only .38 rounds (GDD-473).
- How the melee / ranged preference flag (GDD-718) relates to the Tier 1a and Tier 1b split, since Tier 1a has no pistol (GDD-722).

## Navigation

- Previous tier: none
- Next tier: [Cultist Tier 2a: Ranger (sharpshooter)](CultistTier2.html) and [Cultist Tier 2b: Ranger (akimbo)](CultistTier2b.html)
- Variant: [Cultist Tier 1a: Servitor (melee)](CultistTier1a.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)