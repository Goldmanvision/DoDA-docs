# Collection Device Types Catalog

Status: WIP. This page records the structure of the `collection_device_types.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\collection_device_types.csv` |
| SHA256 | `2C2702DC034FDED42BD070B09CAFD8023FAEA10AE0E3E2C533BDA381F5F3A30E` |
| Size | 151 bytes |
| Columns | 5 |
| Data rows | 1 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `device_type_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `sort_order` |
| 5 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 1 |

## Reviewed findings

Status: source-supported review findings (record DR-026). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [collection_device_types.csv review](workbench-data-review.html#collection-device-types-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/collection_device_types.csv (working-copy SHA256 2C2702DC034FDED42BD070B09CAFD8023FAEA10AE0E3E2C533BDA381F5F3A30E; 151 bytes; 1 data row; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: device_type_id, display_name, description, sort_order, active.
- Row: FILM_CAMERA (Film Camera, sort 10, active true), described as a photographic evidence collection device that is not a receptacle.
- The FILM_CAMERA type used by COLL_FILM_CAMERA_INITIAL in collection_models.csv is defined here and active. Because it is not a receptacle, PRE_INVESTIGATE_RECEPTACLE does not cover photographic collection; whether a device prerequisite is needed is a design question and remains open.
- All three collection files are now reviewed: the receptacle and device types are active while the three collection model rows are inactive.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
