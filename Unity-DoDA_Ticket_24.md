# Ticket 24 - Workbench Item and Gear Schema with Export

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: APPROVED, IN PROGRESS (December 17, 2026): item 1, the inspection, is recorded (GDD-980)
Depends on: none in Unity-DoDA. Uses the existing DoDA Content Workbench and its export.

## Deliverable

An item and gear schema in the DoDA Content Workbench with the data an inventory needs: footprint, rotation, stack limit, worn category and slot values. The Workbench exports it, and a read-only Unity loader in the data assembly validates the export. Item data is authored in the Workbench and read by Unity through the export (GDD-947).

## Basis

- Order of work (GDD-945): the player must move, shoot, pick up objects and carry them before the ROSE, VASE and TOST tasks. This ticket is the third step, after Tickets 22 and 23.
- Inventory model (GDD-946): items have shape-conforming footprints with rotation, one stack per footprint with a per-item stack limit, and capacity from worn items.
- Worn items (GDD-947): slot values and typed slots per item, one worn item per category, and belt sub-categories such as belt pouches and weapon holsters, sheaths or blade frogs.
- The Workbench and its export contract were not read for this page. The plan rule applies: inspect the current export contract before choosing field mappings.

## Proposed work and acceptance criteria

1. Read-only inspection of the current Workbench export contract, the existing equipment rules and the Unity data assembly (DoDA.Data). Done when the findings are in the register.
2. Schema: an item record with a stable ID, name, footprint (a list of cells), whether rotation is allowed, stack limit (at least 1), worn category (or none), belt sub-category (or none), and slot values (capacity provided and typed slots provided). Done when the Workbench can author an item with every field.
3. Validation: duplicate IDs, unknown categories, empty footprints and stack limits below 1 are rejected with a clear message. Done when each rejection has a test.
4. Export: the Workbench writes the items to an export file with a version number. Done when a sample export file is produced from a small set of items.
5. Unity loader: DoDA.Data reads the export, validates it and keeps the last valid data when a new export is invalid. Done when EditMode tests cover a valid export, duplicate IDs and a missing required field, and the full suite passes.
6. A small fixture of placeholder items for later tickets, for example a pouch, a holster and a stackable item. Names and numbers are placeholders.
7. Copy script (approved December 17, 2026, GDD-981): a script validates the Workbench export, backs up the existing Unity copy, copies the export into Assets/DoDA/Data/Generated in Unity-DoDA and compares hashes. It stages and commits nothing in Unity-DoDA. Done when a run with a valid export copies the file, a run with an invalid export copies nothing, and the output says which happened.

## Explicit exclusions

- Inventory logic, the inventory screen, pickup and drop (Tickets 25 to 27).
- Weapon statistics and the weapon catalog, item art, sprites and sounds.
- Changes to the ROSE, VASE and TOST work.
- Workbench features unrelated to items and gear.

## Decisions already recorded

- Item data is held in the Workbench and read by Unity through an export (GDD-947).
- One worn item per category, with belt sub-categories (GDD-947).
- Footprints follow the item shape and can rotate (GDD-946).

## Owner answers (December 17, 2026)

Recorded in GDD-981 and GDD-982.
- Weapons and the item schema: yes. A holsterable weapon gets an item row (footprint, stack limit, worn category) and keeps its weapon-specific fields in the weapons catalog. A HELD_ONLY weapon has no inventory footprint (GDD-749).
- Prototype weapon set: the sprite photoshoot has props for the Beretta M92, the dagger and the sword only. The .38 hammerless revolver (5 shot) is the second ranged weapon instead of the shotgun and the MP5kSD, so the player can swap between two ranged weapons and use combo dual wield, which is two different weapons combined for akimbo. The weapons catalog is not changed yet.
- The Unity loader stays in this ticket (item 5).
- A script copies the export into Unity (item 7). If a script cannot do it, the owner copies it by hand.

## Open questions

- Final footprint and slot values, and the base capacity with nothing worn (GDD-949).
- Answered December 17, 2026 (GDD-981): the Unity loader stays in this ticket.
- Answered December 17, 2026 (GDD-981): weapons that can be holstered link to item rows.
- Whether the shotgun and MP5kSD rows stay in the weapons catalog as inactive rows (proposed: keep them), and the id and fields of the new .38 revolver row (proposed: PISTOL, HOLSTERABLE, no balance values, the 5-shot capacity in the description until weapon statistics exist, WPN-OPEN-02).
- The export format, file location and version rules, which come from the inspection.

## Inspection record (December 17, 2026)

Item 1 was done on December 17, 2026 with two read-only scripts (i337 and i338). Findings are in GDD-980.

### Workbench
- The live code is in E:\Dev\doda-core\tools\doda_content_workbench, about 85 Python files. Authored data is CSV in E:\Dev\doda-core\data_authoring\source, about 60 tables.
- Each domain has a doda_NAME_rules.py with validate, export and main functions. The export writes generated\data\NAME.json with schema, toolVersion and generatedAtUtc, and some also have contractVersion.
- doda_page_registry.py defines the tables for the editors (TableSpec and FieldSpec). doda_headless.py and doda_workbench_cli.py list the exports.
- The newest example is doda_rose_vase_rules.py (contract version 2026-12-12.1, schema doda.rose_vase_rules), exported December 14, 2026 and present in Unity as Assets/DoDA/Data/Generated/rose_vase_rules.json.
- The existing equipment tables (equipment_families.csv and equipment_models.csv) describe FOIMS task devices such as desktops, laptops and phones. No table holds footprints, stack limits, worn categories or slot values.
- data_authoring\schemas holds only a README, so table definitions live in Python.
- A weapon catalog exists (doda_weapon_rules.py and generated\data\weapon_catalog.json). It was not read.

### Unity
- No item or inventory code exists in Assets (a search for footprint, inventory, equipment and StackLimit found nothing).
- DoDA.Data is a runtime assembly with no references. RoseVaseRulesLoader.Load returns null and a message when the file is missing, unreadable or fails parsing. RoseVaseValidator treats a null rule set as not loaded. Tests are in Assets/DoDA/Data/Tests/Editor.
- The loader does not keep the last valid data, so item 5 of this ticket is new work.

### Proposed approach from the inspection (not decided)
- A new Workbench module for items, following the rose and vase pattern: CSV tables, a validate function, an export to generated\data\item_catalog.json (working name) with a schema name and a contract version, registered in the page registry and the headless export list.
- A Unity loader in DoDA.Data that mirrors RoseVaseRulesLoader and keeps the last valid data.
- Footprint shape, rotation, stack limit, worn category, belt sub-category and slot values as table columns. The exact columns are decided at item 2.

### Not read or not found
- No Python file refers to the Unity-DoDA folder, so how an export reaches Assets/DoDA/Data/Generated is not known (manual copy or another script).
- The page registry table definitions, the weapon rules, the enum catalog entries for categories and RoseVaseRules.TryParse were not read.
## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection. Item 1 was done on December 17, 2026 (GDD-979, GDD-980); items 2 to 6 are not started.
