# Evidence Type Instances Catalog

Status: WIP. This page records the structure of the `evidence_type_instances.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\evidence_type_instances.csv` |
| SHA256 | `C6E18C9A1E0B79AB7A873B546BA022C0E9615677C49DE59925D71C2FE5283650` |
| Size | 1950 bytes |
| Columns | 8 |
| Data rows | 12 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `evidence_instance_id` |
| 2 | `display_name` |
| 3 | `evidence_resource_id` |
| 4 | `base_value_min` |
| 5 | `base_value_max` |
| 6 | `description` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 12 |

## Reviewed findings

Status: source-supported review findings (record DR-027). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [evidence_type_instances.csv review](workbench-data-review.html#evidence-type-instances-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/evidence_type_instances.csv (working-copy SHA256 C6E18C9A1E0B79AB7A873B546BA022C0E9615677C49DE59925D71C2FE5283650; 1950 bytes; 12 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: evidence_instance_id, display_name, evidence_resource_id, base_value_min, base_value_max, description, sort_order, active.
- EVIDENCE_PAPER instances: EVI_HANDWRITTEN_NOTE 1, EVI_HANDWRITTEN_LETTER 5, EVI_TYPED_DOCUMENT 3, EVI_SIGNED_TYPED_DOCUMENT 6.
- EVIDENCE_PHOTOGRAPHIC instances: EVI_PHOTO_SUSPECT 5, EVI_PHOTO_VICTIM 10, EVI_PHOTO_CRIME 20, EVI_PHOTO_CRIME_SUSPECT 50, EVI_PHOTO_CRIME_VICTIM 30.
- EVIDENCE_DIGITAL instances: EVI_HARD_DRIVE_CONTRABAND 100, EVI_INTERNET_TRAFFIC_LOG 20, EVI_ILLEGAL_INTERNET_TRAFFIC_LOG 100.
- All 12 rows are active with sort orders 10 to 120. base_value_min equals base_value_max on every row. Descriptions call the value a starting definition in points per piece before collection modifiers.
- The evidence_resource_id values use the same EVIDENCE_* IDs as evidence_types in collection_models.csv. The file defining those resource IDs is not yet identified or checked.
- Coverage gap: no instances exist for EVIDENCE_AUDIO, EVIDENCE_VIDEO, EVIDENCE_PHYSICAL or EVIDENCE_CHEMICAL, although the bags and chemical kit models list them. Collection model multipliers (1, 3, 2) fit the before-collection-modifiers wording, but the code applying them was not checked.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
