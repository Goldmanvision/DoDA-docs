# Facilities Catalog

Status: WIP. This page records the structure of the `facilities.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\facilities.csv` |
| SHA256 | `73DDC9AEDE7D8060557F3391384E20DE674A0395FB436E5B12A88E8D3A0605AE` |
| Size | 1516 bytes |
| Columns | 10 |
| Data rows | 6 |
| Header style | Quoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `facility_id` |
| 2 | `display_name` |
| 3 | `track_id` |
| 4 | `hq_zone_id` |
| 5 | `description` |
| 6 | `personnel_capacity` |
| 7 | `initial_tier_id` |
| 8 | `interaction_asset_id` |
| 9 | `foims_panel_id` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 6 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `facility_id` | [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html) |
| `track_id` | [Department Tracks Catalog](DepartmentTracksCatalog.html), [Upgrades Catalog](UpgradesCatalog.html) |
| `initial_tier_id` | [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html) |
| `foims_panel_id` | [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-038). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [facilities.csv review](workbench-data-review.html#facilities-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/facilities.csv (working-copy SHA256 73DDC9AEDE7D8060557F3391384E20DE674A0395FB436E5B12A88E8D3A0605AE; 1516 bytes; 6 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: facility_id, display_name, track_id, hq_zone_id, description, personnel_capacity, initial_tier_id, interaction_asset_id, foims_panel_id, active. There is no source_reference column.
- Rows (all active TRUE): EVIDENCE_LAB (EVIDENCE_HANDLING, HQ_LAB, capacity 2, UNBUILT); FIELD_OPERATIONS_ROOM (FIELD_OPERATIONS, HQ_OPERATIONS, 2, OPERATIONAL); INTELLIGENCE_CELL (INTELLIGENCE, HQ_ANALYSIS, 2, UNBUILT); PUBLIC_LIAISON_OFFICE (PUBLIC_COMMUNICATION, HQ_LIAISON, 2, UNBUILT); OVERSIGHT_WING (INTERNAL_AFFAIRS, HQ_OVERSIGHT, 2, UNBUILT); TECHOPS_HUB (TECHNICAL_INFRASTRUCTURE, HQ_TECHOPS, 3, OPERATIONAL). Each row also names an HQ_ASSET_* interaction asset and a FOIMS_FACILITY_* panel.
- Only FIELD_OPERATIONS_ROOM and TECHOPS_HUB start OPERATIONAL; the other four start UNBUILT. Total personnel capacity is 13 (five facilities with 2, TECHOPS_HUB with 3). Every facility has its own track and its own HQ zone.
- The EVIDENCE_LAB description says it processes physical and digital evidence, but task_template_flows.csv has no PROCESS_EVIDENCE_PHYSICAL template, repeating the previously recorded physical-evidence gap.
- No row names a capability; facility_capabilities.csv (2 rows) holds that mapping, and the four V107 draft capabilities say facility mapping is not yet configured.
- Every field is quoted with CRLF endings and TRUE casing, the same style as capabilities.csv.
- Not checked: files defining track, tier, HQ zone, asset and FOIMS panel IDs (not matched in this review); how building a facility changes the tier; how capacity is enforced.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
