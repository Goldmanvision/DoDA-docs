# Sobriety Settings Catalog

Status: WIP. This page records the structure of the `sobriety_settings.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\sobriety_settings.csv` |
| SHA256 | `C3A9E19449BCC6BF8FABD4AA7E6EC4CDEBA205625F910F64B1198AA0E904F415` |
| Size | 491 bytes |
| Columns | 8 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `setting_id` |
| 2 | `display_name` |
| 3 | `value` |
| 4 | `unit` |
| 5 | `source_reference` |
| 6 | `description` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 2 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `setting_id` | [Territory Settings Catalog](TerritorySettingsCatalog.html), [Time Settings Catalog](TimeSettingsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-052). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [sobriety_settings.csv review](workbench-data-review.html#sobriety-settings-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/sobriety_settings.csv (working-copy SHA256 C3A9E19449BCC6BF8FABD4AA7E6EC4CDEBA205625F910F64B1198AA0E904F415; 491 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: setting_id, display_name, value, unit, source_reference, description, sort_order, active. Both rows are active false and cite User decision 2026-10-08 (alcohol and sobriety).
- Rows: INTOXICATION_DECAY_PER_STRATEGIC_MINUTE = 0.2 POINTS_PER_STRATEGIC_MINUTE (sort 10); UNCONSCIOUS_WAKE_BELOW = 60 POINTS (sort 20). Both descriptions call the values starting values, so they are tunable.
- 0.2 points per strategic minute is 12 points per strategic hour. The real-time length of a strategic minute is not shown here and may depend on time_settings.csv, which is unreviewed.
- The intoxication scale maximum is not stated here. If the scale tops out at 100 (unconfirmed), waking from 100 would take 200 strategic minutes; to be checked against sobriety_stages.csv.
- No setting here defines the intoxication level that makes an agent unconscious. Whether 60 sits above or below that onset point is not shown, which affects whether an agent could wake and fall unconscious again.
- CAP_ALCOHOL has no personal care action link, so these settings are not tied to any action reviewed so far.
- Format: unquoted, CRLF, lowercase false, with a source_reference column.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
