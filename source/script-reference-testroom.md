# Script Reference: TestRoom

Status: reference snapshot of the Unity-DoDA C# code (Ticket 31, item 7). It lists each type and each public or protected member with the summary written in the source, at Unity commit 8d008d4 (2026-12-21).
Editable source: source/script-reference-testroom.md. Generated output: pages/script-reference-testroom.html. Edit the Markdown source, not the HTML.
Ticket: [Ticket 31](../Unity-DoDA_Ticket_31.md). Standard: [Code Documentation Standard](code-documentation-standard.html). Index: [Script Reference](script-reference.html).

The summaries come from the XML documentation comments in the C# files. A summary says what a member is for; the design decisions are in the register records that the code comments cite. Private members and private serialized fields are not listed.

## Scripts

Folder group: no assembly definition file.

### FieldInputMode

Kind: public enum. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/FieldInputRouter.cs`.

Which part of the game receives the player's input. Field: the player controls the character in the world. UI: a panel has taken over, and the field actions such as move and fire read as idle.

Values, written on one line in the source: `Field`, `UI`.

### FieldInputRouter

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/FieldInputRouter.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

The input router of the test room (Ticket 01, reworked in Ticket 22). It keeps the Field and UI modes and the cursor handling, and reads its actions from the InputSystem_Actions asset (Player map, Keyboard and Mouse bindings only). Left Ctrl, Q and E tell a tap from a hold (see the Input Bindings page); the timings are placeholders set in the Inspector. TestRoomSceneBuilder adds it to a systems object of the TestRoom scene.

| Member | Kind | Summary |
|---|---|---|
| `Mode` | property | The current mode, Field or UI. |
| `ModeChanged` | event | Raised with the new mode when the mode changes. |
| `OwnerTapline` | constant | The UI owner name of the TAPLINE panel. |
| `OwnerFoimsX` | constant | The UI owner name of the FOIMS-X panel. |
| `UiOwner` | property | The name of the panel that owns UI mode, or null in Field mode (Ticket 26). A panel names itself when it asks for UI mode; Field mode clears it. |
| `Move` | property | The move input as a vector, or zero outside Field mode. |
| `AimHeld` | property | True while the aim button is held in Field mode. |
| `SprintHeld` | property | True while the sprint button is held in Field mode. |
| `SprintPressed` | property | True on the frame the sprint button is pressed in Field mode. |
| `PronePressed` | property | True on the frame the prone button is pressed in Field mode. |
| `WalkRunTogglePressed` | property | True on the frame the walk and run toggle is pressed in Field mode. |
| `CrouchHeld` | property | True while the crouch button is held in Field mode. |
| `CrouchTapped` | property | True on the frame a short press of the crouch button is released, which counts as a tap. |
| `CrouchHoldStarted` | property | True on the frame a long press of the crouch button becomes a hold. |
| `LeanLeftHeld` | property | True while the left lean key is held long enough to count as a hold. |
| `LeanLeftPressed` | property | True on the frame the left lean key press becomes a hold. |
| `LeanRightHeld` | property | True while the right lean key is held long enough to count as a hold. |
| `LeanRightPressed` | property | True on the frame the right lean key press becomes a hold. |
| `FirePressed` | property | True on the frame the fire button is pressed in Field mode. The Attack action (left mouse) is the placeholder Fire input, and a shot needs a new press (Ticket 23). |
| `InteractPressed` | property | True on the frame the Interact action (F) is pressed in Field mode, and false when the actions asset has no Interact action. It started as the temporary pickup command of Ticket 27; the interaction system of Ticket 28 uses F to interact. |
| `HolsterPressed` | property | True on the frame the Holster action (H) is pressed in Field mode, and false when the actions asset has no Holster action. It toggles between empty hands and the weapon (Ticket 28). |
| `LookDelta` | field | The mouse look movement of this frame. |
| `SetMode(FieldInputMode mode)` | method | Sets the mode with no owner. |
| `SetMode(FieldInputMode mode, string owner)` | method | Sets the mode. In UI mode owner names the panel that asks for it (see UiOwner). Field mode clears the owner and holds look input back for one frame. |

### HandSpriteLayout

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/HandIndicator.cs`.

