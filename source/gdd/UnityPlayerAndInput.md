# Unity Player and Input

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Time and Saves](UnityTimeAndSaves.html) and [Data Delivery Contract](DataDeliveryContract.html). The owner approved the architecture below as proposals and gave the input rules on December 11, 2026 (GDD-796 to GDD-804). Parts marked proposed or open are not decided.

## Source GDD pages

- [Player Character](PlayerCharacter.html), [Player Combat and Movement](PlayerCombatAndMovement.html), [Input Bindings](InputBindings.html) and [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html).
- [Input Actions Catalog](InputActionsCatalog.html) and [Input Bindings Catalog](InputBindingsCatalog.html).
- The Workbench export `input_binding_catalog.json` (schema `doda.input_binding_catalog`, tool version 0.2.0, generated 2026-12-10, `authoringOnly` true, `runtimeImplemented` false).
- The Unity test-map scripts `FieldInputRouter.cs`, `ReticleAim.cs` and `TestRoomPlayerMover.cs`.

## Precedence rule

When sources disagree, the newest dated owner decision governs (GDD-796). The Input Bindings page keeps older text beside newer decisions, so each item below names the decision it follows. The exported JSON is older than some decisions and is flagged for a separate Workbench update, which is not approved here.

## Key map

Status: assembled from owner decisions dated December 1, December 2 and December 11, 2026 (GDD-800 to GDD-804). Timings and other values are placeholders.

| Key | Action | Note |
| --- | --- | --- |
| Left mouse | Primary action, the fire button | Single weapon: fire. Dual wield: fire the active hand. Akimbo: fire the left weapon |
| Right mouse | Aim box in single weapon and dual wield. Fire the right weapon in akimbo | In dual wield the aim box aims the active hand only, and the other weapon stays muzzle up and inactive |
| V | Secondary action, contextual | Single weapon: whatever the weapon secondary property sets, for example swap hand or shoulder, or rack on a shotgun. Dual wield: swap the active hand, with the aim box on or off. Akimbo: enable the aim box so both weapons aim as one, hold or toggle chosen in the input options menu |
| 4 | Tertiary action, contextual | Single weapon: tap performs the weapon tertiary property, which defaults to cycling fire mode on weapons with a fire selector, and hold is unused. Other tertiary examples are an alternate grip or an ADS toggle. Dual wield and akimbo: the same tertiary action, tap acts on the right-hand weapon and hold on the left-hand weapon. The weapon secondary action is not available in these modes |
| R | Tap reloads. Hold clears a jam | One reload binding in all modes. See the reload rule below |
| C | Cycles hand mode | Akimbo to dual wield, dual wield to single weapon, single weapon to dual wield. Closes the aim box |
| B | Toggles akimbo | December 1 |
| X | Toggles swap lock | December 1 |
| Q, E | Tap activates the left or right hand. Hold leans and aims that hand. Both together are tip-toe | December 1 |
| 1 to 3 | Weapon slots, filled from the inventory | December 2, replacing the four-slot decision |
| TAB | Opens TAPLINE | The TAPLINE design is undecided |
| Z | Prone or hide | December 1 |
| Left Ctrl | Tap crouches, hold goes prone | December 1 |
| Escape | Exit, cancel and pause menu. Cannot be rebound | December 11 |

## Conflicts and superseded items

- The exported JSON binds C to "Change fire mode". Fire mode is now a tap on key 4, and C is the hand-mode cycle. The export also still has V tap as swap hands in akimbo, V hold as akimbo aim, and R acting on the active hand. All of these are stale.
- The JSON has 9 actions and 9 bindings (7 active). It has no actions for the hand-mode toggles, slots, stances, lean, TAPLINE or the movement inputs, and its contexts have no dual wield entry.
- Superseded by the December 11 rules: V tap swaps hands in akimbo, V hold aims in akimbo, R and key 4 act on the active hand, and holding the tertiary key changes fire mode (fire mode is now a tap on key 4 in single weapon mode).
- Four weapon slots (December 1) and clear-a-jam on key 4 are superseded by December 2: three slots, and hold R racks and clears a jam.
- The Player Character page says akimbo is pistol-only, and the Input Bindings page lists pistols, SMGs and one-handed sawed-off shotguns for dual wield. The owner has decided that eligibility is one per-weapon tag, so both class lists are stale, and no sawed-off shotgun is planned.
- Player Combat and Movement uses inputs that no catalog row binds: sprint, walk, jump, melee, shield raise and interact.
- The catalog `key` column holds keyboard and mouse values only. GDD-587 describes gamepad stick input.

