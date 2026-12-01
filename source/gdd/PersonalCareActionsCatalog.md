# Personal Care Actions Catalog

Status: WIP. This page records the structure of the `personal_care_actions.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personal_care_actions.csv` |
| SHA256 | `E688FA6BBA951713739719F5AC713C48E80670CD755D1E1B827CCF8CAE22902D` |
| Size | 1269 bytes |
| Columns | 10 |
| Data rows | 4 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `action_id` |
| 2 | `display_name` |
| 3 | `initiation` |
| 4 | `off_duty_required` |
| 5 | `follow_up_action_id` |
| 6 | `workbook_status` |
| 7 | `source_reference` |
| 8 | `description` |
| 9 | `sort_order` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 4 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `action_id` | [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html), [Personal Care Locations Catalog](PersonalCareLocationsCatalog.html), [Personal Care Trainings Catalog](PersonalCareTrainingsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-048). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personal_care_actions.csv review](workbench-data-review.html#personal-care-actions-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personal_care_actions.csv (working-copy SHA256 E688FA6BBA951713739719F5AC713C48E80670CD755D1E1B827CCF8CAE22902D; 1269 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: action_id, display_name, initiation, off_duty_required, follow_up_action_id, workbook_status, source_reference, description, sort_order, active. All rows are active false; sort 10 to 40.
- Rows: REMED_OFF_DUTY (Scheduled Off Duty Time; PLAYER_SCHEDULED; follow-up REMED_EATING; NATIVE_PLANNED; RemedyCat!A11), REMED_EATING (AGENT_INITIATED; follow-up REMED_OFF_DUTY; DOCUMENTED; A12), REMED_RESTING (AGENT_INITIATED; follow-up REMED_OFF_DUTY; DOCUMENTED; A13), REMED_DECOMPRESSION (AGENT_INITIATED; follow-up REMED_RESTING; DEFERRED; A14). off_duty_required is true on all four.
- Closure: these four rows define every action_id used in personal_care_locations.csv and each has at least one feature link there. All follow-up targets exist in this file.
- Follow-up loop: REMED_OFF_DUTY leads to REMED_EATING, which leads back to REMED_OFF_DUTY; resting and decompression feed the same loop. The care services had no such cycle. Whether it is a deliberate return to off duty or needs a guard is unresolved; code not checked.
- off_duty_required is true even on REMED_OFF_DUTY itself; it may only mean the action happens off duty.
- Cost is stated only in descriptions (free per PCARE-09; workbook policies COST_PAID_LEAVE and COST_CONTRACTOR_SERVICE not used); there is no cost column. How this relates to COSTED paid-leave recovery in care_services.csv is open.
- The eating description says the workbook duration cell is malformed (2 days 12:00:00) and is not imported; there is no duration column, so action durations are undefined.
- REMED_DECOMPRESSION is DEFERRED (optional later refinement) yet has three feature links in personal_care_locations.csv; intent unclear while both are inactive.
- RemedyCat A11 and A14 match the cells cited for CAP_RECREATION. Across care_services.csv and this file RemedyCat A3 and A5 to A15 are cited; A4 is not cited in any reviewed file.
- No alcohol action exists here; the sobriety files were not read. Decompression may relate to the condition files (a guess). The PCARE-09 entry was not seen.
- Format: quoted only where fields contain commas, CRLF, lowercase booleans, matching the other personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
