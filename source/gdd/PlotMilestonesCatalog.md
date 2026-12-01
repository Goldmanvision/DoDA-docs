# Plot Milestones Catalog

Status: WIP. This page records the structure of the `plot_milestones.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\plot_milestones.csv` |
| SHA256 | `8E3801E41E12DB5CA2630BED8A45DBE3351ACBCA5636E8DE3F06B46F5729DB94` |
| Size | 443 bytes |
| Columns | 6 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `milestone_id` |
| 2 | `display_name` |
| 3 | `source_reference` |
| 4 | `description` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 2 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `milestone_id` | [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-005). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Plot milestone catalog: full review](workbench-data-review.html#plot-milestone-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/plot_milestones.csv; SHA256 8E3801E41E12DB5CA2630BED8A45DBE3351ACBCA5636E8DE3F06B46F5729DB94. Both data rows and all columns reviewed.
- PLOT_NECRONOMICON_COLLECTED: Necronomicon Collected; sort order 10; inactive. Description says the collection record is permanent even if the item is lost or consumed.
- PLOT_NECRONOMICON_PROCESSED: Necronomicon Forensically Processed; sort order 20; inactive. Description refers to forensic processing of the collected item.
- Both rows cite User decision 2026-10-08 (PLOT-01). Both inactive Tier 6 requirement rows point to milestones, not held-item IDs.
- The CSV has no prerequisite field. Descriptions and sort order do not verify processing order, milestone persistence, or runtime enforcement.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
