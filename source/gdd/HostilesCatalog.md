# Hostiles Catalog

Status: WIP. This page records the structure of the `hostiles.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\hostiles.csv` |
| SHA256 | `1535E339D94CCA9F6FAF0ED3D90D091B8097E8F795547B09718CC41E8F0AB101` |
| Size | 2917 bytes |
| Columns | 15 |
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
| 8 | `vial_drop_min` |
| 9 | `vial_drop_max` |
| 10 | `authored_only` |
| 11 | `placeholder` |
| 12 | `source_reference` |
| 13 | `description` |
| 14 | `sort_order` |
| 15 | `active` |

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

Status: approved design decisions (GDD-709, owner approval December 9, 2026) and the vial table design that followed (GDD-768, owner decision December 10, 2026). The two Workbench vial tables are installed (GDD-769). The two range fields were added to `hostiles.csv` as optional columns in doda-core commit b8c97579a899c98171667168ff9a21877ca94331 on branch feature/workbench-data-bridge (GDD-777). The Workbench validates and exports them, and all 11 rows leave them blank.

Each hostile that carries vials has a total range across all vial types. Which vials a Cultist may carry is held in a separate table by Cultist class and variant.

### Fields on hostiles.csv

| Field | Rule |
| --- | --- |
| `vial_drop_min` | Whole number, 0 or more. The fewest vials dropped in total across all types. |
| `vial_drop_max` | Whole number, at least `vial_drop_min`. The most vials dropped in total across all types. |

Both fields are blank together or set together. A blank pair means no vial rule. GDD-768 keeps the numeric range here and leaves the amount text on the vial assignment rows. The Workbench form shows both as plain text fields, and no row has a value yet.

### Vial tables in the Workbench

- [Vial Roles Catalog](VialRolesCatalog.html): `vial_roles.csv` holds the five vials (health potion red, concussion bang blue, flashbang yellow, smoke gas purple, poison gas green). It has 5 rows.
- [Alchemy Vials Catalog](AlchemyVialsCatalog.html): `alchemy_vials.csv` assigns vials to Cultist variants using `cultist_class` and `cultist_variant`, and never the mission `tier_id`. A row with a blank `vial_id` and `no_gameplay_vials` true marks a variant that carries no gameplay vials. It has 31 rows.
- The seeded rows are inactive. The Workbench holds the working copy of both tables (GDD-772).
- `hostiles.csv` carries the same `cultist_class` and `cultist_variant` columns. This page does not record a validated join between the tables.
- The `hostile_vial_types.csv` table proposed in GDD-709 was not created. `alchemy_vials` replaces it for the vial assignment (owner decision recorded in the register after this change).

### Planned values by cultist tier

| Cultist tier | Total range | Allowed vial types |
| --- | --- | --- |
| [Tier 1](CultistTier1.html) | 0 to 0 | None (no gameplay vials) |
| [Tier 2](CultistTier2.html) | 0 to 2 | Health potion, flashbang, smoke gas |
| [Tier 3a](CultistTier3a.html) and [Tier 3b](CultistTier3b.html) | Blank | None (no gameplay vials, GDD-715) |
| [Tier 4a](CultistTier4a.html), [Tier 4b](CultistTier4.html), [Tier 5](CultistTier5.html), [Tier 6](CultistTier6.html) | 0 to 2 | All five types |
| [Tier 7](CultistTier7.html) | Blank | None (a no-vials row exists in `alchemy_vials`, GDD-768) |

### Validation

- Range fields, implemented in `doda_hostile_rules.py` (GDD-777): both blank or both set, whole numbers 0 or more, and a maximum at least the minimum.
- Designed in GDD-768 and installed in GDD-769 for `alchemy_vials`: ids match the Workbench id pattern, `cultist_class` is in CULTIST_CLASS, `vial_id` exists in `vial_roles`, no duplicate class, variant and vial combination, a variant with a no-vials row has no other rows, real rows have an amount, each color is in VIAL_COLOR and unique per role, and every row has a source reference.
- The GDD-709 rules that referred to `hostile_vial_types.csv` (unknown `hostile_id` or `vial_role`, vial types on a hostile with no range, a warning for a range with no types) have no table to apply to and are not carried forward.

### Limitations and open questions

- The hostile catalog rule against authoring balance values is amended to allow the two range fields. HOST-OPEN-02 still covers hit points, damage and other balance values. See [Cultist Enemy Classes](CultistEnemyClasses.html).
- `tier_id` in `hostiles.csv` refers to mission tiers. The Cultist class and variant are carried by `cultist_class` and `cultist_variant` (GDD-757).
- How vial types are chosen within the total (weights) is undecided.
- Drop values other than vials are undefined.
- Entering values for `vial_drop_min` and `vial_drop_max` is a separate data change, and the planned tier values above are not entered. No check ties a range to the `alchemy_vials` rows.

## Design status

Approved design for this catalog is limited to the vial drop schema above (GDD-709). The rest is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