## Input layer design

Approved as proposals, recorded as GDD-797 and GDD-799.

- `InputCatalogDef` and `InputCatalogBuilder` read `input_binding_catalog.json` and build the Input System actions in code. Each built binding keeps the catalog `bindingId`.
- Trigger mapping: ON_TAP uses the Tap interaction with `tapMs`, ON_HOLD uses the Hold interaction with `holdMs`, ON_DOUBLE_TAP uses a multi-tap interaction, and ON_PRESS and ON_RELEASE use press behaviors. The 250 ms durations are placeholders.
- Two action maps separate modes: field and UI. This replaces the temporary Tab toggle in `FieldInputRouter`.
- `HandModeController` is a plain C# state machine for single weapon, dual wield and akimbo. Dual wield has an active hand and a `Swap()` method that works at any time. Akimbo has no active hand. The aim box state is separate from the mode. It is unit-testable without a scene.
- The existing `FieldInputRouter`, `ReticleAim` and `TestRoomPlayerMover` stay unchanged for now. The router becomes the thin layer that reads the built actions.
- `InputSystem_Actions.inputactions` (maps Player and UI) looks like the project template. Whether anything references it has not been checked.

## Contextual action slots

Status: the rules are owner decisions (GDD-800, GDD-804). The data pattern is a proposal awaiting confirmation (GDD-806).

- Each weapon and wieldable has three action slots in its properties: primary, secondary and tertiary. A slot holds an ability ID or is empty. The weapon entry sets what each slot does, in Unity and the Workbench. Weapons store no keys.
- A small authored mode table says what each input slot does in each hand mode. In single weapon mode, V and 4 map to the weapon secondary and tertiary. In dual wield, V maps to the system ability swap-active-hand and key 4 maps to the weapon tertiary. In akimbo, V maps to the system ability enable-aim-box and key 4 maps to the weapon tertiary. The weapon secondary is not available in dual wield and akimbo. There is no shifting of the secondary to key 4.
- Each ability carries a flag for the modes it allows. Swap hand or shoulder is single-weapon-only.
- Fire mode defaults to the tertiary slot on weapons with a fire selector. This is authored data that a weapon can override. A non-blocking Workbench warning is proposed for a weapon with more than one fire mode and no fire mode ability in either slot.
- Dual wield and akimbo eligibility is one tag in the weapon entry, with no weapon allowed in one mode and not the other. The `HandModeController` asks both weapons and holds no class list. All machine pistols carry the tag and only some SMGs do. No sawed-off shotgun is planned, and if one is added it will not be dual wieldable and will reload without racking.
- Move to the other hand and swap shoulder and trigger hands are one ability, and the weapon entry selects the animation. The player character is ambidextrous, with no penalty for either hand. Once the SMG prop exists, SMGs in single weapon mode will be held with both hands.
- In Unity an `ActionSlotResolver` takes the mode, the input slot and the hand, and returns the ability to run. Abilities are small classes picked by ID from a registry.
- Primary action in akimbo is split by mouse button, with one click per hand. The mouse buttons are system-mapped by mode, as in the key map above.
- Moving the Workbench catalogs to three action slots, an ability catalog, the mode table, the dual wield tag and a dual wield context are Workbench changes and are not approved here.

## Reload and jam rule

Recorded as GDD-801.

- There is one reload binding, tap R, in all modes. It reloads the wielded weapon with the lowest fraction of magazine capacity. Full magazines are skipped.
- A tie goes to the last weapon fired in akimbo, and to the active hand in dual wield.
- Each further tap reloads the next-lowest weapon, which follows from the reloaded weapon being full.
- Hold R clears jams. With several jammed weapons, the weapon that jammed first is cleared first, so a jam queue ordered by jam time is needed.

## Aim input latch and options

Recorded as GDD-802.

