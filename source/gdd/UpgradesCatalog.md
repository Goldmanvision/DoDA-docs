# Upgrades Catalog

Status: WIP. This page records the structure of the `upgrades.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\upgrades.csv` |
| SHA256 | `57E851A6E930A7752AF6486164013798A6B9638AE1C7C515168D4FECEAE8DC89` |
| Size | 81 bytes |
| Columns | 7 |
| Data rows | 0 (header only) |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `upgrade_id` |
| 2 | `display_name` |
| 3 | `track_id` |
| 4 | `source_reference` |
| 5 | `description` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

The `active` column exists but there are no data rows to count.

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `upgrade_id` | [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html) |
| `track_id` | [Department Tracks Catalog](DepartmentTracksCatalog.html), [Facilities Catalog](FacilitiesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-006). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Upgrades catalog: full review](workbench-data-review.html#upgrades-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/upgrades.csv; SHA256 57E851A6E930A7752AF6486164013798A6B9638AE1C7C515168D4FECEAE8DC89. Header: upgrade_id,display_name,track_id,source_reference,description,sort_order,active. Zero data rows.
- No upgrade definitions exist, so no Tier 6 requirement can reference an upgrade. REQUIRED_UPGRADE_REFERENCES remains expected in the final-gate missing list.
- The track_id reference rule could not be exercised with an empty file.
- Open design question: whether Tier 6 should require an upgrade, and which one. Not decided.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
