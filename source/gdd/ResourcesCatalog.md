# Resources Catalog

Status: WIP. This page records the structure of the `resources.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\resources.csv` |
| SHA256 | `64316E1B8095CD65DD47F52F00B0F8DFE1BF73CFA1B8DD2DFB3574EF9B9877EC` |
| Size | 1810 bytes |
| Columns | 7 |
| Data rows | 15 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `resource_id` |
| 2 | `display_name` |
| 3 | `description` |
| 4 | `resource_kind` |
| 5 | `tracks_lifetime` |
| 6 | `sort_order` |
| 7 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `true` | 15 |

## Shared identifier columns

These catalogs contain a column with the same name. A shared name is not a verified relationship.

| Column | Also in |
| --- | --- |
| `resource_id` | [Task Template Flows Catalog](TaskTemplateFlowsCatalog.html) |

## Reviewed findings

Status: source-supported review findings (record DR-028). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [resources.csv review](workbench-data-review.html#resources-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/resources.csv (working-copy SHA256 64316E1B8095CD65DD47F52F00B0F8DFE1BF73CFA1B8DD2DFB3574EF9B9877EC; 1810 bytes; 15 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: resource_id, display_name, description, resource_kind, tracks_lifetime, sort_order, active.
- All seven EVIDENCE_* IDs are defined, active, STOCKPILE, tracks_lifetime false: PAPER (10), PHOTOGRAPHIC (20), DIGITAL (30), AUDIO (40), VIDEO (50), CHEMICAL (60), PHYSICAL (65). Every ID used by collection_models.csv and evidence_type_instances.csv exists here (the collection models use seven IDs, not six).
- EVIDENCE_PHYSICAL is the last row (line 16) with sort order 65, described as weapons, clothing and objects that fit no other category. It has no evidence instances and no processing template.
- Lifetime tracking: only ADMISSIBLE_EVIDENCE and DEPARTMENT_FUNDING have tracks_lifetime true. ADMISSIBLE_EVIDENCE is described as pooled processed evidence whose lifetime credits drive mission-tier thresholds.
- Other rows: RESEARCH_POINTS (STOCKPILE); LEADS and OPERATIONAL_TERRITORIES (HOLDING); AGENTS, ANALYSTS and CONFIDENTIAL_INFORMANTS (HEADCOUNT, derived from personnel records). Kind counts: 10 STOCKPILE, 2 HOLDING, 3 HEADCOUNT.
- Not checked: allowed resource_kind values, code that reads this file, and the ADMISSIBLE_EVIDENCE threshold logic.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
