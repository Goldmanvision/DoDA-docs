# Mission Tiers Catalog

Status: WIP. This page records the structure of the `mission_tiers.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\mission_tiers.csv` |
| SHA256 | `0163DE752373E6C1883FFEB47134273DCFC9441CD00E94F8CB5974ECBE6FD6FB` |
| Size | 1190 bytes |
| Columns | 8 |
| Data rows | 6 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `tier_id` |
| 2 | `display_name` |
| 3 | `min_lifetime_admissible_evidence` |
| 4 | `authored_content` |
| 5 | `source_reference` |
| 6 | `description` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 6 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `tier_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html), [Hostiles Catalog](HostilesCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html), [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html), [Network Tiers Catalog](NetworkTiersCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-004). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Mission tier catalog: full review](workbench-data-review.html#mission-tier-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/mission_tiers.csv; SHA256 0163DE752373E6C1883FFEB47134273DCFC9441CD00E94F8CB5974ECBE6FD6FB. All six rows reviewed across two captures at the same hash.
- TIER_1 through TIER_6 are inactive. Lifetime admissible Evidence thresholds in order: 1000, 10000, 100000, 1000000, 10000000, 100000000. Sort orders: 10, 20, 30, 40, 50, 60.
- Tiers 1-5 are described as generated (authored_content=false); Tier 6 is authored (authored_content=true). All six cite User decisions 2026-10-08 (mission tiers).
- Tier 1 describes a tutorial before the first generated tier, from 900 starting Evidence. Tier 6 describes automatic unlock only after all requirements, including protected Tier 5 capstone completion after department eligibility checks.
- Catalog review only. No activation decision, validation result, Unity import, or runtime progression verified.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
