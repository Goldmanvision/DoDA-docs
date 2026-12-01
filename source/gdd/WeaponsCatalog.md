# Weapons Catalog

Status: WIP. This page records the structure of the `weapons.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\weapons.csv` |
| SHA256 | `E16990808AEFA674DCF1BBAE04386AE2C40E495167A3D2DDCE875AB20B585FFB` |
| Size | 459 bytes |
| Columns | 9 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `weapon_id` |
| 2 | `display_name` |
| 3 | `weapon_type` |
| 4 | `engine_class` |
| 5 | `tags` |
| 6 | `source_reference` |
| 7 | `description` |
| 8 | `sort_order` |
| 9 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `weapon_id` | [Hostiles Catalog](HostilesCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-023). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [weapons.csv review](workbench-data-review.html#weapons-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/weapons.csv (working-copy SHA256 E16990808AEFA674DCF1BBAE04386AE2C40E495167A3D2DDCE875AB20B585FFB; 459 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: weapon_id, display_name, weapon_type, engine_class, tags, source_reference, description, sort_order, active.
- Rows: WPN_BERETTA_M92 (Beretta M92, PISTOL, sort 10); WPN_PUMP_SHOTGUN (Pump-Action Shotgun, SHOTGUN, sort 20); WPN_MP5KSD (MP5kSD, SMG, tag SUPPRESSED, sort 30). All rows cite User decision 2026-10-08 (TERR-09), have a blank engine_class (descriptions say it stays blank until supplied), and are active=false.
- PISTOL is the weapon_type of WPN_BERETTA_M92, so the value required by PRE_INVESTIGATE_PISTOL exists as a weapon type (value match only; code not checked). No active pistol exists yet, and only one pistol model is present although the prerequisite states no brand or model restriction.
- weapon_type has no group in enum_catalog.csv; whether it is validated is unknown.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
