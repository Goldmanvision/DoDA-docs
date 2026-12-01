# Task Staffing and Prerequisites

Status: WIP. Basis: Workbench data, where the staffing rows are inactive and only three prerequisite rows exist, plus the October 2026 design records. Runtime enforcement is not implemented.

## Overview

A task needs the right people and the right gear. Staffing rules answer who: which role may work a task and how many people it takes. Prerequisites answer what: the equipment, vehicles and supplies the people must have. Both are keyed to a task template, so each kind of task can ask for different people and kit. Together they decide whether the player can assign a task at all, and how strong the result is likely to be. The templates themselves are on [Tasks](Tasks.html).

## Staffing rules

Each rule names a task template, a personnel role, and three counts: the minimum, the preferred number and the maximum. All rows are inactive. The review records these examples (see the [Task Staffing Rules Catalog](TaskStaffingRulesCatalog.html) for every row).

| Task | Role | Minimum | Preferred | Maximum |
| --- | --- | --- | --- | --- |
| Mission deployment | Agents | 1 | 4 | 4 |
| Undercover investigations | Agents | 1 | 1 | 2 |
| Field surveillance | Analysts | 3 | 4 | 6 |
| Video evidence processing | Analysts | 2 | See catalog | See catalog |
| Chemical evidence processing | Analysts | 2 | See catalog | See catalog |

Mission deployment prefers a team of four, which matches the inactive team limit of four. Capabilities have their own staffing rules, which are keyed by qualification and not by task, see the [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html). Facilities can override those rules, see the [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html).

## Qualifications and training

Qualifications describe what a person is certified or able to do. The catalog has four active ones: Signals Analysis, Data Systems, Field Response and Occult Response. Training is how people gain them, see the [Qualification Catalog](QualificationCatalog.html) and the [Training Catalog](TrainingCatalog.html). Capability staffing rules point at qualifications, which is how a capability ends up requiring trained people.

## Prerequisites

Each prerequisite row names a task template, a kind of requirement, the scope it applies to, the role it applies to, a required value and a minimum quantity. The only three rows that exist are for investigation. See the [Task Prerequisites Catalog](TaskPrerequisitesCatalog.html).

- Every assigned agent carries a pistol.
- Every assigned agent carries a collection receptacle whose model matches the category of evidence. The policy for a missing category is open.
- Each investigation assignment needs one shared motor vehicle. A standard vehicle carries a team of up to four, and a van up to six.

The row notes say runtime capacity enforcement and allocation are not implemented.

## Devices at the worker's location

The working specification limits the devices that can take part in one task to two each of desktops, laptops, phones and PDAs, eight in total. They must be at the worker's location, and extra devices do not grant extra task slots. A missing desktop or laptop model in the catalog is a gap in the reviewed data, not evidence that those devices are absent from the intended game. See [Equipment and Devices](EquipmentAndDevices.html).

## Open items

- Prerequisites exist only for investigation. The other templates have none authored.
- Preferred and maximum counts for some processing tasks need to be copied from the catalog.
- How equipment shortages, missing receptacle categories and vehicle allocation are resolved.
- How qualification requirements attach to the individual task templates.
