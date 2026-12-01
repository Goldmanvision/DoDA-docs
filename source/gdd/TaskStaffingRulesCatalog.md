# Task Staffing Rules Catalog

Status: WIP. This page records the structure of the `task_staffing_rules.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\task_staffing_rules.csv` |
| SHA256 | `C984B66A46ABFC9ACD8B090B185FD4405DAFA3C1A0179616C59D2EB5FA7A4F35` |
| Size | 684 bytes |
| Columns | 7 |
| Data rows | 13 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `task_template_id` |
| 2 | `personnel_role` |
| 3 | `min_contributors` |
| 4 | `preferred_contributors` |
| 5 | `max_contributors` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 13 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `task_template_id` | [Task Prerequisites Catalog](TaskPrerequisitesCatalog.html), [Task Template Flows Catalog](TaskTemplateFlowsCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-020). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [task_staffing_rules.csv review](workbench-data-review.html#task-staffing-rules-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/task_staffing_rules.csv (working-copy SHA256 C984B66A46ABFC9ACD8B090B185FD4405DAFA3C1A0179616C59D2EB5FA7A4F35; 684 bytes; 13 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: task_template_id, personnel_role, min_contributors, preferred_contributors, max_contributors, sort_order, active.
- Rows (role, min/preferred/max): FIELD_SURVEILLANCE ANALYST 3/4/6; INVESTIGATE AGENT 1/2/4; PROCESS_EVIDENCE_PAPER ANALYST 1/2/3; PROCESS_EVIDENCE_PHOTOGRAPHIC ANALYST 1/2/3; PROCESS_EVIDENCE_DIGITAL ANALYST 1/4/8; PROCESS_EVIDENCE_AUDIO ANALYST 1/2/3; PROCESS_EVIDENCE_VIDEO ANALYST 2/4/8; PROCESS_EVIDENCE_CHEMICAL ANALYST 2/4/6; MISSION_DEPLOYMENT AGENT 1/4/4; UNDERCOVER_7_DAY, UNDERCOVER_14_DAY and UNDERCOVER_31_DAY AGENT 1/1/2; TECH_DEVELOPMENT ANALYST 1/1/2. Sort orders 10-130.
- The 13 rows match the 13 template IDs in task_templates.csv exactly, one row and one role each. In every row min is at most preferred and preferred is at most max. All 13 rows are active=false (unquoted lowercase).
- FIELD_SURVEILLANCE min 3 analysts matches the "at least three analysts" in its template description. The surveillance equipment requirement is not in this file; its location is still open.
- personnel_role (AGENT, ANALYST) has no group in enum_catalog.csv; whether it is validated is unknown. MISSION_DEPLOYMENT has a staffing row (1 to 4 agents) although its template has no duration. Sort order differs from the template order (FIELD_SURVEILLANCE and INVESTIGATE first).
- Not checked: any code that compares these rules with the templates; whether training or qualification is required to fill a role.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
