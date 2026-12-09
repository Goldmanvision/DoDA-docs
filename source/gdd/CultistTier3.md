# Cultist Tier 3

![thumb:Cultist robe reference (placeholder, not tier-specific)](../assets/images/cultistrobe_reference.png)

Status: WIP. Evidence: owner decisions in the GDD register, cited per row. Nothing here is implemented or verified in Unity, and no Workbench change is approved. Values are broad and relative (GDD-483).

Part of [Cultist Enemy Classes](CultistEnemyClasses.html). Shared drops, ammunition and headshot rules are on that page.

Working description: Warlocks and magicians.

## Attributes

| Attribute | Decision | Record |
| --- | --- | --- |
| Identity | Warlocks and magicians. | GDD-493 |
| Weapons | A dagger of eldritch metal, the metal the Mi-go mine from Earth, used as a magical melee weapon and conduit. No firearms. | GDD-493, GDD-498 |
| Alchemy belt | Superficial. It carries no vials. Tier 3 drops nothing. | GDD-698, GDD-702 |
| Ranged attack | Single-target and area-of-effect spells, fired in volleys. | GDD-493, GDD-498 |
| Melee | A dagger slash, only when the player is within melee range. | GDD-498 |
| Positioning | Keeps its distance and stands in place while firing. | GDD-498 |
| Movement | Can levitate. While levitating it oscillates, moves in vertical circles and slides left and right between volleys. | GDD-494, GDD-498 |
| Behavior | Does not hide, retreat or heal. When aware of the player it actively hunts the player. | GDD-494 |
| Toughness | Difficult to kill and takes many shots. A headshot deals noticeably higher damage than a body shot but does not kill instantly, for both the levitating and walking versions. | GDD-494, GDD-543 |
| Grouping | Alone or in groups. They do not coordinate attacks, and all relentlessly hunt the player when alerted. | GDD-497 |
| Drops | None. A defeated cultist explodes into clouds of dark magical energy and splashes of black ichor. | GDD-496 |

## Design notes

- No additional owner notes are recorded yet.

## Vials carried

The vials this tier carries. The list is drawn from `records\tier-vials.csv` (GDD-702) and the colors from `records\vial-roles.csv` (GDD-700), so a change there updates this page. Reference images only.

![ref:](@tiervials:3)

## Reference Images

![ref:Alchemy pouch](../assets/images/alchemypouch.png)
![ref:Dagger](../assets/images/dagger.png)

- alchemypouch.png: Alchemy pouch, reference image only. Basis: GDD-698. Placeholder, to be replaced with in-game photographs (GDD-704).
- dagger.png: Dagger, reference image only. Basis: GDD-493. Placeholder, to be replaced with in-game photographs (GDD-704).

The robe image at the top right of the page is a shared placeholder reference (cultistrobe_reference.png, added December 8, 2026), not tier-specific. Costume details are not recorded (GDD-482). When tier images are added, list each file with what it shows and the date.

## Open items

- Whether Tier 3 has sub-classes with different magic attacks. A levitating and a walking version are likely (GDD-495).
- The full list of magical attacks and their armor and shield behavior (GDD-564, GDD-572).
- Numeric values (GDD-483).

## Navigation

- Previous tier: [Cultist Tier 2](CultistTier2.html)
- Next tier: [Cultist Tier 4](CultistTier4.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)