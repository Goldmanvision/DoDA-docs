# Sobriety Shift Rules Catalog

Status: WIP. This page records the structure of the `sobriety_shift_rules.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\sobriety_shift_rules.csv` |
| SHA256 | `3A63C11D1E2E9CD78DD108AC6D90A2CCF2EC28BDCD2E96B5EFC315793C8A2FE0` |
| Size | 479 bytes |
| Columns | 7 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `rule_id` |
| 2 | `loyalty_min` |
| 3 | `max_stage_id` |
| 4 | `source_reference` |
| 5 | `description` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Reviewed findings

Status: source-supported review findings (record DR-053). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [sobriety_shift_rules.csv review](workbench-data-review.html#sobriety-shift-rules-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/sobriety_shift_rules.csv (working-copy SHA256 3A63C11D1E2E9CD78DD108AC6D90A2CCF2EC28BDCD2E96B5EFC315793C8A2FE0; 479 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: rule_id, loyalty_min, max_stage_id, source_reference, description, sort_order, active. All rows are active false and cite User decision 2026-10-08 (alcohol and sobriety).
- Rows: SHIFT_LOYALTY_LOW (loyalty_min 0, max stage DRUNK, sort 10), SHIFT_LOYALTY_MID (25, BUZZED, 20), SHIFT_LOYALTY_HIGH (50, SOBER, 30).
- The loyalty_min values form bands with the worst allowed arrival stage improving as Loyalty rises; there is no loyalty_max column, so bands are implied. A Loyalty of exactly 25 or 50 matches two rules; taking the highest matching loyalty_min is the natural reading but is not stated.
- DRUNK, BUZZED and SOBER are referenced here; sobriety_stages.csv (4 rows) should define them, to be checked on review.
- max_stage_id reads as the worst stage an agent may arrive at (descriptions say may arrive). There is no probability field, so how often an agent arrives drunk is not defined.
- Loyalty is not among the three traits in personnel_traits.csv and was not found defined in any file reviewed; its scale (including whether 0 to 100) is unconfirmed.
- The decay and wake settings in sobriety_settings.csv do not reference shift arrival, so how an arrival stage becomes intoxication points is not shown.
- Format: unquoted, CRLF, lowercase false, with a source_reference column.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
