# Authored Missions Catalog

Status: WIP. This page records the structure of the `authored_missions.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\authored_missions.csv` |
| SHA256 | `386CA6D3C75C2E3B7B37E3D35ABD7B52AF52A1794CE0D8538390BDDF683A798D` |
| Size | 521 bytes |
| Columns | 14 |
| Data rows | 1 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `mission_id` |
| 2 | `display_name` |
| 3 | `kind` |
| 4 | `chain_id` |
| 5 | `chain_position` |
| 6 | `tier_id` |
| 7 | `unlocks_tier_id` |
| 8 | `territory_id` |
| 9 | `map_id` |
| 10 | `player_only` |
| 11 | `source_reference` |
| 12 | `description` |
| 13 | `sort_order` |
| 14 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 1 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `mission_id` | [Authored Mission Objectives Catalog](AuthoredMissionObjectivesCatalog.html) |
| `tier_id` | [Hostiles Catalog](HostilesCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html), [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html), [Mission Tiers Catalog](MissionTiersCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html), [Network Tiers Catalog](NetworkTiersCatalog.html) |
| `territory_id` | [Territories Catalog](TerritoriesCatalog.html) |
| `map_id` | [Maps Catalog](MapsCatalog.html) |

## Reviewed findings

Status: reviewed (record DR-001). Source reading only. Not validated, tested at runtime or approved as design.

The Workbench Data Review has no section dedicated to this catalog. The related sections below also cover other catalogs. Their text has not yet been mapped to this page and is not copied here.

- [Mission CSV review](workbench-data-review.html#mission-csv-review)
- [Authored mission files, capstone status and open items](workbench-data-review.html#authored-mission-files-capstone-status-and-open-items)
- [Authored mission files confirmed reviewed](workbench-data-review.html#authored-mission-files-confirmed-reviewed)
- [Authored capstone row and expected status](workbench-data-review.html#authored-capstone-row-and-expected-status)

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
