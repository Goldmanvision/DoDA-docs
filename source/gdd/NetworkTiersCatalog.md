# Network Tiers Catalog

Status: WIP. This page records the structure of the `network_tiers.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\network_tiers.csv` |
| SHA256 | `AECC3A7DD0A2666ED50AA899D45D738DC04819AB3C59D91F28CF2CE65D99F685` |
| Size | 713 bytes |
| Columns | 7 |
| Data rows | 5 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `tier_id` |
| 2 | `display_name` |
| 3 | `network_type` |
| 4 | `generation` |
| 5 | `description` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 5 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `tier_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html), [Hostiles Catalog](HostilesCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html), [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html), [Mission Tiers Catalog](MissionTiersCatalog.html), [Network Hardware Models Catalog](NetworkHardwareModelsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-063). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [network_tiers.csv review](workbench-data-review.html#network-tiers-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/network_tiers.csv (working-copy SHA256 AECC3A7DD0A2666ED50AA899D45D738DC04819AB3C59D91F28CF2CE65D99F685; 713 bytes; 5 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (7): tier_id, display_name, network_type, generation, description, sort_order, active. All 5 rows are active true. There is no source_reference column; the only source note is in the description text.
- Rows: NET_DIALUP_G1 (14.4KB/s Dial-up, DIALUP, generation 1), NET_DIALUP_G2 (56K Dial-up, DIALUP, 2), NET_LEASED_G1 (1.5MB/s Leased Line T1, LEASED_LINE, 1), NET_LEASED_G2 (44MB/s Leased Line T3, LEASED_LINE, 2), NET_FIBER_G1 (2GB/s Fiber, FIBER, 1). Descriptions carry a Diagram label and say the type and generation grouping was confirmed 2026-10-07. Sort 10 to 50 is ascending speed.
- Speeds appear only in display names and description text; there is no numeric speed column. Unit labels are inconsistent (KB/s, then 56K with no unit, then MB/s and GB/s); whether they mean bits or bytes is not defined in the file.
- PDA_CELLULAR in equipment_models.csv is described as locked at 14.4KB/s, matching the NET_DIALUP_G1 name by figure only; that model leaves network_tier_id blank and uses the MOBILE_INTERNET override, and no tier here has that name. The definition of MOBILE_INTERNET remains unlocated.
- Every network_tier_id in equipment_models.csv is blank, so no reviewed file references these five tiers. network_hardware_models.csv (10 rows) may reference them; the MODEM wording in the descriptions points that way but this is unconfirmed. DESKTOP and LAPTOP connect by NETWORK but have no model rows, so nothing links them to a tier yet.
- Format: CRLF; unquoted.

## Open issues and corrections

- DR-069 (unresolved): Tier speeds appear only in display names and diagram-label descriptions. There is no numeric speed column, and unit labels are inconsistent (KB/s, 56K with no unit, MB/s, GB/s). Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Decide on a structured speed field and its units.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
