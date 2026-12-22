# Script Reference: Gameplay

Status: reference snapshot of the Unity-DoDA C# code (Ticket 31, item 7). It lists each type and each public or protected member with the summary written in the source, at Unity commit 8d008d4 (2026-12-21).
Editable source: source/script-reference-gameplay.md. Generated output: pages/script-reference-gameplay.html. Edit the Markdown source, not the HTML.
Ticket: [Ticket 31](../Unity-DoDA_Ticket_31.md). Standard: [Code Documentation Standard](code-documentation-standard.html). Index: [Script Reference](script-reference.html).

The summaries come from the XML documentation comments in the C# files. A summary says what a member is for; the design decisions are in the register records that the code comments cite. Private members and private serialized fields are not listed.

## Runtime

Folder group: assembly definition DoDA.Gameplay.

### ReachPhase

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/HalfReachLogic.cs`.

The phase of the half-reach animation. Reach and Back belong to the empty-hand reach. Lower, RaiseEmpty, LowerNew and RaiseHeld are the four steps of the occupied-hand sequence.

Values, written on one line in the source: `Idle`, `Out`, `Back`, `Lower`, `RaiseEmpty`, `LowerNew`, `RaiseHeld`.

### ReachStyle

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/HalfReachLogic.cs`.

The style of the animation. Reach: the empty hand reaches out half-way. LowerRise: the occupied hand plays the four-step sequence.

Values, written on one line in the source: `Reach`, `LowerRise`.

### HalfReachLogic

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/HalfReachLogic.cs`.

The timing rules of the half-reach placeholder animation. Amount runs 0 to 1.

| Member | Kind | Summary |
|---|---|---|
| `Phase` | property | The current phase. Idle when nothing is playing. |
| `Style` | property | The style of the animation that is playing, or that played last. |
| `Amount` | property | How far the hand has moved, 0 to 1. For Reach, 1 is the half-way point; for LowerRise, 1 is the lowest point of the hand. |
| `Cycles` | property | How many reach cycles have started since Start. It stays 1 unless the reach repeats. |
| `Active` | property | Whether an animation is playing. |
| `HandEmpty` | property | True while the occupied hand holds nothing, during RaiseEmpty and LowerNew. |
| `BlocksFire` | property | True while a LowerRise sequence plays. The shooter holds fire during it. |
| `HalfReachLogic(float outSeconds, float backSeconds)` | constructor | Creates the timing rules. Both times are at least 0.01 seconds. |
| `Start(ReachStyle style, bool repeat)` | method | Starts a reach or a sequence. It does nothing while one is already playing. |
| `ConsumePeak()` | method | Returns true once after the peak of the reach or the interaction point of the sequence, then clears it. |
| `Cancel()` | method | Stops any repeat and turns the animation back: an outgoing reach goes back, and a sequence that has not yet signaled the interaction reverses to RaiseHeld. |
| `Update(float dt, bool targetValid, bool fired)` | method | Advances the animation by dt seconds. Looking away or firing cancels a Reach; looking away before the interaction cancels a LowerRise, and firing does not change it. |

### InventoryEntry

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/Inventory.cs`.

One stack of a single item in an Inventory: the item, how many, and where it sits in the grid.

| Member | Kind | Summary |
|---|---|---|
| `Item` | property | The item this stack holds. |
| `Count` | property | How many items the stack holds, up to the item stack limit. |
| `X` | property | The column of the stack top-left corner in the grid. |
| `Y` | property | The row of the stack top-left corner in the grid. |
| `Rotation` | property | The number of quarter turns the footprint is turned, 0 to 3. |

