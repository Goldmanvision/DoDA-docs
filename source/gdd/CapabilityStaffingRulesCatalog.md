# Capability Staffing Rules Catalog

Status: WIP. This page records the structure of the `capability_staffing_rules.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\capability_staffing_rules.csv` |
| SHA256 | `6424B41E3697230C88773C9A4C653D19B214F7FA3D111A3B731F409A028DA35F` |
| Size | 303 bytes |
| Columns | 7 |
| Data rows | 4 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `capability_id` |
| 2 | `qualification_id` |
| 3 | `min_contributors` |
| 4 | `preferred_contributors` |
| 5 | `max_contributors` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 4 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `capability_id` | [Capabilities Catalog](CapabilitiesCatalog.html), [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |
| `qualification_id` | [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html), [Qualification Catalog](QualificationCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-037). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [capability_staffing_rules.csv review](workbench-data-review.html#capability-staffing-rules-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/capability_staffing_rules.csv (working-copy SHA256 6424B41E3697230C88773C9A4C653D19B214F7FA3D111A3B731F409A028DA35F; 303 bytes; 4 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: capability_id, qualification_id, min_contributors, preferred_contributors, max_contributors, sort_order, active. There is no source_reference column.
- Rows (all active TRUE): ELECTRONIC_SURVEILLANCE with SIGNALS_ANALYSIS (min 1, preferred 2, max 2, sort 10) and DATA_SYSTEMS (1, 1, 2, sort 20); OCCULT_RESPONSE with FIELD_RESPONSE (1, 2, 2, sort 10) and OCCULT_RESPONSE (1, 1, 2, sort 20).
- On every row min is no more than preferred and preferred is no more than max. Each of the two capabilities totals min 2, preferred 3, max 4 across its two qualifications.
- Both capabilities that are active in capabilities.csv have rules; the four V107 draft capabilities have none, consistent with their staffing not yet configured notes.
- OCCULT_RESPONSE is both a capability_id and a qualification_id (different columns); whether this is intended was not confirmed.
- The file is unquoted with LF line endings, unlike the fully quoted CRLF capabilities.csv; any later guarded write must preserve each file own style.
- Not checked: the file that defines SIGNALS_ANALYSIS, DATA_SYSTEMS, FIELD_RESPONSE and OCCULT_RESPONSE; code effect of the min and preferred counts; and facility-level overrides in facility_capability_staffing_overrides.csv (same count columns plus facility_id).

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
