# Personal Care Place Type Features Catalog

Status: WIP. This page records the structure of the `personal_care_place_type_features.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_place_type_features.csv` |
| SHA256 | `8A3431BF30A624961E736C335754F3C3E0BBA2F3B2C631D4B5F0ABFBEC33107A` |
| Size | 1104 bytes |
| Columns | 4 |
| Data rows | 26 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `place_type_id` |
| 2 | `feature_id` |
| 3 | `sort_order` |
| 4 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 26 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `place_type_id` | [Personal Care Place Types Catalog](PersonalCarePlaceTypesCatalog.html), [Recreation Activities Catalog](RecreationActivitiesCatalog.html) |
| `feature_id` | [Care Location Features Catalog](CareLocationFeaturesCatalog.html), [Care Service Locations Catalog](CareServiceLocationsCatalog.html), [Personal Care Features Catalog](PersonalCareFeaturesCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-046). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_place_type_features.csv review](workbench-data-review.html#personal-care-place-type-features-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_place_type_features.csv (working-copy SHA256 8A3431BF30A624961E736C335754F3C3E0BBA2F3B2C631D4B5F0ABFBEC33107A; 1104 bytes; 26 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: place_type_id, feature_id, sort_order, active. There is no source_reference column. All rows are active false.
- Links by feature: CAP_FOOD 7 (agent home, safe house, hotel, restaurant, office kitchen, cult mess hall, gas station); CAP_REST 4 (agent home, safe house, hotel, vehicle); CAP_RECREATION 12 (all 12 recreation places); CAP_ALCOHOL 3 (bar or lounge, restaurant, vacation resort).
- Closure: all 20 place types appear and every place_type_id exists in personal_care_place_types.csv; every feature_id exists in personal_care_features.csv. Six place types have two links, 14 have one. No row uses the deprecated CAP_SAFE_HOUSING; the safe house links to Food and Rest.
- Hotel, vehicle and safe house links match their place-type descriptions. The restaurant and vacation resort CAP_ALCOHOL links are not mentioned in their place-type descriptions; the feature cites a 2026-10-08 decision but lists no places, and this file has no source column, so their source is unconfirmed. Why the luxury cruise and hotel have no alcohol link is not shown.
- Sort order: the PLACE_HOTEL / CAP_FOOD row has sort 35 and sits after sort 50 in the file; all other values are multiples of 10 in file order, so it looks like a later insertion. Whether order matters is unchecked.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.
- Not checked: how a place offering a feature is placed in the world, and how UNSPECIFIED occupancy interacts with these links; personal_care_locations.csv (8 rows) may hold concrete places.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