### Inventory

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/Inventory.cs`.

A grid inventory: stacks of items placed as rotatable footprints on a grid sized from the capacity.

| Member | Kind | Summary |
|---|---|---|
| `Inventory(int capacity)` | constructor | Creates an inventory with a grid sized from the capacity. |
| `Inventory(InventoryGridLayout layout)` | constructor | Creates an inventory with a given layout, such as an exact rectangle for a vase return grid. |
| `Layout` | field | The grid layout: its width, its rows and which cells are enabled. |
| `Capacity` | field | The number of enabled cells in the grid. |
| `Entries` | field | A read-only view of the stacks in the inventory. |
| `TotalCount(string itemId)` | method | The total number of items with the given item id, summed over all stacks. |
| `CellsOf(InventoryEntry entry)` | method | The grid cells a stack covers now, with its rotation and position applied. |
| `Add(ItemDefinition item, int count)` | method | Adds items, topping up existing stacks first, then placing new stacks. |
| `TryPlace(ItemDefinition item, int count, int rotation, int x, int y, out InventoryEntry entry)` | method | Places a new stack at the given top-left corner and rotation, without merging it into existing stacks. |
| `TryMove(InventoryEntry entry, int x, int y)` | method | Moves a stack so its top-left corner is at the given cell, keeping its rotation. |
| `CanMove(InventoryEntry entry, int x, int y)` | method | Checks the same move as TryMove without changing the stack. |
| `TryFindMoveCovering(InventoryEntry entry, int cellX, int cellY, out int x, out int y)` | method | Finds the placement nearest to the current one, with the same rotation, whose footprint covers the given cell. Used for click-to-move. |
| `Clone()` | method | A deep copy with the same layout and the same stacks in the same places and order. Used to preview changes. |
| `TryMoveCovering(InventoryEntry entry, int cellX, int cellY)` | method | Moves a stack to the placement that TryFindMoveCovering finds for the given cell. |
| `TryRotate(InventoryEntry entry)` | method | Turns a stack one quarter turn, keeping its top-left corner when the turned shape still fits there, otherwise shifting it to the nearest placement that still covers a cell it holds now. |
| `Remove(InventoryEntry entry)` | method | Removes a stack from the inventory. |
| `AutoStack()` | method | Merges stacks of the same item, filling earlier stacks first and removing emptied ones. |
| `AutoSort()` | method | Stacks, then lays everything out again. |
| `SetCapacity(int capacity)` | method | Changes the capacity. Stacks that still fit where they are stay put; otherwise the inventory is stacked and repacked. |

### InventoryGridLayout

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/InventoryGridLayout.cs`.

The shape of an inventory grid: its width, its rows and which cells are enabled.

| Member | Kind | Summary |
|---|---|---|
| `Capacity` | property | The number of enabled cells. |
| `Width` | property | The number of columns. |
| `Rows` | property | The number of rows. |
| `WidthFor(int capacity)` | method | The grid width for a capacity: the square root rounded up, and 0 for a capacity of 0. |
| `Create(int capacity)` | method | Creates the layout for a capacity, with full rows first and a centered partial last row. |
| `CreateRect(int width, int rows)` | method | A full rectangle of enabled cells, used by the vase return grids. The capacity is width times rows. |
| `IsEnabled(int x, int y)` | method | Whether the cell is inside the grid and enabled. |

### ItemShape

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ItemShape.cs`.

Rotation and size helpers for item footprints, which are lists of grid cells.

| Member | Kind | Summary |
|---|---|---|
| `Rotate(IReadOnlyList<ItemCell> cells, int quarterTurns)` | method | Rotates a footprint by quarter turns and moves it so its top-left corner is at 0,0. The result is sorted by row, then column. |
| `Width(ItemCell[] cells)` | method | The width of a footprint in cells: the largest column plus one. |
| `Height(ItemCell[] cells)` | method | The height of a footprint in cells: the largest row plus one. |

### LoadoutResult

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/Loadout.cs`.

The outcome of a loadout change: whether it worked, a message, and the items that no longer fit.

| Member | Kind | Summary |
|---|---|---|
| `Ok` | field | True when the change was made. |
| `Message` | field | A short text that says what happened or why nothing changed. |
| `Dropped` | field | The items, with how many of each, that did not fit after the change and were dropped. |

