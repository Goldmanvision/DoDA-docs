# Congressional Support Inputs Catalog

Status: WIP. This page records the structure of the `congressional_support_inputs.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\congressional_support_inputs.csv` |
| SHA256 | `CF3743F3DB9422611EC368F87815822FAB9154558C6EBCA94610A0610DA1D420` |
| Size | 1035 bytes |
| Columns | 12 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `input_id` |
| 2 | `display_name` |
| 3 | `source_type` |
| 4 | `metric_id` |
| 5 | `scale` |
| 6 | `floor_value` |
| 7 | `cap_value` |
| 8 | `weight` |
| 9 | `source_reference` |
| 10 | `description` |
| 11 | `sort_order` |
| 12 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `metric_id` | [Metric Tiers Catalog](MetricTiersCatalog.html), [Metrics Catalog](MetricsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-034). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [congressional_support_inputs.csv review](workbench-data-review.html#congressional-support-inputs-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/congressional_support_inputs.csv (working-copy SHA256 CF3743F3DB9422611EC368F87815822FAB9154558C6EBCA94610A0610DA1D420; 1035 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: input_id, display_name, source_type, metric_id, scale, floor_value, cap_value, weight, source_reference, description, sort_order, active.
- Rows: CS_INPUT_EVIDENCE (LIFETIME_EVIDENCE, metric_id blank, LOG10, floor 1000, cap 100000000, weight 2, sort 10); CS_INPUT_PREPAREDNESS (METRIC, PREPAREDNESS, LINEAR, floor 200, cap 1000, weight 1, sort 20); CS_INPUT_SUCCESS_RATE (MISSION_SUCCESS_RATE, metric_id blank, LINEAR, floor 50, cap 90, weight 1, sort 30).
- STATUS: all three rows are active=false and every source_reference reads PROPOSED (assistant strawman 2026-10-09, inactive; tune freely). These values are proposals, not accepted user decisions, and must not be recorded as accepted.
- Cross-checks: PREPAREDNESS exists in metrics.csv; the floor 200 equals the top of the FRAGILE tier (0-200) in metric_tiers.csv; the cap 1000 equals the metric internal_max. The description says higher is always better to Congress, including the OVEREXTENDED tier.
- CS_INPUT_EVIDENCE spans five powers of ten (1000 to 100000000). The description says floor and cap match the Tier 1 and Tier 6 thresholds so each tier is worth 20 points; this is consistent with a 0 to 100 component scale only if the component is scaled that way, and the tier threshold file has not been reviewed, so it is unconfirmed. resources.csv says ADMISSIBLE_EVIDENCE lifetime credits drive mission-tier thresholds, which plausibly matches LIFETIME_EVIDENCE, but this file does not name that resource.
- CS_INPUT_SUCCESS_RATE is the percentage of successful missions over a window of recent budget cycles; the threshold is described as a soft floor that a strong input can offset. The window length is not stated. Only PREPAREDNESS among the five metrics is used. Weights are 2, 1 and 1; normalization is unchecked.
- Not checked: allowed source_type and scale values, clamping below the floor, and the code that computes the score.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
