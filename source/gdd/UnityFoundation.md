# Unity Foundation

Status: WIP. Added December 11, 2026. Documentation only. The C# below is proposed design, not implemented code, and nothing here is compiled or tested in Unity. Basis: the owner approvals recorded in GDD-784, a read-only inventory of the Unity project (GDD-785) and the accepted decisions on [Data Delivery Contract](DataDeliveryContract.html). This page is a child of [Unity Architecture Overview](UnityArchitectureOverview.html).

## Purpose

This page fixes the first scripts to build in the Unity project, before the per-system pages gain class names: the data loading foundation that reads Workbench JSON exports. It records assemblies, namespaces, type names and the test approach, so later pages can refer to names that already exist here.

## Owner-accepted

- JsonUtility is the JSON reader for the data delivery spike (GDD-784). This is not a final library decision. The spike result decides whether it is enough, and GDD-428 stays open for the final choice.
- This page is the home for the foundation design (GDD-784).

Everything else on this page is proposed, not decided.

## Project baseline

Status: source-supported finding (GDD-785), from a read-only inventory of `E:\Dev\Unity-DoDA` on December 11, 2026.

- Unity editor version 6000.3.29f1.
- 13 C# files outside TextMesh Pro and Plugins: 11 under `Assets\DoDA` and 2 TutorialInfo template scripts.
- No assembly definition or assembly reference files appear among the 94 files under `Assets`, so every script compiles into the default assemblies.
- No script references `JsonUtility`, `StreamingAssets`, `persistentDataPath` or `ICatalogSource`. Nothing loads data yet.
- Packages: Input System 1.20.1, Test Framework 1.6.0, Universal Render Pipeline 17.3.0 and uGUI 2.0.0. There is no Newtonsoft JSON package.
- One build profile asset was found, for Windows.

| Namespace | Types |
| --- | --- |
| DoDA.FoimsX | FoimsXOverlayController, PersonRecordV1, PersonnelSnapshotV1, PersonnelSnapshotValidator, PersonnelValidationReason, IPersonnelSnapshotSource, PersonnelSampleSource, PersonnelViewState, PersonnelViewStateKind |
| DoDA.FoimsX.EditorTools | FoimsXOverlaySetup, FoimsXTicket02Build, FoimsXTicket03Build |
| DoDA.TestRoom | FieldInputRouter, ReticleAim, TestRoomPlayerMover |
| DoDA.TestRoom.EditorTools | TestRoomSceneBuilder |

The overview names a generic `ICatalogSource<TSnapshot>`, but the code has no such type. It has the personnel pattern: `IPersonnelSnapshotSource`, `PersonnelSnapshotV1` and `PersonnelSnapshotValidator`. The names below follow that versioned style and are proposals.

## Proposed assemblies

Status: WIP. Proposed, not decided.

- `DoDA.Data`: a runtime assembly under `Assets\DoDA\Data`, namespace `DoDA.Data`. It holds the catalog envelope, the loader, the mod manifest and the merge step.
- `DoDA.Data.Tests`: an EditMode test assembly that references `DoDA.Data`, under `Assets\DoDA\Data\Tests`.
- FOIMS-X and TestRoom stay in the default assemblies for now. `DoDA.Data` must not reference their types, because assemblies you define cannot use scripts in the default assembly.

Unity references: [Introduction to assemblies](../../en/Manual/assembly-definitions-intro.html), [Creating assembly assets](../../en/Manual/assembly-definitions-creating.html), [JSON serialization](../../en/Manual/json-serialization.html), [JsonUtility](../../en/ScriptReference/JsonUtility.html), [StreamingAssets](../../en/Manual/StreamingAssets.html), [Application.streamingAssetsPath](../../en/ScriptReference/Application-streamingAssetsPath.html) and [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html). These pages describe Unity and are not evidence of a DoDA decision.

## Proposed types and methods

Status: WIP. Proposed design, not implemented. Method bodies are not written.

### Envelope and load result

`CatalogEnvelopeV1` holds the header every Workbench export carries. A `schemaVersion` of 0 means the export has none yet, which is true of 25 of the 26 current exports (GDD-783). The loader reads the file twice: the envelope first, to check the schema name and version, then the typed catalog.

```csharp
using System;

namespace DoDA.Data
{
    [Serializable]
    public class CatalogEnvelopeV1
    {
        public string schema;
        public int schemaVersion;
        public string toolVersion;
        public string generatedAtUtc;
    }

    public enum CatalogLoadStatus
    {
        Loaded,
        FileMissing,
        ParseFailed,
        SchemaMismatch,
        VersionUnsupported
    }

    public sealed class CatalogLoadResult<TCatalog> where TCatalog : class
    {
        public CatalogLoadStatus Status;
        public string Message;
        public TCatalog Catalog;
    }
}
```

