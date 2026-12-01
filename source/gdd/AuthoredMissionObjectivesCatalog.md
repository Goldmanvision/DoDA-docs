# Authored Mission Objectives Catalog

Status: WIP. This page records the structure of the `authored_mission_objectives.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\authored_mission_objectives.csv` |
| SHA256 | `A6B8D718A91F42553F98AE6F0C7B7B201264D0333ECEBC71B56D23A381E80681` |
| Size | 94 bytes |
| Columns | 8 |
| Data rows | 0 (header only) |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `objective_id` |
| 2 | `mission_id` |
| 3 | `display_name` |
| 4 | `required` |
| 5 | `source_reference` |
| 6 | `description` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

The `active` column exists but there are no data rows to count.

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `mission_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html) |

## Reviewed findings

Status: reviewed (record DR-002). Source reading only. Not validated, tested at runtime or approved as design.

The Workbench Data Review has no section dedicated to this catalog. The related sections below also cover other catalogs. Their text has not yet been mapped to this page and is not copied here.

- [Mission CSV review](workbench-data-review.html#mission-csv-review)
- [Authored mission files, capstone status and open items](workbench-data-review.html#authored-mission-files-capstone-status-and-open-items)
- [Authored mission files confirmed reviewed](workbench-data-review.html#authored-mission-files-confirmed-reviewed)
- [Authored capstone row and expected status](workbench-data-review.html#authored-capstone-row-and-expected-status)

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
