# Personal Care Locations Catalog

Status: WIP. This page records the structure of the `personal_care_locations.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_locations.csv` |
| SHA256 | `894FB628280DE00F97EC7910803EDBD4F03CD13960090F5DC104EE6D4472FC50` |
| Size | 337 bytes |
| Columns | 4 |
| Data rows | 8 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `action_id` |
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
| `action_id` | [Personal Care Actions Catalog](PersonalCareActionsCatalog.html), [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html), [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) |
| `feature_id` | [Care Location Features Catalog](CareLocationFeaturesCatalog.html), [Care Service Locations Catalog](CareServiceLocationsCatalog.html), [Personal Care Features Catalog](PersonalCareFeaturesCatalog.html), [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-047). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_locations.csv review](workbench-data-review.html#personal-care-locations-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_locations.csv (working-copy SHA256 894FB628280DE00F97EC7910803EDBD4F03CD13960090F5DC104EE6D4472FC50; 337 bytes; 8 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: action_id, feature_id, sort_order, active. There is no source_reference column. All rows are active false.
- Correction: this file links personal care actions to features (the action-side counterpart of care_service_locations.csv); it does not hold concrete places or link place types. The earlier note that it may hold concrete places was a wrong guess.
- Rows: REMED_OFF_DUTY with CAP_REST (10), CAP_FOOD (20), CAP_RECREATION (90); REMED_EATING with CAP_FOOD (40); REMED_RESTING with CAP_REST (50); REMED_DECOMPRESSION with CAP_REST (70), CAP_FOOD (80), CAP_RECREATION (100).
- All three features used exist in personal_care_features.csv. CAP_ALCOHOL and the deprecated CAP_SAFE_HOUSING are used by no action.
- Four distinct action IDs appear and personal_care_actions.csv has 4 rows; whether it defines them is unchecked. None of the four IDs is in care_services.csv, so the REMED_ prefix is shared across two separate catalogs.
- The CAP_ALCOHOL description limits drinking to off duty, but REMED_OFF_DUTY has no alcohol link here; how the alcohol rule is applied is unresolved and the sobriety files were not read.
- sort_order values 10, 20, 40, 50, 70, 80, 90, 100 leave 30 and 60 unused; whether rows were removed is not shown.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
