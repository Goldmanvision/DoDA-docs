# Greater Territory Tag Links Catalog

Status: WIP. This page records the structure of the `greater_territory_tag_links.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\greater_territory_tag_links.csv` |
| SHA256 | `FDC35F6AB8543E24589BBED466CA3B2AAECF21DF0472100C6FDC3192ED3D35CF` |
| Size | 2695 bytes |
| Columns | 6 |
| Data rows | 27 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `link_id` |
| 2 | `greater_territory_id` |
| 3 | `tag_id` |
| 4 | `source_reference` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 27 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `greater_territory_id` | [Greater Territories Catalog](GreaterTerritoriesCatalog.html) |
| `tag_id` | [Greater Territory Tags Catalog](GreaterTerritoryTagsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-014). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Greater territory tag links: full review](workbench-data-review.html#greater-territory-tag-links-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/greater_territory_tag_links.csv; SHA256 FDC35F6AB8543E24589BBED466CA3B2AAECF21DF0472100C6FDC3192ED3D35CF; 2695 bytes; 27 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header matches TAG_LINK_COLUMNS exactly: link_id,greater_territory_id,tag_id,source_reference,sort_order,active.
- All 27 rows have raw active value false; sort order 10-270 in steps of 10; every row cites User decision 2026-10-08 (TERR-46).
- Links per greater territory: GT_UPSTATE_NEW_YORK 5 (forest, cold, rural, small_town, gothic); GT_NEW_YORK_CITY 3 (urban, temperate, industrial); GT_NEW_MEXICO 5 (desert, arid, small_town, military, cosmic); GT_SOUTH_CAROLINA 6 (forest, swamp, humid, industrial, government, hazardous); GT_MARYLAND 5 (urban, suburban, coastal, temperate, government); GT_THE_DREAMLANDS 3 (otherworldly, surreal, cosmic).
- All greater_territory_ids and tag_ids resolve to the six reviewed greater territories and 20 reviewed tags; no blank or duplicate link_ids (exact or case-insensitive); no repeated pairs; all 20 tags are linked at least once.
- By source reading the file satisfies the recorded link rules and every greater territory has at least one link, so the no-tags-yet warning would not fire; no validation run.
- Whole greater-territory, tag and link chain is inactive and draft; no validator enforces activation order, so activation remains a separate design decision.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
