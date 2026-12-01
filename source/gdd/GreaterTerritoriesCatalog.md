# Greater Territories Catalog

Status: WIP. This page records the structure of the `greater_territories.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\greater_territories.csv` |
| SHA256 | `649B649FB5384D4C9F7FCA980E81023B05B7F64363033D853BA008D58558E473` |
| Size | 1214 bytes |
| Columns | 6 |
| Data rows | 6 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `greater_territory_id` |
| 2 | `display_name` |
| 3 | `source_reference` |
| 4 | `description` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 6 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `greater_territory_id` | [Greater Territory Tag Links Catalog](GreaterTerritoryTagLinksCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-012). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Greater territories catalog: full review](workbench-data-review.html#greater-territories-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/greater_territories.csv; SHA256 649B649FB5384D4C9F7FCA980E81023B05B7F64363033D853BA008D58558E473; 1214 bytes; 6 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: greater_territory_id,display_name,source_reference,description,sort_order,active.
- Rows (all active raw value false; source reference User decision 2026-10-08 (TERR-34)): GT_UPSTATE_NEW_YORK (sort 10, contains Ebon Falls); GT_NEW_YORK_CITY (20, planned, contains Manhattan); GT_NEW_MEXICO (30, contains Roswell); GT_SOUTH_CAROLINA (40, contains the Serena River Site); GT_MARYLAND (50, planned, will contain Washington D.C. and Baltimore as separate operational territories); GT_THE_DREAMLANDS (60, contains Unknown Kaddath).
- Each row is described in source text as a biome-like grouping label read by the mission-area map generator; whether that generator exists or reads these labels was not checked.
- The four region IDs used by territories.csv (GT_UPSTATE_NEW_YORK, GT_NEW_MEXICO, GT_THE_DREAMLANDS, GT_SOUTH_CAROLINA) each exist exactly once as exact matches; all four targets are inactive. This resolves the earlier open region-reference question for these rows.
- No rule seen blocks an active territory from using an inactive region; _validate_territories only checks that the region exists. The _validate_greater_territories source has not been read. No validation run.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
