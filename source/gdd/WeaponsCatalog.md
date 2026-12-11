# Weapons Catalog

Status: WIP. This page records the structure of the `weapons.csv` Workbench catalog as captured from the local file on 2026-12-11. The design meaning of the catalog is not yet documented here.

## Source file

| Item | Value |
| --- | --- |
| File | `data_authoring\source\weapons.csv` |
| SHA256 | `2842C87CF3A4774D74B056D80519A87F268E05F8A99F95AEB9E98F29FBED49DB` |
| Size | 1031 bytes |
| Columns | 13 |
| Data rows | 5 |
| Header style | Unquoted |

## Columns

| Position | Column |
| --- | --- |
| 1 | `weapon_id` |
| 2 | `display_name` |
| 3 | `weapon_type` |
| 4 | `carry_mode` |
| 5 | `engine_class` |
| 6 | `tags` |
| 7 | `fire_modes` |
| 8 | `default_fire_mode` |
| 9 | `burst_rounds` |
| 10 | `source_reference` |
| 11 | `description` |
| 12 | `sort_order` |
| 13 | `active` |

## Active values

| Value | Rows |
| --- | --- |
| `false` | 5 |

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

## Fire mode columns proposal, December 1, 2026

Status: the three columns were approved by the owner on December 1, 2026 and implemented in `doda-core` commit 7769b49; see Fire mode columns implemented in doda-core below. No table on this page was changed.

### Evidence

- The legacy authoring file `data_authoring\source\weapons.csv` has nine columns: weapon_id, display_name, weapon_type, engine_class, tags, source_reference, description, sort_order and active. Its three rows are the Beretta M92, the pump-action shotgun and the MP5kSD. All three are inactive, and all have a blank engine_class.
- The validator `doda_weapon_rules.py` (SHA-256 2BC3406E) allows the weapon types PISTOL, SHOTGUN, SMG and ASSAULT_RIFLE, requires uppercase semicolon-separated tags, and states that no balance values belong in this catalog. It writes `generated\data\weapon_catalog.json`.
- Fire mode state exists only in the MP5KSD class. See Prototype Controls and Weapon Handling.

### Proposed columns

- `fire_modes`: an ordered, semicolon-separated list of values from SEMI, BURST and AUTO, in cycle order. Blank means a single fixed mode.
- `default_fire_mode`: one value from that list. Blank means the first listed.
- `burst_rounds`: a positive whole number, required when BURST is listed and blank otherwise.
- The current mode, and the current mode per hand, are game state and stay out of the catalog.

### Candidate values from legacy evidence

- MP5kSD: SEMI;BURST;AUTO with SEMI as the default and 3 burst rounds. The default and the burst count are inferred and not verified.
- Beretta M92 and pump-action shotgun: no cycling was found, so these stay blank until the owner decides.

### Changes this would need in doda-core

Add the columns to the column list, add value, membership and burst checks to the validator, add the matching keys to the exported JSON, add tests, raise the tool version and regenerate the JSON. All of this was done in `doda-core` commit 7769b49.

### Not proposed

- Magazine capacity: the MP5KSD has a 30-round magazine and 31 total, but the catalog states it holds no balance values, so the owner decides whether capacity belongs.
- Dual-wield compatibility: the owner decided it is dynamic, not static, so whether a catalog default is also needed is open.

### Open

- Decided on December 1, 2026: Unity changes fire mode with the special action key, V.
- Decided on December 1, 2026: Unity tracks the current fire mode per hand; the catalog lists only which modes a weapon supports.

## Fire mode column approval, December 1, 2026

The owner approved these three columns for the weapons catalog, as proposed above:

- `fire_modes`: an ordered, semicolon-separated list of SEMI, BURST and AUTO. Blank means a single fixed mode.
- `default_fire_mode`: one value from that list. Blank means the first listed.
- `burst_rounds`: a positive whole number, required when BURST is listed.

The approval covers the columns, not the candidate values. The MP5kSD default mode and burst round count are still inferred from legacy code. The Beretta M92 and the pump-action shotgun stay blank until the owner decides.

