# Congressional Support Levels Catalog

Status: WIP. This page records the structure of the `congressional_support_levels.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\congressional_support_levels.csv` |
| SHA256 | `8FB3DD4672868D3A4248A6ED64C21A3BC67092EF26BF27343A469FF69A713407` |
| Size | 1467 bytes |
| Columns | 9 |
| Data rows | 5 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `level_id` |
| 2 | `display_name` |
| 3 | `min_score` |
| 4 | `grant_funding` |
| 5 | `grant_territories` |
| 6 | `source_reference` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 5 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `level_id` | [Effect Levels Catalog](EffectLevelsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-035). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [congressional_support_levels.csv review](workbench-data-review.html#congressional-support-levels-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/congressional_support_levels.csv (working-copy SHA256 8FB3DD4672868D3A4248A6ED64C21A3BC67092EF26BF27343A469FF69A713407; 1467 bytes; 5 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: level_id, display_name, min_score, grant_funding, grant_territories, source_reference, description, sort_order, active.
- Rows: CS_LEVEL_1 (min_score 15, grant_territories 2); CS_LEVEL_2 (30, 2); CS_LEVEL_3 (45, 3); CS_LEVEL_4 (60, 4); CS_LEVEL_5 (75, 4). grant_funding is blank on every row; sort orders 10 to 50.
- STATUS: all five rows are active=false and every source_reference reads PROPOSED (assistant strawman 2026-10-09, inactive; tune freely). These values are proposals, not accepted user decisions, and must not be recorded as accepted.
- Every description says: hidden level; territory grants are permanent once reached; recurring budget follows the current level and can be lost; funding amount is undecided.
- Open: grant_territories values 2, 2, 3, 4, 4 could be per-level additions or running totals and the file does not say which. The score scale is not recorded here; thresholds step evenly by 15 from 15 to 75, and congressional_support_inputs.csv uses weights 2, 1 and 1, so whether 75 is reachable is unconfirmed. Hidden status exists only in the description (no column). No row covers a score below 15.
- resources.csv says owned operational territories are counted from campaign territory state; how a grant changes that state was not checked.
- Not checked: code that selects a level and how losing a level affects recurring budget.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
