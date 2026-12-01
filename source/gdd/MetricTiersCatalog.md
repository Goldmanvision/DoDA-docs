# Metric Tiers Catalog

Status: WIP. This page records the structure of the `metric_tiers.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\metric_tiers.csv` |
| SHA256 | `C70036F74E1B3E9161E0FBA1697C6AB0ED27F9A2F74DE6E4F98A3B716FC9DA26` |
| Size | 2673 bytes |
| Columns | 9 |
| Data rows | 20 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `metric_id` |
| 2 | `tier_id` |
| 3 | `min_inclusive` |
| 4 | `max_inclusive` |
| 5 | `display_label` |
| 6 | `short_status` |
| 7 | `ui_color` |
| 8 | `flavor_text_id` |
| 9 | `sort_order` |

## Active values

This catalog has no `active` column.

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `metric_id` | [Congressional Support Inputs Catalog](CongressionalSupportInputsCatalog.html), [Metrics Catalog](MetricsCatalog.html) |
| `tier_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html), [Hostiles Catalog](HostilesCatalog.html), [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html), [Mission Tiers Catalog](MissionTiersCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html), [Network Tiers Catalog](NetworkTiersCatalog.html) |
| `flavor_text_id` | [Flavor Text Catalog](FlavorTextCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-032). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [metric_tiers.csv review](workbench-data-review.html#metric-tiers-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/metric_tiers.csv (working-copy SHA256 C70036F74E1B3E9161E0FBA1697C6AB0ED27F9A2F74DE6E4F98A3B716FC9DA26; 2673 bytes; 20 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: metric_id, tier_id, min_inclusive, max_inclusive, display_label, short_status, ui_color, flavor_text_id, sort_order. There is no active or source_reference column.
- Tiers (four per metric, sort 1 to 4): PREPAREDNESS FRAGILE 0-200, OPERATIONAL 201-500, HARDENED 501-800, OVEREXTENDED 801-1000. INTEL_QUALITY ANECDOTAL 0-249, STRUCTURED 250-599, CORRELATED 600-849, PREDICTIVE 850-1000. PUBLIC_TRUST CONTESTED 0-249, TOLERATED 250-499, ESTABLISHED 500-749, RESILIENT 750-1000. CORRUPTION_PRESSURE CONTAINED 0-249, LATENT 250-499, ENTRENCHED 500-749, CRITICAL 750-1000. STAFF_STRESS STEADY 0-249, STRAINED 250-499, EXHAUSTED 500-749, BREAKING 750-1000.
- Each metric tiers run 0 to 1000 in whole numbers with no gaps or overlaps, matching internal_min and internal_max in metrics.csv. Every metrics.csv default falls in a tier: PREPAREDNESS 300 OPERATIONAL, INTEL_QUALITY 200 ANECDOTAL, PUBLIC_TRUST 500 ESTABLISHED, CORRUPTION_PRESSURE 150 CONTAINED, STAFF_STRESS 200 STEADY.
- The file uses LF line endings (most files captured so far use CRLF); any later guarded write must preserve LF. ui_color uses six hex values; five are shared (#EF5B5B, #58A6FF, #5CCB72, #F4B942, #8C939F) and #FF80FF appears only on CORRUPTION_PRESSURE LATENT. Whether that is intended is a design question.
- The 20 flavor_text_id values all follow the FLV_METRIC_* pattern; flavor_text.csv also has 20 data rows but the IDs have not been matched.
- Not checked: code that selects a tier for a value and how the inclusive bounds are parsed.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
