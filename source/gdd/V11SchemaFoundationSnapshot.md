# v11 Schema Foundation Snapshot

Status: WIP. This page records the 12 CSV files in `data_authoring\staging\v11_schema_foundation` as captured on 2026-11-30 and compares each with its counterpart in `data_authoring\source`. The role of the staging folder has not been confirmed. Treat it as an earlier schema snapshot, not as live data.

## Files

| Staging file | Columns | Data rows | Comparison with source |
| --- | --- | --- | --- |
| `capabilities.csv` | 6 | 2 | Differs. Staging 376 bytes, source 1086 bytes; data rows 2 in staging and 6 in source. Same column names. |
| `capability_staffing_rules.csv` | 7 | 4 | Differs. Staging 378 bytes, source 303 bytes; data rows 4 in staging and 4 in source. Same column names. |
| `department_tracks.csv` | 5 | 6 | Identical bytes. |
| `enum_catalog.csv` | 6 | 27 | Identical bytes. |
| `facilities.csv` | 10 | 6 | Identical bytes. |
| `facility_capabilities.csv` | 8 | 2 | Differs. Staging 361 bytes, source 306 bytes; data rows 2 in staging and 2 in source. Same column names. |
| `facility_capability_staffing_overrides.csv` | 8 | 0 (header only) | Differs. Staging 122 bytes, source 313 bytes; data rows 0 (header only) in staging and 3 in source. Same column names. |
| `flavor_text.csv` | 5 | 20 | Identical bytes. |
| `metric_tiers.csv` | 9 | 20 | Identical bytes. |
| `metrics.csv` | 11 | 5 | Identical bytes. |
| `qualification_catalog.csv` | 5 | 4 | Identical bytes. |
| `task_templates.csv` | 10 | 2 | Differs. Staging 511 bytes, source 3843 bytes; data rows 2 in staging and 13 in source. Columns only in staging: `default_target_effort_minutes`, `default_deadline_minutes`, `auto_allocate`. Columns only in source: `target_type`, `target_family_id`, `loop_task`, `time_to_complete_minutes`, `reward_mode`, `payout_count`. |

Column order and cell values are not compared here. Back to [Data Reference](DataReference.html).
