# Plot Items Catalog

Status: WIP. This page records the structure of the `plot_items.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\plot_items.csv` |
| SHA256 | `D425E753F2E6EE99EA0AA8E2DE7C27B10C41EF83B49D01E28EE718BBBAD9B5F5` |
| Size | 289 bytes |
| Columns | 6 |
| Data rows | 1 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `plot_item_id` |
| 2 | `display_name` |
| 3 | `source_reference` |
| 4 | `description` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 1 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `plot_item_id` | [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-008). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Plot items catalog: full review](workbench-data-review.html#plot-items-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/plot_items.csv; SHA256 D425E753F2E6EE99EA0AA8E2DE7C27B10C41EF83B49D01E28EE718BBBAD9B5F5; one data row; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Row: PLOT_ITEM_NECRONOMICON (Necronomicon), sort_order 10, active false, source reference "User decision 2026-10-08 (PLOT-01)".
- Full description (133 characters): the book itself; not a gate requirement; collection and processing are milestones so losing or consuming the item cannot lock Tier 6. This is a documented user decision, not Unity documentation.
- Validator evidence (doda_progression_identity_rules.py, SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64): ITEMS_FILE is plot_items.csv (line 17), loaded via _definitions with the item columns (lines 23, 114-115); plot_item_id maps to requirement type PLOT_ITEM_HELD (lines 28-32, 119).
- Readiness rule (lines 164-169): active final requirements need at least one UPGRADE_ACQUIRED and at least one MILESTONE_COMPLETED or PLOT_ITEM_HELD; flags are REQUIRED_UPGRADE_REFERENCES and REQUIRED_PLOT_MILESTONE_OR_ITEM_REFERENCES. With zero upgrade rows, the upgrade rule cannot currently be satisfied.
- Not verified: how requirement rows that reference inactive items are handled (loop at lines 122-163 not captured). No validation run.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
