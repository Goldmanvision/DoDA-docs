# Script Reference: FoimsX

Status: reference snapshot of the Unity-DoDA C# code (Ticket 31, item 7). It lists each type and each public or protected member with the summary written in the source, at Unity commit 8d008d4 (2026-12-21).
Editable source: source/script-reference-foimsx.md. Generated output: pages/script-reference-foimsx.html. Edit the Markdown source, not the HTML.
Ticket: [Ticket 31](../Unity-DoDA_Ticket_31.md). Standard: [Code Documentation Standard](code-documentation-standard.html). Index: [Script Reference](script-reference.html).

The summaries come from the XML documentation comments in the C# files. A summary says what a member is for; the design decisions are in the register records that the code comments cite. Private members and private serialized fields are not listed.

## Scripts

Folder group: no assembly definition file.

### PersonnelSortMode

Kind: public enum. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/FoimsXOverlayController.cs`.

How the personnel rows are ordered: as the source gives them, by name, or by workload from highest to lowest.

Values, written on one line in the source: `Source`, `Name`, `WorkloadDescending`.

### FoimsXOverlayController

Kind: public class. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/FoimsXOverlayController.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

The full-screen FOIMS-X overlay (UI Toolkit) with a Personnel directory.

No public or protected members.

### PersonnelValidationReason

Kind: public enum. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelModelV1.cs`.

Why a personnel snapshot was rejected, or None.

| Member | Kind | Summary |
|---|---|---|
| `None` | value | No problem: the snapshot was accepted. |
| `IncompatibleApiVersion` | value | The API version of the snapshot is not the one this code supports. |
| `NegativeCount` | value | A count in the snapshot is negative. |
| `CountSizeMismatch` | value | A count does not match the number of entries it describes. |
| `BlankPersonId` | value | A person has a blank id. |
| `BlankDisplayName` | value | A person has a blank display name. |
| `DuplicatePersonId` | value | Two people share the same id. |
| `InvalidStatusValue` | value | A person has a status value that is not valid. |
| `MixedAssignmentTriple` | value | A person has assignment fields that are only partly set. |

### PersonAssignmentClassification

Kind: public enum. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelModelV1.cs`.

Whether a person has an assignment: none, a full one (assignment id, task id and task title all set), or an invalid mix of them.

Values, written on one line in the source: `Unassigned`, `Assigned`, `Invalid`.

### PersonnelAcquisitionState

Kind: public enum. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelModelV1.cs`.

The outcome of getting a personnel snapshot: none yet, a wrong API version, a snapshot that failed a check, a valid empty one, or a valid one with people.

Values, written on one line in the source: `Unavailable`, `InvalidVersion`, `InvalidSnapshot`, `Empty`, `Populated`.

### PersonnelSnapshotValidator

Kind: public class. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelModelV1.cs`.

Checks a personnel snapshot and sets its IsValid, AcquisitionState and ValidationReason.

| Member | Kind | Summary |
|---|---|---|
| `SupportedApiVersion` | constant | The API version this model supports. |
| `Validate(PersonnelSnapshotV1 s)` | method | Checks the snapshot in this order: API version, count, count against the number of records, then each record (id, name, duplicate id, status, assignment). The first failure rejects it. |

### PersonRecordV1

Kind: public class. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelModelV1.cs`.

One person of a personnel snapshot.

| Member | Kind | Summary |
|---|---|---|
| `PersonIdText` | field | The person id, as text. |
| `DisplayName` | field | The name shown for the person. |
| `Status` | field | The status number. A negative value is rejected, and an unmapped value shows as UNKNOWN. |
| `Skill` | field | The skill value of the person. |
| `Workload` | field | The workload value of the person. |
| `CurrentAssignmentIdText` | field | The id of the current assignment, or empty. |
| `CurrentTaskIdText` | field | The id of the current task, or empty. |
| `CurrentTaskTitle` | field | The title of the current task, or empty. |
| `GetAssignmentClassification()` | method | Unassigned when the assignment id, task id and task title are all empty, Assigned when all three are set, otherwise Invalid. |

### PersonnelSnapshotV1

Kind: public class. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelModelV1.cs`.

One snapshot of the personnel list, as a Unity C# model of the DoDA Personnel V1 snapshot.

| Member | Kind | Summary |
|---|---|---|
| `ApiVersion` | field | The API version of the snapshot. |
| `RevisionText` | field | The revision of the snapshot, as text. |
| `StrategicMinutesText` | field | The strategic minutes of the snapshot, as text. |
| `Count` | field | The number of records the snapshot says it holds. |
| `Records` | field | The person records of the snapshot. |
| `IsValid` | field | True after PersonnelSnapshotValidator.Validate accepted the snapshot. |
| `AcquisitionState` | field | The acquisition state set by Validate. |
| `ValidationReason` | field | Why Validate rejected the snapshot, or None. |
| `FindRecordById(string personIdText)` | method | The record with the given person id, or null when the id is empty or no record has it. |

### PersonnelSampleSource

Kind: public class. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelSampleSource.cs`. Base: IPersonnelSnapshotSource.