### Source and loader

`ICatalogTextSource` hides where the text comes from, so tests can supply text without files. `StreamingAssetsCatalogSource` reads base data. A mod source for the folder under `persistentDataPath` would implement the same interface. `CatalogLoader.Load` returns a result and never throws for a bad file.

```csharp
namespace DoDA.Data
{
    public interface ICatalogTextSource
    {
        string ReadCatalogText(string catalogFileName);
    }

    public sealed class StreamingAssetsCatalogSource : ICatalogTextSource
    {
        public string ReadCatalogText(string catalogFileName)
        {
            // Reads from Application.streamingAssetsPath. Returns null when the file is missing.
            throw new System.NotImplementedException();
        }
    }

    public sealed class CatalogLoader
    {
        public CatalogLoader(ICatalogTextSource source) { }

        public CatalogLoadResult<TCatalog> Load<TCatalog>(
            string catalogFileName, string expectedSchema, int supportedSchemaVersion)
            where TCatalog : class
        {
            // Pass 1: parse CatalogEnvelopeV1 and check schema and version.
            // Pass 2: parse TCatalog with JsonUtility.FromJson.
            throw new System.NotImplementedException();
        }
    }
}
```

### Example catalog types

JsonUtility reads fields only and needs a wrapper class for lists, so each catalog is a class with an array of rows. The hostile row below uses the key names from the hostile export code. The current export's fields, including the new vial range fields, are taken from the real file when the spike starts. `openItems` and `rules` are left out on purpose, because their keys are not fixed names.

```csharp
using System;

namespace DoDA.Data
{
    [Serializable]
    public class HostileRowV1
    {
        public string hostileId;
        public string displayName;
        public string engineClass;
        public string weaponId;
        public string tierId;
        public bool authoredOnly;
        public bool placeholder;
        public string sourceReference;
        public string description;
        public int sortOrder;
        public bool active;
        public bool disabled;
    }

    [Serializable]
    public class HostileCatalogV1
    {
        public string schema;
        public int schemaVersion;
        public string toolVersion;
        public string generatedAtUtc;
        public HostileRowV1[] hostiles;
    }
}
```

### Mod merge

`CatalogMerge.Merge` applies the accepted rules: rows merge by record ID (GDD-432), mods apply in the player's list order (GDD-433), the later mod wins for the whole row and each override is logged (GDD-434), and a mod can only set the disabled flag, not delete a row (GDD-435). The flag name `disabled` is provisional. Rows expose `RecordId` and `Disabled` through properties over the serialized fields, because JsonUtility ignores properties.

```csharp
using System;
using System.Collections.Generic;

namespace DoDA.Data
{
    public interface ICatalogRow
    {
        string RecordId { get; }
        bool Disabled { get; }
    }

    public static class CatalogMerge
    {
        public static List<TRow> Merge<TRow>(
            IReadOnlyList<TRow> baseRows,
            IReadOnlyList<IReadOnlyList<TRow>> modRowSetsInLoadOrder,
            Action<string> logOverride)
            where TRow : ICatalogRow
        {
            // Start from the base rows keyed by RecordId.
            // For each mod set in order, replace a row with the same RecordId or add a new one.
            // Call logOverride for every replaced row. Keep disabled rows in the result.
            throw new NotImplementedException();
        }
    }
}
```

## Proposed spike tests

Status: WIP. Proposed. The contract leaves open what counts as a pass.

- Load a copy of a real export, such as `hostile_catalog.json`, stored as a test fixture, and check the row count and a few fields.
- Load an export with no `schemaVersion` and check that it reports version 0.
- Load a file with a wrong schema name and check `SchemaMismatch`, and a missing file for `FileMissing`.
- Parse blank optional values and null values from a real export, and record what JsonUtility does with them.
- Merge a base set and two mod sets, and check that the later mod wins, that each override is logged and that a disabled row stays in the result.

A proposed pass: all of these run green in the Unity Test Runner, with the result recorded in the register.

## Open items

- Whether `DoDA.Data` and `DoDA.Data.Tests` are the assembly names and layout to use. This is not approved.
- How JsonUtility treats null and blank values in the exports, and whether it ignores JSON keys that have no matching field, such as `openItems` and `rules`. Neither has been tested.
- Where test fixture copies of the exports live.
- Which platforms the game targets. Only a Windows build profile exists. StreamingAssets reads differ on some platforms, so the choice matters for the source class.
- How the proposed catalog types relate to the existing `IPersonnelSnapshotSource` pattern, and whether the overview's `ICatalogSource<TSnapshot>` name is dropped.
- The final JSON library choice (GDD-428), after the spike.