Implementation is a separate task in `doda-core`: the column list, the validator checks, the exported JSON keys, the tests, the tool version and the regenerated JSON. It was completed in `doda-core` commit 7769b49. The current mode is Unity game state, tracked per hand, and is not a catalog column.

## doda-core weapon catalog dependencies, December 1, 2026

Source: local `E:\Dev\doda-core`, branch `feature/workbench-data-bridge`, commit `c97e60e`, read-only, with no tracked changes. The helper module `doda_network_rules.py` (SHA-256 9966DCB1) and the files that reference the weapon catalog were read. The code was read as written and not run.

### Table reader behavior

- The table reader reports an error and returns no rows when any column named in the validator's column list is missing from the file header. Columns in the file that are not in the list are ignored. Header names and cell values are trimmed, blank rows are skipped, and line numbers start at 2.
- So the order of changes matters. Adding the new columns to the CSV first is harmless, because extra columns are ignored. Adding them to the validator's column list before the CSV has them makes every weapon validation fail.
- The boolean helper accepts true, false, 1, 0, yes and no, and its error message always says the field is "active". Reusing it for another boolean column would give a misleading message. The integer helper reports the field name.
- The result object holds errors, warnings and row counts, and is valid when there are no errors.

### Code that depends on the weapon catalog

- The validator and exporter, `doda_weapon_rules.py`.
- The Workbench GUI, which calls the exporter and the validator.
- The hostile rules, which read the weapon identifiers using the weapon column list.
- The network editor, which validates weapons in a temporary copy.
- The page registry, which uses the weapons file name and the weapon column list. What it does with them was not read.
- The task prerequisite rules, which import the weapon module. How they use it was not read.
- Two test files, the weapon tests and the hostile tests, which write weapon files from the column list.
- The data files `data_authoring\source\weapons.csv` and `generated\data\weapon_catalog.json`. The search found no other references.

### Environment

The Workbench folder has no test runner script, and the tests use the standard unittest module. A system Python and a Workbench virtual environment both exist. No tests were run.

### Not read

How the page registry, the GUI, the prerequisite rules and the hostile rules use the weapon data; the hostile test helper that builds weapon rows; and any other test that checks catalog headers.

## doda-core editor and registry dependencies, December 1, 2026

Source: local `E:\Dev\doda-core`, branch `feature/workbench-data-bridge`, commit `c97e60e`, read-only, with no tracked changes. Line ranges were read from `doda_page_registry.py` (SHA-256 ECA8FB81), `doda_content_gui.py` (1826638F), `doda_task_prerequisite_rules.py` (E65E8C42), `doda_hostile_rules.py` (3CE70FFC) and `tests\test_hostile_rules.py` (3B807E4E). The code was read as written and not run.

### Editor definition

- The page registry holds an editor definition for the weapons table with the same nine fields as the validator, in the same order. Weapon type is a choice field fed from the validator's type list, engine class and tags are optional text, description is multiline, sort order is an integer and active is a boolean.
- A consistency check near line 1015 compares each editor table's column list with the matching validator column list, weapons included, and reports "metadata columns differ from validator" on a mismatch. So the editor definition must change together with the validator, in the same column order.
- An optional choice field exists elsewhere in the registry, so optional choice fields are an established pattern. No optional integer field was seen, and whether the editor accepts a blank integer was not read.
- The name of the consistency check function and the tests that run it were not read.

### Code that does not appear to need changes

- The Workbench GUI calls the weapon exporter and validator in its export and validate flows, and no weapon column use appeared in the lines read.
- The task prerequisite rules and the network editor use only the weapon type list.
- The hostile rules read the weapon table with the weapon column list and use the weapon identifiers only.
- The hostile test helper builds weapon rows without any new keys. The test writer is expected to fill missing keys with blanks, so new blank columns should not break it, provided the validator accepts blank values.

### Proposed change set

These files were changed in `doda-core` commit 7769b49: the weapons CSV, the weapon validator and exporter, the editor definition in the page registry, the weapon tests, and the regenerated weapon catalog JSON. The validator must treat blank values in the new columns as valid.

