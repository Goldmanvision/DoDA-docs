# Greater Territory Tags Catalog

Status: WIP. This page records the structure of the `greater_territory_tags.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\greater_territory_tags.csv` |
| SHA256 | `BFAE10EDF3B678A8300E0678D181000F0508608F2939F0F9AA327063FBA68C7F` |
| Size | 2466 bytes |
| Columns | 7 |
| Data rows | 20 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `tag_id` |
| 2 | `category` |
| 3 | `display_name` |
| 4 | `source_reference` |
| 5 | `description` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 20 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `tag_id` | [Greater Territory Tag Links Catalog](GreaterTerritoryTagLinksCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-013). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Greater territory tags catalog: full review](workbench-data-review.html#greater-territory-tags-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/greater_territory_tags.csv; SHA256 BFAE10EDF3B678A8300E0678D181000F0508608F2939F0F9AA327063FBA68C7F; 2466 bytes; 20 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header matches TAG_COLUMNS exactly: tag_id,category,display_name,source_reference,description,sort_order,active.
- All 20 rows have raw active value false. Categories: TERRAIN 4, CLIMATE 4, SETTLEMENT 4, INSTITUTION 3, THEME 5; all within TAG_CATEGORIES.
- Tag IDs (sort order 10-200, step 10): forest, desert, swamp, coastal, cold, arid, humid, temperate, urban, suburban, small_town, rural, industrial, military, government, gothic, cosmic, hazardous, surreal, otherworldly.
- All tag_ids pass the lowercase pattern; no duplicate tag_ids; no duplicate display_names (case-insensitive); no blank display_names. By source reading all rows satisfy the recorded tag rules; no validation run.
- Every row cites User decision 2026-10-08 (TERR-46) and is described as a draft tag whose generator mapping is not defined yet. How tags affect generation is an open design item.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
