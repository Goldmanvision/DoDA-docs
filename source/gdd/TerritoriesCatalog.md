# Territories Catalog

Status: WIP. This page records the structure of the `territories.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\territories.csv` |
| SHA256 | `43CB38CE560002C4FB9A3861C3ED4982AFE4DF69937149041ED75CCD7E7439D5` |
| Size | 1224 bytes |
| Columns | 12 |
| Data rows | 4 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `territory_id` |
| 2 | `display_name` |
| 3 | `locality` |
| 4 | `region` |
| 5 | `kind` |
| 6 | `hq_name` |
| 7 | `agents_allowed` |
| 8 | `population` |
| 9 | `source_reference` |
| 10 | `description` |
| 11 | `sort_order` |
| 12 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 4 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `territory_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-009). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Territories catalog: full review](workbench-data-review.html#territories-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/territories.csv; SHA256 43CB38CE560002C4FB9A3861C3ED4982AFE4DF69937149041ED75CCD7E7439D5; 1224 bytes; 4 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: territory_id,display_name,locality,region,kind,hq_name,agents_allowed,population,source_reference,description,sort_order,active.
- Rows (all active raw value false): TERR_EBON_FALLS (STARTING, GT_UPSTATE_NEW_YORK, TERR-22, sort 10); TERR_ROSEWELL (PLOT, GT_NEW_MEXICO, TERR-23, sort 20); TERR_UNKNOWN_KADDATH (PLAYER_ONLY, GT_THE_DREAMLANDS, agents_allowed false, TERR-23, sort 30); TERR_SRS_NUCLEAR_FACILITY (PLOT, GT_SOUTH_CAROLINA, agents_allowed true, CAP-02, sort 40). Population is blank in all four.
- Capstone territory: TERR_SRS_NUCLEAR_FACILITY is inactive. Its description says the deployment qualification is undecided and the site name is fictional. By the validator rule recorded earlier, the inactive capstone mission avoids the active-territory check; activating it would need an active territory and a map. Source reading only; no validation run.
- Open questions: the capstone mission is player-only while its territory allows agents (different fields; not recorded as a conflict); the deployment qualification is undecided.
- Not verified: whether region values such as GT_SOUTH_CAROLINA must resolve in greater_territories.csv, and whether any validator enforces it.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
