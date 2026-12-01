# Map Formats Catalog

Status: WIP. This page records the structure of the `map_formats.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\map_formats.csv` |
| SHA256 | `1D5A5F1A59114F759A573924BE80EC1A3D330A5594D51A50072EDCB53A0CABAB` |
| Size | 835 bytes |
| Columns | 7 |
| Data rows | 6 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `format_id` |
| 2 | `display_name` |
| 3 | `role` |
| 4 | `source_reference` |
| 5 | `description` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 6 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `format_id` | [Maps Catalog](MapsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-011). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Map formats catalog: full review](workbench-data-review.html#map-formats-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/map_formats.csv; SHA256 1D5A5F1A59114F759A573924BE80EC1A3D330A5594D51A50072EDCB53A0CABAB; 835 bytes; 6 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: format_id,display_name,role,source_reference,description,sort_order,active.
- Rows (all active raw value false): FMT_BRIEFING_ROOM, FMT_COMPUTER_LAB, FMT_STEALTH, FMT_ASSAULT (role MISSION, TERR-03, sort 10-40; the first three have one objective each, FMT_ASSAULT needs an objective to end the level); FMT_OUTDOOR_HUB (role HUB, TERR-04, sort 50, planned outdoor level with exits to other maps); FMT_PRIVATE_JET (role TRANSIT, TERR-15, sort 60, planned static FBI jet map with a moving skybox, plot device).
- Each of the four format IDs used by maps.csv exists exactly once in format_id as an exact match; all four targets are inactive, consistent with all maps being inactive.
- No format exists for the capstone Serena River site; whether one is needed is a design question.
- Not verified: whether any validator treats an inactive format as an error for an active map; the map validator source has not been read. No validation run.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
