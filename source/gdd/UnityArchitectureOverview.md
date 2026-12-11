# Unity Architecture Overview

Status: WIP. This page describes the Unity project as it stands and proposes how new systems attach to it. Evidence: a read-only listing of `E:\Dev\Unity-DoDA`, the full text of three field scripts, and type and method declarations from the FOIMS-X scripts, all on December 1, 2026. The FOIMS-X script bodies, `TestRoomSceneBuilder` and the scene contents were not read. The C# below is proposed design, not implemented code. No Unity work has started.

## Overview

The Unity project is a test-room scaffold built in numbered tickets. It has a field input router that owns the Field and UI modes, an aim box with edge turning, a character mover, and a FOIMS-X personnel overlay drawn with UI Toolkit. New systems such as spellcasting should follow the patterns already in the code. See [Spellcasting Architecture](SpellcastingArchitecture.html) and [Spell Data Model](SpellDataModel.html) for the first of them.

## Project facts

| Item | Value |
| --- | --- |
| Editor version | 6000.3.29f1 |
| Packages | Input System 1.20.1, Universal Render Pipeline 17.3.0, Test Framework 1.6.0 |
| Assembly definitions | None, so there are no test assemblies either |
| Scenes | `SampleScene` and `TestRoom` |
| Input actions asset | A default `InputSystem_Actions.inputactions` with Player and UI maps, not read by the scripts examined |

## Existing structure

| Namespace | Types | Role |
| --- | --- | --- |
| `DoDA.TestRoom` | `FieldInputRouter`, `ReticleAim`, `TestRoomPlayerMover`, `FieldInputMode` | Field input, the aim box and movement. Marked as Ticket 01 test scripts, with aim reworked in Ticket 03 |
| `DoDA.FoimsX` | `FoimsXOverlayController`, `PersonnelSnapshotV1`, `PersonRecordV1`, `PersonnelSnapshotValidator`, `IPersonnelSnapshotSource`, `PersonnelSampleSource`, `PersonnelViewState` | The FOIMS-X personnel overlay and its data |
| `DoDA.FoimsX.EditorTools` | `FoimsXOverlaySetup`, `FoimsXTicket02Build`, `FoimsXTicket03Build` | Menu items under DoDA: add the overlay to TestRoom, and build tickets 02 and 03 for Windows x64 Mono |
| `DoDA.TestRoom.EditorTools` | `TestRoomSceneBuilder` | The menu item DoDA/Build Test Room Scene, which calls a static `Build` method. Only its declarations were listed on December 1, 2026. Its body was not read |
| none | `Readme`, `ReadmeEditor` | Template tutorial files in `TutorialInfo` |

## Patterns in the code

- **Snapshot pipeline.** A source (`IPersonnelSnapshotSource`, with `PersonnelSampleSource` as the sample implementation) returns a `PersonnelSnapshotV1`. The snapshot carries an API version, a revision, a record list, an acceptance state and a validation reason. `PersonnelSnapshotValidator.Validate` checks the version and fills those in. `PersonnelViewState` keeps the last accepted snapshot and the selection, and `FoimsXOverlayController` draws it.
- **Single input mode gate.** `FieldInputRouter` owns the Field and UI modes and raises `ModeChanged`. The overlay controller handles that event with `OnModeChanged`.
- **Inputs built in code.** Both the router and the overlay controller create their own `InputAction` objects and enable and dispose them in `OnEnable`, `OnDisable` and `OnDestroy`. The overlay uses a `Bind(actionName, path, handler)` helper.
- **UI drawn in code.** The overlay builds its UI Toolkit elements itself through small helpers such as `AddLabel` and `AddBox`.
- **Versioned data.** Models are named with a version suffix, such as `PersonnelModelV1`, `PersonnelSnapshotV1` and `SupportedApiVersion`.

The ZScript prototype had matching FOIMS-X personnel and assignment snapshot models, adapters and view states, see [Legacy Prototype Overview](LegacyPrototypeOverview.html). Whether the Unity code is a deliberate port was not checked.

## Proposed layering