### Loadout

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/Loadout.cs`.

Worn items and the grid they feed. The grid capacity is the base capacity plus the capacity of the worn items.

| Member | Kind | Summary |
|---|---|---|
| `Loadout(int baseCapacity)` | constructor | Creates a loadout with nothing worn and a grid of the base capacity, which is at least 0. |
| `BaseCapacity` | property | The grid capacity before any worn item adds to it. |
| `Grid` | field | The grid the carried items sit in. It can be replaced by a new Inventory when a change forces a full re-layout, so do not keep a reference to it. |
| `WornCapacity` | field | The capacity added by the worn items. |
| `TotalCapacity` | field | The base capacity plus the capacity of the worn items. |
| `TotalWeightKg` | field | The kilograms carried: grid stacks times their count, plus the worn items. Information only; there is no weight limit. |
| `SlotKeyOf(ItemDefinition def)` | method | The slot an item is worn in: its worn category, or BELT: plus its belt sub-category. Null when it cannot be worn. |
| `WornIn(string slotKey)` | method | The item worn in the given slot, or null when the slot is empty. |
| `WornItems()` | method | The worn items with their slot keys, sorted by slot key. |
| `Clone()` | method | A deep copy of the loadout, including a copy of the grid. Used to preview changes. |
| `Wear(InventoryEntry entry)` | method | Moves one item from a grid stack into its worn slot and puts a previously worn item in that slot back into the grid. |
| `Unequip(string slotKey)` | method | Takes the item off the given slot and puts it back into the grid. |
| `SetBaseCapacity(int value)` | method | Changes the base capacity and lays the grid out again if stacks no longer fit. |
| `PreviewWear(InventoryEntry entry)` | method | Shows what Wear would do, on a copy, without changing the loadout. |
| `PreviewUnequip(string slotKey)` | method | Shows what Unequip would do, on a copy, without changing the loadout. |
| `PreviewBaseCapacity(int value)` | method | Shows what SetBaseCapacity would do, on a copy, without changing the loadout. |

### OverflowPolicy

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/OverflowPolicy.cs`.

Plain rules for the auto-drop option and for how much of a pickup was taken.

| Member | Kind | Summary |
|---|---|---|
| `NeedsPrompt(bool autoDropOnCapacityLoss, int droppedStacks)` | method | Whether to ask the player first: true when a change leaves stacks without room and the auto-drop option is off. |
| `Taken(int requested, int notPlaced)` | method | How many items of a pickup went into the inventory, given how many Inventory.Add could not place. |

### PlayerMovementLogic

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PlayerMovementLogic.cs`.

The stance, speed, lean and tip-toe rules, with no engine dependency.

| Member | Kind | Summary |
|---|---|---|
| `SpeedMode` | property | Whether the player walks or runs by default. |
| `Stance` | property | The current stance. |
| `IsCrouching` | property | Whether the player is crouching. |
| `IsProne` | property | Whether the player is prone. |
| `IsSprinting` | property | Whether the player is sprinting: sprint is wanted, the player moves forward and stands upright. |
| `Speed` | property | The movement speed in units per second for the current gait and stance. |
| `Height` | property | The current capsule height in units. It moves toward the height of the stance. |
| `EyeHeight` | property | The current eye height in units, including the tip-toe raise. |
| `LeanAmount` | property | How far the lean has moved, from -1 (left) to 1 (right). |
| `LeanDirection` | property | The lean wanted after the checks: -1 left, 0 none, 1 right. |
| `LeanAimActive` | property | True while a lean is wanted or the left and right lean keys are still held together. |
| `TipToeAmount` | property | How far the tip-toe raise has moved, from 0 to 1. |
| `LeanOffset` | property | The sideways offset of the view for the current lean. |
| `LeanRollDegrees` | property | The roll of the view in degrees for the current lean. Leaning right rolls the view to a negative angle. |
| `PlayerMovementLogic(PlayerMovementSettings settings)` | constructor | Creates the rules from the settings, starting standing and walking. |
| `HeightFor(Stance stance)` | method | The capsule height for a stance: the standing height times the crouch or prone fraction. |
| `TipToeEyeHeightFor(Stance stance)` | method | The eye height that tip-toe reaches in a stance. |
| `Step(MovementInput input, float deltaTime)` | method | Advances the rules by one frame: stance, speed, sprint, lean, tip-toe, height and eye height. |

### MovementInput

Kind: public struct. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PlayerMovementLogic.cs`.

One frame of movement input and of the blocking checks the rules need. The caller fills it and passes it to Step.

