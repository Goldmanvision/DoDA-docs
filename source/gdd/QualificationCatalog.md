# Qualification Catalog

Status: WIP. This page records the structure of the `qualification_catalog.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\qualification_catalog.csv` |
| SHA256 | `4310980996E37628C20F94B54B5888147DA250B99879BA21861C63A9F6C55DD3` |
| Size | 478 bytes |
| Columns | 5 |
| Data rows | 4 |
| Header style | Quoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `qualification_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `sort_order` |
| 5 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 4 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `qualification_id` | [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-017). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [qualification_catalog.csv review](workbench-data-review.html#qualification-catalog-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/qualification_catalog.csv (working-copy SHA256 4310980996E37628C20F94B54B5888147DA250B99879BA21861C63A9F6C55DD3; 478 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: qualification_id, display_name, description, sort_order, active. All 4 rows are active, written as the quoted string TRUE.
- Rows: SIGNALS_ANALYSIS (Signals Analysis, 10), DATA_SYSTEMS (Data Systems, 20), FIELD_RESPONSE (Field Response, 30), OCCULT_RESPONSE (Occult Response, 40).
- CAP-OPEN-02 (qualification agents need to deploy to the capstone territory) remains open. FIELD_RESPONSE and OCCULT_RESPONSE are plausible candidates by name only; nothing in this file ties any qualification to a territory. The territory validator read earlier has no qualification field.
- Not checked: which files reference these qualification IDs (candidates by name: training_catalog, staffing rules, personnel_traits); whether the network reader _bool accepts the uppercase TRUE casing.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
