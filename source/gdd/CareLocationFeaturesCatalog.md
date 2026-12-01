# Care Location Features Catalog

Status: WIP. This page records the structure of the `care_location_features.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\care_location_features.csv` |
| SHA256 | `ABAE533E9F234040DBE11DC23D973738EFA06B97A65899C8A6153D22D8EAFB25` |
| Size | 555 bytes |
| Columns | 6 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `feature_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `source_reference` |
| 5 | `sort_order` |
| 6 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `feature_id` | [Care Service Locations Catalog](CareServiceLocationsCatalog.html), [Personal Care Features Catalog](PersonalCareFeaturesCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-043). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [care_location_features.csv review](workbench-data-review.html#care-location-features-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/care_location_features.csv (working-copy SHA256 ABAE533E9F234040DBE11DC23D973738EFA06B97A65899C8A6153D22D8EAFB25; 555 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: feature_id, display_name, description, source_reference, sort_order, active. All rows are active false.
- Rows: CAP_BASIC_MEDICAL (Basic Medical Care; FacilityCapsCat!A4; sort 10), CAP_ADVANCED_MEDICAL (Advanced Medical Care; FacilityCapsCat!A5; sort 20), CAP_THERAPY (Therapy Services; FacilityCapsCat!A6; sort 30). All cite doda_01_department_progression_v107.xlsx.
- These three rows define every feature ID used in care_service_locations.csv and the CAP_ADVANCED_MEDICAL destination on REMED_EMERGENCY_TRANSPORT; every feature is used and none is undefined.
- Care services cite doda_05_remediation_and_care_v107.xlsx RemedyCat while these features cite doda_01_department_progression_v107.xlsx FacilityCapsCat. Neither workbook was seen; whether other FacilityCapsCat cells were omitted deliberately is unknown.
- The CAP_ prefix is shared with the draft capability IDs in capabilities.csv, but those are different IDs in a different file; whether the catalogs share a namespace or both draw on FacilityCapsCat is unchecked.
- None of these features appears in facilities.csv or facility_capabilities.csv; where a place offering them lives in the HQ is not yet visible. The personal care files may be the connection (a guess).
- Format: unquoted, CRLF, lowercase false, matching the other care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