| Member | Kind | Summary |
|---|---|---|
| `MoveForward` | field | Forward (positive) or back (negative) movement input. Sprint needs a value above 0.1. |
| `MoveRight` | field | Sideways movement input. Positive is right. |
| `SprintHeld` | field | True while the sprint key is held. Used when sprint is in hold mode. |
| `SprintPressed` | field | True on the frame the sprint key is pressed. Used when sprint is in toggle mode. |
| `CrouchHeld` | field | True while the crouch key is held. Used when crouch is in hold mode. |
| `CrouchTapped` | field | True on the frame a crouch press counts as a tap. It toggles crouch when crouch is in toggle mode. |
| `CrouchHoldStarted` | field | True on the frame a crouch press counts as a hold. It toggles prone when crouch is in toggle mode. |
| `PronePressed` | field | True on the frame the prone key is pressed. It toggles prone. |
| `WalkRunTogglePressed` | field | True on the frame the walk and run toggle is pressed. |
| `LeanLeftHeld` | field | True while the lean left key is held. Left and right held together mean tip-toe. |
| `LeanLeftPressed` | field | True on the frame the lean left key is pressed. Used when lean is in toggle mode. |
| `LeanRightHeld` | field | True while the lean right key is held. Left and right held together mean tip-toe. |
| `LeanRightPressed` | field | True on the frame the lean right key is pressed. Used when lean is in toggle mode. |
| `StandBlocked` | field | True when something blocks the player from standing, so the stance cannot be taller than crouching. |
| `CrouchBlocked` | field | True when something also blocks crouching, so the player stays prone. It matters only while StandBlocked is true. |
| `TipToeBlocked` | field | True when something blocks tip-toe. |
| `LeanLeftBlocked` | field | True when something blocks a lean to the left. |
| `LeanRightBlocked` | field | True when something blocks a lean to the right. |

### SpeedMode

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PlayerMovementLogic.cs`.

Whether the player walks or runs by default. Sprint is separate and is not part of this mode.

Values, written on one line in the source: `Walk`, `Run`.

### Stance

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PlayerMovementLogic.cs`.

The stance of the player. Standing is the tallest. A higher enum value is a shorter stance.

Values, written on one line in the source: `Standing`, `Crouching`, `Prone`.

### ActivationMode

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PlayerMovementSettings.cs`.

Whether a key works while it is held, or by pressing once to start and again to stop.

Values, written on one line in the source: `Hold`, `Toggle`.

### PlayerMovementSettings

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PlayerMovementSettings.cs`.

The tunable movement values, shown in the Inspector.

| Member | Kind | Summary |
|---|---|---|
| `walkSpeed` | field | The walking speed in units per second. |
| `runSpeed` | field | The running speed in units per second. |
| `sprintSpeed` | field | The sprint speed in units per second. |
| `crouchSpeedMultiplier` | field | The fraction of the gait speed used while crouched. |
| `proneSpeedMultiplier` | field | The fraction of the gait speed used while prone. |
| `standingHeight` | field | The collision capsule height in units while standing. |
| `crouchHeightFraction` | field | The crouch height as a fraction of the standing height. |
| `proneHeightFraction` | field | The prone height as a fraction of the standing height. |
| `standingEyeHeight` | field | The camera height above the feet while standing, in units. |
| `stanceChangeSpeed` | field | How fast the height and the view change between stances. |
| `tipToeRaise` | field | The extra view height in units when standing and holding both lean keys. |
| `crouchTipToeEyeFraction` | field | The view height while crouched and holding both lean keys, as a fraction of the standing eye height. |
| `leanOffset` | field | The sideways camera shift in units at full lean. |
| `leanRollDegrees` | field | The camera tilt in degrees at full lean. |
| `leanSpeed` | field | How fast the lean and the tip-toe ramp in and out. |
| `leanChordSeconds` | field | The seconds a single lean key must be held before the lean starts. |
| `sprintMode` | field | Whether sprint works while the key is held or by toggling. |
| `crouchMode` | field | Whether crouch works while the key is held or by toggling. |
| `leanMode` | field | Whether lean works while the key is held or by toggling. |
| `allowLeanWhileSprinting` | field | Whether the player can lean during a sprint. |

