# Mission Tier Requirements Catalog

Status: WIP. This page records the structure of the `mission_tier_requirements.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\mission_tier_requirements.csv` |
| SHA256 | `089028C084CB602B800DA9EF3479B070AC40C8F203200143AF0030FE5C9F1E31` |
| Size | 476 bytes |
| Columns | 9 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `requirement_id` |
| 2 | `tier_id` |
| 3 | `upgrade_id` |
| 4 | `milestone_id` |
| 5 | `plot_item_id` |
| 6 | `source_reference` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 2 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `tier_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html), [Hostiles Catalog](HostilesCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html), [Mission Tiers Catalog](MissionTiersCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html), [Network Tiers Catalog](NetworkTiersCatalog.html) |
| `upgrade_id` | [Upgrades Catalog](UpgradesCatalog.html) |
| `milestone_id` | [Plot Milestones Catalog](PlotMilestonesCatalog.html) |
| `plot_item_id` | [Plot Items Catalog](PlotItemsCatalog.html) |

## Reviewed findings

Status: reviewed (record DR-003). Source reading only. Not validated, tested at runtime or approved as design.

The Workbench Data Review has no section dedicated to this catalog. The related sections below also cover other catalogs. Their text has not yet been mapped to this page and is not copied here.

- [Tier 6 authored requirements](workbench-data-review.html#tier-6-authored-requirements)
- [Tier 6 requirement activation and reference readiness](workbench-data-review.html#tier-6-requirement-activation-and-reference-readiness)
- [Requirement-row rules in the progression validator](workbench-data-review.html#requirement-row-rules-in-the-progression-validator)

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
