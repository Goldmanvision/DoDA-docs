# Maps Catalog

Status: WIP. This page records the structure of the `maps.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\maps.csv` |
| SHA256 | `6A09513784E25701C6698F4A5CE2F4EB2AD31C499B5080EAE807472D9CCEFFB4` |
| Size | 670 bytes |
| Columns | 9 |
| Data rows | 4 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `map_id` |
| 2 | `format_id` |
| 3 | `display_name` |
| 4 | `has_objective` |
| 5 | `agent_deployable` |
| 6 | `source_reference` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 4 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `map_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html) |
| `format_id` | [Map Formats Catalog](MapFormatsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-010). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Maps catalog: full review](workbench-data-review.html#maps-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/maps.csv; SHA256 6A09513784E25701C6698F4A5CE2F4EB2AD31C499B5080EAE807472D9CCEFFB4; 670 bytes; 4 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: map_id,format_id,display_name,has_objective,agent_deployable,source_reference,description,sort_order,active.
- Rows (all active raw value false; source reference User decision 2026-10-08 (TERR-03)): MAP01 FMT_BRIEFING_ROOM (objective true, sort 10); MAP02 FMT_COMPUTER_LAB (objective true, sort 20); MAP03 FMT_STEALTH (objective true, sort 30); MAP04 FMT_ASSAULT (objective false, sort 40; description says it has no objective yet so the level cannot end). All four have agent_deployable true; the MAP01-MAP03 descriptions say to change agent_deployable if the map is player-only.
- No row mentions the capstone territory, the Serena River site or the capstone mission, and the file has no territory or mission column. No map is designed for the capstone; the capstone mission map remains blank.
- Not verified: whether the FMT_ format IDs resolve in map_formats.csv or whether any validator requires it; any rule governing agent_deployable for a player-only mission. No validation run.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
