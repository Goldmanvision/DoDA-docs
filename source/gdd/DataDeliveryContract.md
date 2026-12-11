# Data Delivery Contract

Status: WIP. Basis: owner statements and one approval on December 3, 2026, the Unity Architecture Overview and the Workbench exports described there. Owner-accepted items are the ownership split, the single-player and modding facts and the plan for a custom importer. Everything under Proposed is not decided. Nothing here is implemented or tested in Unity, and no Unity API or package named here was checked against the installed Unity Manual.

## Purpose

This page writes down how authored data should reach the Unity project, so the importer, the Workbench exports and the modding story share one contract. It narrows the data delivery options on [Unity Architecture Overview](UnityArchitectureOverview.html) and does not replace them. Unity documentation supports technical behavior and is not evidence of a DoDA design decision.

## Owner-accepted

- DoDA is a single-player game with friendly, neutral and hostile NPCs.
- Modding is supported and encouraged. The production tools, DoDA Content Workbench and DoDA Docs, are intended to be released with the game.
- The owner intends to build a custom importer that works with Workbench and any other tools used.
- The main purpose of Workbench is to edit game data in a dedicated UI that exchanges data with the DoDA Unity project.
- Both JSON and CSV matter. The owner said JSON probably makes more sense for the Unity side, and CSV presents better in documentation. This is a leaning, not a final decision.
- Workbench owns authored content and exports it to Unity. Unity owns runtime state such as saves. The owner approved this split.

## Ownership

| Kind of data | Owner | Direction | Notes |
| --- | --- | --- | --- |
| Authored content such as catalogs and rules | Workbench | Workbench exports to Unity | Authored in CSV source files and validated before export |
| Runtime state such as saves and progress | Unity | Stays in Unity | Workbench does not read or write it |
| Mod data | The mod author, using Workbench | Exported to a mod folder | Same schema and validation as base data |
| Import from the Unity project into Workbench | Not defined | Open | Needs a direction and a conflict rule before design |

## What exists today

- The Workbench authoring source is CSV, validated by the Workbench rules, and it exports validated JSON catalogs that carry a schema name and a tool version. See [Unity Architecture Overview](UnityArchitectureOverview.html) and [Data Reference](DataReference.html).
- The Unity project already uses a snapshot pattern: a source returns a versioned snapshot that a validator accepts or rejects. See [Unity Architecture Overview](UnityArchitectureOverview.html).
- No importer or loader exists in Unity yet.

## Proposed contract

None of this is decided.

### Formats

- CSV stays the authoring source and the documentation view.
- JSON is the only format the Unity side reads, so Unity needs no CSV parser.

### Catalog file envelope

```json
{
  "schema": "doda.example_catalog",
  "schemaVersion": 1,
  "toolVersion": "0.0.0",
  "generatedAtUtc": "2026-12-03T00:00:00Z",
  "records": []
}
```

The existing exports already carry a schema name and a tool version. The integer `schemaVersion` is new and proposed. The example above shows the shape only and is not a real catalog.

### Manifest

A small manifest beside each export would list every catalog file with its schema name, schema version, record count and a content hash. The importer checks the manifest before loading. The hash catches stale, partial or hand-edited exports. It is not a security measure.

### One runtime loader

- One loader, written without any Unity Editor dependency, reads the JSON catalogs for base data and for mods.
- It follows the snapshot pattern: it returns a snapshot that reports validation problems and does not throw.
- Base data would ship with the game. Mod data would load from an external folder whose location is not decided.
- Mods load after base data in a defined order. A mod can add new IDs and may override existing IDs. The exact override rules are open.
- An invalid or incompatible mod file is skipped and logged, and it must never crash the game.
- An edit-time bake into ScriptableObjects stays a possible later optimization, only if startup loading proves slow.

### Security

- No encryption and no anti-cheat are proposed. A key shipped inside a single-player game can be recovered, and mods are encouraged, so the real risks are accidents: corrupted exports, a mod built for another schema version and a bad mod.
- If online features are ever added, this decision must be reopened.

### Mod authoring

Workbench validation is the main feedback for mod authors. A mode that validates a mod folder against the base data is proposed and not designed.

## Spike

A small Unity spike is proposed after the chapters are written. Its aim is to test this contract, not to build gameplay.

- Load one real Workbench catalog through the runtime loader into a snapshot shown in a test scene.
- Load one mod override of that catalog.
- Reject a file with an unsupported schema version without a crash.
- Record the result back on this page.