- Pressing C while the aim box is on closes it. The aim input (right click or V) is cancelled and does nothing until the player releases it and presses it again. A latch flag that requires a release clears itself on the next release.
- A hold or toggle option in the input options menu applies to both aim box inputs, V in akimbo and right click in single weapon and dual wield. Here "hold" means keeping the key down while aiming. It is built from press and release events and a per-player setting, not from the 250 ms Hold interaction.

## Rebinding

Recorded as GDD-803.

- Every key and button can be rebound except Escape, which stays fixed for exit, cancel and the pause menu.
- Unity's Input System supports runtime interactive rebinding and saving binding overrides as JSON. Overrides are stored by the catalog `bindingId`, so they survive catalog updates, and an override with an unknown ID is ignored.
- Overrides are proposed to live in the profile settings, as in [Save and Profiles](SaveAndProfiles.html). Whether a save-globally option exists is open.
- A key shared by two active bindings in overlapping contexts shows a warning and does not block, matching the Workbench rule. The owner has not stated any limit on shared keys.
- The rebinding screen and gamepad bindings are not designed. Gamepad rebinding needs a catalog column beyond `key`.

## Player motor design

Approved as proposals, recorded as GDD-798 and GDD-799. All values are placeholders.

- Tunable numbers live in a `PlayerTuningDef` ScriptableObject edited in the Inspector, not in the Workbench, until they settle.
- Movement keeps the `CharacterController` approach of the test map, driven by `Time.deltaTime`, since the field layer runs in real time.
- Stances: crouch is 0.5 and prone is 0.25 of full height, as Inspector fractions. A stance change resizes the controller height and center and moves the camera. Standing up first checks for headroom with a capsule overlap test.
- `StaminaState` is a plain class. Sprint drains per second. Melee, jump and vault cost a fixed amount per action. Recovery order from fastest to slowest: crouch still, stand still, crouch walk, walk. Running is neutral. At zero the player drops to running speed, and sprint returns only after stamina passes a threshold, so it cannot flicker.
- Lean: holding Q or E smooths a lateral offset and roll on a camera pivot, clamped to a tunable maximum. Q and E together raise the camera by `tipToeRaiseMeters`.
- Aim box: keep `ReticleAim`. In dual wield the reticle side picks the hand, with a hysteresis band of 30 percent of the yaw limit on each side as in the legacy prototype. The legacy yaw limit of 12.0 is in map units and is not a Unity value.

## Tests

EditMode, no scene: the catalog loader and builder (trigger mapping, IDs, durations), the `HandModeController` transitions including the C cycle and the aim latch, the slot resolver for each mode, the dual wield tag check, the reload target choice (fraction, full skipped, tie-break), the jam queue order, `StaminaState` drain, recovery and threshold behavior, and stance height math.

## Open items

Recorded as GDD-807.

