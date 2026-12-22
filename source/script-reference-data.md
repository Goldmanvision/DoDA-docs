# Script Reference: Data

Status: reference snapshot of the Unity-DoDA C# code (Ticket 31, item 7). It lists each type and each public or protected member with the summary written in the source, at Unity commit 8d008d4 (2026-12-21).
Editable source: source/script-reference-data.md. Generated output: pages/script-reference-data.html. Edit the Markdown source, not the HTML.
Ticket: [Ticket 31](../Unity-DoDA_Ticket_31.md). Standard: [Code Documentation Standard](code-documentation-standard.html). Index: [Script Reference](script-reference.html).

The summaries come from the XML documentation comments in the C# files. A summary says what a member is for; the design decisions are in the register records that the code comments cite. Private members and private serialized fields are not listed.

## Runtime

Folder group: assembly definition DoDA.Data.

### ItemCatalog

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

The validated item catalog read from the Workbench export item_catalog.json. It holds the active items in export order and finds them by id. Create one with TryParse.

| Member | Kind | Summary |
|---|---|---|
| `ExpectedSchema` | constant | The schema name the export must declare. |
| `ExpectedContractVersion` | constant | The contract version the export must declare. Any other version is refused. |
| `Items` | field | The active items in export order (sortOrder, then id). |
| `TryGetItem(string id, out ItemDefinition item)` | method | Finds an item by id. Returns false for an empty or unknown id. |
| `TryParse(string json, out ItemCatalog catalog, out string message)` | method | Parses and validates the export JSON and collects all item problems into one message. Returns false with a message and no catalog when the JSON, the schema, the contract version or any item is invalid. |

### ItemCellEntry

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

One footprint cell of an item as written in item_catalog.json: a zero-based column x and row y.

| Member | Kind | Summary |
|---|---|---|
| `x` | field | Zero-based column of the cell. |
| `y` | field | Zero-based row of the cell. |

### ItemSlotEntry

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

One typed slot an item offers, as written in item_catalog.json.

| Member | Kind | Summary |
|---|---|---|
| `slotType` | field | The slot type. |
| `count` | field | How many slots of this type the item offers. Must be at least 1. |

### ItemEntry

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

One item row of item_catalog.json as the JSON utility reads it, before validation. ItemCatalog.TryParse validates it and builds an ItemDefinition.

| Member | Kind | Summary |
|---|---|---|
| `itemId` | field | Stable item id. Required and unique. |
| `displayName` | field | Name shown to the player. The item id is used when this is empty. |
| `description` | field | Description text of the item. |
| `footprintCells` | field | Cells the item covers, with no repeats and no negative values. At least one is required. |
| `footprintWidth` | field | Footprint width in cells as exported. ItemCatalog works the width out from footprintCells and does not read this value. |
| `footprintHeight` | field | Footprint height in cells as exported. ItemCatalog works the height out from footprintCells and does not read this value. |
| `canRotate` | field | Whether the item can be rotated in a grid. |
| `stackLimit` | field | Maximum quantity in one stack. Must be at least 1. |
| `wornCategory` | field | Worn category when the item is worn, otherwise empty. |
| `beltSubcategory` | field | Belt sub-category for belt items, otherwise empty. |
| `capacityCells` | field | Inventory capacity in cells that the item provides. Must not be negative. |
| `typedSlots` | field | Typed slots the item offers. May be empty. |
| `weaponId` | field | Id of the weapon this item represents, or empty. |
| `sortOrder` | field | Position in the export order. Items sort by sortOrder, then by id. |
| `active` | field | Only active items are put into the catalog. Inactive items are still validated. |
| `weightKg` | field | Weight in kilograms. Must not be negative. Information only: there is no weight limit (Ticket 29). |
| `roseEvidenceId` | field | The evidence type this item represents as a ROSE, or empty (Ticket 29). |

### ItemCatalogFile

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

The root object of item_catalog.json.

| Member | Kind | Summary |
|---|---|---|
| `schema` | field | Export schema name. Must equal ItemCatalog.ExpectedSchema. |
| `contractVersion` | field | Export contract version. Must equal ItemCatalog.ExpectedContractVersion. |
| `items` | field | All item rows, active and inactive. |

