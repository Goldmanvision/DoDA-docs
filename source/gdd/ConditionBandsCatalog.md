# Condition Bands Catalog

Status: WIP. This page records the structure of the `condition_bands.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\condition_bands.csv` |
| SHA256 | `AB5163E258B051AF6319A9A9C7058D4294EC667D2984E2C39642CF641C46741F` |
| Size | 7758 bytes |
| Columns | 17 |
| Data rows | 35 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `band_id` |
| 2 | `stat_id` |
| 3 | `band_trigger` |
| 4 | `minimum_value` |
| 5 | `maximum_value` |
| 6 | `display_name` |
| 7 | `severity` |
| 8 | `assignment_effect` |
| 9 | `forced_off_duty` |
| 10 | `suggested_action` |
| 11 | `suggested_care_service_id` |
| 12 | `foims_warning` |
| 13 | `ui_color` |
| 14 | `source_reference` |
| 15 | `description` |
| 16 | `sort_order` |
| 17 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 35 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `stat_id` | [Condition Stats Catalog](ConditionStatsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-057). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [condition_bands.csv review](workbench-data-review.html#condition-bands-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/condition_bands.csv (working-copy SHA256 AB5163E258B051AF6319A9A9C7058D4294EC667D2984E2C39642CF641C46741F; 7758 bytes; 35 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (17): band_id, stat_id, band_trigger, minimum_value, maximum_value, display_name, severity, assignment_effect, forced_off_duty, suggested_action, suggested_care_service_id, foims_warning, ui_color, source_reference, description, sort_order, active. All rows are active false.
- Coverage by stat: FATIGUE 5 bands, HEALTH 6 (DEATH_STATE plus five ranges), INJURY 6, NUTRITION 6, STRESS 6, WORKLOAD 6 (35 total). All six stat_id values exist in condition_stats.csv. CURRENT_HP, BASE_HP, LOYALTY and INTOXICATION have no bands (intoxication uses sobriety_stages.csv).
- Ranges: every stat bands cover 0 to 100 contiguously with no gaps or overlaps, assuming whole-number values; rounding of fractional values is not stated.
- Thresholds match condition_stats.csv descriptions: injury 70 (INJURY_CRITICAL), fatigue 90 (FATIGUE_UNCONSCIOUS) and stress 90 (STRESS_BREAKDOWN) are forced_off_duty true. Health bands carry no effect because workbench effects were removed (PERS-04). HEALTH_DEAD shows only at Current HP 0 or below (PERS-12).
- suggested_care_service_id uses REMED_RECOVERY (fatigue 90 and up), REMED_MEDICAL_ATTENTION (injury coma) and REMED_THERAPY_PSYC (stress 61 and up). REMED_RECOVERY was confirmed in an earlier review; REMED_MEDICAL_ATTENTION and REMED_THERAPY_PSYC have NOT been re-checked against care_services.csv - cross-check pending.
- suggested_action values are free-text labels (Resting, Eating, Off Duty, Therapy, Healing, Retrieval, Recovering, Recovery, Medical Attention), not action IDs. A match with REMED_RESTING, REMED_EATING and REMED_OFF_DUTY by name is plausible but unconfirmed; REMED_DECOMPRESSION is never suggested.
- Reviewer inference: fatigue collapse suggests the recovery service, which links to resting and eating in personal_care_during_care.csv; exhaustion (61-89) suggests plain Resting, hinting at the rest versus recovery distinction left open earlier.
- TERMINAL severity is not necessarily permanent: HEALTH_DEAD is remediable later only through magic, INJURY_COMA is not a permanent state, and NUTRITION_CACHEXIA is HARD_BLOCK but not forced off duty.
- Label oddities: FATIGUE_RELAXED (31-60) has MINOR_PENALTY and INJURY_MINOR (31-60) has MAJOR_PENALTY; descriptions say some labels can change.
- assignment_effect values (NONE, MINOR_PENALTY, MAJOR_PENALTY, HARD_BLOCK, HIGH_RISK_TASK_BLOCK, NEW_TASK_BLOCK) have no magnitudes here; effect_levels.csv may define them (unconfirmed). Unconsciousness has several routes (fatigue 90+, injury coma, heavily intoxicated stage); how they combine is not shown.
- WORKLOAD_MAXIMUM_EFFORT is described as sustainable for about one strategic week; with one strategic minute per sim tick that is about 2.8 real hours at FOIMS-X 1x (reviewer arithmetic from time_settings.csv).
- Rows cite CondBandsCat!A2 to A36 in order (workbook not checked). PERS-04 and PERS-12 are not resolvable from the files.
- Format: CRLF; quoted where descriptions contain commas; only HEALTH bands carry hex ui_color values.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