Where the hand sprite placeholder sits. One block per weapon later, so the sprite positions can be tuned on the fly.

| Member | Kind | Summary |
|---|---|---|
| `diameterFraction` | field | The circle diameter as a fraction of the screen height. Higher: a bigger sprite. Lower: a smaller sprite. |
| `travelFraction` | field | How far sideways the circle travels at the aim box edge, as a fraction of the screen width from the center. |
| `offsetFromCrosshair` | field | Where the circle center sits relative to the crosshair, as a fraction of the screen height (x right, y up). The default puts it below the crosshair. |

### HandIndicator

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/HandIndicator.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 23, test only: a large placeholder circle that stands in for the hand sprite. The shot, its line and its sound start at the circle. The circle follows the crosshair sideways and up and down, and its letter and color show the hand sprite to use: R right hand, L left hand, C center grip. It is created automatically when a scene with a TestRoomShooter starts. To keep Inspector changes, add this component to an object in the scene yourself, and the automatic one is skipped.

| Member | Kind | Summary |
|---|---|---|
| `Layout` | field | The placement settings of the circle. |
| `SetReach(Vector2 targetScreen, float amount, bool lower, bool empty = false)` | method | The placeholder movement for the half-reach and the lower-and-rise (Ticket 28). amount runs 0 to 1, and targetScreen is in pixels, y up. lower selects the lower-and-rise form, and empty is true while the hand holds nothing. |
| `TryGetScreenPoint(out Vector2 point)` | method | Returns true and the circle center in screen pixels, y up, as used by Camera.ScreenPointToRay. |

### IInteractable

Kind: public interface. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/IInteractable.cs`.

Anything the player can interact with (Ticket 28). The interaction system finds it on the collider the player looks at.

| Member | Kind | Summary |
|---|---|---|
| `Prompt` | property | The text shown to the player while looking at it. |
| `Interact(PlayerInteraction by)` | method | Called when the player interacts with it. by is the interaction system that made the call. |

### InventoryFixtureData

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/InventoryFixtureData.cs`.

Ticket 26 fixture: colored multi-cell placeholder items defined in code, plus the active items of the catalog. The catalog JSON is read directly, so the loader validation is not applied to the fixture.

| Member | Kind | Summary |
|---|---|---|
| `Capacity` | constant | The base capacity of the test inventory grid, in cells. |
| `Items` | field | The item definitions of the fixture: the placeholders and the active catalog items. |
| `Loadout` | field | The starting loadout as pairs of item id and count. |
| `Note` | field | A short text note about the fixture; empty by default. |
| `TryGet(string id, out ItemDefinition def)` | method | Finds an item definition by id. Returns false when the id is not in the fixture. |
| `ColorFor(string id)` | method | The display color for an item id. |
| `Build()` | method | Builds the fixture: the placeholders defined in code plus the active catalog items. |

### InventoryScreenController

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/InventoryScreenController.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 26: the temporary inventory screen in UI Toolkit. Tab opens it in the field as the stand-in for TAPLINE. Click an item to select it and drag it to move it, or click an empty cell to move the selected item so it covers that cell. R rotates. Wear selected moves an item into the worn items table and adds its capacity; Unequip returns it to the grid. A change that would leave items without room asks first, then puts them on the floor list (real floor pickups are Ticket 27). It needs a UIDocument on the same object. InventoryScreenSetup adds it to the open scene, and the TestRoom scene has it.

No public or protected members.

