# Time Settings Catalog

Status: WIP. This page records the structure of the `time_settings.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\time_settings.csv` |
| SHA256 | `DD1FAC5AEB92F11E333F587968A82B005E369A2E51AD2DD6BEC1D425DFF715A7` |
| Size | 1388 bytes |
| Columns | 10 |
| Data rows | 7 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `setting_id` |
| 2 | `display_name` |
| 3 | `category` |
| 4 | `value` |
| 5 | `unit` |
| 6 | `editable` |
| 7 | `source_reference` |
| 8 | `description` |
| 9 | `sort_order` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 7 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `setting_id` | [Sobriety Settings Catalog](SobrietySettingsCatalog.html), [Territory Settings Catalog](TerritorySettingsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-055). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [time_settings.csv review](workbench-data-review.html#time-settings-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/time_settings.csv (working-copy SHA256 DD1FAC5AEB92F11E333F587968A82B005E369A2E51AD2DD6BEC1D425DFF715A7; 1388 bytes; 7 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (10): setting_id, display_name, category, value, unit, editable, source_reference, description, sort_order, active. All rows are active false.
- Rows: DOOM_TICS_PER_SECOND = 35 (ENGINE, editable false, doomdef.h TICRATE); SIM_TICK_STRATEGIC_MINUTES = 1 (User decision 2026-10-07, PCARE-OPEN-07); DOOM_TICS_PER_SIM_TICK_FOIMSX_1X = 35 (TIME-06); STRATEGIC_SECONDS_PER_REAL_SECOND_OUTSIDE = 1 (TIME-06); FOIMSX_SPEED_1X = 1, FOIMSX_SPEED_2X = 2, FOIMSX_SPEED_3X = 3 (TIME-07). All except the engine constant are editable.
- One sim tick equals 1 strategic minute (editable). Inside FOIMS-X at 1x a sim tick passes every 35 Doom tics (one real second), so one strategic minute passes per real second. Outside FOIMS-X strategic time runs in real time, so the two modes differ by a factor of 60 at 1x.
- Reviewer arithmetic (not a stated rule): the sobriety decay of 0.2 points per strategic minute is 12 points per real minute inside FOIMS-X at 1x; falling from 75 to below 60 takes about 75 real seconds there (about 25 seconds at 3x) and about 75 real minutes outside FOIMS-X.
- The decay is per strategic minute while activity catalogs use per-tick rates; the two match only while SIM_TICK_STRATEGIC_MINUTES is 1.
- Speed multipliers are described as multipliers on the FOIMS-X 1x rate and subject to change; how they alter the 35 Doom tics per sim tick is not stated (dividing by the multiplier is the natural reading). The 35 tics per second engine constant is informational and its doomdef.h TICRATE source was not checked.
- TIME-06 and TIME-07 decision IDs are not resolvable from the files reviewed. PCARE-OPEN-07 is a different item from the unresolved PCARE-09. FOIMS-X is not expanded in the file.
- Format: unquoted, CRLF, lowercase booleans, with a source_reference column.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
