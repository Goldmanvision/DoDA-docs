# Care Services Catalog

Status: WIP. This page records the structure of the `care_services.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\care_services.csv` |
| SHA256 | `E41724D03DFA0A93AD84DB70710DC2ACF1140A81A5C6DFB3D0D227B217152FB7` |
| Size | 2457 bytes |
| Columns | 13 |
| Data rows | 8 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `care_service_id` |
| 2 | `display_name` |
| 3 | `care_category` |
| 4 | `recipient_assignment` |
| 5 | `provider_mode` |
| 6 | `cost_policy` |
| 7 | `duration_minutes` |
| 8 | `follow_up_care_service_id` |
| 9 | `destination_feature_id` |
| 10 | `source_reference` |
| 11 | `description` |
| 12 | `sort_order` |
| 13 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 8 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `care_service_id` | [Care Service Locations Catalog](CareServiceLocationsCatalog.html), [Personal Care During Care Catalog](PersonalCareDuringCareCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-041). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [care_services.csv review](workbench-data-review.html#care-services-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/care_services.csv (working-copy SHA256 E41724D03DFA0A93AD84DB70710DC2ACF1140A81A5C6DFB3D0D227B217152FB7; 2457 bytes; 8 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: care_service_id, display_name, care_category, recipient_assignment, provider_mode, cost_policy, duration_minutes, follow_up_care_service_id, destination_feature_id, source_reference, description, sort_order, active.
- Rows (all active false, sort 10 to 80, duration_minutes blank on every row): REMED_EMERGENCY_TRANSPORT, REMED_HOSPITALIZATION, REMED_INJURY_STABILIZATION (EMERGENCY_MEDICAL; AUTOMATIC/AUTOMATIC; FREE); REMED_MEDICAL_ATTENTION (MEDICAL; PLAYER_ASSIGNED; AUTOMATIC_OR_AGENT_SKILL; COSTED), REMED_CHECKUP (MEDICAL; PLAYER_ASSIGNED; AUTOMATIC; COSTED), REMED_RECOVERY (MEDICAL; PLAYER_ASSIGNED; NONE; COSTED); REMED_THERAPY_PSYC and REMED_THERAPY_PHYS (THERAPY; PLAYER_ASSIGNED; AUTOMATIC; COSTED).
- Follow-up links: EMERGENCY_TRANSPORT to MEDICAL_ATTENTION; HOSPITALIZATION to RECOVERY; MEDICAL_ATTENTION to RECOVERY; CHECKUP to MEDICAL_ATTENTION. Both targets exist in this file and no cycle was seen. INJURY_STABILIZATION, RECOVERY and both therapies have no follow-up.
- Provenance: each row cites doda_05_remediation_and_care_v107.xlsx RemedyCat cells A3, A6, A7, A5, A15, A8, A9, A10. The workbook was not seen, so whether other cells were omitted deliberately is unknown.
- Only REMED_EMERGENCY_TRANSPORT has a destination_feature_id (CAP_ADVANCED_MEDICAL). That ID is not a capabilities.csv row; whether it belongs to care_location_features.csv is unchecked. Its description mentions hospital-owned transport with finite concurrent units but no capacity value exists in this file; any link to the draft CAP_EMERGENCY_TRANSPORT capability is a guess.
- Five COSTED rows have no amounts here; REMED_RECOVERY cites a workbook paid-leave cost policy. Source of amounts and pay rules is unresolved.
- Deferred per descriptions: exact effects (hospitalization, medical attention), field route (injury stabilization), undercover assessment route (check-up), recovery versus ordinary rest, and the retrieval follow-up outside this catalog. Descriptions cite CARE-03, CARE-04 and CARE-09; those entries were not seen and are not treated as decisions.
- No allowed-value list exists in this file for care_category, recipient_assignment, provider_mode or cost_policy.
- Format: fields quoted only where they contain commas, CRLF endings, lowercase false; differs from the TRUE casing of the staffing files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
