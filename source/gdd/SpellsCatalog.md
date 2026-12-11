# Spells Catalog

Status: WIP. This page records the structure of the `spells.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\spells.csv` |
| SHA256 | `EFD86753464D47D5508C8CE37856162D1B71ACF1CDF8D0539C66CF71FE757D37` |
| Size | 2958 bytes |
| Columns | 24 |
| Data rows | 8 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `spell_id` |
| 2 | `display_name` |
| 3 | `icon` |
| 4 | `description` |
| 5 | `delivery` |
| 6 | `effect` |
| 7 | `damage_type` |
| 8 | `damage_rating` |
| 9 | `range_rating` |
| 10 | `mana_rating` |
| 11 | `projectile_drop_rating` |
| 12 | `rating_note` |
| 13 | `projectile_speed` |
| 14 | `area_radius` |
| 15 | `effect_duration` |
| 16 | `explosive_impulse` |
| 17 | `animation_time` |
| 18 | `mana_per_cast` |
| 19 | `mana_per_second` |
| 20 | `number_status` |
| 21 | `typing_basis` |
| 22 | `source_reference` |
| 23 | `sort_order` |
| 24 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 8 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `spell_id` | [Tier Spells Catalog](TierSpellsCatalog.html) |

## Design status

Approved design for this catalog is not yet documented in the GDD. This page has no reviewed findings and records file structure only. After one-time seeding from the docs records, the Workbench holds the working copy of this table (GDD-755, GDD-772). The spell design is documented in [Spell Data Model](SpellDataModel.html) and [Spellcasting Architecture](SpellcastingArchitecture.html). The spell numbers are deferred to the Unity Engine work (GDD-743).

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
