# Recreation Activities Catalog

Status: WIP. This page records the structure of the `recreation_activities.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\recreation_activities.csv` |
| SHA256 | `43DAB24C27E9BB9D6EBC9829DE7449E5687D332668C78474E86085167256BD46` |
| Size | 11066 bytes |
| Columns | 28 |
| Data rows | 52 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `activity_id` |
| 2 | `place_type_id` |
| 3 | `display_name` |
| 4 | `description` |
| 5 | `duration_minutes` |
| 6 | `duration_label` |
| 7 | `company_options` |
| 8 | `stress_reduction_per_tick` |
| 9 | `fatigue_cost_per_tick` |
| 10 | `energy_required_to_start` |
| 11 | `hunger_reduction_per_tick` |
| 12 | `source_reference` |
| 13 | `sort_order` |
| 14 | `active` |
| 15 | `duration_step_minutes` |
| 16 | `duration_max_minutes` |
| 17 | `stress_reduction_level_id` |
| 18 | `fatigue_cost_level_id` |
| 19 | `fatigue_cost_level_id_cafe` |
| 20 | `hunger_restore_level_id` |
| 21 | `hunger_restore_level_id_cafe` |
| 22 | `energy_restore_level_id` |
| 23 | `stress_gain_level_id` |
| 24 | `stress_gain_delay_min_minutes` |
| 25 | `stress_gain_delay_max_minutes` |
| 26 | `intoxication_gain_level_id` |
| 27 | `off_duty_only` |
| 28 | `hunger_loss_level_id` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 52 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `place_type_id` | [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html), [Personal Care Place Types Catalog](PersonalCarePlaceTypesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-059). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [recreation_activities.csv review](workbench-data-review.html#recreation-activities-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/recreation_activities.csv (working-copy SHA256 43DAB24C27E9BB9D6EBC9829DE7449E5687D332668C78474E86085167256BD46; 11066 bytes; 52 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run. Cell positions were read from the header order.
- Columns (28): activity_id, place_type_id, display_name, description, duration_minutes, duration_label, company_options, stress_reduction_per_tick, fatigue_cost_per_tick, energy_required_to_start, hunger_reduction_per_tick, source_reference, sort_order, active, duration_step_minutes, duration_max_minutes, stress_reduction_level_id, fatigue_cost_level_id, fatigue_cost_level_id_cafe, hunger_restore_level_id, hunger_restore_level_id_cafe, energy_restore_level_id, stress_gain_level_id, stress_gain_delay_min_minutes, stress_gain_delay_max_minutes, intoxication_gain_level_id, off_duty_only, hunger_loss_level_id. All rows are active false.
- Place types (13) and row counts: BOWLING_ALLEY 1, BOOKSTORE 3, GYM 3, NATIONAL_PARK 7, MOVIE_THEATER 3, SHOPPING_MALL 3, VIDEO_ARCADE 3, AMUSEMENT_PARK 3, VACATION_RESORT 8, LUXURY_CRUISE 3, VIDEO_RENTAL_STORE 3, BAR_LOUNGE 9, RESTAURANT 3. PLACE_ type IDs were not verified against any reviewed file.
- Source labels: 26 rows are template placeholders dated 2026-10-08 (REC-TEMPLATE); 11 rows cite PCARE-07 plus placeholder values 2026-10-08; REC_EXERCISE and REC_HIKE cite PCARE-07 alone; REC_READ_BOOKS cites PCARE-07 and REC-01 to REC-08; the 12 alcohol rows cite the 2026-10-08 alcohol and sobriety decision.
- The legacy per-tick columns (stress_reduction_per_tick, fatigue_cost_per_tick, hunger_reduction_per_tick) are blank in every row; effects are given by level IDs. Every level ID used is a valid level in effect_levels.csv.
- Alcohol rows (12; all off_duty_only true, energy_required_to_start 10): Beer (bar, restaurant, resort; 30 min; stress reduction HIGH; fatigue LOW; intoxication gain LOW; hunger loss LOW), Wine (same places; HIGH; LOW; MODERATE; LOW), Cocktail (same places; VERY_HIGH; MODERATE; HIGH; MODERATE), Whiskey (bar and resort; 30 min; VERY_HIGH; MODERATE; VERY_HIGH; LOW), Shots (bar; 10 min; VERY_HIGH; MODERATE; FULL; MODERATE). No other row sets off_duty_only.
- Reviewer arithmetic (not a stated rule): intoxication gains are 15, 20, 25, 30 and 35 points via effect_levels.csv; two shots reach about 70 (DRUNK) and three pass the unconscious threshold of 75 at a decay of 0.2 per strategic minute. A beer gives about 15 stress reduction and 3 fatigue cost over 30 minutes; a whiskey about 22.5 and 6 (assuming the per-minute rate applies for the full duration).
- All 12 alcohol rows use HUNGER_LOSS levels but HUNGER_LOSS values are blank in effect_levels.csv, so alcohol hunger loss is undefined. No row uses ENERGY_RESTORE, STRESS_GAIN or the stress-gain delay columns, so their blank values affect nothing yet.
- energy_required_to_start runs 0 to 96 (0 on resort weekend, resort week and one-week cruise); the energy stat is still undefined because condition_stats.csv has only FATIGUE.
- company_options uses semicolon lists of ALONE, FRIENDS and STRANGERS. This gives the sobriety driving note (asks a friend to drive) a company concept but no driver mechanic is defined.
- Stub and sparse rows: REC_HIKE has no duration, company or levels; REC_EXERCISE has no description or company; camp for three days, camp for a week, resort weekend, resort week and one-week cruise have no stress or fatigue levels (the last three only hunger restore).
- Overlap: generic REC_BAR_DRINK and REC_RESORT_POOL (drinks) add no intoxication alongside the alcohol rows; RESTAURANT has only alcohol rows and no meal activity.
- Two _cafe columns (fatigue_cost_level_id_cafe, hunger_restore_level_id_cafe) are used on many rows and are not defined in the file; by position REC_BUY_BOOKS and several movie rows have a cafe hunger level without a cafe fatigue level.
- Only REC_BOWL (step 20, max 300) and REC_READ_BOOKS (step 20, max 240) set duration step and maximum. Meals (food court, bar food, cruise dinner) restore hunger; nothing links REMED_EATING to any of them, so that action effect remains undefined. Sort values repeat across places and appear distinct within each place (unverified).
- Format: CRLF; semicolon lists unquoted.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
