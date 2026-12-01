# Facility Capability Staffing Overrides Catalog

Status: WIP. This page records the structure of the `facility_capability_staffing_overrides.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\facility_capability_staffing_overrides.csv` |
| SHA256 | `913DC4545FE704D1546CDD9CE6F4E28BCC2C472682C351AF6DA38374B7851399` |
| Size | 313 bytes |
| Columns | 8 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `facility_id` |
| 2 | `capability_id` |
| 3 | `qualification_id` |
| 4 | `min_contributors` |
| 5 | `preferred_contributors` |
| 6 | `max_contributors` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `facility_id` | [Facilities Catalog](FacilitiesCatalog.html), [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html) |
| `capability_id` | [Capabilities Catalog](CapabilitiesCatalog.html), [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html), [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |
| `qualification_id` | [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html), [Qualification Catalog](QualificationCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-040). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [facility_capability_staffing_overrides.csv review](workbench-data-review.html#facility-capability-staffing-overrides-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/facility_capability_staffing_overrides.csv (working-copy SHA256 913DC4545FE704D1546CDD9CE6F4E28BCC2C472682C351AF6DA38374B7851399; 313 bytes; 3 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: facility_id, capability_id, qualification_id, min_contributors, preferred_contributors, max_contributors, sort_order, active. There is no source_reference column.
- Rows (all active TRUE): FIELD_OPERATIONS_ROOM/OCCULT_RESPONSE/OCCULT_RESPONSE 1,2,2 sort 1 (base 1,1,2: preferred raised); TECHOPS_HUB/ELECTRONIC_SURVEILLANCE/SIGNALS_ANALYSIS 1,2,2 sort 1 (identical to base 1,2,2); TECHOPS_HUB/ELECTRONIC_SURVEILLANCE/DATA_SYSTEMS 1,1,1 sort 2 (base 1,1,2: max lowered). Both facility and capability pairs exist in facility_capabilities.csv.
- If overrides replace base rows, effective totals are Occult Response min 2, preferred 4, max 4 and Electronic Surveillance min 2, preferred 3, max 3, versus max_concurrent_personnel 2 for both in facility_capabilities.csv. Which value governs is unresolved; code not checked.
- Open: whether FIELD_RESPONSE falls back to its base rule (1,2,2) because the Occult Response override covers only one qualification; whether the redundant SIGNALS_ANALYSIS row is deliberate; Occult Response total of 4 against FIELD_OPERATIONS_ROOM capacity 2; override sort orders 1,1,2 versus base 10,20.
- The file is unquoted with LF endings, matching the other staffing and capability-mapping files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