### Not read

The editor field and table definitions, how the editor handles blank integers, the consistency check function and its tests, and whether the generated weapon JSON is tracked in version control.

## doda-core editor definitions and tracking, December 1, 2026

Source: local `E:\Dev\doda-core`, branch `feature/workbench-data-bridge`, commit `c97e60e`, read-only, with no tracked changes. Line ranges were read from `doda_page_registry.py` (SHA-256 ECA8FB81), with searches across the Workbench Python files. The code was read as written and not run.

### Editor field definitions

- Each editor field has a name, a label, a kind (text, integer, boolean, choice or reference), a required flag, a list of choices, a reference table and a multiline flag.
- A table definition lists its fields, and its column list is the field names in order. The consistency check builds a list of problems by comparing each table's column list with the validator's column list. Weapons is among the tables compared.
- A future fire mode field would be optional text, the default mode would be an optional choice field, and the burst count would be an optional integer field.

### Blank integers

- The bulk editor rejects a blank only for required fields, and checks integer format only when a value is present.
- Other validators use an optional-integer pattern in which a blank gives no value.
- So an optional integer with a blank is supported in those paths. The single-row editor path was not read.

### Column placement proposal

Other tables keep the source reference, description, sort order and active columns last. The proposal is to place the three new columns after `tags` and before `source_reference`. The order would be weapon_id, display_name, weapon_type, engine_class, tags, fire_modes, default_fire_mode, burst_rounds, source_reference, description, sort_order, active. The owner approved this placement on December 1, 2026; see Fire mode column placement and first values approval below. The readers look up columns by header name, so the order affects the editor and the consistency check, not the validator.

### Version control

Both `data_authoring\source\weapons.csv` and `generated\data\weapon_catalog.json` are tracked and not ignored. Their last commits were 99cb697 on 2026-10-13 and d4a07ec on 2026-10-16. A regenerated JSON would show as a tracked change, which is expected.

### Not read

The name of the function that holds the consistency check, which tests run it, the single-row editor path for blank integers, and the results of the full Workbench test suite. The planned change would run the full suite before and after.

## Fire mode column placement and first values approval, December 1, 2026

The owner approved both of the following on December 1, 2026.

### Column placement

The three new columns go after `tags` and before `source_reference`. The full column order is weapon_id, display_name, weapon_type, engine_class, tags, fire_modes, default_fire_mode, burst_rounds, source_reference, description, sort_order and active.

### First-row values

| Weapon | fire_modes | default_fire_mode | burst_rounds |
|---|---|---|---|
| Beretta M92 | blank | blank | blank |
| Pump-action shotgun | blank | blank | blank |
| MP5kSD | SEMI;BURST;AUTO | SEMI | 3 |

A blank fire_modes value means a single fixed mode. The MP5kSD default mode and burst round count were inferred from the legacy code and have not been verified. The owner approved them as the starting data, and they remain open to correction.

### Planned validator rules

These rules were implemented and tested in `doda-core` commit 7769b49:

- Each fire mode must be one of SEMI, BURST or AUTO, with no repeats, in cycle order.
- The default mode must appear in the list. A blank default means the first mode listed.
- A default mode with no fire modes listed is an error.
- The burst round count must be a positive whole number. It is required when BURST is listed and must be blank otherwise.
- Blank values in all three columns are valid.
- The exported JSON would add the keys fireModes, defaultFireMode and burstRounds, and the tool version would be raised.

### Implementation status

Completed in `doda-core` commit 7769b49; see Fire mode columns implemented in doda-core below.

## Fire mode columns implemented in doda-core, December 1, 2026

The change is in `doda-core` commit 7769b49e5fb0bf3697cfe41769afc821dfe9d22f on branch `feature/workbench-data-bridge`, with parent `c97e60e`. The commit was pushed and the remote branch was verified to match it.

### Files changed

