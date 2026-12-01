# Personal Care Features Catalog

Status: WIP. This page records the structure of the `personal_care_features.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_features.csv` |
| SHA256 | `FE4762DA2E5EC1EE7CA39E54A1D42410B310893230DF534C893FE4EE54983CDF` |
| Size | 1008 bytes |
| Columns | 6 |
| Data rows | 5 |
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
| `false` | 5 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `feature_id` | [Care Location Features Catalog](CareLocationFeaturesCatalog.html), [Care Service Locations Catalog](CareServiceLocationsCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-044). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_features.csv review](workbench-data-review.html#personal-care-features-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_features.csv (working-copy SHA256 FE4762DA2E5EC1EE7CA39E54A1D42410B310893230DF534C893FE4EE54983CDF; 1008 bytes; 5 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: feature_id, display_name, description, source_reference, sort_order, active. All rows are active false.
- Rows: CAP_FOOD (Food Access; FacilityCapsCat!A2; sort 10), CAP_REST (Rest Facility; FacilityCapsCat!A3; 20), CAP_SAFE_HOUSING (Safe Housing; FacilityCapsCat!A11; 30), CAP_RECREATION (Recreation; RemedyCat!A11, A14 FUN_CAPABLE plus user decision 2026-10-07 PCARE-06; 40), CAP_ALCOHOL (Alcohol Service; user decision 2026-10-08 on alcohol and sobriety, no workbook cell; 50).
- CAP_SAFE_HOUSING is marked deprecated 2026-10-07 (PCARE-04), replaced by place type PLACE_SAFE_HOUSE (Rest and Food); kept for ID history, do not activate. Whether any other file still references it is unchecked.
- Decision-backed rows (CAP_RECREATION PCARE-06; CAP_ALCOHOL) are recorded as source-stated; the decision register was not seen. Both are still inactive, so activation criteria are undefined.
- CAP_ALCOHOL description: agents and analysts can drink only while off duty and not on vacation; relation to the unreviewed sobriety files is unchecked. CAP_RECREATION cites the FUN_CAPABLE workbook flag; relation to recreation_activities.csv (52 rows) is unchecked.
- This file and care_location_features.csv share a schema and the CAP_ prefix; together they hold eight distinct feature IDs with no overlap. Whether they are one namespace in code is open.
- FacilityCapsCat cells cited across both feature files are A2 to A6 and A11; A7 to A10 are not cited in any reviewed file, and whether the four draft capabilities in capabilities.csv come from them is unchecked.
- Format: quoted only where fields contain commas, CRLF, lowercase false, matching the care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