### ItemCell

Kind: public struct. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

One validated footprint cell: a zero-based column X and row Y.

| Member | Kind | Summary |
|---|---|---|
| `X` | field | Zero-based column of the cell. |
| `Y` | field | Zero-based row of the cell. |
| `ItemCell(int x, int y)` | constructor | Creates a cell at column x and row y. |

### ItemSlot

Kind: public struct. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

One validated typed slot: a slot type and how many slots of that type the item offers.

| Member | Kind | Summary |
|---|---|---|
| `SlotType` | field | The slot type. |
| `Count` | field | How many slots of this type the item offers. |
| `ItemSlot(string slotType, int count)` | constructor | Creates a typed slot. |

### ItemDefinition

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalog.cs`.

The validated, read-only definition of one item: footprint, stack limit, worn data, weight and ROSE link. ItemCatalog.TryParse builds it, and the inventory code shares it.

| Member | Kind | Summary |
|---|---|---|
| `ItemDefinition(...)` | constructor | Creates a definition from validated values. The weight defaults to 0 and the ROSE link to none. |
| `Id` | property | Stable item id. |
| `DisplayName` | property | Name shown to the player. |
| `Description` | property | Description text of the item. |
| `Cells` | property | Footprint cells as authored. |
| `Width` | property | Footprint width in cells, worked out from the cells. |
| `Height` | property | Footprint height in cells, worked out from the cells. |
| `CanRotate` | property | Whether the item can be rotated in a grid. |
| `StackLimit` | property | Maximum quantity in one stack. |
| `WornCategory` | property | Worn category, or null when the item is not worn. |
| `BeltSubcategory` | property | Belt sub-category, or null. |
| `CapacityCells` | property | Inventory capacity in cells that the item provides. |
| `TypedSlots` | property | Typed slots the item offers. |
| `WeaponId` | property | Id of the weapon this item represents, or null. |
| `SortOrder` | property | Export order key. |
| `WeightKg` | property | Weight in kilograms. Information only: there is no weight limit (Ticket 29). |
| `RoseEvidenceId` | property | The evidence type this item represents as a ROSE, or null (Ticket 29). |

### ItemCatalogLoader

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalogLoader.cs`.

Reads the item catalog file from disk and parses it.

| Member | Kind | Summary |
|---|---|---|
| `RelativeAssetPath` | constant | Relative path of the generated item catalog file, which is the Workbench export copied into the project. |
| `Load(string path, out string message)` | method | Reads and parses the catalog file. Returns null with a message when the file is missing, cannot be read or is invalid. |

### ItemCatalogStore

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/ItemCatalogStore.cs`.

Holds the last valid item catalog. A reload that fails keeps the previous catalog.

| Member | Kind | Summary |
|---|---|---|
| `Current` | field | The last valid catalog, or null before the first successful load. |
| `TryReloadFromJson(string json, out string message)` | method | Replaces the current catalog with one parsed from JSON text. Returns false with a message and keeps the previous catalog when the text is invalid. |
| `TryReloadFromFile(string path, out string message)` | method | Replaces the current catalog with one read from a file. Returns false with a message and keeps the previous catalog when the file is missing or invalid. |

### RoseObject

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseObject.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Marks a scene object as a ROSE and records its target vase and its evidence type. The component is added to the object by hand and is not created automatically.

| Member | Kind | Summary |
|---|---|---|
| `TargetVase` | field | The target vase, or null when none is set. |
| `EvidenceInstanceId` | field | The evidence instance id, or an empty string when none is set. |

### RoseVaseEditorLogic

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseEditorLogic.cs`.

Editor-independent logic for the ROSE and vase Inspectors: picker lists, search matching, mixed values across a selection and the combined issue flags. It has no editor code, so EditMode tests can cover it.