| File | SHA-256 (first 8) |
|---|---|
| `data_authoring\source\weapons.csv` | 15B090F5 |
| `tools\doda_content_workbench\doda_weapon_rules.py` | 8BE6B10B |
| `tools\doda_content_workbench\doda_page_registry.py` | A785DD14 |
| `tools\doda_content_workbench\tests\test_weapon_rules.py` | 9C6FCBF4 |
| `generated\data\weapon_catalog.json` | D488EA33 |

### Results

- The full Workbench test suite passed before the change with 1433 tests and after it with 1437 tests, the four new fire mode tests being the difference.
- Weapon validation passed for the three catalog rows.
- The editor definition's column list was compared directly with the validator's column list and matched.
- The exported JSON entry for the MP5kSD was checked: fire modes SEMI, BURST and AUTO, default SEMI, and 3 burst rounds.
- The column order is the approved one, with the three new columns after `tags`. The Beretta M92 and the pump-action shotgun have blank values. The tool version was raised to 0.2.0.
- The validator rules are the ones listed above under planned validator rules.
- Two earlier script attempts stopped before writing, and one rolled back after a helper error. None of them left changes.

### Not verified

- Workbench GUI behavior beyond the checks recorded in Workbench GUI check and launcher below. Those checks cover the table display and three editing cases.
- The MP5kSD default mode and the burst count, which come from the legacy code and have not been checked at runtime.
- Any Unity implementation of fire modes.
- The Workbench data review register in this documentation was not updated.

## Workbench GUI check and launcher

Status: user-reported checks of the Workbench Weapons table on December 2, 2026, made after the fire mode columns were committed in `doda-core` commit 7769b49. The results come from a screenshot and from the owner's statements. No script validated them.

### Table display

- The Weapons table shows Fire Modes, Default Fire Mode and Burst Rounds after Tags, in the approved order.
- The MP5kSD row shows `SEMI;BURST;AUTO`, default `SEMI` and 3 burst rounds, with the `SUPPRESSED` tag. The Beretta M92 and pump-action shotgun rows are blank in all three columns. All three rows are inactive.
- Several column headers and the MP5kSD fire modes cell are clipped by the default column widths. This is cosmetic and the data is intact.

### Editing checks

| Check | Result |
|---|---|
| Leave the default fire mode blank on a weapon row | Reported as passed by the owner |
| Enter BURST in the fire modes with Burst Rounds blank | Reported as passed by the owner |
| Enter a burst count on a row without BURST | Reported as passed by the owner |
| `doda-core` after the checks | HEAD 7769b49, no tracked changes, `weapons.csv` hash unchanged |

The owner reported the three editing checks as successful. The exact error messages were not pasted back. The check with blank Burst Rounds on a row that has no BURST was not reported separately.

### Workbench launcher

The original launcher file could not be found and is believed to have been deleted. A replacement was built outside both repositories.

| Item | Value |
|---|---|
| Folder | `E:\Dev\DoDA-Workbench-Launcher` |
| Source | `DoDAWorkbenchLauncher.cs`, SHA-256 starting 9B7407EF |
| Executable | `DoDAWorkbenchLauncher.exe`, version 0.1.1.0, 7680 bytes, SHA-256 starting 0DD2B1E9 |
| Starts | `doda_content_gui.py` in `tools\doda_content_workbench` with the folder's own `.venv` Python |
| Setting | `PYTHONDONTWRITEBYTECODE=1`, added in version 0.1.1.0 |
| On early failure | Shows the last lines of `%LOCALAPPDATA%\DoDA\workbench-launch.log` |

The first version of the launcher opened the Workbench, as the screenshot shows. That launch rewrote two tracked bytecode files in `doda-core`, which were restored with `git checkout`. After the rebuild, the owner launched and closed the Workbench and `doda-core` showed no tracked changes.

### Open after this check

- Two `__pycache__` bytecode files are tracked in `doda-core`. Untracking them and ignoring the folder would be a separate `doda-core` change that has not been made.
- The owner did not separately report that version 0.1.1.0 opened the Workbench window.
- The MP5kSD default mode and burst count are still from legacy code and are not runtime-checked.
- Unity fire mode behavior and the questions in GDD-357 remain open.