### PressTimer

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/PressTimer.cs`.

Tells a tap (short press, reported on release) from a hold (press kept past a threshold) for one key.

| Member | Kind | Summary |
|---|---|---|
| `Tapped` | property | True for one update when a short press is released. |
| `HoldStarted` | property | True for one update when the press has been held long enough to count as a hold. |
| `HeldLong` | property | True while the press is held past the hold threshold. |
| `Update(bool pressed, float deltaTime, float tapMaxSeconds, float holdSeconds)` | method | Feeds one frame of the key state. |

### RoseReturnBook

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/RoseReturnBook.cs`.

All the vase return grids of a scene, and the hidden check of where each piece ended up.

| Member | Kind | Summary |
|---|---|---|
| `RoseReturnBook(IEnumerable<VaseReturn> source)` | constructor | Creates the book from the vase grids and makes each grid accept only items that are vase pieces. |
| `Vases` | field | The vase return grids in the book. |
| `PieceOf(ItemDefinition item)` | method | The piece for an item, or null when the item is not a piece of any vase in the book. |
| `IsPiece(ItemDefinition item)` | method | Whether the item is a piece of any vase in the book. |
| `StateOf(VasePiece piece, Inventory carried)` | method | Where a piece is now: right, misplaced, in another vase, carried or dropped. |
| `Count(Inventory carried)` | method | Counts the pieces in each state. |

### ShotSource

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

Where a shot record came from. Only Shot exists for now.

Values, written on one line in the source: `Shot`.

### ShotRecordKeeper

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

Keeps the last shot and the last hit.

| Member | Kind | Summary |
|---|---|---|
| `LastShot` | property | The most recent shot, hit or miss. |
| `LastHit` | property | The most recent shot that hit something. |
| `ShotsFired` | property | The number of shots recorded. |
| `HitsLanded` | property | The number of recorded shots that hit. |
| `Record(LastHitRecord record)` | method | Records a shot: sets Fired, updates LastShot and the counts, and updates LastHit when the shot hit. |

### LastHitRecord

Kind: public struct. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

One shot, hit or miss.

| Member | Kind | Summary |
|---|---|---|
| `Fired` | field | True for a recorded shot. |
| `Hit` | field | True when the shot hit something. |
| `Aimed` | field | Whether the shot was an aimed shot. |
| `Hand` | field | The hand that was active for the shot. |
| `TipToe` | field | Whether the shot started from the tip-toe origin. |
| `Source` | field | Where the record came from. |
| `TimeSeconds` | field | The time of the shot in seconds. |
| `Origin` | field | Where the shot started. |
| `Direction` | field | The direction of the shot. |
| `Point` | field | The hit point. |
| `Normal` | field | The surface normal at the hit point. |
| `Distance` | field | The distance from the origin to the hit point. |
| `ObjectName` | field | The name of the object that was hit. |

### HandSelector

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

Chooses which hand holds the weapon.

| Member | Kind | Summary |
|---|---|---|
| `Current` | property | The hand that holds the weapon now. |
| `HandSelector(HandSide start)` | constructor | Creates the selector with the starting hand. |
| `Update(int leanDirection, bool aimActive, float reticleX, float bandFraction, bool lockWhileLeaning)` | method | Feeds the selector one frame of lean and reticle state. |

### ImpactMath

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

Helpers for the push a shot gives a physics prop.

| Member | Kind | Summary |
|---|---|---|
| `Impulse(Vector3 shotDirection, float magnitude)` | method | The impulse vector: the shot direction scaled by the magnitude. It is zero for a zero direction, and a negative magnitude counts as 0. |

### SpreadMath

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

Spread of shots inside a cone, and the direction after a spread offset.

| Member | Kind | Summary |
|---|---|---|
| `Offset(float spreadDegrees, float u1, float u2, out float yawDegrees, out float pitchDegrees)` | method | Turns two random numbers in 0..1 into a yaw and pitch offset inside a cone of the given half angle. |
| `Apply(Vector3 direction, float yawDegrees, float pitchDegrees)` | method | Turns a direction by the yaw and pitch offsets in degrees. A zero direction is returned unchanged. |

### TriggerGate

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

Semi-automatic trigger: one shot per new press, and never closer together than the minimum interval.

