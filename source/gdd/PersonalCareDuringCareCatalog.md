# Personal Care During Care Catalog

Status: WIP. This page records the structure of the `personal_care_during_care.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_during_care.csv` |
| SHA256 | `D040B56F24E67864EBC01549255D0BD444DC1B6880195AE5DDB7716A2FCAFE37` |
| Size | 122 bytes |
| Columns | 4 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `care_service_id` |
| 2 | `action_id` |
| 3 | `sort_order` |
| 4 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 2 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `care_service_id` | [Care Service Locations Catalog](CareServiceLocationsCatalog.html), [Care Services Catalog](CareServicesCatalog.html) |
| `action_id` | [Personal Care Actions Catalog](PersonalCareActionsCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-049). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_during_care.csv review](workbench-data-review.html#personal-care-during-care-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_during_care.csv (working-copy SHA256 D040B56F24E67864EBC01549255D0BD444DC1B6880195AE5DDB7716A2FCAFE37; 122 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: care_service_id, action_id, sort_order, active. There is no description or source_reference column. Both rows are active false.
- Rows: REMED_RECOVERY with REMED_RESTING (sort 10) and REMED_RECOVERY with REMED_EATING (sort 20).
- Bridge between catalogs: REMED_RECOVERY exists in care_services.csv and REMED_RESTING and REMED_EATING exist in personal_care_actions.csv, so every reference resolves. Earlier, none of the action IDs were found in care_services.csv; this file is the link between the two catalogs.
- The meaning of during care is not defined in the file; reading it as actions associated with a service while it runs is an interpretation.
- Only REMED_RECOVERY has rows; the other seven services have none (including hospitalization), and REMED_OFF_DUTY and REMED_DECOMPRESSION are not linked. Whether that is deliberate is not shown.
- The recovery description defers its relationship to ordinary rest; this file ties recovery to resting and eating but does not settle that question. Whether a recovering agent counts as off duty (resting and eating require off duty) is not shown.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
