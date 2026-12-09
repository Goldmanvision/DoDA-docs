# Player Combat and Movement

Status: WIP. Evidence: owner decisions in the GDD register (GDD-562 to GDD-623, GDD-634 and GDD-635 for saved state). Nothing here is implemented or verified in Unity, and no Workbench change is approved. Numeric values are left to Unity tuning.

## Overview

This page records the player-side combat and movement rules: stamina and sprint, the player's shield, aim down sights (ADS) and hip fire, body armor, damage received, and reload and dropped magazines. Weapons, the aim box and akimbo are on [Player Character](PlayerCharacter.html). Key bindings and the legacy comparison are on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html). Enemy behavior is on [Cultist Enemy Classes](CultistEnemyClasses.html).

## Movement and stamina

| Attribute | Decision | Record |
| --- | --- | --- |
| Walk and run | Determined by input. Gamepad: left thumbstick deflection against a threshold. Keyboard: a dedicated walk key (toggle or hold) and/or the mouse wheel, which controls a movement speed slider. | GDD-587 |
| Sprint input | Hold or toggle, chosen in settings. | GDD-588 |
| Sprint | Faster than running and limited by stamina. It drains at a fairly slow rate, because FBI agents are expected to sprint and dash long distances. | GDD-589 |
| Depleted stamina | The player drops to running speed and keeps moving. Sprint is available again once stamina recovers past a threshold. Stamina does not recover while running with depleted stamina. | GDD-590, GDD-597 |
| Recovery | Fastest to slowest: crouching still, standing still, crouch walking, walking. Running is stamina-neutral. | GDD-591, GDD-592 |
| Stamina costs | Sprinting, melee attacks, jumping and vaulting. | GDD-593 |
| At zero stamina | Melee is slower with less damage, jumps are lower and vaults are slower. Actions are at normal strength above zero, and the penalties end as soon as stamina is above zero. | GDD-594 to GDD-597 |
| Shield and speed | A raised shield alone does not slow movement. ADS behind a raised shield slows it, standing or crouched. Sprinting cancels the raise, and the player cannot attack or block while sprinting. | GDD-584 to GDD-586 |

## Shield handling

| Attribute | Decision | Record |
| --- | --- | --- |
| Raise input | Hold or toggle, chosen in settings. | GDD-577, GDD-602 |
| Stamina | Blocking costs no stamina. There is no shield bash. | GDD-598 |
| Melee | Any melee attack can be used while holding the shield. It drops the shield to the ready during the attack, and the shield re-raises afterward if the raise input is still held or toggled on. | GDD-599 to GDD-601 |
| Sprint | A toggled raise survives sprinting. The shield re-raises automatically when sprint ends, and a held input does the same. | GDD-603, GDD-604 |
| Reload | Drops the shield to the ready, and it re-raises afterward as after melee. | GDD-613 |
| Held cultist items | Switching weapons while holding a picked-up sword, shield or dagger drops the held item. | GDD-562 |
| Shield position | Lowered at the ready, it covers chest to hip. Raised, it blocks the upper torso, shoulders and head. Crouched and raised, it fully covers the body from frontal hits. | GDD-581 |

## ADS and hip fire

| Attribute | Decision | Record |
| --- | --- | --- |
| ADS input | Hold or toggle, chosen in settings. ADS is enabled while right mouse is held. | GDD-578, GDD-606 |
| Over a raised shield | With a firearm the pistol rests on top of the shield and the head peeks up just enough to see over it. It is the one exception to no attacking with a raised shield, and the player can fire over it. Other attacks, such as melee, remain blocked. | GDD-578, GDD-579 |
| Shield down | Holding right mouse enables standard decoupled crosshair free-aim. | GDD-578 |
| Hip fire | Allowed with the shield raised but not in ADS. It is wildly inaccurate and does not lower the shield. | GDD-611, GDD-612 |
| Movement | The player can move while ADS over a raised shield, standing or crouched. Exposure is the head, feet and hands. | GDD-582, GDD-583 |
| After melee, sprint or reload | ADS returns together with the shield raise if the input is held or toggled on. Melee and reload clear ADS only during the action. Sprint clears a toggled ADS, so the player must toggle it on again. | GDD-605 to GDD-610, GDD-614 |

## Body armor

| Attribute | Decision | Record |
| --- | --- | --- |
| Wearing | Can be worn at any time and is not affected by drop-on-switch. Only one vest can be worn at a time. | GDD-563 |
| Armor health | Permanent and cannot be repaired. All values start at 100%, and the actual point value is undecided. | GDD-563 |
| Damage types | Melee and projectile damage is fully absorbed. Magical attacks are decided per attack: some split damage between armor and health (fire), and some damage health only and leave the armor untouched (necrotic, psychic). | GDD-564 |
| Breaking | The hit that reduces armor to 0% is absorbed completely, with no leftover damage. The armor is then destroyed and removed. | GDD-565, GDD-566 |
| Swapping | Picking up a second vest drops the worn one and wears the new one. The dropped vest keeps its armor health and can be picked up again. | GDD-567, GDD-568 |
| Dropped vests | Vests dropped by cultists have random armor health, assumed to be damaged from combat. | GDD-569 |

## Damage received

- The player has no locational damage multipliers. Damage comes from the weapon, its caliber and the distance, and cultist accuracy rises with tier number (GDD-580).
- Shield position decides whether a shot hits the player directly or is blocked by the shield (GDD-581).
- Head, feet and hand hits while ADS behind a raised shield count as standard unarmored hit damage (GDD-582, GDD-583).

## Reload and dropped magazines

- The player can reload while sprinting. Each sprint reload has a fixed chance of dropping a magazine and losing that ammunition, and a random roll picks the old or new magazine. The dropped magazine stays on the floor and can be picked up by the player or by enemies. Sprint speed is not slowed or cancelled (GDD-615 to GDD-619).
- Player pickup is manual with an interact input, for now (provisional), and is blocked when the inventory is full (GDD-620, GDD-621).
- Magazines are not counted individually. The player extracts the rounds and the magazine disappears. If capacity cannot hold them all, the player takes what fits and the magazine stays with the remainder (GDD-622, GDD-623).
- Enemy use of dropped magazines is on [Cultist Enemy Classes](CultistEnemyClasses.html).

## Open items

- The armor health value, the full list of magical attacks and their armor behavior, and whether an animation plays when destroyed armor is dropped (GDD-563, GDD-564, GDD-566). If used, the animation plays only while the player is doing nothing but moving.
- Stamina and recovery values, the sprint threshold, and the sprint-reload drop chance (GDD-617).
- How the walk key, mouse wheel and sprint inputs relate to the bindings on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html).
- Whether the manual magazine pickup stays as the final rule (GDD-620, provisional).

## Related pages

- [Player Character](PlayerCharacter.html)
- [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html)
- [Cultist Enemy Classes](CultistEnemyClasses.html)
- [Save and Profiles](SaveAndProfiles.html)