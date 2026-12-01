# Equipment Families Catalog

Status: WIP. This page records the structure of the `equipment_families.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\equipment_families.csv` |
| SHA256 | `25AAF67A737AA64A38A0CEE2F263D7B9E535236FEB48D6CCA112A25D79FB2AB6` |
| Size | 2301 bytes |
| Columns | 9 |
| Data rows | 11 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `family_id` |
| 2 | `display_name` |
| 3 | `ownership` |
| 4 | `per_task_limit` |
| 5 | `storage_kind` |
| 6 | `connection_kind` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 11 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `family_id` | [Equipment Models Catalog](EquipmentModelsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-061). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [equipment_families.csv review](workbench-data-review.html#equipment-families-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/equipment_families.csv (working-copy SHA256 25AAF67A737AA64A38A0CEE2F263D7B9E535236FEB48D6CCA112A25D79FB2AB6; 2301 bytes; 11 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (9): family_id, display_name, ownership, per_task_limit, storage_kind, connection_kind, description, sort_order, active. All 11 rows are active true. There is no source_reference column.
- Rows: DESKTOP, LAPTOP, PDA, PHONE (ownership PERSONAL, per_task_limit 2); FAX (LOCATION, no limit); DIGITAL_FORENSICS, PAPER_FORENSICS, PHOTO_FORENSICS, AUDIO_FORENSICS, VIDEO_FORENSICS, CHEMICAL_FORENSICS (LOCATION, no limit, storage NONE, connection NONE). Storage: DESKTOP and LAPTOP HDD (shared), PDA SC, others NONE. Connection: DESKTOP, LAPTOP, PDA NETWORK; PHONE and FAX PHONE_LINE.
- The four personal families at 2 each add up to 8; the fax description says it is outside the eight-device limit (reviewer arithmetic). Whether the limit applies per task or per analyst is not stated.
- How shared HDD capacity or SC storage is held is not defined here; equipment_models.csv may carry it (unconfirmed). Network files (network_tiers.csv, network_hardware_models.csv) are unreviewed and were not confirmed to define NETWORK or PHONE_LINE. Phone numbers and lines are not modelled in this file.
- The six forensics families are location-owned stations; descriptions state that no campaign inventory is created and analyst computer or device access is a separate requirement.
- Possible link (unconfirmed): facilities.csv describes an evidence lab including physical evidence and task_template_flows.csv lacked PROCESS_EVIDENCE_PHYSICAL; paper, photo, audio, video and chemical stations are physical-evidence equipment, but no mapping from stations to facilities or task flows is shown here. CAP_EVIDENCE_STORAGE still has no staffing or facility mapping.
- Unlike the inactive personal care, sobriety and recreation files, every row here is active, so equipment_models.csv (13 rows) should reference these live families.
- Format: CRLF; quoted where descriptions contain commas.

## Open issues and corrections

- DR-071 (unresolved): equipment_families.csv leaves open the scope of the per-task device limit of 2 on each personal family, storage capacity, network definitions and the mapping of forensics stations to facilities and flows. Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Owner to define limit scope, capacity and station mapping.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
