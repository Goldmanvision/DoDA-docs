# Vehicle Types Catalog

Status: WIP. This page records the structure of the `vehicle_types.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\vehicle_types.csv` |
| SHA256 | `C738588DFF81934E7B978ED0A9D8D8F5DC89BABBCA976AB295F3404EA499E673` |
| Size | 335 bytes |
| Columns | 6 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `vehicle_type_id` |
| 2 | `display_name` |
| 3 | `max_team_members` |
| 4 | `description` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 2 |

## Reviewed findings

Status: source-supported review findings (record DR-022). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [vehicle_types.csv review](workbench-data-review.html#vehicle-types-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/vehicle_types.csv (working-copy SHA256 C738588DFF81934E7B978ED0A9D8D8F5DC89BABBCA976AB295F3404EA499E673; 335 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: vehicle_type_id, display_name, max_team_members, description, sort_order, active.
- Rows: STANDARD_MOTOR_VEHICLE (Standard Motor Vehicle, max 4, sort 10, active true); VAN (Van, max 6, sort 20, active true). Both descriptions say no brand model or owned vehicle is created.
- The capacities (4 and 6) match the PRE_INVESTIGATE_VEHICLE prerequisite text. The INVESTIGATE staffing maximum is 4, so only the van exceeds it. These are the first active rows seen among the task-related files; the prerequisite that would use them is inactive.
- The prerequisite row has a blank requirement_value, so no data links a prerequisite to a specific vehicle_type_id; how a vehicle is chosen is not in these files.
- Not checked: any code that enforces the capacities (the prerequisite row says runtime capacity enforcement is not implemented).

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
