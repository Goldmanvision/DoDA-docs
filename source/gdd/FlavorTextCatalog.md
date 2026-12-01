# Flavor Text Catalog

Status: WIP. This page records the structure of the `flavor_text.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\flavor_text.csv` |
| SHA256 | `89D1684320406ECF2DE93F58B02FBD71F125C808152CAC9D3A2FA1F55B6C4B68` |
| Size | 3985 bytes |
| Columns | 5 |
| Data rows | 20 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `flavor_text_id` |
| 2 | `category` |
| 3 | `title` |
| 4 | `body` |
| 5 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 20 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `flavor_text_id` | [Metric Tiers Catalog](MetricTiersCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-033). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [flavor_text.csv review](workbench-data-review.html#flavor-text-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/flavor_text.csv (working-copy SHA256 89D1684320406ECF2DE93F58B02FBD71F125C808152CAC9D3A2FA1F55B6C4B68; 3985 bytes; 20 data rows; UTF-8 BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: flavor_text_id, category, title, body, active. There is no sort_order or source_reference column.
- The 20 flavor_text_id values match the 20 flavor_text_id values in metric_tiers.csv one to one: every tier has a text row and no row is unused (PREPAREDNESS, INTEL, TRUST, CORRUPTION and STRESS, four each).
- All 20 rows have category METRIC and active TRUE; no other category appears. Titles read Metric name: Tier label and match the tier display_label. Metric names match metrics.csv except preparedness, titled Preparedness here but Department Preparedness in metrics.csv.
- Bodies are short in-world narrative passages for each tier, quoted because of embedded commas; the text is not reproduced in these notes.
- The file has a UTF-8 BOM, CRLF line endings and TRUE casing, like metrics.csv and unlike metric_tiers.csv (no BOM, LF); any later guarded write must preserve each file own format.
- Not checked: code that reads this file, whether other categories are expected, and any length or blank-body rules.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
