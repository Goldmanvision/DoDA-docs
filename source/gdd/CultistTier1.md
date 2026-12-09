# Cultist Tier 1

![thumb:Cultist robe reference (placeholder, not tier-specific)](../assets/images/cultistrobe_reference.png)

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Servitors of the cult (working title, GDD-461).

## Attributes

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
| Alchemy belt | Carries health vials (GDD-702). An earlier decision describes the vials as narcotic elixirs the cultist drinks, cosmetic and lore only, and the belt pouch as holding .38 bullets. Whether the narcotic elixirs are the health vials is open. | GDD-472, GDD-702 |
| Audio | Open. | GDD-481 |
| Appearance | The costuming is already handled. The costume accessory purchases will be completed in January 2027. No costume details are recorded here. | GDD-482 |

## Design notes

- Costuming is already handled. The accessory purchases are due in January 2027 (GDD-482).

## Vials carried

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only.

![ref:](@tiervials:1)

## Reference Images

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:.38 hammerless](../assets/images/38hammerless.png)

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-472, GDD-698. Source credit: not yet supplied (GDD-699).
- 38hammerless.png: .38 hammerless, reference image only. Basis: GDD-472. Source credit: not yet supplied (GDD-699).

The robe image at the top right of the page is a shared placeholder reference (cultistrobe_reference.png, added December 8, 2026), not tier-specific. Costume details are not recorded (GDD-482). When tier images are added, list each file with what it shows and the date.

## Open items

- Audio: speech, callouts or wordless noises (GDD-481).
- Whether the pouch bullets have any gameplay effect, and how the zero to three count is chosen.
- Whether Servitors of the Other Gods names Tier 1 only or the whole conglomerate (GDD-462).
- Whether the narcotic elixirs in the Tier 1 belt (GDD-472) are the health vials (GDD-702).
- Numeric values (GDD-483).

## Navigation

- Previous tier: none
- Next tier: [Cultist Tier 2](CultistTier2.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)