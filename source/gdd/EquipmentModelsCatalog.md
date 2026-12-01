# Equipment Models Catalog

Status: WIP. This page records the structure of the `equipment_models.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\equipment_models.csv` |
| SHA256 | `E5FDB60543E2A78C5EC0178A2551B469FB2B6802B7AE5EC02C73044CC3682AB5` |
| Size | 3000 bytes |
| Columns | 10 |
| Data rows | 13 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `model_id` |
| 2 | `display_name` |
| 3 | `family_id` |
| 4 | `phone_line_kind` |
| 5 | `network_tier_id` |
| 6 | `connection_override` |
| 7 | `generation_order` |
| 8 | `description` |
| 9 | `sort_order` |
| 10 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 13 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `model_id` | [Collection Models Catalog](CollectionModelsCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html) |
| `family_id` | [Equipment Families Catalog](EquipmentFamiliesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-062). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [equipment_models.csv review](workbench-data-review.html#equipment-models-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/equipment_models.csv (working-copy SHA256 E5FDB60543E2A78C5EC0178A2551B469FB2B6802B7AE5EC02C73044CC3682AB5; 3000 bytes; 13 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (10): model_id, display_name, family_id, phone_line_kind, network_tier_id, connection_override, generation_order, description, sort_order, active. All 13 rows are active true. There is no source_reference column.
- Rows: PHONE_ROTARY, PHONE_TOUCH_TONE, PHONE_CORDLESS_SYSTEM, PHONE_MULTI_LINE_SYSTEM (LANDLINE, generation 1 to 4); PHONE_MOBILE (MOBILE, generation 1); FAX_MACHINE (FAX); PDA_CELLULAR (PDA, connection_override MOBILE_INTERNET, locked at 14.4KB/s per the description); one baseline model each for DIGITAL, PAPER, PHOTO, AUDIO, VIDEO and CHEMICAL forensics.
- All 13 family_id values exist in equipment_families.csv, covering 8 of 11 families. DESKTOP and LAPTOP are active families with no model rows; whether that is intentional is not shown.
- network_tier_id is blank on every row, so no model references network_tiers.csv (5 rows); the PDA uses a connection override instead. MOBILE_INTERNET is the only override; the full set of connection values and where they are defined is not shown.
- FAX_MACHINE leaves phone_line_kind blank although the fax family connects by phone line. Landline generation runs 1 to 4 and the mobile phone is 1 again within the PHONE family, so ordering looks scoped by line kind (not stated). How a multi-line or cordless system counts toward the per-task limit of 2 is not shown.
- No columns for price, speed, storage or research unlock exist; forensics rows say prices, stats and research unlocks are not set, and none are set in any reviewed file. The 14.4KB/s figure appears only in description text.
- Descriptions begin with Diagram and name a source diagram not found in the repo files seen. The only starting-equipment mark is in the rotary phone description; there is no flag column.
- Format: CRLF; quoted where descriptions contain commas.

## Open issues and corrections

- DR-065 (unresolved): equipment_families.csv defines active DESKTOP and LAPTOP families, but equipment_models.csv has no model rows for either. All 13 model rows reference the other eight families. Whether this is intentional is not shown. Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Owner to confirm whether desktop and laptop models are intended.
- DR-066 (unresolved): PDA_CELLULAR uses connection_override MOBILE_INTERNET and is described as locked at 14.4KB/s. No reviewed file defines MOBILE_INTERNET, and no tier in network_tiers.csv has that name. The 14.4KB/s figure matches NET_DIALUP_G1 by name only. Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Locate or define MOBILE_INTERNET and decide whether the PDA should reference a network tier.
- DR-067 (unresolved): network_tier_id is blank on all 13 rows of equipment_models.csv, so no equipment model references network_tiers.csv. Tiers are referenced only by network_hardware_models.csv. Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Decide how devices obtain a network tier.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
