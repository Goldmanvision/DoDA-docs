# Input Bindings Catalog

Status: WIP. This page records the structure of the `input_bindings.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\input_bindings.csv` |
| SHA256 | `8F318BA23BDE2D7AD3260C82F7C4306B072DA40F4F41338657B3A255A18184A1` |
| Size | 1297 bytes |
| Columns | 11 |
| Data rows | 9 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `binding_id` |
| 2 | `action_id` |
| 3 | `key` |
| 4 | `trigger_type` |
| 5 | `tap_ms` |
| 6 | `hold_ms` |
| 7 | `double_tap_ms` |
| 8 | `source_reference` |
| 9 | `description` |
| 10 | `sort_order` |
| 11 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 2 |
| `true` | 7 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `action_id` | [Input Actions Catalog](InputActionsCatalog.html), [Personal Care Actions Catalog](PersonalCareActionsCatalog.html), [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) |

## Design status

Approved design for this catalog is not yet documented in the GDD. This page has no reviewed findings and records file structure only. Input design is documented in [Input Bindings](InputBindings.html).

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
