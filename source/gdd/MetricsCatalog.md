# Metrics Catalog

Status: WIP. This page records the structure of the `metrics.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\metrics.csv` |
| SHA256 | `09BDC0A244BBFD238710328CB7D9A9E1140042CEEEEC1F984383251AC6E8B7BC` |
| Size | 1455 bytes |
| Columns | 11 |
| Data rows | 5 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `metric_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `owner_system` |
| 5 | `internal_min` |
| 6 | `internal_max` |
| 7 | `default_value` |
| 8 | `polarity` |
| 9 | `ui_display_mode` |
| 10 | `update_notes` |
| 11 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 5 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `metric_id` | [Congressional Support Inputs Catalog](CongressionalSupportInputsCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-031). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [metrics.csv review](workbench-data-review.html#metrics-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/metrics.csv (working-copy SHA256 09BDC0A244BBFD238710328CB7D9A9E1140042CEEEEC1F984383251AC6E8B7BC; 1455 bytes; 5 data rows; UTF-8 BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: metric_id, display_name, description, owner_system, internal_min, internal_max, default_value, polarity, ui_display_mode, update_notes, active.
- Rows: PREPAREDNESS (default 300, HIGHER_IS_BETTER); INTEL_QUALITY (200, HIGHER_IS_BETTER); PUBLIC_TRUST (500, HIGHER_IS_BETTER); CORRUPTION_PRESSURE (150, LOWER_IS_BETTER); STAFF_STRESS (200, LOWER_IS_BETTER). All five use owner_system NativeStrategicCore, range 0 to 1000, ui_display_mode TIERED_BAR, and are active.
- The file has a UTF-8 BOM, unlike most files captured so far; any later guarded write must preserve it. active is written TRUE rather than lowercase true/false used in other reviewed files; loader handling is unchecked.
- update_notes list the inputs that affect each metric (for example facilities, staff capacity and mission readiness for PREPAREDNESS; evidence quality for INTEL_QUALITY; evidence integrity for PUBLIC_TRUST). They read as descriptive; whether code uses them was not checked, and no formula exists in this file. There is no source_reference column.
- metric_tiers.csv has 20 rows (possibly four tiers per metric, unconfirmed) and congressional_support_inputs.csv has a metric_id column; both are still to be reviewed.
- Not checked: allowed owner_system, polarity and ui_display_mode values, and code that reads this file.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
