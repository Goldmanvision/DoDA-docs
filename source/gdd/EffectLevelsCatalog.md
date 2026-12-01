# Effect Levels Catalog

Status: WIP. This page records the structure of the `effect_levels.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\effect_levels.csv` |
| SHA256 | `2C0A2F6C19391D38BB3B03FF7EA3C9D04218845BB4171B462A6982CFBF8EF38E` |
| Size | 8200 bytes |
| Columns | 9 |
| Data rows | 49 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `scale_id` |
| 2 | `level_id` |
| 3 | `display_name` |
| 4 | `value` |
| 5 | `unit` |
| 6 | `source_reference` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 49 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `level_id` | [Congressional Support Levels Catalog](CongressionalSupportLevelsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-058). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [effect_levels.csv review](workbench-data-review.html#effect-levels-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/effect_levels.csv (working-copy SHA256 2C0A2F6C19391D38BB3B03FF7EA3C9D04218845BB4171B462A6982CFBF8EF38E; 8200 bytes; 49 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (9): scale_id, level_id, display_name, value, unit, source_reference, description, sort_order, active. All rows are active false.
- Structure: 7 scales of 7 levels (MINIMAL, VERY_LOW, LOW, MODERATE, HIGH, VERY_HIGH, FULL; sort 10 to 70).
- Populated: STRESS_REDUCTION 0.05, 0.1, 0.2, 0.35, 0.5, 0.75, 1 per strategic minute (REC-03, ladder approved); FATIGUE_COST 0.02, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75 per strategic minute (REC-03, ladder approved); HUNGER_RESTORE 5, 10, 20, 35, 50, 80, 100 percent of nutrition range (REC-02); INTOXICATION_GAIN 5, 10, 15, 20, 25, 30, 35 percent of intoxication range (alcohol and sobriety).
- Values blank in 21 of 49 rows: ENERGY_RESTORE and STRESS_GAIN (source says REC-06 value not set) and HUNGER_LOSS (alcohol and sobriety). Only 28 rows are populated.
- This file does NOT define the assignment_effect values used in condition_bands.csv (MINOR_PENALTY, MAJOR_PENALTY, HARD_BLOCK, HIGH_RISK_TASK_BLOCK, NEW_TASK_BLOCK); their magnitudes remain unlocated.
- ENERGY_RESTORE refers to an energy range but condition_stats.csv has no energy stat (it has FATIGUE, a NEGATIVE stat); the connection is not shown. HUNGER scales use PERCENT_OF_NUTRITION_RANGE units, read as the NUTRITION stat. STRESS_GAIN is added once after a random delay following the activity; the delay is not defined here.
- Reviewer arithmetic (not a stated rule): one FULL INTOXICATION_GAIN drink adds 35 points (BUZZED stage), two reach 70 (DRUNK), three pass the 75 unconscious threshold; 35 points takes 175 strategic minutes to decay at 0.2 per minute, about 175 real seconds inside FOIMS-X at 1x.
- FATIGUE_COST values trail STRESS_REDUCTION values by one level apart from an extra 0.02 at MINIMAL; HUNGER_RESTORE jumps from 50 to 80. Rates are per strategic minute; earlier per-tick catalog rates match only while SIM_TICK_STRATEGIC_MINUTES is 1.
- Descriptions say when the meal finishes and when the activity finishes, and the REC decision IDs suggest recreation_activities.csv is the consumer (unconfirmed until that file is reviewed). No scale links to REMED_EATING or REMED_RESTING, so those actions effects remain undefined.
- INTOXICATION_GAIN and HUNGER_LOSS rows have empty descriptions. Only the stress and fatigue rows say ladder approved. REC-02, REC-03 and REC-06 are not resolvable from the files.
- Format: CRLF; quoted where text contains commas or semicolons.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
