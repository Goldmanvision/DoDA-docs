# Task Prerequisites Catalog

Status: WIP. This page records the structure of the `task_prerequisites.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\task_prerequisites.csv` |
| SHA256 | `1C79E6E8EB41E21F5FA6C43B7E67056CB59A9BCE4F560B78D352830BD1E163CF` |
| Size | 866 bytes |
| Columns | 10 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `prerequisite_id` |
| 2 | `task_template_id` |
| 3 | `requirement_kind` |
| 4 | `scope` |
| 5 | `personnel_role` |
| 6 | `requirement_value` |
| 7 | `min_quantity` |
| 8 | `description` |
| 9 | `sort_order` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `task_template_id` | [Task Staffing Rules Catalog](TaskStaffingRulesCatalog.html), [Task Template Flows Catalog](TaskTemplateFlowsCatalog.html), [Task Templates Catalog](TaskTemplatesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-021). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [task_prerequisites.csv review](workbench-data-review.html#task-prerequisites-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/task_prerequisites.csv (working-copy SHA256 1C79E6E8EB41E21F5FA6C43B7E67056CB59A9BCE4F560B78D352830BD1E163CF; 866 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: prerequisite_id, task_template_id, requirement_kind, scope, personnel_role, requirement_value, min_quantity, description, sort_order, active.
- Rows: PRE_INVESTIGATE_PISTOL (WEAPON_TYPE, PER_ASSIGNED_AGENT, role AGENT, value PISTOL, min 1, sort 10); PRE_INVESTIGATE_RECEPTACLE (APPLICABLE_COLLECTION_RECEPTACLE, PER_ASSIGNED_AGENT, role AGENT, no value, min 1, sort 20); PRE_INVESTIGATE_VEHICLE (MOTOR_VEHICLE, TASK, no role, no value, min 1, sort 30). All three belong to INVESTIGATE and are active=false (unquoted lowercase).
- No other template has a prerequisite row, so the FIELD_SURVEILLANCE surveillance equipment and the forensics station and device access described for the evidence-processing templates are not in this file; their location is open.
- Row text: each assigned agent carries a pistol with no brand or model restriction; each assigned agent carries a receptacle whose model collects the evidence category, and the missing-category selection policy remains open; one shared motor vehicle per Investigation assignment, a standard vehicle supports teams up to 4 and a van up to 6, staffing limits remain separate, generic vehicle types are cataloged, and runtime capacity enforcement and allocation are not implemented (the row own statement; code not checked). INVESTIGATE staffing max is 4, below the van capacity of 6.
- requirement_kind and scope have no group in enum_catalog.csv; whether they are validated is unknown. Not checked: whether PISTOL exists in weapons.csv; the vehicle capacities against vehicle_types.csv; receptacle models against the collection files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
