# Equipment and Devices

Status: WIP. Basis: Workbench data from the feature branch of doda-core (equipment families and models) and the equipment rules module, which encodes settled decisions of October 7, 2026. The module covers authoring, validation and export only. Stats, prices and unlocks are deferred, and nothing here is verified in Unity.

## Overview

Equipment in DoDA is described in two layers. A family is a kind of equipment, such as desktops, phones or a paper forensics lab. A model is a specific version within a family, such as a rotary phone or a baseline paper forensics lab. Families decide the rules that apply to every model in them: who owns the equipment, how many a person can use at once, what storage it has and how it connects. Models add the generation order, which runs from older to newer, and any details about the connection.

The most important split is ownership. Personal equipment, such as computers and phones, is carried and used by one person, and a limit applies to how many pieces can take part in one task. Location equipment, such as fax machines and forensics stations, belongs to a place and has no personal owner. A definition in the catalog creates no inventory. It says that the thing exists, not that the department owns one. See [Task Staffing and Prerequisites](TaskStaffingAndPrerequisites.html) for how tasks use equipment and [Network and Transfers](NetworkAndTransfers.html) for how devices connect.

## Families

There are 11 families, all active. See the [Equipment Families Catalog](EquipmentFamiliesCatalog.html).

| Family | Ownership | Per-task limit | Storage | Connection |
| --- | --- | --- | --- | --- |
| Desktop Computers | Personal | 2 | Hard disk | Network |
| Laptop Computers | Personal | 2 | Hard disk | Network |
| PDA Devices | Personal | 2 | Secure card | Network |
| Phones | Personal | 2 | None | Phone line |
| Fax Machines | Location | None | None | Phone line |
| Digital Forensics Station | Location | None | None | None |
| Paper Forensics Lab | Location | None | None | None |
| Photo Forensics Lab | Location | None | None | None |
| Audio Forensics Station | Location | None | None | None |
| Video Forensics Station | Location | None | None | None |
| Chemical Forensics Lab | Location | None | None | None |

Desktops and laptops share hard-disk storage. The desktop is for heavy laboratory processing, and the laptop is light and mobile for field processing. PDAs are for communication and for gathering text and photos, with secure-card storage only.

## The device limit

A single task can use at most two desktops, two laptops, two phones and two PDAs, eight devices in all. The validator checks that the active personal limits add up to eight. Fax machines are department equipment and sit outside the limit. Two active phones may be any mix of landline and mobile, and a cordless or multi-line phone system counts as one of a person's two phones.

## Models

There are 13 active models. See the [Equipment Models Catalog](EquipmentModelsCatalog.html).

| Model | Family | Notes |
| --- | --- | --- |
| Rotary Phone | Phones | Landline, oldest generation. Starting equipment |
| Touch Tone Phone | Phones | Landline |
| Cordless Phone System | Phones | Landline. Counts as a personal phone |
| Multi-Line Phone System | Phones | Landline, newest. Counts as a personal phone |
| Mobile Phone | Phones | Mobile. Calls and touch-tone hotlines |
| Fax Machine | Fax Machines | Location equipment |
| Cellular Device | PDA Devices | Mobile-internet PDA, locked at 14.4KB/s |
| Six baseline station models | The six forensics families | One baseline model per station family. Prices, stats and research unlocks are not set |

## How devices connect

- Desktops, laptops and PDAs connect over a network. Each model names a network tier, and the match with the modem must be exact.
- Phones and fax machines use phone lines. They are not network connected and have no network tier.
- Cellular devices are the exception among PDAs. They use a separate mobile-internet connection that is locked at 14.4KB/s. They need no location modem or tier, and modem upgrades do not speed them up.
- Forensics stations have no connection of their own. Processing at a station also needs analyst access to a computer or device, which is a separate requirement.

## Forensics stations

Each of the six stations examines one category of evidence: digital, paper, photographic, audio, video or chemical. They are location-owned processing stations, and the processing tasks in [Tasks](Tasks.html) point at them. See [Evidence Types and Resources](EvidenceTypesAndResources.html) for the categories.

## Open items

- The Desktop and Laptop families have no model rows. The data does not say whether that is intended, so it is a gap in the reviewed catalog and not proof that desktops are absent from the game.
- Model stats, abilities, prices and unlock thresholds are deferred.
- How equipment is replaced across families during a reassignment is undecided.
- How the department acquires stations and personal devices is not defined.