| Layer | Responsibility | Existing example |
| --- | --- | --- |
| Data sources | Produce validated, versioned snapshots of authored or runtime data | `PersonnelSampleSource` |
| Models and view state | Hold accepted data and selection | `PersonnelSnapshotV1`, `PersonnelViewState` |
| Input | Own modes and raw input, expose state to others | `FieldInputRouter` |
| Gameplay systems | Act on input and models, such as hands, casting and aiming | none yet |
| Presentation | Draw state through UI Toolkit or scene objects | `FoimsXOverlayController` |

## Proposed additions

### Catalog sources

Authored data such as spell records should reach Unity through the same snapshot pattern.

```csharp
// Proposed. Follows the shape of IPersonnelSnapshotSource.
public interface ICatalogSource<TSnapshot>
{
    // Returns a snapshot that reports validation problems and does not throw.
    TSnapshot Acquire();
}

public sealed class SpellCatalogSnapshot
{
    public int ApiVersion;
    public string RevisionText = "";
    public bool IsValid;
    public List<SpellRecord> Records = new List<SpellRecord>();
}
```

### Input components

```csharp
// Proposed. Gameplay input components respect the router mode.
public sealed class HandInput : MonoBehaviour
{
    [SerializeField] private FieldInputRouter router;

    private void OnEnable()  { router.ModeChanged += OnModeChanged; }
    private void OnDisable() { router.ModeChanged -= OnModeChanged; }

    private void OnModeChanged(FieldInputMode mode)
    {
        // Suppress hand input outside Field mode.
    }
}
```

### Aim source adapter

```csharp
// Proposed. Needs ReticleAim to expose the reticle position.
public sealed class ReticleAimSource : MonoBehaviour, IAimSource
{
    [SerializeField] private ReticleAim reticle;
    [SerializeField] private Camera aimCamera;

    // A ray through the reticle while the aim box is active, otherwise camera forward.
    public Ray GetAimRay();
}
```

## Folder and assembly options

| Option | What it means | Cost |
| --- | --- | --- |
| Keep one assembly | New code goes under `Assets\DoDA\Spellcasting` and compiles with everything else | No setup. No isolation and no test assembly |
| Assembly definitions per area | Separate assemblies for field input, FOIMS-X, spellcasting and editor tools | The field scripts would have to move into an assembly first, because assembly definitions cannot reference the default assembly. Check the Manual page before deciding |

A proposed folder for the first new system is `Assets\DoDA\Spellcasting`, with `Scripts`, `Editor` and `Data` folders, matching the existing `Scripts` and `Editor` split.

## Where new systems attach

| System | Attaches to | Needs |
| --- | --- | --- |
| Hands and casting | `FieldInputRouter.Mode`, `ReticleAim`, the player camera | An aim source adapter, and the hand inputs |
| Spellbook | A catalog source and the hand model | The TAPLINE UI design, which is undecided |
| Spell data | The snapshot pattern | A loader. The delivery route is decided (GDD-424, GDD-429, GDD-430) and the loader is not built |
| Weapons and akimbo | The hand model | The akimbo and dual wield rules are recorded in [Input Bindings](InputBindings.html) and [Spellcasting Architecture](SpellcastingArchitecture.html). A dynamic dual wield compatibility flag on the weapon is proposed. Numeric values such as timings and lean are undecided |

## Unity references

- [Creating scripts](../../en/Manual/creating-scripts.html) and [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html) for components.
- [ScriptableObject](../../en/ScriptReference/ScriptableObject.html) and the Manual page [ScriptableObject](../../en/Manual/class-ScriptableObject.html) for authored assets.
- [Assembly definitions](../../en/Manual/assembly-definitions-intro.html) and [creating assembly definitions](../../en/Manual/assembly-definitions-creating.html) for project structure.
- [Input System package](../../en/Manual/com.unity.inputsystem.html) for input actions.

## Open items

