# Hostiles Catalog

Status: WIP. This page records the structure of the `hostiles.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\hostiles.csv` |
| SHA256 | `660C2BA78BE124A798D0D0AEAF4342B10EF61E84CFCBD5EC81FC26BA55EDF585` |
| Size | 2867 bytes |
| Columns | 13 |
| Data rows | 11 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `hostile_id` |
| 2 | `display_name` |
| 3 | `engine_class` |
| 4 | `weapon_id` |
| 5 | `tier_id` |
| 6 | `cultist_class` |
| 7 | `cultist_variant` |
| 8 | `authored_only` |
| 9 | `placeholder` |
| 10 | `source_reference` |
| 11 | `description` |
| 12 | `sort_order` |
| 13 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 11 |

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

## Approved vial drop schema

Status: approved design decision (GDD-709, owner approval December 9, 2026). Not implemented in doda-core or the Workbench. The columns table above shows the file as captured on 2026-11-30 and does not yet include these fields.

Each hostile that carries vials has a total range across all vial types, plus a list of the vial types it may carry.

### Fields on hostiles.csv

| Field | Rule |
| --- | --- |
| `vial_drop_min` | Whole number, 0 or more. The fewest vials dropped in total across all types. |
| `vial_drop_max` | Whole number, at least `vial_drop_min`. The most vials dropped in total across all types. |

Both fields are blank together or set together. A blank pair means no vial rule.

### New table hostile_vial_types.csv

| Field | Rule |
| --- | --- |
| `hostile_id` | Must exist in `hostiles.csv`. |
| `vial_role` | One of health-potion, concussion-bang, flashbang, smoke-gas, poison-gas. |
| `sort_order` | Same convention as the other catalogs. |
| `active` | Same convention as the other catalogs. |

### Planned values by cultist tier

| Cultist tier | Total range | Allowed vial types |
| --- | --- | --- |
| [Tier 1](CultistTier1.html) | 0 to 0 | None |
| [Tier 2](CultistTier2.html) | 0 to 2 | health-potion, flashbang, smoke-gas |
| [Tier 3a](CultistTier3a.html) and [Tier 3b](CultistTier3b.html) | Blank | Not covered (GDD-707) |
| [Tier 4a](CultistTier4a.html), [Tier 4b](CultistTier4.html), [Tier 5](CultistTier5.html), [Tier 6](CultistTier6.html) | 0 to 2 | All five types |
| [Tier 7](CultistTier7.html) | Blank | Not covered (GDD-707) |

### Validation

- Reject a minimum above the maximum.
- Reject an unknown `hostile_id` or `vial_role`.
- Reject vial types on a hostile with no range.
- Warn when an active hostile has a range but no allowed types.

### Limitations and open questions

- The hostile catalog rule against authoring balance values is amended to allow these fields. HOST-OPEN-02 still covers hit points, damage and other balance values. See [Cultist Enemy Classes](CultistEnemyClasses.html).
- `tier_id` in `hostiles.csv` refers to mission tiers. How hostiles map to cultist tiers 1 to 7 is undecided.
- How vial types are chosen within the total (weights) is undecided.
- Drop values other than vials are undefined.
- Nothing is implemented. Workbench changes need separate owner approval.

## Design status

Approved design for this catalog is limited to the vial drop schema above (GDD-709). The rest is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
