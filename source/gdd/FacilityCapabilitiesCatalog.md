# Facility Capabilities Catalog

Status: WIP. This page records the structure of the `facility_capabilities.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\facility_capabilities.csv` |
| SHA256 | `F3D3F1D24C2C8CFC3893C77F13BCACC35D51A628C6EFFDED8CFE301E20B9959F` |
| Size | 306 bytes |
| Columns | 8 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `facility_id` |
| 2 | `capability_id` |
| 3 | `display_name_override` |
| 4 | `max_concurrent_personnel` |
| 5 | `initial_tier_id` |
| 6 | `foims_panel_id` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 2 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `facility_id` | [Facilities Catalog](FacilitiesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html) |
| `capability_id` | [Capabilities Catalog](CapabilitiesCatalog.html), [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |
| `initial_tier_id` | [Facilities Catalog](FacilitiesCatalog.html) |
| `foims_panel_id` | [Facilities Catalog](FacilitiesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-039). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [facility_capabilities.csv review](workbench-data-review.html#facility-capabilities-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/facility_capabilities.csv (working-copy SHA256 F3D3F1D24C2C8CFC3893C77F13BCACC35D51A628C6EFFDED8CFE301E20B9959F; 306 bytes; 2 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: facility_id, capability_id, display_name_override, max_concurrent_personnel, initial_tier_id, foims_panel_id, sort_order, active. There is no source_reference column.
- Rows (both active TRUE, sort 10): FIELD_OPERATIONS_ROOM hosts OCCULT_RESPONSE (override Occult Task Force, max concurrent 2, UNBUILT, panel FOIMS_FIELD_OCCULT_RESPONSE); TECHOPS_HUB hosts ELECTRONIC_SURVEILLANCE (blank override, max concurrent 2, UNBUILT, panel FOIMS_TECHOPS_SURVEILLANCE).
- Only 2 of the 6 facilities host a capability; the four V107 draft capabilities have no row, consistent with their notes.
- Staffing tension: capability_staffing_rules.csv totals min 2, preferred 3, max 4 per capability, but max_concurrent_personnel is 2 for both; the cap meets the minimum and is below the preferred and maximum totals. Which value governs is unresolved and code was not checked.
- Facility capacity: FIELD_OPERATIONS_ROOM capacity 2 matches its cap; TECHOPS_HUB capacity 3 exceeds its cap of 2.
- Both host facilities start OPERATIONAL but both capabilities start UNBUILT; whether a capability needs its own build is open.
- The Occult Response override (Occult Task Force) and its interaction with capabilities.csv standing-operation labels is unresolved.
- Panel IDs here do not follow the FOIMS_FACILITY_* pattern of facilities.csv; whether intended and whether they match panel definitions was not checked.
- The file is unquoted with LF endings, like capability_staffing_rules.csv and unlike the quoted CRLF facilities.csv.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
