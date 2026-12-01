# Hostiles Catalog

Status: WIP. This page records the structure of the `hostiles.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\hostiles.csv` |
| SHA256 | `FB525309BE66B754D453E9FD3AAB268C0D2245ECDD86B7D9AB3D47A998374F90` |
| Size | 720 bytes |
| Columns | 11 |
| Data rows | 4 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `hostile_id` |
| 2 | `display_name` |
| 3 | `engine_class` |
| 4 | `weapon_id` |
| 5 | `tier_id` |
| 6 | `authored_only` |
| 7 | `placeholder` |
| 8 | `source_reference` |
| 9 | `description` |
| 10 | `sort_order` |
| 11 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 4 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `weapon_id` | [Weapons Catalog](WeaponsCatalog.html) |
| `tier_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html), [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html), [Mission Tiers Catalog](MissionTiersCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html), [Network Tiers Catalog](NetworkTiersCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-030). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [hostiles.csv review](workbench-data-review.html#hostiles-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/hostiles.csv (working-copy SHA256 FB525309BE66B754D453E9FD3AAB268C0D2245ECDD86B7D9AB3D47A998374F90; 720 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: hostile_id, display_name, engine_class, weapon_id, tier_id, authored_only, placeholder, source_reference, description, sort_order, active.
- Rows: HOSTILE_SAILOR (Sailor, sort 10, Freedoom Phase 2 blue uniformed enemy, primary hostile for now); HOSTILE_ZOMBIE (Zombie, 20); HOSTILE_SHOTGUN_ZOMBIE (Shotgun Zombie, 30); HOSTILE_MINIGUN_ZOMBIE (Minigun Zombie, 40). The three zombie rows are described as Freedoom placeholders and lower tier hostiles.
- All four rows are active=false, placeholder=true and authored_only=false. engine_class, weapon_id and tier_id are blank on every row; the Sailor description says class name and weapon stay blank until confirmed. Every row cites User decision 2026-10-08 (HOST-01).
- No hostile references weapons.csv because weapon_id is blank. weapons.csv has only the pistol, pump shotgun and MP5KSD (all inactive, TERR-09) and no minigun row. The file defining hostile tiers is not identified; tier_id columns in metric_tiers.csv and network_tiers.csv may be unrelated.
- Not checked: allowed engine_class values and how code uses authored_only and placeholder.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
