# Tier Spells Catalog

Status: WIP. This page records the structure of the `tier_spells.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\tier_spells.csv` |
| SHA256 | `B822B788867379378BE19011D8A3FA8A69221D76BE269CD532A8783CDFB8F0AD` |
| Size | 2542 bytes |
| Columns | 9 |
| Data rows | 15 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `tier_spell_id` |
| 2 | `cultist_class` |
| 3 | `cultist_variant` |
| 4 | `spell_id` |
| 5 | `caption` |
| 6 | `note` |
| 7 | `source_reference` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 15 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `spell_id` | [Spells Catalog](SpellsCatalog.html) |

## Design status

Approved design for this catalog is not yet documented in the GDD. This page has no reviewed findings and records file structure only. After one-time seeding from the docs records, the Workbench holds the working copy of this table (GDD-755, GDD-772). The spell design is documented in [Spell Data Model](SpellDataModel.html) and [Spellcasting Architecture](SpellcastingArchitecture.html). The spell numbers are deferred to the Unity Engine work (GDD-743).

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