The spike has not started and no catalog has been chosen.

## Import and mod folder decisions

Owner-accepted and recorded as GDD-429 and GDD-430. Remaining questions are recorded in GDD-431.

Import direction:

- Workbench exports authored data to Unity. Unity reads exports only.
- Unity writes runtime snapshots to its own writable location.
- Workbench may read snapshots read-only to inspect and compare.
- Workbench never writes to runtime or save data. Anything learned is re-authored and re-exported.

Mod folder:

- Base data ships in StreamingAssets.
- Mods live in persistentDataPath under mods, one folder per mod ID, mirroring the base layout.
- A mod contains only the files it changes. The loader checks the mod folder first, then falls back to the base file.
- An optional configured search path allows external mod locations such as Steam Workshop.

Limits: the convention comes from community sources. Unity APIs are not yet verified against the installed Manual. Nothing is tested. The override rule is still open.

## Mod merge and load order

Owner-accepted and recorded as GDD-432 to GDD-435. Remaining questions are recorded in GDD-436.

Merge:

- Mod data merges with base data row by row by record ID.
- A mod file contains only the rows it adds or changes.
- Rows a mod does not mention stay as in the base data.

Load order and conflicts:

- The player sets the mod load order as a list.
- Mods load in list order on top of the base data.
- If two mods change the same record ID, the later mod in the list wins for the whole row.
- The loader logs each overridden record ID with the winning and losing mod.

Deleting rows:

- Mods cannot physically delete base rows.
- A mod can set an explicit disabled flag on a row. The row stays so record IDs still resolve.

Limits: the conflict and delete rules were chosen by the assistant as design judgment and accepted by the owner. The disabled flag name is provisional. List storage and editing, mod ID namespacing and new-column handling are not decided. Nothing is implemented or tested.

## Mod IDs and manifest hash

Owner-accepted and recorded as GDD-437 and GDD-438.

Mod IDs:

- Each mod has a unique ID in an author.modname style.
- Every new record ID a mod adds starts with its mod ID, for example author.modname.facility_01.
- A mod may still change base rows by using their existing IDs.

Manifest hash:

- The manifest uses SHA-256 content hashes.
- The hash checks integrity and detects accidental corruption. It is not a security measure.

Limits: both were recommended by the assistant as design judgment and accepted by the owner. The mod ID format rules, manifest file format and the installed Unity and .NET hashing API are not verified. Nothing is implemented or tested.

## Open items

- The direction and conflict rule for importing data from the Unity project into Workbench.
- Which JSON library or API to use in Unity, checked against the installed Unity Manual.
- Decided: base data ships in StreamingAssets and mods live in persistentDataPath under mods (GDD-430).
- Decided: mod IDs, row-by-row merge by record ID, a player-set load order, the later mod wins, and a disabled flag instead of deletes (GDD-432 to GDD-435, GDD-437).
- Hash algorithm decided: SHA-256 content hashes (GDD-438). See the Mod IDs and manifest hash section for the manifest.
- How schema versions map to mod compatibility.
- Whether a baked cache is ever needed.
- A Workbench mode that validates a mod folder.
- Which catalog the spike uses and what counts as a pass.
- Verified links to the installed Unity Manual pages for the chosen APIs.

## Status update, December 11, 2026

Status: WIP. Added December 11, 2026. The owner approved the proposed JSON-only format with a `schemaVersion` beside the schema name in each catalog (GDD-780). This supersedes the status line at the top of this page and the "None of this is decided" wording under Proposed contract for that item. Nothing is implemented or tested in Unity.

Source-supported finding (GDD-782): `doda-core\generated\data` holds 26 JSON exports. 25 carry a `schema` name and none of those carries a `schemaVersion`. `department_content.json` carries `schemaVersion` 3 and no `schema` name. Adding `schemaVersion` to the exports is a Workbench change tracked as GDD-783, and the vial and hostile exports there predate the vial range change.

The Unity project has no StreamingAssets, Resources or Data folder yet, so the spike under Spike has not started.

Verified Unity pages for the chosen route: [Application.streamingAssetsPath](../../en/ScriptReference/Application-streamingAssetsPath.html), [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html), [JsonUtility](../../en/ScriptReference/JsonUtility.html), [StreamingAssets](../../en/Manual/StreamingAssets.html) and [JSON serialization](../../en/Manual/json-serialization.html). The JSON library choice stays open, and these pages are not evidence of a DoDA decision.
