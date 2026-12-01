# Personal Care Place Types Catalog

Status: WIP. This page records the structure of the `personal_care_place_types.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_place_types.csv` |
| SHA256 | `DE8E27E5A6C6D28E935366262717F62EB423FD8DCD6081B0F68C206AB456F2F3` |
| Size | 3331 bytes |
| Columns | 10 |
| Data rows | 20 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `place_type_id` |
| 2 | `display_name` |
| 3 | `serves_as_home` |
| 4 | `agent_owned` |
| 5 | `occupancy_rule` |
| 6 | `source_reference` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |
| 10 | `cafe_possible` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 20 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `place_type_id` | [Personal Care Place Type Features Catalog](PersonalCarePlaceTypeFeaturesCatalog.html), [Recreation Activities Catalog](RecreationActivitiesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-045). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_place_types.csv review](workbench-data-review.html#personal-care-place-types-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_place_types.csv (working-copy SHA256 DE8E27E5A6C6D28E935366262717F62EB423FD8DCD6081B0F68C206AB456F2F3; 3331 bytes; 20 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: place_type_id, display_name, serves_as_home, agent_owned, occupancy_rule, source_reference, description, sort_order, active, cafe_possible. All rows are active false; sort_order runs 10 to 200.
- Homes (2, PCARE-03; safe house also PCARE-04): PLACE_AGENT_HOME (serves_as_home true, agent_owned true, UNSPECIFIED) and PLACE_SAFE_HOUSE (FBI Safe House; serves_as_home true, agent_owned false, BEDS; description says agents can rest and eat there, confirmed).
- Rest and food (6, PCARE-03): PLACE_HOTEL (rest and food), PLACE_VEHICLE (rest; workbook MOTOR_VEHICLE accommodation, no cell cited), PLACE_RESTAURANT, PLACE_OFFICE_KITCHEN, PLACE_CULT_MESS_HALL, PLACE_GAS_STATION (food).
- Recreation (12, PCARE-06, cafe_possible true): movie theater, shopping mall, video arcade, amusement park, vacation resort, luxury cruise, national park, video rental store, bookstore, bowling alley, gym, bar or lounge. Descriptions say randomized throughout operational territory; relation to the territory-grant question in congressional_support_levels.csv is unchecked.
- All source_reference cells cite user decisions dated 2026-10-07; the decision register was not seen, so they are recorded as source-stated.
- occupancy_rule is BEDS on one row and UNSPECIFIED on 19; allowed values are not listed here. cafe_possible is true for exactly the 12 recreation places and its meaning is not defined here; personal_care_features.csv has no cafe feature.
- Which features each place offers is not in this file; the links are expected in personal_care_place_type_features.csv (26 rows, unchecked). A bar or lounge link to CAP_ALCOHOL is a guess.
- Format: quoted only where fields contain commas, CRLF, lowercase booleans, matching the other personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
