# Network and Transfers

Status: WIP. Basis: the Workbench network and transfer rules module (settled decisions of October 7, 2026), the network tier and hardware catalogs, and the design decision record. The module covers authoring, validation and export only. No runtime behavior is implemented.

## Overview

Evidence and data move between devices and locations over a network. A transfer takes time, needs a working connection, and does not count until a person at the receiving end signs it off. Every connection runs through a modem and a router, and the two must be exactly the same tier. The game chooses a compatible modem automatically, and the player can override the choice.

The rules make the network matter in two ways. A transfer that is moving can be lost if the link fails, unless someone paused it first. A delivered transfer is safe, but it waits indefinitely until an agent or an analyst signs it off. So a department needs working hardware and staff who are present and free to attend to it. See [Evidence Processing and Loss](EvidenceProcessingAndLoss.html) for how a lost transfer is counted.

## Network tiers

There are five tiers. Speed labels are kept as they appear on the source diagram, and file sizes are deliberately exaggerated for gameplay. See the [Network Tiers Catalog](NetworkTiersCatalog.html).

| Tier | Network type | Generation |
| --- | --- | --- |
| 14.4KB/s Dial-up | Dial-up | 1 |
| 56K Dial-up | Dial-up | 2 |
| 1.5MB/s Leased Line (T1) | Leased line | 1 |
| 44MB/s Leased Line (T3) | Leased line | 2 |
| 2GB/s Fiber | Fiber | 1 |

## Hardware

The hardware catalog has ten active models, one modem and one router for each tier. The diagram shows no routers, so the five routers are placeholders added to satisfy the matching rule. See the [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html). Three rules govern how hardware fits together.

- A router must match the modem's tier exactly, both type and generation. There is no compatibility up or down.
- A device must match the modem exactly. This rule was carried forward from earlier decisions.
- Devices do not compete for shared bandwidth.

The validator warns when an active router has no active modem of its tier, because it could never connect.

## Transfer states

A transfer is always in exactly one of eight states. Two of them are final.

| State | Meaning |
| --- | --- |
| Queued | Created and waiting for a compatible link and an attending person |
| Active | Data is moving. A link failure loses the transfer |
| Paused (manual) | Paused by a staff task or a per-device player action. Protected from link loss and resumes where it stopped |
| Awaiting sign-off | Delivered. Waits indefinitely and never expires |
| Sign-off in progress | An agent or analyst is verifying, and it occupies their task slot |
| Sign-off paused | The sign-off was interrupted. Progress is kept for the person who started it |
| Completed | Signed off. The evidence counts as processed. Final |
| Lost | The link failed while active. The unresolved value is recorded as lost evidence. Final |

## How a transfer moves

- A queued transfer starts only when the device, router and modem tiers match exactly.
- An active transfer can be paused, then resumed from its stored progress.
- If the modem or router fails or disconnects during an active transfer, the transfer is lost. A paused transfer survives the same failure.
- When data arrives, the transfer goes to awaiting sign-off. It is not yet complete.
- An agent or analyst begins the sign-off. If it is interrupted, the starter can resume and keep the progress. Anyone else who takes it over restarts it from zero.
- When the sign-off finishes, the transfer completes and the evidence counts as processed.

## Who can do what

- Only agents and analysts can sign off a transfer, and they must be present.
- Any staff member can run the pause task. Agents, analysts and technicians qualify. They must be at the device, except that technicians may pause remotely.
- There is no global pause for all transfers. The player can pause one device at a time by hand.
- The pause task and the sign-off each occupy the person's single active task slot.
- If the person who started a sign-off becomes permanently unavailable, the sign-off waits until an eligible person restarts it.
- One technician may attend both ends of a transfer only if able to travel between both locations.

## Accounting

A completed transfer is processed credit and a lost transfer is recorded as lost evidence. Transfers that are still queued, active, paused, awaiting sign-off or in sign-off are pending, and pending evidence is excluded from the success ratios.

## Open items

- Individual device bandwidth upgrades, and a department-wide transfer efficiency formula, are undecided.
- Numeric units and conversions for transfer timing are still open.
- The routers are placeholders and remain active. Whether they stay is undecided.
- The data does not say which kinds of evidence travel by transfer, and no transfer task template is authored.

## Update, December 11, 2026: digital transfer failure

Recorded as GDD-845 and GDD-847.

- A failed digital transfer can simply be restarted and loses no evidence. This replaces the rule above that an active transfer is lost when the link fails. Only unprocessed evidence can be lost, and only during processing.
- Chemical and physical evidence cannot be transferred digitally. A field agent or analyst must carry it to another HQ location.
- The Lost state and the sign-off wording on this page still need review (GDD-846). The Workbench transfer rules need the same change, which is a Workbench change request and is not made here.