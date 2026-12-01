# Facilities and Capabilities

Status: WIP. Basis: Workbench data from the feature branch of doda-core (facilities, capabilities, facility capabilities, staffing rules, staffing overrides and department tracks). All six facilities are active, and only two of the six capabilities are. Nothing here is verified in Unity.

## Overview

The department's headquarters is a set of facilities, the rooms where the player's personnel work. Each facility belongs to a department track, which is an area of the department's work such as evidence handling or field operations. Each sits in its own zone of the HQ, holds a limited number of people, and is managed through a FOIMS-X panel. In the world, the player walks up to a console or desk, which is the facility's interaction asset, to reach that panel.

What a facility can actually do is set by capabilities. A capability is a standing area of work, such as electronic surveillance or occult response. A facility gains a capability through a facility capability row, which also sets how many people can work on it at once. Each capability needs people with the right qualifications. Capability staffing rules say how many of each qualification are needed, and a facility can override those numbers for itself. In short, tracks group facilities, facilities host capabilities, and capabilities require qualified personnel. See [Task Staffing and Prerequisites](TaskStaffingAndPrerequisites.html) for how staffing applies to tasks, and [Department Management](DepartmentManagement.html) for how the player uses FOIMS-X.

## Department tracks

There are six tracks. See the [Department Tracks Catalog](DepartmentTracksCatalog.html).

| Track | What it covers |
| --- | --- |
| Evidence Handling | Chain of custody, processing evidence, and turning field findings into reliable knowledge |
| Field Operations | Readiness, training, logistics and operational doctrine for field personnel |
| Intelligence and Analysis | Correlating leads, signals, cases and historical records |
| Public Communication and Liaison | Witnesses, public confidence, disclosure standards and interagency relationships |
| Internal Affairs and Ethics | Detecting misconduct and protecting the Department from its own blind spots |
| Technical Infrastructure | FOIMS-X data systems, secure links, specialized tools and technical continuity |

## Facilities

There is one facility for each track. Two start operational and four start unbuilt. See the [Facilities Catalog](FacilitiesCatalog.html).

| Facility | Track | HQ zone | Personnel capacity | Starts |
| --- | --- | --- | --- | --- |
| Evidence Laboratory | Evidence Handling | Lab | 2 | Unbuilt |
| Field Operations Room | Field Operations | Operations | 2 | Operational |
| Intelligence Cell | Intelligence and Analysis | Analysis | 2 | Unbuilt |
| Public Liaison Office | Public Communication and Liaison | Liaison | 2 | Unbuilt |
| Oversight Wing | Internal Affairs and Ethics | Oversight | 2 | Unbuilt |
| Technical Operations Hub | Technical Infrastructure | Tech ops | 3 | Operational |

The Evidence Laboratory is described as processing physical and digital evidence through documented custody procedures.

## Capabilities

The catalog lists six capabilities. Only the first two are authored and active. The other four are drafts from an earlier version, with staffing and facility mapping not yet configured. See the [Capabilities Catalog](CapabilitiesCatalog.html). The active ones carry a standing operation label, which names the ongoing work the capability does once it is staffed.

| Capability | Standing operation | State |
| --- | --- | --- |
| Electronic Surveillance | Signal Monitoring | Active |
| Occult Response | Response Readiness | Active |
| Emergency Transport | None | Inactive draft |
| Research Facility | None | Inactive draft |
| Evidence Storage | None | Inactive draft |
| Anomalous Containment | None | Inactive draft |

## Where capabilities are hosted

Only two facility capability rows exist. See the [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html).

- The Field Operations Room hosts Occult Response, shown to the player as the Occult Task Force. Up to two people can work on it at once, and it starts unbuilt.
- The Technical Operations Hub hosts Electronic Surveillance. Up to two people can work on it at once, and it starts unbuilt.

## Staffing rules and overrides

Capability staffing rules are keyed by qualification and give a minimum, a preferred and a maximum number of contributors. See the [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html).

| Capability | Qualification | Minimum | Preferred | Maximum |
| --- | --- | --- | --- | --- |
| Electronic Surveillance | Signals Analysis | 1 | 2 | 2 |
| Electronic Surveillance | Data Systems | 1 | 1 | 2 |
| Occult Response | Field Response | 1 | 2 | 2 |
| Occult Response | Occult Response | 1 | 1 | 2 |

A facility can replace those numbers for its own copy of a capability. Three overrides exist. See the [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html).

| Facility | Capability | Qualification | Minimum | Preferred | Maximum |
| --- | --- | --- | --- | --- | --- |
| Field Operations Room | Occult Response | Occult Response | 1 | 2 | 2 |
| Technical Operations Hub | Electronic Surveillance | Signals Analysis | 1 | 2 | 2 |
| Technical Operations Hub | Electronic Surveillance | Data Systems | 1 | 1 | 1 |

Compared with the base rules, the Field Operations Room raises the preferred Occult Response staffing from 1 to 2. The Technical Operations Hub lowers the Data Systems maximum from 2 to 1. The Signals Analysis override repeats the base numbers.

## Open items

- Four of the six capabilities are drafts with no staffing rules and no facility mapping.
- Only two facilities host a capability. The Evidence Laboratory, Intelligence Cell, Public Liaison Office and Oversight Wing host none.
- The order in which a facility override and a base rule apply is not documented. The Field Operations Room override covers only the Occult Response qualification, so whether the base Field Response rule still applies is open.
- How a facility goes from unbuilt to operational, and what it costs, is not defined. The Upgrades Catalog has a header and no rows.
- No task template names a capability. The capability link is blank on all 13 templates, so how tasks use capabilities is not authored.
- The laboratory description mentions physical evidence, but no physical processing task or station family exists.