### PlayerInteraction

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/PlayerInteraction.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 28: the interaction system. F, or a left click while aiming with empty hands, interacts with what the player looks at. H toggles holstered (empty hands) and weapon out. A left click fires only while the weapon is out. The hand circle plays a placeholder half-reach (empty hands) or a four-step put-away, empty grab, put-away and raise animation (hands occupied). It creates itself when a scene with a FieldInputRouter starts. Add it to an object yourself to keep Inspector changes.

| Member | Kind | Summary |
|---|---|---|
| `Holstered` | property | True while the hands are empty (holstered), and false while the weapon is out. |

### ReachTrigger

Kind: public enum. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/PlayerInteraction.cs`.

The setting that chooses when the hand reach starts: OnPress or WhileLooking.

Values, written on one line in the source: `OnPress`, `WhileLooking`.

### PlayerInventory

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/PlayerInventory.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 27: the player inventory shared by the inventory screen, the temporary F pickup and the drop. It owns the Loadout, holds the auto-drop option and spawns a few test items in front of the player at the start. The Ticket 28 interaction system replaces the temporary F pickup. The inventory screen adds this component to its own object if none exists.

| Member | Kind | Summary |
|---|---|---|
| `AutoDropOnCapacityLoss` | property | True when items that no longer fit after a capacity loss are dropped without asking. When false, the screen asks first. |
| `Fixture` | property | The test item fixture, built on first use. |
| `Loadout` | property | The loadout of the player, created on first use. |
| `Reach` | property | The reach distance used for picking up items. |
| `ResetLoadout()` | method | Replaces the loadout with a new one of the fixture capacity. |
| `PickUp(WorldItem found)` | method | Takes a world item into the inventory. WorldItem calls it when the interaction system picks the item up (Ticket 28). |

### ReticleAim

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/ReticleAim.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 01, test only, reworked in Ticket 03: the aim box and reticle exist only while the aim button is held. EdgeTurn is the mouse movement (reticle units) that the box clamp absorbed this frame, per axis. It is zero whenever the mouse is still or moving inward, so turning stops when the mouse stops. TestRoomSceneBuilder adds it to a systems object, and the TestRoom scene has it.

| Member | Kind | Summary |
|---|---|---|
| `AimActive` | property | True while the aim box and reticle are shown. |
| `EdgeTurn` | property | The mouse movement, in reticle units, that the box clamp absorbed this frame, per axis. Zero when the mouse is still or moving inward. |
| `ForceAim` | property | Set by TestRoomPlayerMover while leaning (Ticket 22): leaning shows the aim box like holding aim. |
| `ReticleNormalizedX` | field | Ticket 23: the reticle position across the aim box, -1 at the left edge to 1 at the right edge. 0 while the box is closed. |
| `ReticleScreenPoint` | field | Ticket 23: the screen position of the reticle in pixels, used by the shot. It is the screen center while the aim box is closed. |

### RoseLocation

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/RoseLocation.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html), IInteractable.

Ticket 30: added at runtime to each ROSE object by RoseReturnSystem. It is the interactable of one 3D slot of a vase. The slot index counts from the leftmost slot (index 0) to the rightmost and is set by the system. A shown model means a piece sits in the slot: F takes it. A hidden model means the slot is empty: F opens the return panel for the vase. The model is tinted with the piece color.

| Member | Kind | Summary |
|---|---|---|
| `Vase` | property | The vase this slot belongs to. |
| `Index` | property | The slot index, counted from the leftmost slot (0) to the rightmost. |
| `Prompt` | field | The text shown when the player looks at the slot. |
| `Setup(RoseReturnSystem owner, VaseReturn target, int slot)` | method | Sets the owning system, the vase and the slot index. |
| `SetIndex(int slot)` | method | Changes the slot index. The system calls it when it reorders the slots. |
| `Interact(PlayerInteraction by)` | method | Passes the interaction to the RoseReturnSystem, which takes the piece out of the slot or opens the return panel for the vase. |
| `SetShown(bool shown, Color color)` | method | Shows or hides the slot model and tints it with the piece color. |

### RoseReturnPanel

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/RoseReturnPanel.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 30: the temporary dual-space panel. The left grid is what the player carries and the right grid is the vase return grid. Click a ROSE to select it. With a carried ROSE selected, a click on a vase cell places it there. With a vase ROSE selected, a click on another vase cell moves it, and a click on a carried cell (or the button) takes it out. R rotates, Esc or Tab closes. The panel never says whether a ROSE is right. It shares the inventory screen panel settings and leaves that screen unchanged. RoseReturnSystem creates it.

| Member | Kind | Summary |
|---|---|---|
| `Init(RoseReturnSystem owner, PlayerInventory inventory, RoseReturnBook rose)` | method | Connects the panel to its system, the player inventory and the RoseReturnBook. |
| `Open(VaseReturn target)` | method | Opens the panel for a vase. When the panel could not be built, it says that the return panel is not ready. |

### RoseReturnSystem

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/RoseReturnSystem.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 30: builds the vase return grids from the RoseObject components of the scene (grouped by target vase, in hierarchy order), adds a RoseLocation to each, owns the hidden check and shows a development-only label of counts (F9 hides it). The 3D slots of a vase are ordered along the axis between its outermost ROSE locations. At the start the axis points from the first ROSE toward the last (hierarchy order), and each time the return panel opens it flips if needed so that right is the camera's right. A piece shows in the slot that matches its position in the vase grid, tinted with its own color. It creates itself when a scene has RoseObjects, so no scene edits are needed.

| Member | Kind | Summary |
|---|---|---|
| `PanelOwner` | constant | The UI owner name of the return panel (see FieldInputRouter.UiOwner). |
| `ColorFor(InventoryFixtureData fixture, ItemDefinition item)` | method | Ticket 30: the color of an item for every screen. A ROSE piece has its own palette color; every other item keeps the fixture color by id. |
| `PrepareVase(VaseReturn vase)` | method | Called when the return panel opens: right becomes the camera's right as the player sees the vase now. |
| `ColorOf(ItemDefinition item)` | method | The color of an item for this system: its palette color, otherwise the fixture color by id, and white when there is no item. |
| `Say(string text)` | method | Shows a short message for 2.5 seconds. |
| `Refresh(VaseReturn vase)` | method | Updates each slot of the vase to match the vase grid. |
| `Interact(RoseLocation spot)` | method | Handles an interaction with a slot: takes the piece when the slot holds one, and otherwise opens the return panel for the vase. |

### TestRoomPlayerMover

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/TestRoomPlayerMover.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

The test mover (Ticket 01), extended in Ticket 22 with walk, run, sprint, crouch, prone, lean and tip-toe. Aim box off: mouse delta turns the player (yaw) and pitches the camera (mouselook). Aim box on (Ticket 03): mouse movement pushing against the aim box edge turns the player and pitches the camera, in degrees per mouse count. No mouse movement means no turn. Stance, speed and lean rules live in DoDA.Gameplay.PlayerMovementLogic; speeds and sizes are placeholders. TestRoomSceneBuilder adds it to the Player object, and it needs a CharacterController.

| Member | Kind | Summary |
|---|---|---|
| `LeanSide` | property | Ticket 23: the side the player is leaning to now (-1 left, 0 none, 1 right), used to pick the weapon hand. |
| `TipToeActive` | property | Ticket 23: true while tip-toe (Q and E together) has risen past half way. Shots then start at the bottom center. |

### TestRoomShooter

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/TestRoomShooter.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html).

Ticket 23, test only: a ray cast shot from the active hand, an impact push and a last-hit record. Add this component to the Player object; the TestRoom scene has it. Empty references are found when the scene starts.

| Member | Kind | Summary |
|---|---|---|
| `LastShot` | property | The record of the last shot, whether it hit or missed. |
| `LastHit` | property | The record of the last shot that hit something. |
| `ActiveHand` | property | The hand the shot starts from. |
| `HandCentered` | property | True while the weapon hand is the center grip. |
| `FireBlocker` | property | Ticket 28: when this returns true, the Fire press is ignored (holstered hands). |
| `TipToeNow` | property | True while the mover is tip-toeing. |
| `CenterBand` | property | The size of the center band used to pick the weapon hand, from ShotSettings.handSwitchBandFraction. |
| `SemitonesToPitch(float semitones)` | method | Converts a pitch shift in semitones to an audio pitch multiplier (2 to the power of semitones divided by 12). |

### TestRoomUi

Kind: internal class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/TestRoomUi.cs`.

