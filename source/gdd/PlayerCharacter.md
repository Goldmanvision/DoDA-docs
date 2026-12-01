# Player Character

Status: WIP. Basis: owner statement, with legacy key bindings from the Project Files copy of KEYCONF. Unity behavior beyond the aim box is not verified.

## Overview

The player controls Avery Jordan, a first-person character who can be male or female, chosen at character creation (owner statement). Avery is both the field operative and the head of the department. The view stays first person everywhere, including at FOIMS-X terminals, so there is no separate management camera. If Avery dies during a mission, the player reloads a save or restarts from a checkpoint. This differs from the death of a deployed agent, which the game treats as an event inside the department (see [Personnel](Personnel.html)).

## Weapons

The prototype gave Avery three weapons: a Beretta M92, an MP5 and a pump-action shotgun (owner statement). The code names are B92 for the pistols and MP5KSD for the submachine gun. Every weapon is reloaded and racked by hand. The shotgun loads one shell at a time with the R key. A secondary action button racks the shotgun or changes the MP5 fire mode. The full binding list is on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html).

## The aim box

When a weapon is held, no crosshair is shown, and the camera and the weapon both stay locked to the center of the screen. Holding the right mouse button brings up a crosshair inside a centered aim box. While the button is held, the crosshair moves on its own and the camera does not follow it. Pushing the crosshair against an edge of the box turns the camera in that direction. Releasing the button returns the camera and weapon to normal first-person mode (owner statement).

In effect, ordinary movement keeps the weapon steady at center, and fine aiming happens only when the player asks for it. The owner states that the current Unity build already uses this aim box. Project records list Ticket 03 as accepted, with its aim-box edge turning reworked, but this page does not re-verify that build.

## Akimbo and dual wield

These are two different features and should not be merged (owner statement).

- Akimbo is pistol-only. The player fires both pistols independently.
- Dual wield lets the player carry two weapons, one active and one inactive. Both appear on screen. The inactive weapon is held muzzle-up toward the sky, and the active weapon follows the crosshair. When the crosshair crosses the middle threshold of the aim box, the active weapon swaps to the opposite hand.

## Open items

- The exact value of the middle threshold and the aim-box size.
- Which of these behaviors exist in the Unity build beyond the aim box and edge turning.
- Character creation options beyond the male or female choice.
