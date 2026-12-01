# Condition Stats Catalog

Status: WIP. This page records the structure of the `condition_stats.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\condition_stats.csv` |
| SHA256 | `AA6A3AC7CE735CA9D50DAEFFF8771E03B22BA389965CD53DF0811B69B62FEBE4` |
| Size | 3507 bytes |
| Columns | 21 |
| Data rows | 10 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `stat_id` |
| 2 | `display_name` |
| 3 | `stat_category` |
| 4 | `minimum_value` |
| 5 | `maximum_value` |
| 6 | `default_value` |
| 7 | `creation_rule` |
| 8 | `creation_source_stat_id` |
| 9 | `direction` |
| 10 | `storage_model` |
| 11 | `derivation` |
| 12 | `contributes_to_health` |
| 13 | `health_formula` |
| 14 | `health_reference_stat_id` |
| 15 | `player_visibility` |
| 16 | `high_value_meaning` |
| 17 | `low_value_meaning` |
| 18 | `source_reference` |
| 19 | `description` |
| 20 | `sort_order` |
| 21 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 10 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `stat_id` | [Condition Bands Catalog](ConditionBandsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-056). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [condition_stats.csv review](workbench-data-review.html#condition-stats-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/condition_stats.csv (working-copy SHA256 AA6A3AC7CE735CA9D50DAEFFF8771E03B22BA389965CD53DF0811B69B62FEBE4; 3507 bytes; 10 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (21): stat_id, display_name, stat_category, minimum_value, maximum_value, default_value, creation_rule, creation_source_stat_id, direction, storage_model, derivation, contributes_to_health, health_formula, health_reference_stat_id, player_visibility, high_value_meaning, low_value_meaning, source_reference, description, sort_order, active. All rows are active false.
- Rows: HEALTH (SUMMARY, 0-100, default 100, derived average); CURRENT_HP (PHYSICAL, 0-120, copy of BASE_HP); BASE_HP (PHYSICAL, 40-120, RANDOM_IN_RANGE); INJURY, FATIGUE, STRESS, WORKLOAD (NEGATIVE, 0-100, default 0); NUTRITION (POSITIVE, 0-100, default 100, hidden with warnings); LOYALTY (RELATIONSHIP, 0-100, default 50); INTOXICATION (CONDITION, 0-100, default 0, NEGATIVE).
- Resolved from earlier questions: Loyalty is defined here (0-100, default 50), so the sobriety shift-rule bands at 0, 25 and 50 sit inside the scale and an agent at the default arrives in the SOBER band. Intoxication runs 0-100 (starts 0, rises when a drink finishes, falls at a fixed rate per strategic minute), so the 75 unconscious threshold sits inside the scale; stages and thresholds are in sobriety_stages.csv per the row description. What triggers a drink is not defined here.
- Health is a derived average (AVERAGE_OF_CONTRIBUTORS, inverting NEGATIVE stats). Contributors (contributes_to_health true): CURRENT_HP (percent of BASE_HP), INJURY, FATIGUE, NUTRITION, STRESS, WORKLOAD. Not contributors: BASE_HP, LOYALTY, INTOXICATION, HEALTH itself, so an unconscious drunk agent is not penalised in Health through this file.
- CURRENT_HP starts as a copy of BASE_HP and is capped by it; BASE_HP is rolled 40-120. Death is at 0 or below but the minimum is 0, so how below arises is not shown.
- Description thresholds: injury 70 or higher incapacitates; fatigue 90 through 100 collapses unconscious and forces off duty; stress 90 or higher forces off duty and raises cult or defection risk. These are in descriptions, not dedicated threshold fields.
- No reviewed personal care file says which stat an action changes (rest, eating, decompression); that effect remains unresolved. Loyalty is described as changing through care neglect, stress and department decisions; no reviewed file defines that mechanic. Nutrition decays at a static per-agent rate not given in this file.
- Health columns mirror personnel_traits.csv but the reference column is named health_reference_stat_id. Rows cite StatsCat!A2 to A10 (INTOXICATION cites the 2026-10-08 user decision); PERS-04, PERS-07 and PERS-10 are not resolvable from the files. TRAIN_ definitions are still unlocated.
- Format: CRLF; quoted where descriptions contain commas, unlike the unquoted personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
