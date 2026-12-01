# Network Hardware Models Catalog

Status: WIP. This page records the structure of the `network_hardware_models.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\network_hardware_models.csv` |
| SHA256 | `8B8A66D3A8C13DEF9AF3EC9517D7E116A83F8AB423A4A9D82E657E349017E256` |
| Size | 1311 bytes |
| Columns | 7 |
| Data rows | 10 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `model_id` |
| 2 | `display_name` |
| 3 | `hardware_kind` |
| 4 | `tier_id` |
| 5 | `description` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 10 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `model_id` | [Collection Models Catalog](CollectionModelsCatalog.html), [Equipment Models Catalog](EquipmentModelsCatalog.html) |
| `tier_id` | [Authored Missions Catalog](AuthoredMissionsCatalog.html), [Hostiles Catalog](HostilesCatalog.html), [Metric Tiers Catalog](MetricTiersCatalog.html), [Mission Tier Requirements Catalog](MissionTierRequirementsCatalog.html), [Mission Tiers Catalog](MissionTiersCatalog.html), [Network Tiers Catalog](NetworkTiersCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-064). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [network_hardware_models.csv review](workbench-data-review.html#network-hardware-models-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/network_hardware_models.csv (working-copy SHA256 8B8A66D3A8C13DEF9AF3EC9517D7E116A83F8AB423A4A9D82E657E349017E256; 1311 bytes; 10 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (7): model_id, display_name, hardware_kind, tier_id, description, sort_order, active. All 10 rows are active true. There is no source_reference column; source notes are in the description text.
- Rows: five MODEM models (MODEM_DIALUP_G1, MODEM_DIALUP_G2, MODEM_LEASED_G1, MODEM_LEASED_G2, MODEM_FIBER_G1), each with a diagram label such as 14.4KB/s MODEM; five ROUTER models (ROUTER_DIALUP_G1, ROUTER_DIALUP_G2, ROUTER_LEASED_G1, ROUTER_LEASED_G2, ROUTER_FIBER_G1), each marked PLACEHOLDER: diagram shows no routers; one matching router per tier (NET-01).
- All 10 tier_id values exist in network_tiers.csv; each of the five tiers has exactly one modem and one router.
- The routers rest on a one-per-tier rule attributed to NET-01, not on the diagram. What NET-01 refers to was not located in any file reviewed, so its status is unverified. The routers are still active; their real definition is open.
- No reviewed file connects this hardware to a device: equipment_models.csv has no tier references, DESKTOP and LAPTOP have no model rows, and this file has no family or model column. MOBILE_INTERNET (the PDA connection override) is defined in none of the files reviewed; the PDA 14.4KB/s figure matches the first dial-up modem and tier by name only.
- No price, speed, throughput or research columns exist; speed units remain as the diagram labels give them.
- Format: CRLF; unquoted.

## Open issues and corrections

- DR-068 (unresolved): All five router models are marked PLACEHOLDER (diagram shows no routers; one matching router per tier, NET-01) and remain active. NET-01 was not located in any file reviewed. Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Locate NET-01 and decide whether placeholder routers stay active.
- DR-070 (unresolved): Nothing reviewed connects modems or routers to a device. equipment_models.csv has no tier references, DESKTOP and LAPTOP have no models, and the hardware file has no family or model column. Limitations: Source reading only; intent is not stated in the reviewed files. Follow-up: Define how network hardware attaches to equipment or facilities.
- DR-072 (recorded): NET-01 is a settled design decision dated 2026-10-07: routers must match the modem generation and type exactly. NET-CONTENT-02 confirms one placeholder router per tier because the diagram shows no routers. This supersedes the statement in DR-068 and in the network hardware review section that NET-01 was not located. The placeholder routers remaining active, and numeric timing units (NET-06), are still open. Limitations: Read from the Project Files copies; not compared with the local repository copy of the module or with the CSV at the capture HEAD. No validation run. Follow-up: Decide whether placeholder routers stay active; confirm the local doda_network_rules.py matches the Project Files copy.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