| Member | Kind | Summary |
|---|---|---|
| `BuildVaseTypeItems(RoseVaseRules rules)` | method | Builds one picker choice per active vase type. The label is the display name followed by the id in parentheses, or just the id when the two are equal. Empty when no rules are loaded. |
| `BuildEvidenceItems(RoseVaseRules rules)` | method | Builds one picker choice per active evidence id. Empty when no rules are loaded. |
| `Filter(IList<RosePickerItem> items, string query)` | method | Returns the choices that match the search text, in their original order. |
| `Matches(RosePickerItem item, string query)` | method | True when every word of the query appears in the choice label or id, ignoring case and underscores. An empty query matches everything. |
| `ResolveShared(IList<string> values)` | method | Compares the values of a multi-object selection. The result is mixed when any value differs. The comparison is ordinal and null counts as empty. |
| `ComposeIssues(...)` | method | Combines the target vase check with the evidence and vase type checks into one set of issue flags. The not-allowed flag is dropped when the evidence type or the vase type is missing, because that check cannot be answered then. |
| `DescribeSelection(IList<RoseVaseIssues> perItem, RoseVaseIssues mask, string noun)` | method | Describes the issues in mask for a selection. One selected object gets its plain messages. Several get one line per flag in the form n of m selected noun: message, listing only the flags that at least one object has. |

### RosePickerItem

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseEditorLogic.cs`.

One choice in a searchable picker: an id and the label shown for it.

| Member | Kind | Summary |
|---|---|---|
| `RosePickerItem(string id, string label)` | constructor | Creates a picker choice. |
| `Id` | field | The id that is stored when the choice is picked. |
| `Label` | field | The text shown for the choice. |

### RoseMixedValue

Kind: public struct. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseEditorLogic.cs`.

The value shared by a multi-object selection, or a flag that the objects differ.

| Member | Kind | Summary |
|---|---|---|
| `IsMixed` | field | True when the selected objects do not all have the same value. |
| `Value` | field | The shared value. Empty when the values are mixed or the selection is empty. |

### RoseVaseMessages

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseMessages.cs`.

The user-facing messages for the ROSE and vase issue flags.

| Member | Kind | Summary |
|---|---|---|
| `Describe(RoseVaseIssues issues)` | method | Returns one message for each flag set in issues, in a fixed order. Empty when no flag is set. |

### RoseVaseRules

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRules.cs`.

The validated ROSE and vase rules read from the Workbench export rose_vase_rules.json: which evidence ids exist and which vase types each one may be placed in. Create one with TryParse.

| Member | Kind | Summary |
|---|---|---|
| `ExpectedSchema` | constant | The schema name the export must declare. |
| `ExpectedContractVersion` | constant | The contract version the export must declare. Any other version is refused. |
| `EvidenceIds` | field | The active ROSE evidence ids, sorted by id. |
| `VaseTypes` | field | The active vase types in export order (sortOrder, then id). |
| `GetAllowedVaseTypeIds(string evidenceInstanceId)` | method | The active vase type ids allowed for an evidence id, sorted. Empty when the id is empty or unknown. |
| `TryParse(string json, out RoseVaseRules rules, out string message)` | method | Parses and validates the rules JSON. Returns false with a message and no rules when the JSON, the schema or the contract version is invalid. |

### RoseVaseTypeEntry

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRules.cs`.

One vase type row of rose_vase_rules.json as the JSON utility reads it.

| Member | Kind | Summary |
|---|---|---|
| `vaseTypeId` | field | Stable vase type id. |
| `displayName` | field | Name shown in the Inspector pickers. The id is used when this is empty. |
| `sortOrder` | field | Picker order key. Vase types sort by sortOrder, then by id. |
| `active` | field | Only active vase types are used. |

### RoseEvidenceEntry

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRules.cs`.

One ROSE evidence row of rose_vase_rules.json.

| Member | Kind | Summary |
|---|---|---|
| `evidenceInstanceId` | field | Evidence instance id that can be used on a ROSE. |
| `active` | field | Only active evidence ids are used. |