Shared UI Toolkit builders for the temporary test-room screens (InventoryScreenController and RoseReturnPanel). Static helpers only; nothing creates an instance of this class.

No public or protected members.

### TestSwitch

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/TestSwitch.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html), IInteractable.

Ticket 28, test only: a cube that changes color each time the player interacts with it. PlayerInteraction adds it when it spawns the test switch.

| Member | Kind | Summary |
|---|---|---|
| `Prompt` | property | The prompt text, Switch (on) or Switch (off). |
| `Interact(PlayerInteraction by)` | method | Flips the switch and updates its color. |

### WorldItem

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/WorldItem.cs`. Base: [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html), IInteractable.

Ticket 27: a prop in the world that carries item data. It is not serialized; WorldItems adds it at runtime when an item is dropped or a test item is spawned. Ticket 28: it is an interactable, and interacting with it picks it up through the player inventory.

| Member | Kind | Summary |
|---|---|---|
| `Item` | field | The item definition the prop carries. |
| `Count` | field | How many of the item the prop holds. |
| `Prompt` | property | The prompt text: Pick up, followed by the item name when there is one. |
| `Interact(PlayerInteraction by)` | method | Picks the item up through the PlayerInventory. |

### WorldItems

Kind: public class. Namespace: DoDA.TestRoom. Source: `Assets/DoDA/TestRoom/Scripts/WorldItems.cs`.

Ticket 27: spawns placeholder world items as colored physics cubes sized from the item footprint. Final art comes later.

| Member | Kind | Summary |
|---|---|---|
| `CellMeters` | constant | The size of one footprint cell, in meters. |
| `ThicknessMeters` | constant | The thickness of a world item cube, in meters. |
| `DropForwardMeters` | constant | How far in front of the camera a dropped stack appears, in meters. |
| `DropDownMeters` | constant | How far below the camera center a dropped stack starts, in meters. |
| `Spawn(Vector3 position, Quaternion rotation, ItemDefinition def, int count, Color color)` | method | Creates a world item cube for a stack at a position and rotation, sized from the item footprint and tinted with color. |
| `DropInFront(Camera cam, ItemDefinition def, int count, Color color, int index)` | method | Drops a stack in front of the camera. index lifts each extra stack so several drops do not start inside each other. |

## Editor

Folder group: no assembly definition file.

### InventoryScreenSetup

Kind: public class. Namespace: DoDA.TestRoom.EditorTools. Source: `Assets/DoDA/TestRoom/Editor/InventoryScreenSetup.cs`.

Ticket 26: adds the temporary inventory screen to the open TestRoom scene (same pattern as the FOIMS-X overlay setup).

| Member | Kind | Summary |
|---|---|---|
| `Add()` | method | The menu command DoDA, Add Inventory Screen to TestRoom. It logs a message and does nothing when the open scene already has an Inventory Screen. |

### TestRoomSceneBuilder

Kind: public class. Namespace: DoDA.TestRoom.EditorTools. Source: `Assets/DoDA/TestRoom/Editor/TestRoomSceneBuilder.cs`.

Builds Assets/Scenes/TestRoom.unity. Refuses to run if the scene already exists. Never touches SampleScene.

| Member | Kind | Summary |
|---|---|---|
| `Build()` | method | The menu command DoDA, Build Test Room Scene. It stops with an error when the scene file already exists. |
