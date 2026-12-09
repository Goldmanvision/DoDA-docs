# Cultist Tier 5: Guard

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Shield bearers.

::: tierbox
::: tier-uniform
## Uniform

![ref:Tier 5 cultist robe, red](../assets/images/redcultist.png)

:::
::: tier-gear
## Alchemy vials

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only. Each drop holds 0 to 2 vials in total across all types (GDD-706).

![ref:](@tiervials:5)

## Weapons and equipment

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:Beretta M92](../assets/images/berettam92.png)
![ref:Kevlar shield](../assets/images/shield.png)
![ref:Dagger](../assets/images/dagger.png)

:::
:::

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Weapons | A Kevlar shield cut as a small medieval kite shield, an eldritch metal dagger and a Beretta M92. | GDD-504 |
| Alchemy belt | Carries every vial type in randomized amounts, 0 to 2 vials dropped in total across all types. | GDD-698, GDD-702, GDD-706 |
| Movement | As Tier 3. It moves to an attack position, then stands still and fires from behind the shield in a crouched position. | GDD-504 |
| Weapon use | In combat it switches to the dagger before reloading. If it loses the player's position, it reloads the Beretta and resumes until the magazine is empty again. | GDD-505 |
| Shield coverage | The front half only, with no side or rear cover. The cultist stops firing while the shield is blocking. | GDD-507, GDD-509, GDD-571 |
| Shield blocking | Blocks all melee attacks and firearm projectiles that hit the front half, and those hits wear the shield down. Fire, necrotic and psychic attacks bypass the shield. Fire still splits damage between armor and health. | GDD-572, GDD-573 |
| Headshots | A headshot is an instant kill. The one exception is a headshot that hits the fully raised shield. The shield takes that damage and the cultist does not. | GDD-544, GDD-546, GDD-547 |
| Non-blocking hits | Without the shield, or when shot while it is not blocking, the standard one to three hits take it down. | GDD-509 |
| Shield damage | After significant damage, such as a full magazine dump of 15 rounds or more, the shield breaks and is destroyed. The cultist then fights without a shield. A broken shield cannot be picked up. | GDD-508, GDD-548, GDD-574 |
| After the break | Reverts to Tier 4 behavior: goes back into stealth and stays hidden until it attacks, with the dagger and Beretta dual-wielded, speed and coordinated tactics. A headshot then always kills instantly. | GDD-549, GDD-550, GDD-551, GDD-552 |
| Post-break outcome | Random. Option A keeps its Tier 2 attributes and adds the Tier 4 behavior, loadout and stealth. Option B becomes a full Tier 4 in every respect. | GDD-553 |
| Roll | Made when the cultist spawns and fixed in advance, with even odds (the exact value is left to Unity tuning). The player cannot tell the outcome before the shield breaks. | GDD-554, GDD-555, GDD-556 |
| Drops | Same as Tier 4. If the cultist dies with the shield intact, the player can pick it up and use it. The player must stealth kill the cultist, or land a headshot or several torso shots, before it blocks. | GDD-510, GDD-575 |

## Design notes

- Every tier is photographed with and without body armor in case the owner changes the Tier 6 and Tier 7 mapping (GDD-560).

## Image notes

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- berettam92.png: Beretta M92, reference image only. Basis: GDD-504. Placeholder, to be replaced with in-game photographs (GDD-704).
- shield.png: Kevlar shield, reference image only. Basis: GDD-504. Placeholder, to be replaced with in-game photographs (GDD-704).
- dagger.png: Dagger, reference image only. Basis: GDD-504. Placeholder, to be replaced with in-game photographs (GDD-704).

The robe image in the Uniform section at the top of the page is the Tier 5 cultist image (redcultist.png, added December 9, 2026), supplied by the owner. The file name indicates a red robe. Costume details are not recorded (GDD-482).

## Open items

- Which Tier 2 attributes carry over before the shield breaks (GDD-506).
- Whether a damaged but unbroken shield can be picked up. GDD-510 says only if it has not been shot or damaged, and GDD-575 says if it is not broken.
- The shield-break damage amount and the even-odds value (GDD-508, GDD-555).
- The full list of magical attacks that bypass the shield (GDD-572).

## Navigation

- Previous tier: [Cultist Tier 4a: Assassin (melee)](CultistTier4a.html) and [Cultist Tier 4b: Assassin (ranged)](CultistTier4.html)
- Next tier: [Cultist Tier 6](CultistTier6.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)