| Member | Kind | Summary |
|---|---|---|
| `LastShotTime` | property | The time of the last shot that was allowed, or negative infinity before the first. |
| `TryFire(bool pressedThisFrame, float now, float minIntervalSeconds)` | method | Decides whether a shot is allowed now. |
| `Reset()` | method | Forgets the last shot time, so the next press can fire at once. |

### ShotSettings

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

The tunable values of the ray cast shot, shown in the Inspector.

| Member | Kind | Summary |
|---|---|---|
| `maxDistance` | field | The longest distance in world units that a shot can reach. |
| `impulse` | field | The strength of the push on a physics prop at the hit point. |
| `minIntervalSeconds` | field | The shortest time in seconds between two shots. |
| `hipSpreadDegrees` | field | The random spread in degrees (half angle of a cone) when the aim box is closed. |
| `aimedSpreadDegrees` | field | The random spread in degrees (half angle of a cone) when the aim box is open. |
| `markerSeconds` | field | How long in seconds the debug marker stays at the last hit point. |
| `rayVisibleSeconds` | field | How long in seconds the debug ray line stays visible after a shot. |
| `rayWidth` | field | The thickness of the debug ray line in world units. |
| `rightHandOffset` | field | Where the right hand muzzle is, relative to the camera. The left hand is its mirror image across the camera. |
| `handSwitchBandFraction` | field | The half width of the middle hold band in the aim box, as a fraction of the box half width. |
| `lockHandWhileLeaning` | field | Whether the hand stays on the lean side while a lean is held. |
| `tipToeOriginOffset` | field | Where shots and the visible line start while tip-toe is active, relative to the camera. |

### HandSide

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/ShotLogic.cs`.

The hand that holds the weapon.

Values, written on one line in the source: `Left`, `Right`.

### VasePiece

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/VaseReturn.cs`.

One ROSE piece of a vase. It owns its own copy of the item definition, so it stays the same piece through every inventory move, repack and sort.

| Member | Kind | Summary |
|---|---|---|
| `Item` | property | The item definition of the piece. It is a copy owned by the piece, so the piece keeps its identity. |
| `Label` | property | The label of the piece: the label given for it, or the item display name when none was given. |
| `HomeKey` | property | The key of the vase this piece belongs to. |
| `TargetX` | property | The column the top-left corner of the footprint must be returned to. |
| `TargetY` | property | The row the top-left corner of the footprint must be returned to. |
| `TargetRotation` | property | The number of quarter turns the piece must be returned with. |

### PieceState

Kind: public enum. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/VaseReturn.cs`.

Where a piece is now.

Values, written on one line in the source: `Right`, `Misplaced`, `OtherVase`, `Carried`, `Dropped`.

### ReturnCounts

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/VaseReturn.cs`.

The number of pieces in each PieceState.

| Member | Kind | Summary |
|---|---|---|
| `Right` | field | The number of pieces that are right. |
| `Misplaced` | field | The number of pieces that are misplaced in their own vase. |
| `OtherVase` | field | The number of pieces that are in another vase. |
| `Carried` | field | The number of pieces that are carried. |
| `Dropped` | field | The number of pieces that are dropped. |
| `Total` | field | The number of pieces counted, in every state. |

### VaseReturn

Kind: public class. Namespace: DoDA.Gameplay. Source: `Assets/DoDA/Gameplay/Runtime/VaseReturn.cs`.

The return grid of one vase: an exact rectangle that holds one footprint for each ROSE of the vase.

