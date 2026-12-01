# Care Service Locations Catalog

Status: WIP. This page records the structure of the `care_service_locations.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\care_service_locations.csv` |
| SHA256 | `6497BE40B0F10CE5D276EA951ACF989F429DCE5FDDEA4DEF80E8EBF4C32D2C20` |
| Size | 431 bytes |
| Columns | 4 |
| Data rows | 8 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `care_service_id` |
| 2 | `feature_id` |
| 3 | `sort_order` |
| 4 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 8 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `care_service_id` | [Care Services Catalog](CareServicesCatalog.html), [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html) |
| `feature_id` | [Care Location Features Catalog](CareLocationFeaturesCatalog.html), [Personal Care Features Catalog](PersonalCareFeaturesCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-042). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [care_service_locations.csv review](workbench-data-review.html#care-service-locations-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/care_service_locations.csv (working-copy SHA256 6497BE40B0F10CE5D276EA951ACF989F429DCE5FDDEA4DEF80E8EBF4C32D2C20; 431 bytes; 8 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: care_service_id, feature_id, sort_order, active. There is no source_reference column. All rows are active false.
- Rows: CAP_BASIC_MEDICAL links REMED_MEDICAL_ATTENTION (10), REMED_INJURY_STABILIZATION (20), REMED_CHECKUP (60); CAP_ADVANCED_MEDICAL links REMED_MEDICAL_ATTENTION (30), REMED_RECOVERY (40), REMED_HOSPITALIZATION (50); CAP_THERAPY links REMED_THERAPY_PSYC (70) and REMED_THERAPY_PHYS (80).
- 7 of the 8 services in care_services.csv have rows and every service ID exists there. REMED_EMERGENCY_TRANSPORT has no row; it names CAP_ADVANCED_MEDICAL as destination_feature_id, so it appears to go to a location rather than be delivered at one (inferred from the two files; no document states it).
- REMED_MEDICAL_ATTENTION is offered at both basic and advanced features; how a player chooses or whether sort order sets priority is not shown. Recovery and hospitalization appear only under the advanced feature.
- Three distinct feature IDs appear and care_location_features.csv has 3 rows; whether it defines them is unchecked. The CAP_ prefix matches the draft capability IDs in capabilities.csv, but none of these IDs appears there; the namespace relationship is open.
- sort_order runs 10 to 80 as one global sequence; what it ranks is undefined.
- Format: unquoted, CRLF, lowercase false, matching care_services.csv.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
