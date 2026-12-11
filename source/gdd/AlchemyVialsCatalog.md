# Alchemy Vials Catalog

Status: WIP. This page records the structure of the `alchemy_vials.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\alchemy_vials.csv` |
| SHA256 | `85330463776F5F5297704B66A3809238A96B16DD8FB156931C4339F78E52DD36` |
| Size | 6336 bytes |
| Columns | 10 |
| Data rows | 31 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `alchemy_vial_id` |
| 2 | `cultist_class` |
| 3 | `cultist_variant` |
| 4 | `vial_id` |
| 5 | `no_gameplay_vials` |
| 6 | `amount` |
| 7 | `note` |
| 8 | `source_reference` |
| 9 | `sort_order` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 31 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `vial_id` | [Vial Roles Catalog](VialRolesCatalog.html) |

## Design status

Approved design for this catalog is not yet documented in the GDD. This page has no reviewed findings and records file structure only. Both Workbench vial tables (vial_roles and alchemy_vials) were seeded once from `records\vial-roles.csv` and `records\tier-vials.csv` (GDD-767 to GDD-769), and the Workbench holds the working copy (GDD-772).

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
