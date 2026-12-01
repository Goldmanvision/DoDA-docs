# Personnel Traits Catalog

Status: WIP. This page records the structure of the `personnel_traits.csv` Workbench catalog as captured from the local file on 2026-11-30. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\personnel_traits.csv` |
| SHA256 | `1CE181E76494B0584B36F6A10EE8D795D809C5755A6D4724A73CD7A6497191C1` |
| Size | 1044 bytes |
| Columns | 17 |
| Data rows | 3 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `trait_id` |
| 2 | `display_name` |
| 3 | `trait_category` |
| 4 | `minimum_value` |
| 5 | `maximum_value` |
| 6 | `default_value` |
| 7 | `creation_rule` |
| 8 | `can_change_over_time` |
| 9 | `contributes_to_health` |
| 10 | `health_formula` |
| 11 | `health_reference_id` |
| 12 | `primary_uses` |
| 13 | `related_systems` |
| 14 | `source_reference` |
| 15 | `description` |
| 16 | `sort_order` |
| 17 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 3 |

## Reviewed findings

Status: source-supported review findings (record DR-051). Source reading only. Not validated, tested at runtime or approved as design.

The text below was copied on 2026-11-30 from the Workbench Data Review section [personnel_traits.csv review](workbench-data-review.html#personnel-traits-csv-review) (review source SHA256 03E2E4000C08). Edit the Workbench Data Review source, not this copy.

- Evidence: data_authoring/source/personnel_traits.csv (working-copy SHA256 1CE181E76494B0584B36F6A10EE8D795D809C5755A6D4724A73CD7A6497191C1; 1044 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (17): trait_id, display_name, trait_category, minimum_value, maximum_value, default_value, creation_rule, can_change_over_time, contributes_to_health, health_formula, health_reference_id, primary_uses, related_systems, source_reference, description, sort_order, active. All rows are active false.
- Rows: COURAGE (PERSONALITY, 0-100, RANDOM_IN_RANGE, TraitDefsCat!A3), AGILITY (ATTRIBUTE, 0-100, RANDOM_IN_RANGE, TraitDefsCat!A4), PARANORMAL_SENSITIVITY (SPECIAL_APTITUDE, 0-100, RANDOM_IN_RANGE, TraitDefsCat!A5).
- TRAIN_CULINARY, TRAIN_HOSPITALITY and TRAIN_SURVIVALIST are not defined in this file; the earlier guess that personnel_traits.csv defines them was wrong. Their definition remains unlocated.
- All three rows have blank default_value, can_change_over_time false, contributes_to_health false, and blank health_formula and health_reference_id: traits are fixed at creation and none feeds health.
- COURAGE description says it replaces earlier Bravery terminology; whether other files still use a Bravery ID is unchecked. PARANORMAL_SENSITIVITY is noted as possibly having both advantages and risks; no mapping to staffing qualifications is shown.
- related_systems names stress, combat, retrieval, compliance, travel, field events, paranormal cases and research; those mechanics are defined elsewhere. Workbook rows A3 to A5 are cited but the workbook was not checked.
- Format: unquoted, CRLF; has a source_reference column unlike the personal care files.

## Design status

Approved design for this catalog is not yet documented in the GDD. The findings above describe what the file contained at review time and are not design decisions.

See also: [Data Reference](DataReference.html) and [GDD Conventions](GddConventions.html).
