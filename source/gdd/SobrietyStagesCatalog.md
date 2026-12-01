# Sobriety Stages Catalog

Status: WIP. This page records the structure of the `sobriety_stages.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\sobriety_stages.csv` |
| SHA256 | `864351B5510CA2ED426879E4DCA58C0693EBFA6AB89B964DF7D9CB0B8008371D` |
| Size | 720 bytes |
| Columns | 11 |
| Data rows | 4 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `stage_id` |
| 2 | `display_name` |
| 3 | `min_intoxication` |
| 4 | `skill_multiplier` |
| 5 | `can_drive` |
| 6 | `unconscious` |
| 7 | `driving_note` |
| 8 | `source_reference` |
| 9 | `description` |
| 10 | `sort_order` |
| 11 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 4 |

## Reviewed findings

Status: source-supported review findings (record DR-054). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [sobriety_stages.csv review](workbench-data-review.html#sobriety-stages-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/sobriety_stages.csv (working-copy SHA256 864351B5510CA2ED426879E4DCA58C0693EBFA6AB89B964DF7D9CB0B8008371D; 720 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (11): stage_id, display_name, min_intoxication, skill_multiplier, can_drive, unconscious, driving_note, source_reference, description, sort_order, active. All rows are active false and cite User decision 2026-10-08 (alcohol and sobriety).
- Rows: SOBER (min 0, multiplier 1, can_drive true, unconscious false); BUZZED (15, 0.5, false, false); DRUNK (45, 0.25, false, false); HEAVILY_INTOXICATED (75, multiplier blank, false, true).
- SOBER, BUZZED and DRUNK referenced by sobriety_shift_rules.csv all exist. No shift rule allows arrival as HEAVILY_INTOXICATED, so on the files read so far no agent arrives unconscious.
- Unconsciousness starts at 75 and the wake threshold in sobriety_settings.csv is 60, so an agent stays unconscious between 60 and 75 until intoxication falls below 60. At 0.2 points per strategic minute that is about 75 strategic minutes (reviewer arithmetic, not a stated rule).
- Stage lookup by highest min_intoxication at or below the value is the natural reading but is not stated. No maximum column exists; the top stage at 75 suggests a 100-point scale but no intoxication cap is shown anywhere.
- skill_multiplier is 1, 0.5, 0.25 and blank for the unconscious stage. Which skills it scales, and its interaction with personal care trainings or staffing qualifications, is not shown.
- BUZZED and DRUNK driving notes say the agent asks a friend to drive; no friend or driver mechanic is defined in any file reviewed.
- Nothing in the sobriety files says what raises intoxication, and CAP_ALCOHOL has no personal care action link. recreation_activities.csv is unreviewed and may be the source (unconfirmed).
- Format: unquoted, CRLF, lowercase booleans, with a source_reference column.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
