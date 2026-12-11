# Input Actions Catalog

Status: WIP. This page records the structure of the `input_actions.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\input_actions.csv` |
| SHA256 | `1AB71B51A79F07F5D28BCE9454701F112F9A322CFA585BEAEC72B6B5DE429D41` |
| Size | 1673 bytes |
| Columns | 8 |
| Data rows | 9 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `action_id` |
| 2 | `display_name` |
| 3 | `context` |
| 4 | `required` |
| 5 | `source_reference` |
| 6 | `description` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 9 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `action_id` | [Input Bindings Catalog](InputBindingsCatalog.html), [Personal Care Actions Catalog](PersonalCareActionsCatalog.html), [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) |

## Design status

Approved design for this catalog is not yet documented in the GDD. This page has no reviewed findings and records file structure only. Input design is documented in [Input Bindings](InputBindings.html).

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
