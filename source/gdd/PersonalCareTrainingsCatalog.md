# Personal Care Trainings Catalog

Status: WIP. This page records the structure of the `personal_care_trainings.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_trainings.csv` |
| SHA256 | `A8061EBA28CA02520ECD4A37E10A682FC4A0AAA8625B5BF286D43AA7B96E7BF6` |
| Size | 341 bytes |
| Columns | 4 |
| Data rows | 7 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `action_id` |
| 2 | `training_id` |
| 3 | `sort_order` |
| 4 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 7 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `action_id` | [Personal Care Actions Catalog](PersonalCareActionsCatalog.html), [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html) |
| `training_id` | [Training Catalog](TrainingCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-050). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_trainings.csv review](workbench-data-review.html#personal-care-trainings-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_trainings.csv (working-copy SHA256 A8061EBA28CA02520ECD4A37E10A682FC4A0AAA8625B5BF286D43AA7B96E7BF6; 341 bytes; 7 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: action_id, training_id, sort_order, active. There is no source_reference column. All rows are active false; sort 10 to 70.
- Rows: REMED_EATING with TRAIN_CULINARY (10), TRAIN_HOSPITALITY (20), TRAIN_SURVIVALIST (30); REMED_RESTING with TRAIN_HOSPITALITY (40), TRAIN_SURVIVALIST (50); REMED_DECOMPRESSION with TRAIN_HOSPITALITY (60), TRAIN_SURVIVALIST (70).
- All three action IDs exist in personal_care_actions.csv; REMED_OFF_DUTY has no training rows.
- Three distinct training IDs appear and none is defined in any file reviewed so far; personnel_traits.csv has 3 rows, which matches the count but is only a guess. The TRAIN_ prefix differs from the qualification IDs in capability_staffing_rules.csv.
- The file does not state the role of a training (who may provide an action, or an effect on the acting agent). Care services have an agent with medical skill provider mode, but no medical training appears here, so whether the two work alike is not shown.
- TRAIN_HOSPITALITY and TRAIN_SURVIVALIST link to all three actions; TRAIN_CULINARY links only to eating.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
