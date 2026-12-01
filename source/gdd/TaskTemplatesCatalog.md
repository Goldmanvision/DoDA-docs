# Task Templates Catalog

Status: WIP. This page records the structure of the `task_templates.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\task_templates.csv` |
| SHA256 | `4A942B252627A46B22941A7AF675A9007F2E9A5160B9AAA9C76645A42A9248F8` |
| Size | 3843 bytes |
| Columns | 13 |
| Data rows | 13 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `task_template_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `capability_id` |
| 5 | `priority` |
| 6 | `target_type` |
| 7 | `target_family_id` |
| 8 | `loop_task` |
| 9 | `time_to_complete_minutes` |
| 10 | `reward_mode` |
| 11 | `payout_count` |
| 12 | `sort_order` |
| 13 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `FALSE` | 13 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `task_template_id` | [Task Prerequisites Catalog](TaskPrerequisitesCatalog.html), [Task Staffing Rules Catalog](TaskStaffingRulesCatalog.html), [Task Template Flows Catalog](TaskTemplateFlowsCatalog.html) |
| `capability_id` | [Capabilities Catalog](CapabilitiesCatalog.html), [Capability Staffing Rules Catalog](CapabilityStaffingRulesCatalog.html), [Facility Capabilities Catalog](FacilityCapabilitiesCatalog.html), [Facility Capability Staffing Overrides Catalog](FacilityCapabilityStaffingOverridesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-019). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [task_templates.csv review](workbench-data-review.html#task-templates-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/task_templates.csv (working-copy SHA256 4A942B252627A46B22941A7AF675A9007F2E9A5160B9AAA9C76645A42A9248F8; 3843 bytes; 13 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: task_template_id, display_name, description, capability_id, priority, target_type, target_family_id, loop_task, time_to_complete_minutes, reward_mode, payout_count, sort_order, active. This file uses LF line endings; enum_catalog, qualification_catalog and training_catalog use CRLF.
- Rows: PROCESS_EVIDENCE_PAPER, _PHOTOGRAPHIC, _DIGITAL, _AUDIO, _VIDEO, _CHEMICAL (STATION, looping, CONTINUOUS, sort 10-60; target_family_id PAPER_FORENSICS, PHOTO_FORENSICS, DIGITAL_FORENSICS, AUDIO_FORENSICS, VIDEO_FORENSICS, CHEMICAL_FORENSICS); INVESTIGATE (TERRITORY, looping, 70); MISSION_DEPLOYMENT (MISSION_AREA, not looping, 80); UNDERCOVER_7_DAY, UNDERCOVER_14_DAY, UNDERCOVER_31_DAY (TERRITORY, not looping, PERIODIC_LUMP_SUM, 3 payouts, 10080, 20160 and 44640 minutes, sort 90-110); FIELD_SURVEILLANCE (TERRITORY, looping, 120); TECH_DEVELOPMENT (STATION, looping, 130).
- All 13 rows have active=FALSE, capability_id blank, priority NORMAL (a TASK_PRIORITY value).
- Undercover descriptions: cover risk is checked at each payout; blown cover kills the agent and forfeits that payout and the remaining payouts; 7 days is the highest-risk duration and 31 days the safest; chances and reward amounts are not configured. Many other descriptions state that skills, rates, weights, equipment or staffing are not configured.
- FIELD_SURVEILLANCE requires surveillance equipment and at least three analysts per its description only; whether staffing rules or prerequisites carry this is not yet checked. MISSION_DEPLOYMENT is not looping and has a blank duration; how it completes is not stated in this file.
- target_type and reward_mode have no group in enum_catalog.csv; whether they are validated is unknown. Boolean style here is unquoted uppercase TRUE/FALSE; acceptance by the network reader _bool is unconfirmed.
- None of the task IDs cited by training_catalog.csv (TASK_RETRIEVE_INCAPACITATED, TASK_INTERVIEW, TASK_SECURE_EVIDENCE, TASK_SURVEY, TASK_HEAL, TASK_ANALYZE_EVIDENCE, FIELD_OPERATION) match a template ID in this file; they may exist elsewhere. target_family_id values not yet checked against equipment files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