- Owner confirmation of the contextual slot data pattern (GDD-806) and of the ability allowed-modes flag.
- What a tap on R does while a reload is already in progress.
- The weapons and input catalog changes: three action slots per weapon, the dual wield tag, a fire mode default, the mode table, a dual wield context and the stale JSON rows.
- The SMG prop has not been photographed yet. The two-handed single weapon hold and the swap of the trigger and muzzle hands are a plan until it exists.
- Whether deferring shield, armor and weapon behavior to later entries is accepted.
- Bound keys for sprint, walk, jump, melee, shield raise and interact.
- Gamepad bindings, the rebinding screen, whether save-globally exists, and any limits on shared keys.
- Tap, hold and double-tap durations, the lean distance and angle, whether walls block a lean, aim-box size and the hysteresis band.
- The TAPLINE design and whether the field map stays active while TAPLINE is open.
- Open items listed on [Input Bindings](InputBindings.html) and [Player Combat and Movement](PlayerCombatAndMovement.html).

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [Input System package manual](../../en/Manual/com.unity.inputsystem.html)
- [CharacterController (scripting)](../../en/ScriptReference/CharacterController.html)
- [CharacterController (manual)](../../en/Manual/class-CharacterController.html)
- [Physics.CheckCapsule](../../en/ScriptReference/Physics.CheckCapsule.html)
- [Time.deltaTime](../../en/ScriptReference/Time-deltaTime.html)
- [ScriptableObject](../../en/Manual/class-ScriptableObject.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

Unreal's Enhanced Input uses input actions, mapping contexts and triggers such as Tap and Hold. Unity's Input System has actions, action maps and interactions, including Tap and Hold, so the concepts map closely. The contextual slots resemble Unreal gameplay abilities chosen by a mapping context. In GZDoom, KEYCONF binds keys to commands and aliases, and weapon behavior sits in state code. Here the Workbench catalog is the authored source, and Unity builds its actions from the exported JSON.

## Update, December 11, 2026: interaction hints

Recorded as GDD-863. This is a proposal for review; nothing is decided or implemented.

- The aim is a diegetic, minimal interface with no object markers or pickup icons. Interactables and pickups, not only ROSEs, need a hint that the player can use them.
- First idea: the crosshair changes to a hand icon over an interactable. Second idea, being considered: the crosshair does not change, and the player character hand sprite shows the hint. With the weapons holstered or one hand empty, an empty hand reaches out half-way to grab something, as with the keycard animation in Duke Nukem 3D. With the hands occupied, the full hand lowers quickly and rises again empty, until the player fires the weapon or looks away.
- The interaction prompt and the inventory label the name and color of the item for accessibility. Where the label shows if the crosshair does not change is open.
- GDD-806 and GDD-807 (the contextual action slot pattern) stay open, and this does not change them.

## Update, December 11, 2026: accessibility labels

Recorded as GDD-865 and GDD-866.

- A hand sprite cannot show an item name without floating text, which the design avoids. The crosshair identifier text (the name and color of the object under the crosshair) is added as an accessibility feature.
- The TAPLINE inventory UI shows the name and color of the object. The crosshair text and the colorblind modes are extra accommodation for disabled players.
- Colorblind modes are to be considered as an alternative way to tell colors apart.
- Open: whether the crosshair text is on by default or opt-in; whether the hand sprite hint stays the main hint (GDD-863); which colorblind approaches to use; and whether the briefing and TAPLINE give the color as text.

## Update, December 11, 2026: contextual action slots and defaults

Recorded as GDD-867 and GDD-869.

- GDD-806 (contextual action slot pattern) stays open and the owner wants it implemented in case input binding conflicts appear, since game controllers such as the Xbox One and Series controllers, the DualSense and the DualSense Edge have fewer buttons than a keyboard. GDD-807 stays open as its companion. Implementation waits for a reviewed design; no scripts exist.
- The crosshair identifier text is off by default, and the hand sprite stays the main interaction hint.

## Update, December 11, 2026: action slot design approved

Recorded as GDD-873 to GDD-875. This approves the data pattern in GDD-806 with the corrections below and supersedes its proposed status. Nothing is implemented, and no scripts exist.

- Corrected examples: a pistol is always semi-automatic, so key 4 has nothing to do for it. In single weapon mode V moves the pistol to the other hand, in dual wield V swaps the active hand, and in akimbo V enables the aim box. A shotgun is two-handed, has no dual wield or akimbo tag and exists only in single weapon mode, where V racks it. Only SMGs, rifles and machine pistols have fire selectors, and the fire mode default stays in the data rules until those props exist.
- One swap, one key: V triggers a single ability, swapHands. In single weapon mode it moves the weapon to the other hand and shoulder, and in dual wield it changes the active hand. It is allowed in single weapon and dual wield and is not allowed in akimbo. This replaces the single-weapon-only flag and the separate swap-active-hand ability above.
- Approved design proposals: (1) an AbilityDef with an ID, a name and an allowed-modes flag, starting with swapHands, enableAimBox and rack; (2) three action slots per weapon holding ability IDs, empty slots valid, and one dual wield tag; (3) an authored mode table from hand mode and input slot to a weapon slot or a system ability; (4) a plain C# ActionSlotResolver that takes the mode, input slot, hand and weapons and returns an ability ID or nothing; (5) per-device layouts keyed by input slot and device (keyboard and mouse, Xbox, PlayStation), as structure only with no button assignments; (6) abilities picked by ID from a registry, with behavior waiting for weapons implementation; (7) a DoDA.Input assembly and a DoDA.Input.Tests assembly, as proposed names; (8) EditMode tests for each mode, empty slots, the allowed-modes flag blocking swapHands in akimbo, the dual wield tag and unknown IDs.
- Open (GDD-875): the button assignments for each device, the Workbench catalog changes (not approved), and the items in GDD-807.