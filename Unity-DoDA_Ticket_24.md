# Ticket 24 - Workbench Item and Gear Schema with Export

Date proposed: December 17, 2026
Date approved: December 17, 2026 (GDD-978)
Status: IMPLEMENTED / ACCEPTED (December 17, 2026), with the Workbench editor page for items deferred to a follow-up
Implementation: doda-core commit 677560b on feature/workbench-data-bridge and Unity-DoDA commit 4663cba on main, both local and not pushed when recorded. See Commit and acceptance record.
Acceptance: accepted by the owner on December 17, 2026 (GDD-987).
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
## Implementation record, Workbench side (December 17, 2026)

Status: built in doda-core on branch feature/workbench-data-bridge (HEAD d6e35ef) and not committed. Approved columns and rules: GDD-983. Results: GDD-984.

### What was built
- tools/doda_content_workbench/doda_item_rules.py: validate_items, export and a command line (validate, export), following the rose and vase module.
- data_authoring/source/items.csv with the approved columns: item_id, display_name, description, footprint_cells, can_rotate, stack_limit, worn_category, belt_subcategory, capacity_cells, typed_slots, weapon_id, sort_order, active. It holds five placeholder fixture rows: a jacket, a belt, a belt pouch, a bandage and a Beretta M92 item linked to WPN_BERETTA_M92 (inactive while the weapon is inactive).
- data_authoring/source/enum_catalog.csv gained six placeholder rows: WORN_CATEGORY (CLOTHING, BELT) and BELT_SUBCATEGORY (POUCH, HOLSTER, SHEATH, BLADE_FROG).
- tools/doda_content_workbench/doda_headless.py: four edits that add the item validation to validate_rules and the item export to export_rules, with the output generated/data/item_catalog.json.
- generated/data/item_catalog.json: schema doda.item_catalog, contract version 2026-12-17.1 when first built (changed to 2026-12-17.2, see the Unity side record below), tool version 0.1.0, 5 items.

### Rules enforced
- item_id is uppercase words with underscores and is unique. display_name is required.
- footprint_cells (x,y;x,y) are unique and form one shape touching edge to edge. The export gives them as cells with a width and a height.
- stack_limit is at least 1. capacity_cells is 0 or more. sort_order is 0 or more.
- worn_category and belt_subcategory are blank or active values in the enum groups above.
- typed_slots is blank or TYPE:count entries separated by semicolons. This format is a proposal, not confirmed against GDD-947.
- weapon_id is blank or a weapon in the weapons catalog. A HELD_ONLY weapon cannot have an item row (GDD-749). An active item that points to an inactive weapon gives a warning.

### Evidence
- Before the change: rules errors 0 and warnings 16, source errors 0 and warnings 25. After: rules errors 0 and warnings 17, source errors 0 and warnings 25. The one new warning is that the department export is stale because enum_catalog.csv changed. Export All was not run.
- The item module validate and export both passed, with 5 items exported.
- 13 of 13 negative checks passed (valid row, duplicate ID, bad ID, empty footprint, disconnected footprint, repeated cell, stack limit 0, unknown worn category, unknown belt subcategory, unknown weapon, HELD_ONLY weapon, bad typed slots, negative capacity). They were run by script i341 and are not part of the Workbench test suite.

### Not done
- The Workbench editor page (doda_page_registry.py was not read). Items are authored in the CSV for now.
- The checks in the Workbench test suite, and a run of that suite.
- Item 5, the Unity loader, and item 7, the copy script.
- A commit in doda-core, and an Export All refresh of the department content.
- The fixture holds placeholder names and numbers, and the final worn categories are not decided.
## Implementation record, Unity side and copy script (December 17, 2026)

Status: built and tested; not committed in Unity-DoDA or doda-core. Results: GDD-985 and GDD-986.

### Export contract change
- Unity JsonUtility cannot read arrays inside arrays, so the footprint cells in the export changed from [x,y] pairs to objects with x and y. The contract version went from 2026-12-17.1 to 2026-12-17.2. Nothing had read the .1 file.

### Copy script (item 7)
- E:\Dev\DoDA-Ops\Copy-ItemCatalogToUnity.ps1, outside both repositories. It runs the Workbench export, which validates first, and copies nothing if that fails. It checks the schema, skips the copy when the content matches the Unity copy (ignoring generatedAtUtc), backs up the existing Unity copy to E:\Dev\DoDA-Ops\item-catalog-backups, copies the file to Assets/DoDA/Data/Generated/item_catalog.json and compares hashes. It stages and commits nothing.
- First run: copied the file (4339 bytes, sha256 starting 8CF53D62DF80EB3B).

### Unity loader (item 5)
- Assets/DoDA/Data/Runtime/ItemCatalog.cs: the parser and the item definitions (ItemDefinition, cells, typed slots). It checks the schema and the contract version, reports every problem in one message (duplicate item IDs, a missing item ID, an empty, repeated or negative footprint, a stack limit below 1, negative capacity, a bad typed slot), leaves out inactive items and sorts by sort order then ID.
- ItemCatalogLoader.cs reads a file and returns null with a message on failure, like RoseVaseRulesLoader. ItemCatalogStore.cs holds the last valid catalog and keeps it when a reload fails.
- Assets/DoDA/Data/Tests/Editor/ItemCatalogTests.cs: 23 tests.

### Evidence
- Unity Test Runner, EditMode, results file TestResults_20261217_062213.xml (about 6:21 AM EST, December 17, 2026): 164 tests, 164 passed, 0 failed, 0 inconclusive, 0 skipped. DoDA.Data.Tests 84 (23 ItemCatalogTests and the 61 existing tests); DoDA.Gameplay.Tests 80.
- ShippedExportLoadsWhenPresent passed without being skipped, so the loader read the copied item_catalog.json in the project.

### Not done
- Nothing is committed: the three C# files, the test file, the JSON copy and their Unity .meta files in Unity-DoDA, and the Workbench changes in doda-core.
- No game code uses the loader yet. Nothing reads typed slots, and the Unity parser does not check that a footprint is one connected shape (the Workbench does).
- The Workbench editor page, the checks inside the Workbench test suite, and an Export All refresh of the department content.
- The copy script lives outside both repositories, so its final location is open.
## Commit and acceptance record (December 17, 2026)

Status: accepted by the owner (GDD-987). Commits and scope: GDD-988.

- doda-core, branch feature/workbench-data-bridge: commit 677560b (parent d6e35ef), 5 files: data_authoring/source/enum_catalog.csv, data_authoring/source/items.csv, generated/data/item_catalog.json, tools/doda_content_workbench/doda_headless.py, tools/doda_content_workbench/doda_item_rules.py. Local, not pushed when recorded.
- Unity-DoDA, branch main: commit 4663cba (parent dee4da1), 10 files: the item catalog loader, store and tests, the item_catalog.json copy and their Unity .meta files. Local, not pushed when recorded. TestRoom.unity and the two ProjectSettings files were left out of the commit.
- Not run: Export All, so the stale department export warning remains.
- Deferred: the Workbench editor page for items, and the copy of the negative checks into the Workbench test suite.
## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Export status

Proposed December 17, 2026 with records GDD-976 and GDD-977. Approved as written by the owner on December 17, 2026 (GDD-978). The open questions stay open and the first item of the ticket is its read-only inspection. Item 1 was done on December 17, 2026 (GDD-979, GDD-980). Items 2 to 7 were built later the same day (GDD-984 to GDD-986).
