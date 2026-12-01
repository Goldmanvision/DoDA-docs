# Territory Settings Catalog

Status: WIP. This page records the structure of the `territory_settings.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\territory_settings.csv` |
| SHA256 | `EE6CBC33490E93A5CD4E7E8C3B9151A5FC9096CC5A9FF8290985809105246C79` |
| Size | 2883 bytes |
| Columns | 8 |
| Data rows | 14 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `setting_id` |
| 2 | `display_name` |
| 3 | `value` |
| 4 | `unit` |
| 5 | `source_reference` |
| 6 | `description` |
| 7 | `sort_order` |
| 8 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 11 |
| `true` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `setting_id` | [Sobriety Settings Catalog](SobrietySettingsCatalog.html), [Time Settings Catalog](TimeSettingsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-015). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [Territory settings catalog: full review](workbench-data-review.html#territory-settings-catalog-full-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/territory_settings.csv; SHA256 EE6CBC33490E93A5CD4E7E8C3B9151A5FC9096CC5A9FF8290985809105246C79; 2883 bytes; 14 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header matches SETTING_COLUMNS exactly: setting_id,display_name,value,unit,source_reference,description,sort_order,active.
- The 14 setting_ids equal the 14 known units (four original plus ten progression); none missing, none extra; every unit matches the module constants; no blank or duplicate setting_ids; all four original required settings present.
- Values present (4 of 14): TEAM_SIZE_LIMIT 4 AGENTS; LEAD_BASE_COST 100 EVIDENCE_POINTS; LEAD_COST_GROWTH_PERCENT 10 PERCENT; STARTING_EVIDENCE 900 EVIDENCE_POINTS. Ten values are blank (undecided or unconfirmed): OPEN_MISSION_AREA_CAP, MISSION_PERSISTENCE_MINUTES, MAX_AGENT_SHARE_PER_HOUSING_PLACE, FINAL_GATE_CHECK_MINUTES, CAPSTONE_LEAD_COST, FINAL_MIN_AVAILABLE_FUNDING, FINAL_MIN_PREPAREDNESS, FINAL_MIN_OPERATIONAL_TERRITORIES, BUDGET_CYCLE_MINUTES, SUCCESS_RATE_WINDOW_CYCLES.
- Active raw values: true for LEAD_BASE_COST, LEAD_COST_GROWTH_PERCENT and STARTING_EVIDENCE (3); false for the other 11, including TEAM_SIZE_LIMIT, which has a value.
- The Tier 5 capstone price and all four final-gate settings are blank, inactive and marked undecided (MTIER-03 to MTIER-11). BUDGET_CYCLE_MINUTES notes a working idea of two weeks that is not confirmed.
- Source references: TERR-17, TERR-18, TERR-19 and TERR-26 (2026-10-08); MTIER-14 starting values for lead pricing (expected to be tuned); MTIER-03 to MTIER-11; PROG-01 for starting evidence; CONG-09 (2026-10-09) for budget settings. sort_order 10-140.
- Open: the four original required settings are present but three have blank values and all four are inactive; whether the validator accepts this depends on _validate_settings (not yet read). No validation run.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
