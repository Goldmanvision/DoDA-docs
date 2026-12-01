# Weapons, Vehicles and Collection Gear

Status: WIP. Basis: Workbench data from the feature branch of doda-core (weapons, vehicle types, collection receptacles) and owner statements. All three weapons are inactive. Nothing here is verified in Unity.

## Overview

Three small catalogs describe what an agent carries and rides in the field. The weapon catalog lists the firearms. The vehicle catalog lists what carries a team to an assignment. The collection catalogs list the bags, kits and devices used to gather evidence. They are definitions only and create no owned items. The weapons are meant to be shared by the player, deployed agents and hostiles, so there is one catalog and not three. Each of these ties into a rule elsewhere. Investigation tasks require every agent to carry a pistol and a collection receptacle, and require a shared vehicle (see [Task Staffing and Prerequisites](TaskStaffingAndPrerequisites.html)).

## Weapons

There are three weapons, each recorded from an owner decision of October 8, 2026. All three are inactive and have no engine class yet. See the [Weapons Catalog](WeaponsCatalog.html).

| Weapon | Type | Notes |
| --- | --- | --- |
| Beretta M92 | Pistol | Engine class blank until supplied |
| Pump-Action Shotgun | Shotgun | Engine class blank until supplied |
| MP5kSD | Submachine gun | Tagged suppressed. Engine class blank until supplied |

These match the prototype loadout of the B92 pistols, the shotgun and the MP5KSD. See [Player Character](PlayerCharacter.html) for how they handle and [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) for the legacy bindings.

## Vehicles

Two vehicle types set how large a team can travel together. Neither creates a brand, a model or an owned vehicle. See the [Vehicle Types Catalog](VehicleTypesCatalog.html).

| Vehicle | Maximum team size |
| --- | --- |
| Standard Motor Vehicle | 4 |
| Van | 6 |

## Collection gear

Evidence is gathered with receptacles and devices. A receptacle holds evidence, and a device captures it. Each is tied to a collection model that multiplies the value of what it collects, as described on [Evidence Types and Resources](EvidenceTypesAndResources.html). See the [Collection Receptacles Catalog](CollectionReceptaclesCatalog.html).

| Receptacle | Purpose |
| --- | --- |
| Evidence Bags | Baggable evidence. Evidence keeps its original category |
| Chemical Collection Kit | Chemical evidence |

Capacity and consumption are not configured for either one. The device catalog has one entry type, for the film camera used for photographic evidence.

## Open items

- All three weapons are inactive and have no engine class. The catalog holds no damage, ammunition or handling values.
- How the weapon catalog links to hostiles and to deployed agents is not yet authored.
- Receptacle capacity, consumption and the policy for a missing category are open.
- How vehicles are allocated to assignments is not implemented.
