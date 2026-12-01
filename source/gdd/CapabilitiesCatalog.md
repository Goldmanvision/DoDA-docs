# Capabilities Catalog

Status: WIP. This page records the structure of the `capabilities.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\capabilities.csv` |
| SHA256 | `5989BA3EB460E6B62AC7F30DE8A2BE50AA55F0DEB8D27624DC4CC00D9EE70A6A` |
| Size | 1086 bytes |
| Columns | 6 |
| Data rows | 6 |
| Header style | Quoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `capability_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `standing_operation_label` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `FALSE` | 4 |
| `TRUE` | 2 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `capability_id` | [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html), [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-036). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [capabilities.csv review](workbench-data-review.html#capabilities-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/capabilities.csv (working-copy SHA256 5989BA3EB460E6B62AC7F30DE8A2BE50AA55F0DEB8D27624DC4CC00D9EE70A6A; 1086 bytes; 6 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: capability_id, display_name, description, standing_operation_label, sort_order, active. There is no source_reference column.
- Rows: ELECTRONIC_SURVEILLANCE (Electronic Surveillance, label Signal Monitoring, sort 10, TRUE); OCCULT_RESPONSE (Occult Response, label Response Readiness, sort 20, TRUE); CAP_EMERGENCY_TRANSPORT (Emergency Transport, sort 70, FALSE); CAP_RESEARCH (Research Facility, sort 80, FALSE); CAP_EVIDENCE_STORAGE (Evidence Storage, sort 90, FALSE); CAP_ANOMALOUS_CONTAINMENT (Anomalous Containment, sort 100, FALSE).
- Only the first two capabilities are active and have a standing_operation_label. The other four have blank labels and descriptions starting V107 draft stating that staffing and facility mapping are not yet configured.
- Observations: the two active IDs have no CAP_ prefix while the four drafts do (naming decision left open); sort orders jump from 20 to 70; CAP_RESEARCH has display name Research Facility although the file lists capabilities.
- Every field is quoted, including the header and numeric values such as 10 and TRUE; any later guarded write must preserve that quoting style. The facilities.csv header is also quoted but the rest of that file has not been checked.
- Not checked: how these IDs are used in capability_staffing_rules.csv (4 rows), facility_capabilities.csv (2 rows) and facilities.csv (6 rows); the purpose and allowed values of standing_operation_label.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
