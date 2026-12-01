# Collection Receptacles Catalog

Status: WIP. This page records the structure of the `collection_receptacles.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\collection_receptacles.csv` |
| SHA256 | `9B4C4DCAEACCA5036E969BCF5C59081854C4ED00554F18CB05791A72FBBFAE14` |
| Size | 377 bytes |
| Columns | 5 |
| Data rows | 2 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `receptacle_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `sort_order` |
| 5 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 2 |

## Reviewed findings

Status: source-supported review findings (record DR-024). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [collection_receptacles.csv review](workbench-data-review.html#collection-receptacles-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/collection_receptacles.csv (working-copy SHA256 9B4C4DCAEACCA5036E969BCF5C59081854C4ED00554F18CB05791A72FBBFAE14; 377 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: receptacle_id, display_name, description, sort_order, active.
- Rows: EVIDENCE_BAGS (Evidence Bags, sort 10, active true) described as receptacles for baggable evidence, with evidence retaining its original category; CHEMICAL_COLLECTION_KIT (Chemical Collection Kit, sort 20, active true) described as a receptacle for chemical evidence. Capacity and consumption are not configured for either.
- There is no category column, so the mapping of receptacles to evidence categories is not data in this file. The PRE_INVESTIGATE_RECEPTACLE prerequisite says the receptacle model collects the evidence category; the model data is in collection_models.csv, not yet read.
- Both rows are active, unlike the inactive prerequisite row that refers to receptacles.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