A source that returns built-in sample snapshots.

| Member | Kind | Summary |
|---|---|---|
| `Active` | field | The sample set that Acquire returns. |
| `Acquire()` | method | Builds the active sample set, validates it and returns it. |

### IPersonnelSnapshotSource

Kind: public interface. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelSampleSource.cs`.

A source of personnel snapshots.

| Member | Kind | Summary |
|---|---|---|
| `Acquire()` | method | Gets a snapshot of the personnel. |

### PersonnelSampleSet

Kind: public enum. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelSampleSource.cs`.

The built-in sample sets: two valid revisions, an empty list, a wrong API version, and a record with a mixed assignment triple.

Values, written on one line in the source: `ValidRevision1`, `Empty`, `InvalidVersion`, `MixedTriple`, `ValidRevision2`.

### PersonnelViewState

Kind: public class. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelViewState.cs`.

The state of the personnel view: what it shows, the selected person and the last accepted snapshot.

| Member | Kind | Summary |
|---|---|---|
| `Kind` | property | What the view shows now. |
| `SelectedPersonIdText` | property | The id of the selected person, or empty. |
| `PreviousSelectedPersonIdText` | property | The id of the person who was selected before leaving the snapshot, or empty. |
| `HasSelection` | property | True when a person is selected. |
| `SelectedRecord` | property | The record of the selected person, or null. |
| `LastAccepted` | property | The last snapshot that passed validation, or null. |
| `UpdateFromSnapshot(PersonnelSnapshotV1 s)` | method | Takes a new snapshot. An invalid one keeps the last accepted snapshot and sets Stale, or sets Unavailable or InvalidVersion when none was accepted yet. A valid one becomes the last accepted snapshot, and the selection is kept by person id. |
| `SelectById(string personIdText)` | method | Selects the person with the given id from the last accepted snapshot. An empty id clears the selection. |
| `ClearSelection()` | method | Clears the selection. The kind returns to Empty or Populated unless it is Stale. |

### PersonnelViewStateKind

Kind: public enum. Namespace: DoDA.FoimsX. Source: `Assets/DoDA/FoimsX/Scripts/PersonnelViewState.cs`.

What the personnel view shows.

| Member | Kind | Summary |
|---|---|---|
| `Unavailable` | value | No personnel snapshot is available yet. |
| `InvalidVersion` | value | The snapshot has an incompatible API version. |
| `Empty` | value | A valid snapshot with no people. |
| `Stale` | value | The view shows data that is out of date. |
| `SelectedPersonDisappeared` | value | The selected person is no longer in the snapshot. |
| `Unassigned` | value | The selected person has no assignment. |
| `Populated` | value | A valid snapshot with people to show. |

## Editor

Folder group: no assembly definition file.

### FoimsXOverlaySetup

Kind: public class. Namespace: DoDA.FoimsX.EditorTools. Source: `Assets/DoDA/FoimsX/Editor/FoimsXOverlaySetup.cs`.

Adds the FOIMS-X overlay to Assets/Scenes/TestRoom.unity. It does not touch SampleScene.

| Member | Kind | Summary |
|---|---|---|
| `Add()` | method | Menu entry DoDA/Add FOIMS-X Overlay to TestRoom: adds the overlay object to the TestRoom scene and saves it. |

### FoimsXTicket02Build

Kind: public class. Namespace: DoDA.FoimsX.EditorTools. Source: `Assets/DoDA/FoimsX/Editor/FoimsXTicket02Build.cs`.

Ticket 02 only: menu entry that builds Assets/Scenes/TestRoom.unity as a Windows x64 Mono player.

| Member | Kind | Summary |
|---|---|---|
| `Build()` | method | Menu entry: builds with the Ticket 02 output folder and exe name. |

### FoimsXTicket03Build

Kind: public class. Namespace: DoDA.FoimsX.EditorTools. Source: `Assets/DoDA/FoimsX/Editor/FoimsXTicket03Build.cs`.

Ticket 03 only: menu entry that builds Assets/Scenes/TestRoom.unity as a Windows x64 Mono player.

| Member | Kind | Summary |
|---|---|---|
| `Build()` | method | Menu entry: builds with the Ticket 03 output folder and exe name. |

### FoimsXTicketBuild

Kind: internal class. Namespace: DoDA.FoimsX.EditorTools. Source: `Assets/DoDA/FoimsX/Editor/FoimsXTicketBuild.cs`.

The shared build code of the Ticket 02 and Ticket 03 menu entries.

No public or protected members.
