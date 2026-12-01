# Enum Catalog

Status: WIP. This page records the structure of the `enum_catalog.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\enum_catalog.csv` |
| SHA256 | `E981A5243EE973C9F6C3E2FCDBCA7DD017F06CA84C0C3B2374C11E131532E6AD` |
| Size | 2838 bytes |
| Columns | 6 |
| Data rows | 27 |
| Header style | Quoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `enum_group` |
| 2 | `enum_value` |
| 3 | `display_label` |
| 4 | `description` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 27 |

## Reviewed findings

Status: source-supported review findings (record DR-016). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [enum_catalog.csv review](workbench-data-review.html#enum-catalog-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/enum_catalog.csv (working-copy SHA256 E981A5243EE973C9F6C3E2FCDBCA7DD017F06CA84C0C3B2374C11E131532E6AD; 2838 bytes; 27 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: enum_group, enum_value, display_label, description, sort_order, active. All 27 rows are active, written as the quoted string TRUE.
- FACILITY_TIER (5): UNBUILT 0, OPERATIONAL 1, MODERNIZED 2, CUTTING_EDGE 3, OUTDATED 10. METRIC_POLARITY (3): MIDDLE_IS_BETTER 0, HIGHER_IS_BETTER 1, LOWER_IS_BETTER 2. METRIC_DISPLAY_MODE (4): TIERED_BAR 1, NUMERIC 10, PERCENTAGE 20, HIDDEN 30.
- TRACK_ID (6): EVIDENCE_HANDLING, FIELD_OPERATIONS, INTELLIGENCE, PUBLIC_COMMUNICATION, INTERNAL_AFFAIRS, TECHNICAL_INFRASTRUCTURE (sort 1-6). TASK_PRIORITY (4): LOW 10, NORMAL 20, HIGH 30, CRITICAL 40. ALLOCATION_POLICY (5): AUTO 10, PREFER 20, PROTECT 30, RESERVE 40, MANUAL_ONLY 50.
- Findings: the PERCENTAGE label reads "Perrcent" (line 18). MIDDLE_IS_BETTER has the label "Media Attention" and a flavour-text description (line 15), which is metric-specific wording in a generic enum; intent is a design question. OUTDATED has sort_order 10, after CUTTING_EDGE, although the name suggests the lowest tier; whether sort_order means display order or tier rank is unconfirmed.
- Layout: groups are interleaved and sort_order steps change from 1 to 10 in later rows, which looks like later additions.
- Not checked: the five other groups against consuming code and columns; the TRACK_ID values against department_tracks.csv; whether the network reader _bool accepts the uppercase TRUE casing.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
