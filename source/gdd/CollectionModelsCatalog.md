# Collection Models Catalog

Status: WIP. This page records the structure of the `collection_models.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\collection_models.csv` |
| SHA256 | `8976A44A7841C252B5E1703E511A2A23F61E42065BE6245085E968F1FF183A2F` |
| Size | 701 bytes |
| Columns | 11 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `model_id` |
| 2 | `display_name` |
| 3 | `collection_kind` |
| 4 | `collection_type_id` |
| 5 | `brand` |
| 6 | `model_name` |
| 7 | `evidence_types` |
| 8 | `evidence_value_multiplier` |
| 9 | `description` |
| 10 | `sort_order` |
| 11 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `model_id` | [Equipment Models Catalog](EquipmentModelsCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-025). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [collection_models.csv review](workbench-data-review.html#collection-models-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/collection_models.csv (working-copy SHA256 8976A44A7841C252B5E1703E511A2A23F61E42065BE6245085E968F1FF183A2F; 701 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: model_id, display_name, collection_kind, collection_type_id, brand, model_name, evidence_types, evidence_value_multiplier, description, sort_order, active.
- Rows: COLL_BAGS_DEFAULT (RECEPTACLE, EVIDENCE_BAGS, evidence EVIDENCE_PAPER;EVIDENCE_DIGITAL;EVIDENCE_AUDIO;EVIDENCE_VIDEO;EVIDENCE_PHYSICAL, multiplier 1, sort 10); COLL_CHEMICAL_KIT_INITIAL (RECEPTACLE, CHEMICAL_COLLECTION_KIT, EVIDENCE_CHEMICAL, multiplier 3, sort 20); COLL_FILM_CAMERA_INITIAL (DEVICE, FILM_CAMERA, EVIDENCE_PHOTOGRAPHIC, multiplier 2, sort 30). All rows are active=false with brand and model_name blank.
- The two RECEPTACLE rows use type IDs matching collection_receptacles.csv. Photographic evidence is collected by a DEVICE model, and PRE_INVESTIGATE_RECEPTACLE only requires a receptacle per assigned agent; no prerequisite row covers devices.
- Bags collect EVIDENCE_PHYSICAL but no task template targets physical evidence processing (templates cover paper, photographic, digital, audio, video, chemical). The bags description says evidence selections await authoring although the evidence list is filled in; the other two rows are marked provisional with brand and version unspecified.
- Not checked: the EVIDENCE_* IDs against evidence_type_instances.csv; FILM_CAMERA against collection_device_types.csv; what the multipliers affect.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