### RoseRuleEntry

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRules.cs`.

One rule row of rose_vase_rules.json: a vase type that is allowed for an evidence id.

| Member | Kind | Summary |
|---|---|---|
| `evidenceInstanceId` | field | The evidence id the rule applies to. |
| `vaseTypeId` | field | The vase type that is allowed. |
| `active` | field | Only active rules are used. |

### RoseVaseRulesFile

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRules.cs`.

The root object of rose_vase_rules.json.

| Member | Kind | Summary |
|---|---|---|
| `schema` | field | Export schema name. Must equal RoseVaseRules.ExpectedSchema. |
| `contractVersion` | field | Export contract version. Must equal RoseVaseRules.ExpectedContractVersion. |
| `vaseTypes` | field | All vase type rows. |
| `roseEvidence` | field | All ROSE evidence rows. |
| `evidenceVaseRules` | field | All rules that allow a vase type for an evidence id. |

### RoseVaseTypeInfo

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRules.cs`.

A validated active vase type: its id, display name and sort order.

| Member | Kind | Summary |
|---|---|---|
| `RoseVaseTypeInfo(string id, string displayName, int sortOrder)` | constructor | Creates the vase type info. |
| `Id` | field | Stable vase type id. |
| `DisplayName` | field | Name shown in the Inspector pickers. |
| `SortOrder` | field | Picker order key. |

### RoseVaseRulesLoader

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseRulesLoader.cs`.

Reads the ROSE and vase rules file from disk and parses it.

| Member | Kind | Summary |
|---|---|---|
| `RelativeAssetPath` | constant | Relative path of the generated rules file, which is the Workbench export copied into the project. |
| `Load(string path, out string message)` | method | Reads and parses the rules file. Returns null with a message when the file is missing, cannot be read or is invalid. |

### RoseVaseIssues

Kind: public enum. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseValidator.cs`.

The problems the validator can find on a ROSE and its target vase. Flags can be combined.

| Member | Kind | Summary |
|---|---|---|
| `None` | value | No problem. |
| `NoTarget` | value | The ROSE has no target vase. |
| `DifferentScene` | value | The target vase is in a different scene. |
| `VaseTypeNotAllowed` | value | The vase type is not allowed for the ROSE evidence type. |
| `RulesNotLoaded` | value | The Workbench rules are not loaded, so the vase type could not be checked. |
| `NoEvidence` | value | The ROSE has no evidence type. |
| `NoVaseType` | value | The vase has no vase type. |

### RoseVaseValidator

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/RoseVaseValidator.cs`.

Checks a ROSE and its target vase and returns the problems as flags. Pure logic with no Unity objects.

| Member | Kind | Summary |
|---|---|---|
| `Validate(...)` | method | Checks the target vase of a ROSE. With no target the result is NoTarget alone. Otherwise it reports a vase in another scene, and either RulesNotLoaded or VaseTypeNotAllowed. |
| `ValidateEvidence(string evidenceInstanceId)` | method | NoEvidence when the evidence id is empty or blank, otherwise None. |
| `ValidateVaseType(string vaseTypeId)` | method | NoVaseType when the vase type id is empty or blank, otherwise None. |

### VaseObject