- Whether new input components create their own actions as the router does, or move to the default input actions asset.
- One assembly or assembly definitions, and when the test scripts are promoted.
- Decided at route level: authored data flows one way as JSON exports, base data ships in StreamingAssets and mods live in persistentDataPath (GDD-429, GDD-430, GDD-780). The loader and the spike are not built.
- Whether `FieldInputRouter` stays a test script or becomes the permanent input owner.
- What the FOIMS-X scripts do inside their bodies, and how personnel data will come from the real simulation.
- Whether the FOIMS-X and TAPLINE interfaces share a UI approach.
- The body of `TestRoomSceneBuilder` and the contents of the scenes, which were not read.
- Where the Inspector-tunable stance height fractions (crouch half, prone a quarter of player height) and the input timing placeholders live: on `TestRoomPlayerMover`, on a new input component, or elsewhere. The owner has not decided.

## Data delivery options, December 1, 2026

The owner does not yet know how authored data reaches Unity, so no route is decided. These are the routes found in general Unity references, to be checked against the Unity Manual before a choice is made. The Workbench already exports validated JSON catalogs that carry a schema name, a tool version and open items, for example `hostile_catalog.json`.

| Route | How it works | Notes |
| --- | --- | --- |
| JSON in StreamingAssets | Copy the exported JSON into `StreamingAssets`, read it with `File` and parse it with `JsonUtility` or a JSON package | Files are copied into the build as they are. `JsonUtility` needs serializable classes and a wrapper class for lists |
| Editor import to ScriptableObject | An Editor script reads CSV or JSON and creates ScriptableObject assets | Data becomes normal assets with Inspector references. Third-party CSV importers exist, and a custom importer can be written |
| Resources folder | Place JSON as text assets under `Resources` and load them by path | Everything in `Resources` is baked into the build. Addressables documentation recommends moving this data to Addressables |
| Addressables | Assign addresses to data assets and load them asynchronously | The most control, with the most setup. Probably more than the test room needs |

Proposed starting route, not decided: JSON exported by the Workbench, placed in `StreamingAssets` and read through an `ICatalogSource<TSnapshot>` implementation. That keeps the snapshot pattern, with versioned validation, unchanged. It is untested in this project.

Status: WIP. The routes come from general references, not from a verified project test.

## Data delivery decision

Status: WIP. Added December 3, 2026. The owner stated that DoDA is single-player, that modding is supported and encouraged and that Workbench owns authored content while Unity owns runtime state, and approved that ownership split. The proposed contract that follows from this, including JSON as the Unity-facing format and one runtime loader for base data and mods, is on [Data Delivery Contract](DataDeliveryContract.html). Most of that contract is proposed and not decided. It narrows the proposed starting route above and does not close the open items on how authored catalogs reach Unity.

## Data delivery status, December 11, 2026

Status: WIP. Added December 11, 2026. The options table above is the December 1 record. The owner decisions GDD-424, GDD-429 and GDD-430 supersede its "no route is decided" statement, and the approval in GDD-780 makes JSON the only format Unity reads. The decided route and the mod rules are on [Data Delivery Contract](DataDeliveryContract.html).

Source-supported finding (GDD-782): the Unity project at `E:\Dev\Unity-DoDA` has no `Assets\StreamingAssets`, `Assets\Resources` or `Assets\Data` folder, so no loader, importer or data folder exists yet.

Unity references for this route: [Application.streamingAssetsPath](../../en/ScriptReference/Application-streamingAssetsPath.html), [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html), [JsonUtility](../../en/ScriptReference/JsonUtility.html), [StreamingAssets](../../en/Manual/StreamingAssets.html) and [JSON serialization](../../en/Manual/json-serialization.html). These pages describe Unity and are not evidence of a DoDA design decision.

## Unity foundation, December 11, 2026

Status: WIP. Added December 11, 2026. The proposed assemblies, the data loading classes and the spike tests are on [Unity Foundation](UnityFoundation.html). The owner approved JsonUtility for the spike and the new page (GDD-784). Everything on that page except those two items is proposed.

## Unity Implementation Guide, December 11, 2026

Status: WIP. Added December 11, 2026. The system-by-system implementation entries, their template and the build order are on [Unity Implementation Guide](UnityImplementationGuide.html). The owner approved the hub page and the order (GDD-787).
