# Vial Roles Catalog

Status: WIP. This page records the structure of the `vial_roles.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\vial_roles.csv` |
| SHA256 | `47D15286578D3EF70BBCCEBA818E8CECC0AB0D3FA797AEA70B03ED6AC4C14D77` |
| Size | 726 bytes |
| Columns | 7 |
| Data rows | 5 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `vial_id` |
| 2 | `display_name` |
| 3 | `color` |
| 4 | `description` |
| 5 | `source_reference` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 5 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `vial_id` | [Alchemy Vials Catalog](AlchemyVialsCatalog.html) |

## Design status

Approved design for this catalog is not yet documented in the GDD. This page has no reviewed findings and records file structure only. Both Workbench vial tables (vial_roles and alchemy_vials) were seeded once from `records\vial-roles.csv` and `records\tier-vials.csv` (GDD-767 to GDD-769), and the Workbench holds the working copy (GDD-772).

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