Kind: public class. Namespace: DoDA.Data. Source: `Assets/DoDA/Data/Runtime/VaseObject.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Marks a scene object as a vase and records its vase type. The component is added to the object by hand and is not created automatically.

| Member | Kind | Summary |
|---|---|---|
| `VaseTypeId` | field | The vase type id, or an empty string when none is set. |

## Editor

Folder group: assembly definition DoDA.Editor.

### RoseObjectEditor

Kind: public class. Namespace: DoDA.EditorTools. Source: `Assets/DoDA/Data/Editor/RoseObjectEditor.cs`. Base: [Editor](../../en/ScriptReference/Editor.html).

Inspector for RoseObject. It draws the target vase, an evidence picker fed by the Workbench rules, a Pick vase button for choosing a vase in the Scene view, and warnings for problems. It works on several selected objects.

| Member | Kind | Summary |
|---|---|---|
| `OnInspectorGUI()` | method | Draws the fields, the Pick vase button and the issue messages. |

### RosePickerField

Kind: public class. Namespace: DoDA.EditorTools. Source: `Assets/DoDA/Data/Editor/RosePickerField.cs`.

Draws a dropdown field for a string property that opens a searchable picker. Used for evidence ids and vase type ids.

| Member | Kind | Summary |
|---|---|---|
| `Draw(...)` | method | Draws the field. A multi-object selection with different values shows as mixed. A none choice is added at the top of the list, and picking a choice writes its id to every target. |

### RoseVaseRulesCache

Kind: public class. Namespace: DoDA.EditorTools. Source: `Assets/DoDA/Data/Editor/RoseVaseRulesCache.cs`.

Caches the loaded Workbench rules for the Inspectors and reloads them when the rules file changes.

| Member | Kind | Summary |
|---|---|---|
| `Get(out string message)` | method | Returns the cached rules, reloading when the path or the file write time changed. Returns null with a message when the rules cannot be loaded. The message is empty when loading worked. |

### SearchablePickerPopup

Kind: public class. Namespace: DoDA.EditorTools. Source: `Assets/DoDA/Data/Editor/SearchablePickerPopup.cs`. Base: [PopupWindowContent](../../en/ScriptReference/PopupWindowContent.html).

Popup window with a search box and a scrolling list of choices. Typing filters the list, Enter picks the first match, Esc closes it, and clicking a row picks that row.

| Member | Kind | Summary |
|---|---|---|
| `SearchablePickerPopup(List<RosePickerItem> items, string currentId, float width, Action<string> onPick)` | constructor | Creates the popup. The row whose id equals currentId is shown in bold, and currentId can be null for none, for example with a mixed selection. onPick receives the chosen id. |
| `GetWindowSize()` | method | The width of the field with a minimum of 280, and a fixed height of 320. |
| `OnGUI(Rect rect)` | method | Draws the search box and the filtered list and handles the Esc and Enter keys. |

### VaseObjectEditor

Kind: public class. Namespace: DoDA.EditorTools. Source: `Assets/DoDA/Data/Editor/VaseObjectEditor.cs`. Base: [Editor](../../en/ScriptReference/Editor.html).

Inspector for VaseObject. It draws a vase type picker fed by the Workbench rules, or a plain field when the rules are not available, and warns when a vase has no type. It works on several selected objects.

| Member | Kind | Summary |
|---|---|---|
| `OnInspectorGUI()` | method | Draws the vase type picker, the rules load message and the no-vase-type warning. |

## Tests

Folder group: assembly definition DoDA.Data.Tests.

| Test class | Summary | Source file |
|---|---|---|
| `ItemCatalogTests` | EditMode tests for ItemCatalog, ItemCatalogLoader and ItemCatalogStore: parsing, validation, ordering and keeping the last valid catalog. | `Assets/DoDA/Data/Tests/Editor/ItemCatalogTests.cs` |
| `RoseEvidenceRulesTests` | EditMode tests for RoseVaseRules, RoseVaseRulesLoader, the evidence field of RoseObject and the evidence checks of RoseVaseValidator. | `Assets/DoDA/Data/Tests/Editor/RoseEvidenceRulesTests.cs` |
| `RoseVaseComponentTests` | EditMode tests for the VaseObject and RoseObject components: default values, serialized field names and the one-per-object rule. | `Assets/DoDA/Data/Tests/Editor/RoseVaseComponentTests.cs` |
| `RoseVaseEditorLogicTests` | EditMode tests for RoseVaseEditorLogic and the vase type checks: picker lists, search filtering, mixed values, issue composition and selection messages. | `Assets/DoDA/Data/Tests/Editor/RoseVaseEditorLogicTests.cs` |
| `RoseVaseMessagesTests` | EditMode tests for RoseVaseMessages: one message per issue flag. | `Assets/DoDA/Data/Tests/Editor/RoseVaseMessagesTests.cs` |
| `RoseVaseValidatorTests` | EditMode tests for RoseVaseValidator.Validate, the target vase check. | `Assets/DoDA/Data/Tests/Editor/RoseVaseValidatorTests.cs` |