| Member | Kind | Summary |
|---|---|---|
| `Key` | property | The key that identifies the vase. |
| `DisplayName` | property | The name of the vase for display. |
| `Grid` | field | The grid that holds the pieces that are in the vase now. |
| `Pieces` | field | The pieces that belong to this vase, whether or not they are in its grid. |
| `LocationCount` | field | The number of 3D slots in the vase, which is the number of ROSE pieces it belongs to. |
| `Accepts` | property | Tells which items may be placed in this vase grid, which are the ROSE pieces only. Set by RoseReturnBook. |
| `Create(string key, string displayName, IList<ItemDefinition> prototypes, IList<string> labels)` | method | Creates a vase return grid with one footprint per prototype, in a row from left to right, each piece placed at its target. |
| `Copy(ItemDefinition d)` | method | A copy of an item definition with the same values, so that a piece owns its own definition. |
| `SlotAssignment()` | method | The piece shown in each 3D slot, from the leftmost slot (index 0) to the rightmost. An empty slot is null. |
| `OccupantAt(int index)` | method | The piece shown in the 3D slot with the given index, or null when the slot is empty or the index is out of range. |
| `LocationOf(ItemDefinition item)` | method | The index of the 3D slot that shows the item, or -1 when it is not shown. |
| `EntryOf(ItemDefinition item)` | method | The grid stack that holds the item, or null when the item is not in this vase grid. |
| `TakeOut(InventoryEntry entry, Inventory carried, out string message)` | method | F on a shown model, or the take-out button: moves the piece from the vase grid into the carried grid. |
| `TakeFromLocation(int index, Inventory carried, out string message)` | method | Takes out the piece shown in the 3D slot with the given index, as TakeOut does. |
| `Place(InventoryEntry carriedEntry, Inventory carried, int x, int y, out string message)` | method | Places a carried piece in this vase grid with its top left footprint cell at x, y and its current rotation. The result says nothing about whether the place is right. |

## Tests

Folder group: assembly definition DoDA.Gameplay.Tests.

| Test class | Summary | Source file |
|---|---|---|
| `HalfReachLogicTests` | EditMode tests for HalfReachLogic: the reach out and back, its single peak signal, the repeat, looking away, firing, and the lower and rise variant. | `Assets/DoDA/Gameplay/Tests/Editor/HalfReachLogicTests.cs` |
| `HandSelectorTests` | EditMode tests for HandSelector: the hand follows a lean or the reticle entering a zone of the aim box, the hold band, the lock while leaning, and the ShotSettings defaults for the hand. | `Assets/DoDA/Gameplay/Tests/Editor/HandSelectorTests.cs` |
| `InventoryGridLayoutTests` | EditMode tests for InventoryGridLayout: width and rows from the capacity, the centered last row, the enabled cells and the cells outside the grid. | `Assets/DoDA/Gameplay/Tests/Editor/InventoryGridLayoutTests.cs` |
| `InventoryMoveTests` | EditMode tests for moving and rotating inventory entries: MoveCovering, CanMove and TryRotate. | `Assets/DoDA/Gameplay/Tests/Editor/InventoryMoveTests.cs` |
| `InventoryTests` | EditMode tests for Inventory: rotating shapes, add, place, move, rotate, remove, auto stack, auto sort and set capacity. | `Assets/DoDA/Gameplay/Tests/Editor/InventoryTests.cs` |
| `LoadoutTests` | EditMode tests for Loadout: slot keys, wearing and unequipping items, the capacity of worn items, previews, cloning and the total weight. | `Assets/DoDA/Gameplay/Tests/Editor/LoadoutTests.cs` |
| `PlayerMovementLogicTests` | EditMode tests for PlayerMovementLogic: speeds, sprint, crouch and prone, ceiling blocks, stance heights, lean and tip-toe. | `Assets/DoDA/Gameplay/Tests/Editor/PlayerMovementLogicTests.cs` |
| `PressTimerTests` | EditMode tests for PressTimer: a short press is a tap, and a long press starts a hold once. | `Assets/DoDA/Gameplay/Tests/Editor/PressTimerTests.cs` |
| `ShotLogicTests` | EditMode tests for the shot logic: TriggerGate, SpreadMath, ImpactMath, the ShotSettings defaults and ShotRecordKeeper. | `Assets/DoDA/Gameplay/Tests/Editor/ShotLogicTests.cs` |
| `TestCells` | Shared helper of the inventory tests: turns a cell list such as 0,0;1,0 into item cells. Static helper only; nothing creates an instance of this class. | `Assets/DoDA/Gameplay/Tests/Editor/TestCells.cs` |
| `VaseReturnTests` | EditMode tests for VaseReturn: the vase grids and their starting pieces, take out and place, the piece states, rejected pieces and the 3D slot assignment. | `Assets/DoDA/Gameplay/Tests/Editor/VaseReturnTests.cs` |
| `WorldPickupLogicTests` | EditMode tests for WorldPickupLogic: when the drop prompt shows and how many items are taken. | `Assets/DoDA/Gameplay/Tests/Editor/WorldPickupLogicTests.cs` |
