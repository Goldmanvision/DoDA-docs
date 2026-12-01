# Task Template Flows Catalog

Status: WIP. This page records the structure of the `task_template_flows.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\task_template_flows.csv` |
| SHA256 | `DD377548BEF22B4504712833C023C754F1FE1CF786719052B0F65A86559B5676` |
| Size | 2771 bytes |
| Columns | 8 |
| Data rows | 44 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `task_template_id` |
| 2 | `direction` |
| 3 | `resource_id` |
| 4 | `flow_mode` |
| 5 | `amount` |
| 6 | `weight` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 44 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `task_template_id` | [Task Prerequisites Catalog](TaskPrerequisitesCatalog.html), [Task Staffing Rules Catalog](TaskStaffingRulesCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |
| `resource_id` | [Resources Catalog](ResourcesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-029). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [task_template_flows.csv review](workbench-data-review.html#task-template-flows-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/task_template_flows.csv (working-copy SHA256 DD377548BEF22B4504712833C023C754F1FE1CF786719052B0F65A86559B5676; 2771 bytes; 44 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: task_template_id, direction, resource_id, flow_mode, amount, weight, sort_order, active.
- Flows: six PROCESS_EVIDENCE_* templates (PAPER, PHOTOGRAPHIC, DIGITAL, AUDIO, VIDEO, CHEMICAL), each IN the matching evidence resource and OUT ADMISSIBLE_EVIDENCE, FIXED (12 rows). INVESTIGATE: OUT all seven evidence resources including EVIDENCE_PHYSICAL, WEIGHTED (7). UNDERCOVER_7_DAY, UNDERCOVER_14_DAY and UNDERCOVER_31_DAY: OUT all seven evidence resources each, WEIGHTED (21). FIELD_SURVEILLANCE: OUT EVIDENCE_PHOTOGRAPHIC, EVIDENCE_AUDIO, EVIDENCE_VIDEO, WEIGHTED (3). TECH_DEVELOPMENT: OUT RESEARCH_POINTS, FIXED (1).
- All 44 rows are active=false. amount and weight are blank on every row, including FIXED rows.
- EVIDENCE_PHYSICAL is produced by INVESTIGATE and the three UNDERCOVER templates, but no PROCESS_EVIDENCE_PHYSICAL template converts it to ADMISSIBLE_EVIDENCE, and evidence_type_instances.csv has no physical instances.
- All nine resource IDs used (seven EVIDENCE_*, ADMISSIBLE_EVIDENCE, RESEARCH_POINTS) exist and are active in resources.csv.
- FIELD_SURVEILLANCE yields only photographic, audio and video evidence. Photographic matches the FILM_CAMERA device; audio and video have no device type and are listed only by the bags model.
- Physical flows use sort orders 440 to 470; sort orders 370, 390 and 420 are unused. No inference drawn.
- Not checked: whether each task_template_id exists in the task template file, allowed direction and flow_mode values, and code that normalizes weights.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
