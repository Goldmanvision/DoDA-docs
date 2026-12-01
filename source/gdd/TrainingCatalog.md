# Training Catalog

Status: WIP. This page records the structure of the `training_catalog.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\training_catalog.csv` |
| SHA256 | `8C8DCD08FD98B5123C0761DFF277525C0062D4EEB3FC9BD0BBD022E25F00E05C` |
| Size | 3845 bytes |
| Columns | 10 |
| Data rows | 9 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `training_id` |
| 2 | `display_name` |
| 3 | `training_category` |
| 4 | `eligible_at_creation` |
| 5 | `primary_uses` |
| 6 | `related_systems` |
| 7 | `source_reference` |
| 8 | `description` |
| 9 | `sort_order` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 9 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `training_id` | [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-018). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [training_catalog.csv review](workbench-data-review.html#training-catalog-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/training_catalog.csv (working-copy SHA256 8C8DCD08FD98B5123C0761DFF277525C0062D4EEB3FC9BD0BBD022E25F00E05C; 3845 bytes; 9 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: training_id, display_name, training_category, eligible_at_creation, primary_uses, related_systems, source_reference, description, sort_order, active.
- Rows (category, sort): TRAIN_COMBAT (TACTICAL, 10), TRAIN_INVESTIGATIVE (INVESTIGATIVE, 20), TRAIN_MEDICAL (MEDICAL, 30), TRAIN_RESEARCH (RESEARCH, 40), TRAIN_ADMINISTRATIVE (ADMINISTRATIVE, 50), TRAIN_CULINARY (PERSONAL_CARE, 60), TRAIN_HOSPITALITY (PERSONAL_CARE, 70), TRAIN_SURVIVALIST (PERSONAL_CARE, 80), TRAIN_MAGIC (ARCANE, 90).
- All 9 rows have active=false and eligible_at_creation=true. Whether an inactive training can still be assigned is not stated in the data.
- There is no qualification column and no qualification ID in the text, so this file gives no support for linking trainings to qualifications; CAP-OPEN-02 remains open.
- Decision references in the rows: PERS-15 (binary: an agent is trained or not; supersedes the TRAIN_COMBAT workbook note), PERS-18 (personal-care trainings allow actions without a designated location). TRAIN_MAGIC cites a deferred resurrection action and open item TREE-03 (Digital Encantation). TRAIN_RESEARCH and TRAIN_ADMINISTRATIVE are described as deferred; TRAIN_ADMINISTRATIVE points at the placeholder FUTURE_ADMIN_TASKS.
- Referenced IDs not yet checked against other files: TASK_RETRIEVE_INCAPACITATED, TASK_INTERVIEW, TASK_SECURE_EVIDENCE, TASK_SURVEY, TASK_HEAL, TASK_ANALYZE_EVIDENCE, FIELD_OPERATION, EVENT_COMBAT_EXPOSURE, EVENT_COMBAT_INJURY, EVENT_TASK_COMPLETED, EVENT_MEDICAL_TREATMENT, EVENT_PARANORMAL_EXPOSURE, REMED_EATING, REMED_RESTING, REMED_DECOMPRESSION, REMED_INJURY_STABILIZATION, REMED_EMERGENCY_TRANSPORT, REMED_RESURRECTION. related_systems text has two formats (labelled Tasks/Events/Personal care/Care, and bare).
- training_category has no group in enum_catalog.csv; whether it is validated is unknown. Boolean style is unquoted lowercase true/false here (accepted by the network reader _bool), unlike the quoted TRUE in enum_catalog and qualification_catalog. source_reference values cite workbook files that were not inspected.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
