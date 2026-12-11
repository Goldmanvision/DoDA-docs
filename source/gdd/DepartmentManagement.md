# Department Management

Status: WIP. Basis: owner statement, the October 2026 design records and the legacy handoff. The Unity split of simulation and presentation is not defined.

## Overview

The department is managed through FOIMS-X, an in-game terminal system. The player uses it in first person, and only at FOIMS-X terminals located at DoDA headquarters. Through it the player logs information, selects missions, recruits [Personnel](Personnel.html) and assigns them to tasks. Because management happens only at HQ, returning to headquarters is part of how fieldwork connects to the department, not just a pause between missions.

## Tasks and staffing

A task is work that assigned personnel carry out over time. Task templates define the work, staffing rules define who can do it, and capabilities and facilities define where and with what. See the [Task Templates Catalog](TaskTemplatesCatalog.html), [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html) and [Facilities Catalog](FacilitiesCatalog.html). Stations link to tasks, so a task that targets a station must reference a location-owned equipment family.

## Evidence flow

Evidence moves through collection, transfer and processing, and ends as processed or lost. Processed Evidence becomes credit the department keeps. See [Core Gameplay Loop](CoreGameplayLoop.html) for the accounting.

## Time

The campaign clock counts whole strategic minutes. Inside FOIMS-X at normal speed, one real second is one game minute. Outside FOIMS-X, time runs in real time. Which things pause, and the drain and recovery rates, are still open. See [Time and Pacing](TimeAndPacing.html) and the [Time Settings Catalog](TimeSettingsCatalog.html).

## Where simulation state lives

In the prototype, a native C++ module held the canonical department state. ZScript and FOIMS-X were read-only views over snapshots of it, and the Workbench CSVs fed only the definitions. A bounded fixture saved at 60 strategic minutes and 25 percent task progress, advanced to 120 minutes and 50 percent, and then restored correctly. That shows restoring a task in that fixture. It does not show a finished assignment loop or Unity persistence.

## Legacy FOIMS-X

The prototype has a Personnel Snapshot V1 view, an Assignment Snapshot V1 view, a catalog view, a campaign clock and a session controller. See [Legacy Prototype Overview](LegacyPrototypeOverview.html).

## Open items

- How the native simulation and presentation split carries into Unity.
- Which actions pause the clock.
- Conditions, care and recreation have pages: see [Personnel Conditions](PersonnelConditions.html), [Care and Recovery](CareAndRecovery.html) and [Recreation and Places](RecreationAndPlaces.html). Facilities, capabilities, equipment and the network now have pages: see [Equipment and Devices](EquipmentAndDevices.html), [Facilities and Capabilities](FacilitiesAndCapabilities.html) and [Network and Transfers](NetworkAndTransfers.html).

## Update, December 11, 2026: TOST and evidence storage

Recorded as GDD-842, GDD-844 and GDD-848.

- FOIMS-X remains usable only at HQ terminals. Outside HQ, a laptop or computer opens TOST (FOIMS Terminal On-Site Transfer, also FOIMS-T), a separate subsystem with one option: transfer all collected evidence. See [Unity Territory and Missions](UnityTerritoryAndMissions.html).
- Every HQ location has its own evidence storage. Evidence can be transferred between HQ locations, for example when one is understaffed or overworked or lacks a facility another has.