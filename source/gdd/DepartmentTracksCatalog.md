# Department Tracks Catalog

Status: WIP. This page records the structure of the `department_tracks.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\department_tracks.csv` |
| SHA256 | `19D3E67C58C6A7CCF21EB77DB057333BB380D9C260779636580F8BF06C5B0E73` |
| Size | 899 bytes |
| Columns | 5 |
| Data rows | 6 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `track_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `sort_order` |
| 5 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `TRUE` | 6 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `track_id` | [Facilities Catalog](FacilitiesCatalog.html), [Upgrades Catalog](UpgradesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-007). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Department tracks catalog: full review](workbench-data-review.html#department-tracks-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/department_tracks.csv; SHA256 19D3E67C58C6A7CCF21EB77DB057333BB380D9C260779636580F8BF06C5B0E73. Header: track_id,display_name,description,sort_order,active. Six data rows, all reviewed.
- Tracks (sort order): EVIDENCE_HANDLING 1, FIELD_OPERATIONS 2, INTELLIGENCE 3, PUBLIC_COMMUNICATION 4, INTERNAL_AFFAIRS 5, TECHNICAL_INFRASTRUCTURE 6. All six have raw active value TRUE.
- Correction: the capture script reported 0 active rows because its comparison was case-sensitive against lowercase true. The raw values are uppercase TRUE, so that count is a script artifact. The same flaw affected the upgrades.csv active count, which had no rows.
- Not verified: whether the progression validator treats TRUE the same as true. Future captures must compare active values case-insensitively and report raw values.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
