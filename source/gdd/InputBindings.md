# Input Bindings

Status: WIP. Basis: owner statements on December 1, 2026. Nothing here is implemented or verified in Unity. The legacy prototype bindings are on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) and were not compared with these.

## Owner-set keys

| Key | Action | Notes |
| --- | --- | --- |
| V | Swap the active hand. In single weapon mode, the special weapon action | In dual wield, V swaps the active hand |
| C | Toggle dual wield | Toggle, not hold |
| X | Toggle swap lock | Confirmed owner assignment |
| B | Toggle akimbo | Akimbo is a dual wield submode. Hold V for Akimbo Aim; release V to return to regular Akimbo |
| Q | Tap to activate the left weapon. Hold to lean left and aim the left weapon | |
| E | Tap to activate the right weapon. Hold to lean right and aim the right weapon | |
| TAB | Open TAPLINE | Objectives and inventory. The TAPLINE design is undecided |
| 1 | Select equipment or weapon slot 1 | |
| 2 | Select equipment or weapon slot 2 | |
| 3 | Select equipment or weapon slot 3 | |
| 4 | Secondary special weapon action | Clear a jam, set the fire mode |
| Z | Go prone or hide | |
| Left Ctrl | Tap to crouch | |
| Left Ctrl, held | Go prone or hide | Same result as Z |

Left click fires outside akimbo, and right click aims with the deadzone aim box. In dual wield, V swaps the active hand, right click aims the active weapon and left click fires it. The akimbo mouse behavior is on [Spellcasting Architecture](SpellcastingArchitecture.html). A number key changes the active weapon. A spell hand counts as a selectable weapon, so the slot keys apply to spells as well.

## Weapon slots and spell hands

- The player binds the weapon slots from TAPLINE, which opens with TAB.
- A spell from the Spellbook can be bound to a weapon slot. The number key for that slot selects the spell hand, and the spell hand wields whatever spell is bound there.
- Example from the owner: a fire spell bound to slot 1, a pistol bound to slot 2 and an electrical spell bound to slot 3.
- A spell hand can pair with a weapon in dual wield and in akimbo. The pairing rule for weapons is unchanged: pistols, SMGs and one-handed sawed-off shotguns.
- Proposed, not decided: the player's data holds a slot table, and each entry is a weapon or a spell. The hands read it.

## Hands and leaning

- Tap Q to activate the left weapon, and tap E to activate the right weapon. V has the same function and swaps the active hand.
- Hold Q to lean left and aim the left weapon. Hold E to lean right and aim the right weapon.
- The player can lean in all stances. Single weapon aim mode is active while a lean is held. With only one weapon held, the player aims with that weapon whichever way they lean.
- In dual wield, V swaps the active hand. Right click aims the active weapon, and left click fires it.
- Outside akimbo, left click fires and right click aims with the deadzone aim box.
- A number key changes the active weapon, in the right or the left hand. It selects whatever the player bound to that slot, a weapon or a spell.
- Only compatible pairs can be dual wielded: pistols, SMGs and one-handed sawed-off shotguns.

The weapons catalog holds a weapon type (PISTOL, SHOTGUN and SMG so far) and tags, but no dual wield field, and it has no sawed-off shotgun. The catalog is unchanged.

## Stances

Crouch is a tap of Left Ctrl. Prone or hide is either Z or a held Left Ctrl. Going prone can hide the player from NPC sight where crouching still leaves the player visible. Concealment comes from the height of geometry and props: a low wall may hide a crouching player, while a lower wall or an embankment may hide only a prone player. The player can lean in all stances. The heights, the NPC eye height and the sight rules are not defined.

## Proposed Unity actions

This is a proposal only. The action names follow the table above.

| Action | Binding | Input type |
| --- | --- | --- |
| HandSwap | V | Button |
| ActivateLeft and LeanAimLeft | Q | A tap and a hold on the same key |
| ActivateRight and LeanAimRight | E | A tap and a hold on the same key |
| ToggleDualWield | C | Button |
| ToggleAkimbo | B | Button |
| OpenTapline | TAB | Button |
| SelectSlot1 to SelectSlot3 | 1 to 3 | Button |
| SpecialAction2 | 4 | Button |
| ProneHide | Z | Button |
| Crouch and ProneHide | Left Ctrl | A tap and a hold on the same key. Check the Input System package manual for tap and hold interactions |

## Tap and hold timing

The tap and hold timings for Left Ctrl, Q and E must be tunable in the Unity Inspector. The values are undecided. This is a proposal for how the input component exposes them.

```csharp
// Proposed. The values are set in the Inspector and are not decided.
[SerializeField, Min(0f)] private float holdSeconds;
[SerializeField, Min(0f)] private float tapMaxSeconds;
```

## Open items

- X toggles swap lock. The earlier unassigned-X statement is superseded; hand activation uses Q and E.
- Obstacle heights for each stance, the NPC eye height and the sight rules.
- Resolved: hold V for Akimbo Aim; release V to return to regular Akimbo with no aim box.
- Which weapon classes a spell hand can pair with. The owner said it can pair with a weapon.
- The TAPLINE binding screen, how many slots exist, and whether bindings are kept per player.
- How a number key picks the hand. It changes the active weapon, taken here as the weapon in the active hand.
- The tap and hold timing values for Left Ctrl, Q and E.
- The lean distance and angle, and whether a wall blocks a lean.

## Owner decisions, December 1, 2026 (slot count, akimbo and stance scale)

### Decided

- There are 4 weapon slots for now. The count is provisional.
- B toggles Akimbo. While Akimbo is active, holding V enters Akimbo Aim, aiming both weapons as one with the aim box. Releasing V returns to regular Akimbo without the aim box. The earlier statement that releasing V exits Akimbo and restores a previous mode was incorrect and is superseded.
- Crouch is half the player's height and prone is a quarter of the player's height. Both must be tunable in the Unity Inspector.
- The tap and hold timings for Left Ctrl, Q and E are set in the engine. Placeholder variables are used until the values are chosen.

### Proposed, not decided

```csharp
// Placeholders. The values are set in the Inspector and are not decided.
[SerializeField, Min(0f)] private float tapMaxSeconds;
[SerializeField, Min(0f)] private float holdSeconds;
[SerializeField, Range(0.05f, 1f)] private float crouchHeightFraction = 0.5f;
[SerializeField, Range(0.05f, 1f)] private float proneHeightFraction = 0.25f;
```

- The number keys select slots 1 to 4. The owner gave the slot count but did not state the key mapping.

### Still open

- The TAPLINE binding screen.
- Lean distance, angle and wall blocking.
- Obstacle heights per stance, the NPC eye height and the sight rules. The stance heights above are the starting inputs for these.
- Whether the slot count stays at 4.

Status: WIP. Documentation only. Nothing here is implemented or verified in Unity.

## Legacy evidence for open items, December 1, 2026

The values below come from the legacy ZScript in `E:\Dev\doda-core` at `c97e60e`, read as written. They are in map units and are evidence, not decisions. Unity units and scale differ.

- Lean distance: the legacy default is 20.0, clamped between 8.0 and 40.0, in steps of 2.0, with smoothing of 0.25 per update. Only scroll down was wired.
- Lean angle and wall blocking: `LeanInput.zs` and `LeanController.zs` contain neither. Other files were not read.
- Lean input: held, with no tap. Q and E together cancel the lean. What Unity does when both are pressed is undecided.
- Hand selection by reticle side: the legacy hold band is 30 percent of the yaw limit on each side.

See [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) for the full reading.

## Hand keys, tip-toe and legacy carry-over, December 1, 2026

### Decided

- B toggles Akimbo. C toggles dual wield. N is unassigned. X toggles swap lock.
- V is the switch and special weapon action, and the hand swap in dual wield. Holding V in akimbo mode gives the akimbo aim box, which aims both weapons as one.
- Reticle-side hand selection in dual wield carries over from the legacy prototype, including the hysteresis hold band.
- Releasing Q or E exits the lean.
- Holding Q and E together raises the player slightly, by a few real-world inches, in any stance. This is called tip-toe or lean up.
- The legacy hardcoded weapon slots are replaced by the bindable slot system.

### Proposed, not decided

```csharp
// Placeholder. The value is set in the Inspector and is not decided.
[SerializeField, Min(0f)] private float tipToeRaiseMeters;
```

### Still open

- Resolved: B and C are toggles.
- Resolved: releasing V closes only the Akimbo aim box and returns to regular Akimbo.
- The size of the hysteresis band and the aim box. The legacy band is 30 percent of the yaw limit on each side. The legacy yaw limit is 12.0, so the band is 3.6 on each side. The legacy pitch limit is 8.0.
- Tip-toe is available in every stance. Its height and speed are undecided and require Unity testing. Detailed stance, cover and NPC-sight interactions remain unresolved.
- What the special weapon action does for each weapon in Unity. In the legacy code, V racks the shotgun and does nothing for the MP5KSD, the unbound manual action cocks the MP5KSD, and fire mode uses its own key (C); see Prototype Controls and Weapon Handling.
- Resolved at the control level: X toggles swap lock in Unity. In the inspected legacy code, manual requests bypass the automatic-request lock check only; other checks can still reject them.

See [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html) for the legacy source reading.

## Confirmed mode controls and evidence corrections, December 1, 2026

### Owner-confirmed Unity decisions

- B toggles Akimbo; C toggles dual wield; X toggles swap lock. N remains unassigned.
- While Akimbo is active, holding V enters Akimbo Aim and aims both weapons as one with the aim box.
- Releasing V returns to regular Akimbo without the aim box. It does not exit Akimbo or restore a previous single-weapon or dual-wield mode. Earlier statements to that effect are superseded.
- Tip-toe is available in every stance. Its height and speed remain undecided and require testing in Unity.

### Legacy evidence qualifications

- In the supplied PistolBase.zs excerpt at c97e60e, manual requests bypass the non-manual swap-lock check only. They are not guaranteed to succeed: other checks can reject them.
- In the supplied WeaponBase.zs excerpts, a desired hand is calculated before the shown akimbo gating. The later request gate requires that Akimbo is not active, so no hand swap request is sent in Akimbo in the inspected code. See Legacy request gate and weapon handlers on Prototype Controls and Weapon Handling.
- X is an approved Unity binding, not evidence that legacy used X for swap lock. Exact Unity lock implementation and interactions are not established solely by this binding decision.

### Evidence and remaining work

Owner decisions: December 1, 2026, 15:46, 15:57 and 15:59 EST. Legacy qualifications derive from the previously supplied read-only source excerpts; no additional source capture or runtime test was performed.

These decisions resolve the corresponding questions in GDD-326 and GDD-333 only where stated. Prior records retain their historical evidence and coverage. Unity aim-box dimensions, hysteresis values, detailed swap-lock interactions, tip-toe tuning and the uninspected legacy request gate remain open. Documentation integration does not claim implementation, manual document review or runtime validation.

See [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html).

## Legacy fire mode keys, December 1, 2026

In the legacy prototype, fire mode has its own default keys: C cycles the left-hand fire mode and B cycles the right-hand fire mode, which does nothing in single-weapon mode. V is the secondary action and swap hands key. The table of default keys and the code path are on [Prototype Controls and Weapon Handling](PrototypeControlsAndWeaponHandling.html). The owner decided on December 1, 2026 that Unity changes fire mode with the V special action key, tracked per hand; see Prototype Controls and Weapon Handling.

## Weapon handling owner decisions

Status: owner design decisions stated on December 2, 2026 at 9:57 and 10:00 AM EST. They are decisions only. No Unity implementation and no legacy runtime change exists for them. Where this section differs from earlier Proposed or Open entries on this page, this section governs. The earlier text has not been edited and still needs a cleanup pass.

### Decided

| Input | Situation | Behavior |
|---|---|---|
| Tap R | Any weapon | Reload |
| Hold R, then release | Pistols and other weapons that are not racked after every shot, including the MP5KSD | Pressing pulls the slide back and releasing lets it go |
| Tap V | Akimbo | Swap hands |
| Tap V | Shotguns and other weapons racked after every shot, such as bolt-action, lever-action and bolt-type SMGs | Rack the weapon. Pressing pulls the slide back and releasing pushes it forward |
| Tap V | Single pistol | Move the pistol to the other hand or shoulder |
| Hold V | Akimbo | Aim |
| Hold V | Single weapon | No hold action. A held V still performs the tap action |
| Lean | Single weapon | Leaning also switches the weapon to the other hand |
| C | Weapons with more than one fire mode | Change fire mode |

The owner stated that C does not conflict with any other proposed binding.

### Legacy evidence for C

The Project Files copy of the legacy key configuration binds C to Cycle Left-Hand Fire Mode and B to Cycle Right-Hand Fire Mode. It binds V to Weapon Secondary Action and Swap Hands, R to reload, N to Toggle Akimbo, Z and X to equip the left and right hand weapons, and Q and E to lean. A separate Manual Weapon Action and Fire Mode entry uses the same event as legacy C. This copy was not compared with the local repository.

### Not decided

- What C changes in Akimbo, where each hand can hold a weapon with its own fire mode. Options include the left hand as in legacy, the active hand, or both.
- Whether the legacy B key for the right hand fire mode is kept or dropped.
- What fire mode does when hands are swapped.
- The tap and hold time threshold, and whether a tap acts on press or on release when V also drives the shotgun rack on press and release.
- What V does with a shotgun or other rack-every-shot weapon in Akimbo, where tap V swaps hands.
- Which weapons belong to the rack-every-shot group, and whether that becomes a weapon catalog field.
- What the hold R slide pull does when the chamber is empty or a magazine is out, and how it interacts with reload.
- How leaning switches the single weapon hand, for example on every lean or only when the lean direction changes.
- Cleanup of earlier Proposed and Open entries on this page that these decisions replace.

## Workbench input binding schema proposal

Status: proposal only, requested by the owner on December 2, 2026. No file in the game repository has been created or changed. The column names assume the snake_case style of the existing Workbench catalogs. The inspection output that informed this was pasted with punctuation stripped, so exact file names are unverified.

### Owner requirements

- A Workbench catalog that shows every required input so the owner can bind keys in one place.
- Conflicts post a warning. They are not blocking errors.
- Actions that cannot fire at the same time may share a bind without a warning.
- A dropdown for the trigger type: on press, on release, on hold with a duration, and on double tap.
- The owner chose a separate tap trigger, meaning a release before the hold time. A combined press and release trigger is not in the first schema.

### Proposed catalogs

Two catalogs, following the existing pattern of an identifier, a display name, a source reference, a description, a sort order and an active flag.

| Catalog | Columns |
|---|---|
| input_contexts.csv | context_id, display_name, exclusion_set, source_reference, description, sort_order, active |
| input_actions.csv | input_action_id, display_name, context_id, trigger_type, hold_ms, double_tap_ms, default_key, shared_bind_group, source_reference, description, sort_order, active |

The trigger type values would live in the shared enum catalog as a new group named input_trigger_type, with the values on_press, on_release, on_hold, on_double_tap and tap.

Contexts that share an exclusion_set can never be active together. The weapon type is part of the context, so a separate weapon group column is not needed. A first context list that fits the owner decisions is any, single_pistol, single_rack_weapon, single_other_weapon and akimbo. The last four share one exclusion set.

### Proposed conflict rules

- Two active rows with the same key in overlapping contexts post a warning.
- The warning is suppressed when the contexts share an exclusion set and differ, or when both rows name the same shared_bind_group.
- On press and on hold, or on press and tap, on one key in one context post a specific warning, because the press fires before the hold or tap can be told apart.
- Tap and on hold on one key are allowed only when their hold_ms values match, so the two actions cannot overlap.
- hold_ms is required for on_hold and tap. double_tap_ms is required for on_double_tap.

### Seed rows implied by the owner decisions

| Action | Context | Key | Trigger |
|---|---|---|---|
| Reload | any | R | tap |
| Slide pull back | single_pistol, single_other_weapon | R | on_hold |
| Slide release | single_pistol, single_other_weapon | R | on_release |
| Rack pull back | single_rack_weapon | V | on_press |
| Rack release | single_rack_weapon | V | on_release |
| Swap pistol hand | single_pistol | V | tap |
| Swap hands | akimbo | V | tap |
| Aim | akimbo | V | on_hold |
| Cycle fire mode | any | C | on_press |

Leaning also switches the single weapon hand, but it is a consequence of the lean keys, not a separate key, so it has no row. Hold durations are not set.

### Evidence from the inspection

- The live catalogs sit in a source folder under the authoring data folder, with a staging copy of the enum catalog. The weapons catalog already carries the fire mode columns.
- The commit that added the Congressional Support Inputs catalog is a broad commit that also touched generated catalog and package files. It is not a clean template for adding a catalog.
- Backup manifests from earlier catalog additions list the same kinds of files each time: a page registry, an editor module, the content GUI, the content workbench module, a rules module, tests and a design decisions document. This is inferred from file names and is not a read of the code.

### Not decided

- Hold durations and the double tap window.
- Whether the combined press and release trigger is ever needed.
- What R does in Akimbo, where each hand holds a weapon.
- Whether fire mode cycling keeps one key or returns to separate left and right keys.
- Where the catalogs are registered in the Workbench code, and how the rules module and GUI pick them up. This needs a read of the Workbench code.
- Whether the Workbench exports the bindings to a game file, and in what form.

## Fire mode key and timing updates

Status: owner decisions and a correction stated on December 2, 2026 at 10:26 and 10:28 AM EST. Where this section differs from earlier sections on this page, this section governs. The earlier text has not been edited.

### Corrected

- Fire mode is set with the 4 key, not C. The owner-set keys table lists 4 as the secondary special weapon action, which clears a jam and sets the fire mode, and lists C as the dual wield toggle. The earlier statement that C changes fire mode, and the fire mode row in the seed rows above, are superseded.
- The legacy key configuration in the game repository differs from the Unity owner-set keys. It binds C to the left hand fire mode, B to the right hand fire mode, N to the akimbo toggle and 4 to weapon slot 4. The Unity table is the design. The legacy file is unchanged.

### Decided

- The hold time for V and R is 250 ms for now. This is the point where a press becomes a hold instead of a tap.
- The double tap window is 250 ms for now.
- Both values are provisional and may become per-action values in the schema.

### Seed row changes

| Action | Key | Trigger |
|---|---|---|
| Set fire mode | 4 | Not decided |
| Clear a jam | 4 | Not decided |

### Not decided

- How key 4 separates clearing a jam from setting the fire mode, for example by tap and hold or by weapon state.
- Where the fourth weapon slot and the MP5KSD select key went, since the owner-set keys list 1 to 3 as slots and 4 as the special action. The rows after 4 were not in the screenshot.
- Whether Akimbo needs separate fire modes per hand with a single fire mode key, and what a hand swap does to the fire mode.
- What R does in Akimbo, where each hand holds a weapon.

## Racking, key 4 and weapon slots

Status: owner decisions stated on December 2, 2026 at 10:33 AM EST. Where this section differs from earlier sections on this page, this section governs. The earlier text has not been edited.

### Decided

- Holding R racks the weapon. Racking loads the first round from a magazine and also clears a jam. This replaces the clear a jam function that the owner-set keys table gave to key 4.
- V is the primary weapon action. Key 4 is exclusively the secondary weapon action.
- The player has three weapon slots, on keys 1, 2 and 3. Weapons are placed in the slots from the inventory.

### Superseded

- Clear a jam on key 4, including the seed row in the earlier update.
- The earlier four slot decision, and key 4 as the MP5KSD select key.

### Assumption to confirm

- Setting the fire mode stays on key 4 for weapons with more than one fire mode, as a secondary weapon action. The owner did not restate this.

### Not decided

- What the secondary weapon action is for weapons that have no fire modes.
- How key 4 behaves in Akimbo, where each hand can hold a weapon with its own fire mode, and what a hand swap does to the fire mode.
- How equipment is selected, since the owner-set keys table describes keys 1 to 3 as selecting equipment or a weapon slot, and the legacy key configuration uses key 1 for holster.
- What R does in Akimbo, where each hand holds a weapon.

## Secondary action, hand targeting and TAPLINE

Status: owner decisions stated on December 2, 2026 at 10:44 AM EST. Where this section differs from earlier sections on this page, this section governs. The earlier text has not been edited.

### Decided

- Setting the fire mode stays on key 4 as a secondary weapon action. This confirms the assumption in the previous section.
- The secondary weapon action depends on the weapon. Examples given are toggling canted sights, toggling a laser or flashlight attachment, changing the grip, and toggling classic aim down sights mode, where the camera and the crosshair are synced. Fire mode is also one of these actions.
- In dual wield and in Akimbo, holding key 4 uses the secondary weapon action on the left hand weapon.
- While leaning or in dual wield mode, R and key 4 act on the active weapon hand.
- Weapon slots and equipment are managed through TAPLINE in real time. The game does not pause in TAPLINE during a mission. The in-world reason is that all operational equipment must be logged in FOIMS-X through TAPLINE for real time tracking.

### Seed rows implied by these decisions

| Action | Context | Key | Trigger | Basis |
|---|---|---|---|---|
| Secondary action on the active hand | any | 4 | tap | Implied, not stated |
| Secondary action on the left hand weapon | dual wield and akimbo | 4 | on_hold | Stated |

### Resolved from earlier lists

- What the secondary action is for weapons with no fire modes: it depends on the weapon, as listed above.
- What R does in Akimbo: R acts on the active weapon hand.
- How equipment is selected: through TAPLINE, in real time.

### Not decided

- Whether a tap on key 4 acts on the active hand, as implied, and whether a hold on the left hand weapon still applies when the left hand is already active.
- Which secondary actions each weapon has, and whether the weapons catalog should carry them as data.
- What a hand swap does to the fire mode.
- How slot and equipment management works inside TAPLINE, including the holster function that the legacy key configuration puts on key 1. The TAPLINE design itself is still undecided.

## Workbench wiring findings and change plan

Status: findings from a read-only inspection of the game repository at commit 7769b49 on December 2, 2026 at 10:46 AM EST, plus a proposed plan. Nothing in the game repository has been changed. The inspection output was pasted with underscores and path separators stripped, so file names below are reconstructed and unverified.

### How a catalog is wired

- A rules module under the Workbench folder holds the file name, the column list, any fixed value lists and the validation. Examples are the congressional support rules module and the weapon rules module.
- The page registry imports the rules module, adds a page entry and a table entry with a key column, and adds one field entry per column. A choice field takes its values from a list in the rules module. The fire mode dropdown works this way.
- The network editor module lists each catalog.
- Cross-catalog checks hang off a rules module. The territory rules module calls the support rules validation.
- Each catalog has its own test file.
- Some dropdowns check values against groups in the enum catalog instead of a fixed list.
- The weapon rules module, the page registry and the weapon tests already carry the fire mode columns, with the fixed list SEMI, BURST and AUTO.
- The inspection also listed a KEYCONF audit tool, a content export module and a zscript catalog module. They have not been read.

### Proposed change plan (not started)

- Add a rules module for input bindings with the file names, the column lists, a fixed list of trigger types (on_press, on_release, on_hold, on_double_tap, tap), the hold_ms and double_tap_ms requirements, and the conflict checks.
- Add two tables to the page registry, one for contexts and one for actions, with a choice field for the trigger type and a reference field from an action to its context.
- Add both catalogs to the network editor list.
- Add the two CSV files to the authoring source folder with seed rows from the owner decisions on this page. The default hold and double tap values are 250 ms.
- Add a test file for the new rules.

### Not yet read

- How validation results carry warnings. The weapon rules append errors, and the conflict rule needs warnings that do not block a save.
- What the KEYCONF audit tool already checks, which may overlap with the conflict logic.
- How the content export and the zscript catalog would carry bindings to the game, if at all.
- How the editor renders choice and reference fields.

## Workbench warnings and export findings

Status: findings from a second read-only inspection of the game repository at commit 7769b49 on December 2, 2026 at 10:49 AM EST. Nothing in the game repository has been changed. This section adds to the change plan above and governs where they differ.

### Warnings

- Validation results carry a separate warnings list next to the errors list. Rules modules append non-blocking problems to it. Examples are the support rules warning that an active input is missing a floor, cap or weight, and the care rules warning that an active service has no duration.
- The content GUI Validate All merges the warnings from each rules module and reports that validation passed with warnings in the Activity Log. Conflict warnings for input bindings can use this path without blocking a save.
- A new rules module also needs its own call and warning merge in the content GUI Validate All. The weapon result is merged at about line 1758.

### Registry and export

- The page registry defines PageSpec, FieldSpec and TableSpec as frozen dataclasses.
- The content export module loads named tables, runs the validator, and writes JSON, language text and a pk3 package. The zscript catalog module generates the department, task and staffing catalogs. No generator for weapons or key bindings appeared in the function lists.
- The first phase can stay authoring only. Getting bindings into a game file needs a new generator or an added table, and depends on whether the target is the legacy key configuration or the Unity project.

### Updated plan

- Add the Validate All call and warning merge to the five items already in the change plan.
- Keep the first phase free of export changes.

### Not decided or not found

- The KEYCONF audit tool was not found at the path assumed from the first inspection, so its name or folder differs. What it checks is unknown.
- Whether bindings should ever export to the legacy key configuration, to Unity, or stay as authoring data.

## Input catalog schema and Workbench code findings

Status: the schema below was approved by the owner on December 2, 2026 at 11:28 AM EST. The code findings come from a third read-only inspection of the game repository at commit 7769b49. Nothing in the game repository has been changed and the build has not started. Where this section differs from the earlier change plan, this section governs.

### Approved schema

Two tables in the authoring source folder, named input_actions.csv and input_bindings.csv.

- input_actions has the columns action_id, display_name, context, required, source_reference, description, sort_order and active. The context dropdown has ANY, SINGLE_WEAPON and AKIMBO.
- input_bindings has the columns binding_id, action_id (a reference to input_actions), key, trigger_type, hold_ms, double_tap_ms, source_reference, description, sort_order and active. The trigger_type dropdown has ON_PRESS, ON_RELEASE, ON_HOLD and ON_DOUBLE_TAP.

Errors that block a save:

- A blank or duplicate ID.
- An unknown action reference.
- An unknown trigger type.
- ON_HOLD without hold_ms.
- ON_DOUBLE_TAP without double_tap_ms.

Warnings that do not block a save:

- Two active bindings share a key and trigger type and their action contexts overlap, meaning the same context or either one is ANY. Different contexts such as SINGLE_WEAPON and AKIMBO may share a key.
- A required action has no active binding.

A tap and a hold on the same key are not flagged, because R and V each need both.

Seed rows come from the December 2, 2026 owner decisions. Unsettled bindings are seeded as inactive. Hold and double-tap times are a 250 ms placeholder, marked as a placeholder, until the owner sets them.

### Correction to the plan

The content GUI calls an export function for each rules module. That function validates the data and writes a JSON catalog under generated/data, as the weapons module does for weapon_catalog.json. The new module will do the same and write input_binding_catalog.json. This is the Workbench's own output. No game, Unity or key configuration delivery is added.

### Code findings

- The authoring data lives in data_authoring/source, which holds 64 files including weapons.csv, congressional_support_inputs.csv and enum_catalog.csv. The earlier assumed path data/authoring/source does not exist.
- A rules module defines the file name, column list, fixed value lists, a validate function that reads the table through the shared network rules reader, and an export function. Validation appends to the errors and warnings lists of a shared result object. Shared helpers parse booleans and integers.
- The page registry needs an import, a PageSpec entry, a TableSpec entry with one FieldSpec per column, and an entry in the check that compares registry columns to the validator columns. Choice fields take their values from the rules module and reference fields name a reference table.
- The network editor needs one entry in its table list. The content GUI needs one export call and a merge of errors and warnings.
- Test files build a temporary project root with a data_authoring/source folder and run the validator against it. They add the Workbench folder to the module path and run with the standard unittest runner.
- AGENTS.md in the game repository has no test command. The Workbench virtual environment holds Python 3.14.6.

### Not known

- Which page group should hold the two new pages.
- Whether other tests, such as editor coverage or navigation tests, require more wiring. The baseline and post-change test runs will show it.
- The definitions of the shared reader and result object were not read in full.

## Workbench baseline test run

Status: result of a test run of the legacy Python Workbench before any change, December 2, 2026 at 12:03 PM EST. This is not Unity or game runtime validation.

### Result

- Game repository commit 7769b49 on branch feature/workbench-data-bridge, using the Workbench virtual environment with Python 3.14.6.
- The unittest runner discovered and ran 1,437 tests in 37.166 seconds. The exit code was 0 and the runner reported OK. No test was listed as failing or erroring.
- Git status had the same 16 entries before and after the run, all of them the untracked map editor files. The run wrote its scratch files to the user temp folder and added nothing to the repository.
- The output included the lines RESULT: PASS and, once, RESULT: FAIL (catalog stale or missing). The run still ended OK, so that line appears to come from a test of the stale-catalog check. This has not been verified by reading the test.

### Limits

- The 16 untracked map editor files were present during the run.
- Only the last lines and the count were reviewed. The full output is in the Workbench logs folder.
- This is the reference for the input catalog build. A later failure can be compared against it.

## Workbench baseline test run, clean re-run

Status: result of a second test run of the legacy Python Workbench, December 2, 2026 at 12:12 PM EST. It replaces the first run above as the reference baseline. This is not Unity or game runtime validation.

### Result

- Game repository commit 7769b49 on branch feature/workbench-data-bridge, using the Workbench virtual environment with Python 3.14.6.
- A check before the run found no Workbench-related processes running.
- The unittest runner ran 1,437 tests in 36.317 seconds. The exit code was 0, the runner reported OK, and no test failed or errored.
- Git status had the same 16 entries before and after the run, with no new entries.

### Relation to the first run

- The first run gave the same count (1,437 tests, OK) in 37.166 seconds. The Workbench was open during it, and the section above does not say so.
- The two runs agree, so the open Workbench did not change the result. The first run is kept as a record, and this run is the reference for the input catalog build.

### Limits

- The 16 untracked map editor files were present during the run.
- Only the summary lines were reviewed. The full output is in the Workbench logs folder.

## Workbench wiring inspection

Status: source capture of bounded read-only listings and excerpts from the game repository (commit 7769b49, branch feature/workbench-data-bridge), December 2, 2026 at 12:27 PM EST. Nothing here was built or changed. It is not Unity or game runtime validation.

### KEYCONF audit tool

- The audit tool is tools\authoring\audit_doda_keyconf.py, with a README beside it. The earlier path guess for a KEYCONF module was wrong.
- The tool is read-only and uses only the Python standard library. Exit code 0 means no duplicate default bindings (marker DODA KEYCONF AUDIT PASSED). Exit code 1 means duplicates were found (marker DODA KEYCONF AUDIT FAILED). Exit code 2 means the file was missing, unreadable or malformed.
- It checks duplicate default key bindings only. The README says it cannot see hard-coded ZScript input, such as FOIMS-X O and Escape handling, or whether such input appears in the Options menu.
- The README gives a run path of tools/audit_doda_keyconf.py and an example path under C:/Dev/uzdoom_src. Neither matches the real location, which is under tools\authoring.

### Root KEYCONF versus the project copy

- The root KEYCONF is 4,874 bytes. The copy in this project is 2,891 bytes, and so is an October 19 test backup. A test candidate from the same October 19 run is 4,874 bytes.
- Git history for the root KEYCONF shows commit 0bddbd7 on October 19, 2026 (FOIMS-X Catalog View), then two September 13 commits about akimbo dispatch and shotgun handling. Tracked files showed no pending change.
- Contents were not compared. Neither file is treated as the current one. The project copy is probably older.

### Patterns for the input catalog

- The weapons module (doda_weapon_rules.py) defines the file name, column list, allowed values, a validate function that takes a root and a result object, and an export function. Its test (test_weapon_rules.py) builds a temporary project root with a data_authoring\source folder, writes the CSV, and checks errors by message text. It uses the shared result object from doda_network_rules.
- The page registry (doda_page_registry.py) lists pages in PageSpec entries with a group and subgroup. The weapons page is in the group Territory and Missions. A PAGE_SUBGROUPS mapping sets subgroups, and a table entry lists the fields. check_registry compares the registry columns with the rules module columns.
- The export chain test (test_export_chain.py) tests the GUI Export All steps with mocks. The first step is the content exporter. The second is the rules and catalog export, called as run_network_rules with the export action.
- test_page_registry.py keeps a TAB_TEXTS list that does not include Weapons. Whether a new page needs an entry there is not settled.

### Unresolved

- Which module calls the weapons export, and where the generated JSON is written, have not been read.
- The page group for the input catalog is not decided.
- The root KEYCONF and the project copy have not been compared.

## Workbench export wiring and proposed change plan

Status: source capture of bounded read-only excerpts from the game repository (commit 7769b49, branch feature/workbench-data-bridge), December 2, 2026 at 12:33 PM EST, plus a proposed change plan. The plan is not approved. Nothing was built or changed. This is not Unity or game runtime validation.

### Weapons export path

- doda_weapon_rules.py defines WEAPONS_FILE, WEAPON_COLUMNS, allowed values, validate_weapons, export and a command line main with validate and export commands and a root option. It imports doda_network_rules as net and uses net.Result, which holds error and warning lists and a valid flag.
- export validates first. If invalid it returns the result and no path. Otherwise it writes generated\data\weapon_catalog.json through a .json.tmp file that replaces the target. The payload holds a schema name, tool version, UTC timestamp, the validated data, the rules, the open items and runtimeImplemented set to false.
- The GUI (doda_content_gui.py) imports the weapons module and runs it inside run_network_rules, which takes a mode and an announce flag. In export mode it calls the weapons export, adds its errors and warnings to the shared result, and logs the written path. In validate mode it calls validate_weapons. Warnings are merged from each rules module, and Validate All tells the user to read the Activity Log for warnings.
- doda_network_rules.py has a loader that records a warning, not an error, when a source file is missing (table skipped).

### Page registry and editor wiring

- PageSpec holds page id, group, label, tab text prefix, tables and subgroup. GROUP_ORDER has ten groups: Overview, Department, Facilities and Staffing, Tasks, Territory and Missions, Personnel and Care, Equipment, Network and Transfers, Content, Administration. There is no input group. The weapons page is in Territory and Missions.
- TableSpec holds a table name, file name, key and fields. FieldSpec kinds are text, int, bool, choice and ref. A ref field takes its choices from the key of another table, which suits a binding that points to an action. Composite keys are written with a plus sign.
- check_registry compares each table's metadata columns with the columns in its rules module, and the weapons table is in that list. PAGE_SUBGROUPS only covers personnel and care pages, and the navigation test only requires a subgroup for that group.
- doda_network_editor.py imports the weapons module and builds the editor tabs in a list of table and title pairs, with Weapons among them.
- data_authoring\source has weapons.csv (530 bytes) and no input_actions.csv or input_bindings.csv. generated\data has weapon_catalog.json (2,007 bytes) and no input catalog.

### Proposed change plan (awaiting owner approval)

1. New module doda_input_rules.py, modelled on the weapons module. It holds the approved columns, the context and trigger values, a validate function with the approved errors and warnings, and an export that writes generated\data\input_binding_catalog.json marked as authoring only.
2. New source files input_actions.csv and input_bindings.csv, seeded with the settled owner decisions. Unsettled bindings are inactive, and the 250 ms durations are placeholders.
3. Page registry: two TableSpec entries, two PageSpec entries, and two check_registry entries.
4. Network editor: two entries in the editor tab list.
5. GUI: an import, a call in the export branch and a call in the validate branch of run_network_rules.
6. Tests: a new test file for the input rules, and a check whether TAB_TEXTS in test_page_registry.py needs the new tabs.
7. After the change, run the full test suite and compare with the clean baseline of 1,437 tests.

### Decisions needed

- Page group: Territory and Missions (beside Weapons), Equipment, or a new Input group, which means a change to GROUP_ORDER.
- Whether to seed the source files in this change, or add them empty.

## Owner decisions: Player Data group and seeding

Status: owner decisions given December 2, 2026 at 12:37 PM EST, in answer to the two questions in the proposed change plan. No code has been changed yet.

### Decisions

- The input catalog pages go in a new navigation group named Player Data.
- Weapons belong with the Equipment group. The weapons page is recorded as moving from Territory and Missions to Equipment in the same change. The owner statement does not say when the move happens, so it is to be confirmed at build review.
- The first build seeds input_actions.csv and input_bindings.csv with the settled decisions. Bindings that are still open are seeded inactive, and the 250 ms hold and double-tap durations remain placeholders.

### Still open

- Where Player Data sits in the group order. Until the owner chooses, the build puts it after Equipment.
- Whether C needs per-hand behavior in Akimbo, the status of the legacy B key, tap 4 in single-weapon mode, the lean key, and the TAPLINE and legacy key 1 holster items stay open and inactive.
- Exact anchor lines in the GUI, editor and registry files for the build have not been captured yet.

## Input catalog build (authoring only)

Status: the build was made in the game repository working tree on December 2, 2026 (report at 12:53 PM EST). It is not committed. It is authoring only: nothing is delivered to the game, to Unity or to any key configuration.

### Anchors captured for the build

- The editor candidate check (validate_candidate in doda_network_editor.py) copies every file listed in TABLE_METADATA into a temporary project root, so the two new tables are copied without a separate list.
- A new table is wired in the same places as hostiles: the registry (import, PageSpec, TableSpec, check_registry), the editor (import, candidate validation, tab list) and the GUI (import, export branch, validate branch).
- read_table strips values, skips blank rows and adds a line number. The boolean helper accepts true, false, 1, 0, yes and no in any case, and its error message says active even for other fields.
- Python sources use LF line endings with no BOM. weapons.csv uses CRLF with no BOM and lowercase true and false.

### What was built

- New module doda_input_rules.py with the approved columns, contexts and triggers, a validate function, and an export that writes generated\data\input_binding_catalog.json marked authoringOnly and not runtime implemented. It has validate and export commands.
- New source files input_actions.csv (9 actions) and input_bindings.csv (9 bindings, 7 active and 2 inactive), seeded from the settled decisions.
- Registry: a new Player Data group after Equipment, the weapons page moved from Territory and Missions to Equipment, and Input Actions and Input Bindings pages and tables with registry checks. Editor and GUI: tabs and validate and export calls.
- New tests in test_input_rules.py (15 tests) covering rules, export and registry wiring.

### Result

- Syntax check passed. Seed validation passed with no warnings. The 15 new tests passed.
- The full suite ran 1,452 tests with no failure or error. That is the clean baseline of 1,437 plus the 15 new tests.
- Git status went from 16 to 23 entries. The seven new entries are the three patched files and the four new files.
- Backups of the three patched files are in the Workbench logs folder. The generated catalog JSON was not exported to the real project, and the Workbench GUI was not opened.

### Interpretations and additions to review

- Tap is seeded as ON_RELEASE before the hold threshold, and hold as ON_HOLD with a 250 ms placeholder. This is an interpretation of the owner decisions.
- Tap on key 4 and the lean binding are seeded inactive. The lean binding has no key.
- Beyond the approved schema, a blank or unknown context is a blocking error, a non-positive duration is a blocking error, and an active binding with no key is a warning.
- Player Data sits after Equipment in the group order because the owner has not chosen a position.

### Not done

- The changes are not committed in the game repository.
- No manual review, GUI check or Unity validation.

## Owner decision: ON_TAP trigger

Status: owner decision and observation given December 2, 2026 at 12:59 PM EST, in answer to the review items in the input catalog build. No code has been changed for this decision yet.

### Decision

- The input catalog gets a separate ON_TAP trigger that tracks the timing of a press and its release. The owner remembers Unreal Engine Enhanced Input solving the same problem in a similar way.
- Reason: ON_PRESS can interfere with ON_HOLD on the same key, and ON_RELEASE can too, so neither suits a tap that shares a key with a hold.
- Reference: Epic documents its Tap trigger as an input that is pressed and then released within a time threshold, and its Hold trigger as one that fires after the input stays pressed for a threshold. This is a design reference only, not a DoDA requirement.

### Observation

- The owner reports that the Input Actions and Input Bindings pages appear in the Workbench accurately. The report does not mention the Player Data group position, the weapons page under Equipment, or the results of Validate All and Export All.

### Proposed details (not yet decided)

- Add ON_TAP to the trigger list, with a new column tap_ms holding the longest press-to-release time that counts as a tap, seeded at the 250 ms placeholder. tap_ms would be required for ON_TAP.
- Change the seeded tap bindings (R tap reload, V tap swap hands, V tap single weapon) from ON_RELEASE to ON_TAP.
- Add a warning when an active ON_PRESS or ON_RELEASE binding shares a key with an active timed trigger (ON_TAP, ON_HOLD or ON_DOUBLE_TAP) in overlapping contexts.

### Still open from the build review

- Where Player Data sits in the group order, and whether the three schema additions are accepted (context and duration errors, and the warning for an active binding with no key).

## ON_TAP change and approvals

Status: owner approvals given December 2, 2026 at 1:12 PM EST, and the resulting change report at 1:14 PM EST. The change is in the game repository working tree and is not committed. It is authoring only.

### Approvals

The owner approved all five items proposed after the ON_TAP decision:

- A new tap_ms column, required for ON_TAP, with a 250 ms placeholder.
- The seeded tap bindings switch from ON_RELEASE to ON_TAP.
- A new warning when an active ON_PRESS or ON_RELEASE binding shares a key with an active ON_TAP, ON_HOLD or ON_DOUBLE_TAP binding in overlapping contexts.
- Player Data stays after Equipment in the group order.
- The three schema additions from the build are accepted: a blank or unknown context is an error, a non-positive duration is an error, and an active binding with no key is a warning.

These resolve the open items in the build review and in the proposed ON_TAP details.

### Schema now in the working tree

- input_bindings.csv columns: binding_id, action_id, key, trigger_type, tap_ms, hold_ms, double_tap_ms, source_reference, description, sort_order, active.
- Triggers: ON_PRESS, ON_RELEASE, ON_TAP, ON_HOLD, ON_DOUBLE_TAP. Tap, hold and double-tap durations are all 250 ms placeholders, not owner decisions.
- The seeded R tap, V tap (Akimbo swap and single weapon) and the inactive key 4 tap bindings use ON_TAP. R hold, V hold and key 4 hold use ON_HOLD, and C uses ON_PRESS.

### Result

- Module version 0.2.0. Syntax check passed. Seed validation passed with no warnings.
- The input tests ran 19 tests and passed. The full suite ran 1,456 tests with no failure or error, which is the clean baseline of 1,437 plus 19.
- Git status is unchanged at 23 entries, the same seven build entries. Backups are in the Workbench logs folder.

### Not done

- The changes are not committed in the game repository, and the generated catalog JSON was not exported to the real project.
- The owner reported the two Input pages as accurate. The Player Data group position, Weapons under Equipment, and Validate All and Export All results have not been confirmed, and no manual review or Unity validation was done.

## Workbench confirmation and local commit

Status: owner confirmation at 1:22 PM EST and commit report at 1:24 PM EST on December 2, 2026. The commit is local only.

### Owner confirmation

The owner confirmed that all four Workbench checks passed: Player Data appears after Equipment, Weapons sits under Equipment, Validate All passes with no new warnings from the input catalog, and Input Bindings shows the Tap (ms) field. This closes the limitation in the previous section that these checks were unconfirmed. It is an owner statement, not an independent log or screenshot.

### Local commit

- Repository: doda-core, branch feature/workbench-data-bridge, parent 7769b49e5fb0bf3697cfe41769afc821dfe9d22f.
- Commit: 2da419741b4911b2a27395a5db036fb508d52ded. It is not pushed.
- Files: input_actions.csv, input_bindings.csv, doda_content_gui.py, doda_input_rules.py, doda_network_editor.py, doda_page_registry.py and tests/test_input_rules.py.
- The full suite was re-run before the commit: 1,456 tests, no failure or error.
- Sixteen unrelated entries remain uncommitted in the repository.

### Still open

- The commit is not pushed, and no pull request exists.
- Export All has not been run, so input_binding_catalog.json does not exist in the project.
- Seed bindings for key 4 tap and the lean key remain inactive until the owner decides them.
- Tap, hold and double-tap durations remain placeholders.
- Nothing is delivered to the game, Unity or any key configuration. There is no Unity implementation or runtime validation.

## Branch push

Status: the owner pushed the doda-core branch at 1:26 PM EST on December 2, 2026. This supersedes the "not pushed" statements in the previous section.

- Remote: origin, https://github.com/Goldmanvision/doda-core.git.
- Branch feature/workbench-data-bridge moved from 7769b49e5fb0bf3697cfe41769afc821dfe9d22f to 2da419741b4911b2a27395a5db036fb508d52ded. The push was a fast-forward and no force was used.
- The remote branch head was checked against the local commit after the push. Sixteen unrelated uncommitted entries stayed unchanged.
- No pull request, review or merge exists. Export All has not been run, so input_binding_catalog.json does not exist in the project.
- Nothing is delivered to the game, Unity or any key configuration. There is no Unity implementation or runtime validation.

## Export All result

Status: Export All was run in the Workbench on December 2, 2026 at about 1:32 PM EST and checked by a read-only script.

- input_binding_catalog.json was generated: schema doda.input_binding_catalog, toolVersion 0.2.0, 9 actions and 9 bindings matching the CSV rows, all ON_TAP and ON_HOLD durations 250 ms (placeholders), BND_4_TAP_SECONDARY and BND_LEAN_SWITCH_HAND exported as inactive, authoringOnly true, runtimeImplemented false. The file is not git-ignored.
- Export All also changed 25 tracked generated files and the pk3. Twenty-three catalogs changed by two timestamp lines each. The manifest and validation report changed only in timestamp, projectRoot and the hash of department_content.json, which itself changed only by its timestamp. The pk3 held the same four entries and was 12 bytes smaller because its embedded manifest has a shorter project path. The input catalog is not listed in the manifest and is not in the pk3.
- The owner ran a guarded restore at 1:47 PM EST. All 25 generated files and the pk3 were restored from HEAD, with backups kept. Only the untracked input catalog remained as a new entry alongside 16 unrelated entries.
- The Workbench Activity Log output for this run was not supplied, so whether it showed errors or warnings is not recorded.
- The owner approved committing the catalog locally. No report of that commit has been supplied, so it is not recorded as done.

### Ticket 13

Ticket 13, Workbench Command-Line Interface, is proposed as a result of this run. See Unity-DoDA_Ticket_13.md and record GDD-410.

## Input catalog commit

Status: the input catalog was committed locally in doda-core at 1:57 PM EST on December 2, 2026. This supersedes the statement in the Export All section that no commit report had been supplied.

- Repository doda-core, branch feature/workbench-data-bridge, parent 2da419741b4911b2a27395a5db036fb508d52ded.
- Commit 36e4a4d9363ee54161368909f0de1140ace137d0, local only and not pushed. The only file is generated/data/input_binding_catalog.json.
- The script checked the catalog schema, version 0.2.0, the authoring-only flags and the counts of 9 actions and 9 bindings before staging.
- Sixteen unrelated uncommitted entries remain in the repository.
- The Workbench Activity Log result for the Export All run was not supplied, so it is not recorded.
- Not done: pushing this commit, a pull request, Unity implementation or runtime validation.

## Input catalog push

Status: the doda-core branch with the input catalog commit was pushed at about 2:07 PM EST on December 2, 2026.

- Repository doda-core, branch feature/workbench-data-bridge. The remote head moved from 2da419741b4911b2a27395a5db036fb508d52ded to 36e4a4d9363ee54161368909f0de1140ace137d0 as a fast-forward with no force. The remote head was checked after the push.
- This supersedes the not-pushed statements in the Input catalog commit section and in GDD-411.
- Export All Activity Log: the owner reported on December 2, 2026 that no errors were shown. The wording did not separately confirm warnings, and the log text was not captured. This narrows the not-supplied statement in the Export All result section but does not replace it with a captured log.
- The earlier statements that Export All has not been run are historical. The Export All result section and the later sections supersede them.
- Not done: a pull request, a merge, Unity implementation or runtime validation.

## Ticket 13 approval and baseline

Status: the owner approved Ticket 13, Workbench Command-Line Interface, on December 2, 2026. The scope lock is not yet recorded, because several design decisions remain open.

Owner decisions
- Ticket 13 approved for implementation, 2:09 PM EST.
- Option 1 approved at 2:19 PM EST: a shared headless module holds the validate and export logic, the GUI method run_network_rules becomes a wrapper around it, and a new command-line module provides the commands. The existing tests that read or execute the GUI source for run_network_rules are repointed at the new module without weakening any assertion.
- The owner stated that AGENTS.md is an old file and likely irrelevant. The test command is therefore to be recorded in the docs and in a doda-core README, not in AGENTS.md.

Code findings (read-only inspection of doda-core at 36e4a4d9363ee54161368909f0de1140ace137d0)
- export_content in doda_content_export.py runs the source validator, writes department_content.json, the language fragment and the manifest, and always rebuilds the pk3. The generatedAtUtc and projectRoot values are the timestamp and path noise.
- The GUI Export All runs the exporter as a subprocess and then calls run_network_rules with the export mode in-process. The rules exports run in a fixed order. A first block runs unconditionally. A second block of about 15 exports runs only if the first block is valid. The ZScript catalog is regenerated only if seven specific results are valid. The input catalog export is in the second block.
- The GUI Validate All runs the source validator as a subprocess, then run_network_rules in validate mode, which calls 24 validators in a fixed order and adds export freshness warnings when valid.
- check_registry in doda_page_registry.py returns a list of problem strings. doda_export_freshness.py is a read-only freshness check that reports CURRENT, STALE, MISSING or UNVERIFIED.
- Five existing tests read or execute the GUI run_network_rules source: test_export_freshness_v136, test_task_prerequisite_integration, test_vehicle_integration, test_authored_mission_rules and test_progression_identity_wiring. They need repointing under option 1. test_export_chain.py mocks run_network_rules and is expected to be unaffected if the signature (mode, announce) is kept.

Baseline test result
- On December 2, 2026 at about 2:19 PM EST, the full Workbench suite ran from tools\doda_content_workbench with python -B -m unittest discover -s tests -p test_*.py on Python 3.14.6. Result: 1456 tests, OK, no failures or errors, in 37.576 seconds. The git status of doda-core had 16 entries before and after, with no differences.
- The report printed a truncated HEAD value because of a script defect, so the HEAD comparison covered only the first character of the hash. The status comparison was complete.

Open decisions before the scope lock
- pk3 default for export-all: recommended to match the GUI and rebuild the pk3.
- Dry-run scope: recommended validation plus a list of files an export would write.
- Noise handling: recommended that diff-summary classifies timestamp and path changes and that export output is left unchanged in this ticket.
- Module names: recommended doda_headless.py and doda_workbench_cli.py.
- Ticket location: recommended the docs tickets, with NA-221 as the paired record.
- Pull request: the owner asked for one, and it has not been opened.

Not done: any implementation, the scope lock, an update to the Ticket 13 file status or to NA-221, Unity implementation, runtime validation.

## Ticket 13 scope lock

Status: Ticket 13, Workbench Command-Line Interface, is approved and its scope is locked as of December 2, 2026. Implementation has not started.

- The owner confirmed all five open decisions as recommended: export-all rebuilds the pk3 like the GUI, dry-run is validation plus a list of files that would be written, diff-summary classifies timestamp and path noise without changing export output, the modules are doda_headless.py and doda_workbench_cli.py, and the ticket stays in the docs tickets.
- The locked decisions, commands and test plan are in Unity-DoDA_Ticket_13.md. The approval record is NA-222 and the decision record is GDD-416.
- Test impact: two tests assert on the GUI source strings and move to the headless module with equivalent assertions. Two tests scan for calls on a rules module and need only a path change. Two tests run the GUI method with mocked modules and move to running the headless functions the same way. The headless functions must keep the doda_ module names visible in their own code and must not import tkinter.
- The pull request into master was requested by the owner and is awaiting approval of its final text.
- Not done: implementation, the post-change test run, Unity implementation or runtime validation.

## Ticket 13 implementation

Status: Ticket 13 is implemented in two local commits in doda-core. It is not pushed, not accepted and not validated beyond the automated suite.

- Commit 316602d adds the shared headless module doda_headless.py, the command-line module doda_workbench_cli.py and 24 new tests. Commit def6412 turns the GUI run_network_rules into a wrapper, repoints the five source-reading tests, adds a delegation test and records the commands and test command in the Workbench README.
- Test results: 1,456 tests before the work (GDD-415), 1,480 after the first commit and 1,481 after the second, all passing on Python 3.14.6.
- Real-project checks after the first commit: check-registry passed, list-pages listed 69 pages, and export-all with dry-run passed with git status unchanged.
- Design points: the headless functions keep the doda module names visible in their own code because the tests discover and mock them that way; export-all stops if the content export fails and reports an incomplete export if the rules export fails, as the GUI does; the dry-run list is a table checked by a test against the modules that write the files.
- The pull request into master exists as PR 1 in doda-core, an open draft created on December 2, 2026 with head 36e4a4d. It contains only the pushed commits. This supersedes the earlier line saying the pull request was awaiting approval.
- Unresolved: whether to push the two commits so PR 1 includes them; the Activity Log result still has no clear answer on warnings; a real export-all and validate-all run on the real project; acceptance.
- Not done: Unity implementation, runtime validation, launching the GUI, manual document review.

## Ticket 13 push and PR scope correction

Status: the two Ticket 13 commits were pushed to the doda-core branch feature/workbench-data-bridge on December 2, 2026 at about 3:00 PM EST. This supersedes the not-pushed statements in the Ticket 13 implementation section above, in GDD-417 and in NA-223. The ticket is not accepted.

- Push: fast-forward, no force. Remote tip before the push was 36e4a4d9363ee54161368909f0de1140ace137d0; remote tip after was def64126a0c717ac6e22bcb92eb6a41466067d07, equal to the local tip. Git status entries stayed at 16.
- Draft PR 1 into master now has head def6412. A GitHub read at 3:01 PM EST showed 35 commits, 8,893 changed files, 390,214 additions and 7,596 deletions. PR 1 therefore covers the whole feature branch since master f62bef7, not only the Workbench commits listed in its earlier description of three commits.
- Non-Workbench content seen in the PR file list: map files, models, KEYCONF, MAPINFO and CVARINFO changes, FOIMS-X and catalog ZScript, a generated pk3 under build, and many data_authoring/backups CSV files (the PR also adds a .gitignore entry for that folder).
- The owner chose to keep PR 1 as the single review. Its title and description were updated at about 3:02 PM EST to state the real scope, the five Workbench commits, the 1,481-test result at def6412 and the items not validated.

Not done: re-reading the PR description after the update, per-file review of the 8,893 changed files, a real export-all, validate-all or diff-summary run on the real project, GUI launch, Unity or runtime validation, manual document review, acceptance.

Open question: whether the committed data_authoring/backups files belong in the PR given its new .gitignore entry for that folder.

## Real-project CLI runs and backups untracking, December 2, 2026

### Recorded

- Real-project runs of the Ticket 13 command-line interface at doda-core def6412, about 3:15 PM EST: validate-all exited 0 with zero errors and 25 warnings (13 task_templates draft requirements and timing, 12 task_template_flows draft amounts and weights).
- export-all exited 0 with RESULT: PASS. The network rules export reported 0 errors and 17 warnings: the 12 flow warnings, the DESKTOP and LAPTOP families with no active models, MAP04 with no objective, and the Tier 5 capstone mission with no map (listed twice).
- diff-summary against HEAD classified 26 generated JSON files as noise-only and build/doda-generated-content.pk3 as unclassified. The printed changed lines and a pk3 member comparison showed only generatedAtUtc, projectRoot (E:\Dev\uzdoom_src\doda-core in the committed files, E:\Dev\doda-core now) and one manifest hash for department_content.json.
- The 27 regenerated tracked files were restored to HEAD. The working tree kept the same 16 untracked MAPS files. DoDA/Generated/WorkbenchCatalog.zs was regenerated and matched the committed file.
- Owner decision: data_authoring/backups is not necessary in the repository. Commit 3fae86d untracks all 112 tracked files there (27 are tracked on master) and keeps the files on disk. It was pushed to feature/workbench-data-bridge as a fast-forward at about 3:20 PM EST.
- PR 1 read at about 3:20 PM EST: head 3fae86d, 36 commits, 8,829 changed files, 386,300 additions, 7,844 deletions. Its description was updated at about 3:23 PM EST to state the new head, the backups commit and these run results.

### Limitations

- These runs are Workbench command-line evidence only. They are not Unity implementation, runtime validation, a GUI launch or manual review.
- The pk3 was compared by member checksums and changed lines, not opened in the game.
- The PR description was not re-read after the 3:23 PM update.
- Two earlier script reports showing a status count of 1 came from a counting defect in the script. The git status listings and the restore report confirm 0 modified tracked files and 16 untracked files.
- The committed generated files still record the old projectRoot, so every export shows them as modified until a refreshed set is committed. That is not decided.

### Not done

Not done: GUI launch, Unity or runtime validation, manual document review, per-file review of the PR 1 changes, Ticket 13 acceptance.

Resolved: the open question above about the committed data_authoring/backups files is closed by the owner decision recorded here.

Open question: whether to commit a refreshed generated set with the current projectRoot.

## AGENTS.md test command and Ticket 13 criteria, December 2, 2026

### Recorded

- doda-core commit 4dd6367 adds a Content Workbench tests subsection to AGENTS.md (16 lines, nothing removed, BOM and CRLF kept; new AGENTS.md sha256 9008F72C9E020B508FFABB831C786DB6BCA5EEEB899CF4FF0F43C0F1BA41F4C2). It records the Workbench test command, says Workbench unit tests are not GZDoom parser, map-load or gameplay evidence, and says export-all rewrites files under generated/ and build/. It was pushed to feature/workbench-data-bridge as a fast-forward at about 3:37 PM EST. PR 1 head is 4dd6367 (37 commits, 8,830 changed files).
- The change was made because acceptance criterion 7 of Ticket 13 names AGENTS.md, while AGENTS.md had no test command; the locked decisions name a README. Both now hold. The owner approved the exact text before it was applied.
- A criterion-by-criterion evidence map is in Unity-DoDA_Ticket_13.md. Its verdicts are met for all seven criteria, based on tests named in tests/test_workbench_cli.py (25 tests), the real-project runs and the pushed commits.

### Limitations

- The test evidence rests on test names and the passing 1481-test suite; the test bodies were not read.
- JSON output was checked on the real project only for check-registry and list-pages.
- diff-summary classified only noise on the real project, and the pk3 is unclassified by the current rule.
- The GUI was never launched, so the wrapper behavior (dialogs, logging) is not runtime-verified.
- The PR 1 description still describes head 3fae86d until it is updated.

Not done: GUI launch, Unity or runtime validation, manual document review, Ticket 13 acceptance.

## GUI launch and network rules check, December 2, 2026

### Recorded

- Script evidence: the Workbench GUI was launched on the real doda-core project from commit 4dd6367 at about 3:47 PM EST and closed at about 3:49 PM EST. Exit code 0, no stdout or stderr output, no tracked files modified, and the untracked count stayed at 16 (the map backup and autosave files).
- Script evidence: the full Workbench suite exited 0 at 4dd6367 at about 7:20 PM EST. The output tail did not show the test count.
- Owner-pasted evidence: the Validate All Activity Log at about 7:24 PM EST showed the main validation exit code 0 with 25 warnings and zero errors, then the network rules validate verdict PASS with 0 errors and 17 warnings. The owner reported that the GUI appeared correctly and that a dialog appeared.
- Code read: test_run_network_rules_only_delegates_to_headless parses doda_content_gui.py and checks that run_network_rules calls doda_headless.export_rules and doda_headless.validate_rules and no other doda module. It does not run the method.
- The GUI run rewrote generated/reports/content_validation_report.json (2 lines added, 2 removed by numstat) and recompiled the tracked doda_weapon_rules.cpython-314.pyc. Both were restored with git restore and tracked changes returned to 0. Nothing was staged or committed.
- Finding: the capstone warning for MISSION_TIER5_CAPSTONE_01 appears twice in the network rules result. A probe wrapping validate_authored_missions showed two calls in one validate_rules pass: one from doda_territory_rules.py line 590 (validate_territory) and one from doda_headless.py line 179. The 17 network warnings therefore include one repeated warning. Whether this predates the Ticket 13 wrapper was not verified. No code was changed.
- Finding: 115 tracked files in doda-core are __pycache__ or .pyc files, including backups/ copies and the live tools/doda_content_workbench cache.
- The PR 1 description was updated to head 4dd6367 and read back.

### Limitations

- The exact wording of the dialog was not captured. The owner described it as saying no errors or warnings in the Activity Log, which does not match the log (42 warnings across validation and network rules). Treat the dialog as unresolved.
- The GUI-side logging and dialog lines of run_network_rules are not run by any test seen. The failure dialog, the exception path, the success dialog with announce true and the dirty-draft note were not exercised.
- The main validation in Validate All ran as a separate subprocess, not through the headless code.
- Test bodies other than the delegation test were not read.

Not done: Unity or runtime validation, manual document review, browser rendering, Ticket 13 acceptance, removal of tracked cache files, any fix for the repeated warning.

## GUI dialog wording supplement, December 2, 2026

### Recorded

- Owner-supplied screenshot, December 2, 2026 about 10:24 PM EST: after Validate All, the Workbench 0.13.0 showed an information dialog titled DoDA Content Workbench with the text "Validate All passed. See the Activity Log for warnings." and an OK button. This replaces the earlier owner paraphrase ("no errors or warnings in the Activity Log"), which was not the dialog text. The dialog does not state that there were no warnings.
- Same screenshot, Project Status panel: Validation PASS, 0 errors, 25 warnings, report stamped 2026-12-03T03:24:14 UTC (10:24 PM EST). Export BUILT, doda-generated-content.pk3, 11,044 bytes, built 2026-12-02 15:18:15; department export CURRENT; catalog versus JSON CURRENT.
- Owner-pasted Activity Log, 10:09 PM and 10:24 PM EST runs: validation process exit code 0, then network rules validate PASS with 0 errors and 17 warnings. The capstone warning for MISSION_TIER5_CAPSTONE_01 printed twice in both runs, so the repeat reproduces in the GUI. The cause is the two validate_authored_missions calls found by the earlier probe. Whether it predates the Ticket 13 wrapper was not verified.
- Script evidence: each GUI Validate All run rewrote generated/reports/content_validation_report.json. After the 10:24 PM run it was restored with git restore and doda-core returned to 0 tracked changes and 16 untracked files at 4dd6367.

### Limitations

- The dialog wording comes from an owner-supplied screenshot, not from a script capture.
- This is the dialog from the Validate All button. The dialog, if any, from the Actions > Rules Only (No PK3) > Validate Network, Transfer, and Equipment Only path, which is the path the Ticket 13 wrapper changed, was not captured.
- The failure dialog, the exception path and the dirty-draft note were not exercised.
- No Unity or runtime validation, manual document review, browser rendering or Ticket 13 acceptance is claimed.

## Rules Only dialog wording supplement, December 3, 2026

### Recorded

- Owner-supplied screenshot, December 3, 2026 about 1:33 AM EST: the Workbench showed an information dialog titled DoDA Content Workbench with the text "Network rules validate passed (17 warnings)." and an OK button. The owner reported this as the Rules Only network validation dialog.
- Owner-pasted Activity Log: source data refreshed at 01:33:05, then two network rules runs at 01:33:17 and 01:33:27, each ending "Network rules validate: PASS (0 errors, 17 warnings)". Each run listed the same 17 warnings: 2 equipment_models, 1 maps (MAP04), 2 authored_missions (the same MISSION_TIER5_CAPSTONE_01 line twice) and 12 task_template_flows. The dialog count of 17 therefore includes the duplicated capstone warning; 16 distinct warnings were listed.
- Script evidence: after this session the guarded restore script found 0 tracked changes and 16 untracked files in doda-core at 4dd6367, so no tracked file was observed changed by this run.

### Limitations

- The dialog wording comes from an owner-supplied screenshot, not a script capture.
- The log shows two runs and one screenshot was supplied; which run the screenshot belongs to was not established. The log does not name the menu item used, so the Rules Only path rests on the owner report.
- The failure dialog, the exception path and the dirty-draft note were not exercised.
- Whether the duplicated capstone warning predates the Ticket 13 wrapper was not verified. No code was changed.
- No Unity or runtime validation, manual document review, browser rendering or Ticket 13 acceptance is claimed.

## Ticket 22 movement implementation, December 16, 2026

Status: owner decisions and implementation facts of December 16, 2026. Where this section differs from earlier sections on this page, this section governs. The earlier text has not been edited. The built behavior is in the TestRoom only; the Workbench input catalog is not read by Unity yet. See Unity-DoDA Ticket 22 (GDD-953 to GDD-960).

### Decided
- Holding Q or E leans and shows the aim box. The camera does not tilt (lean roll is 0). The aim box stays up until the lean key is released (GDD-955).
- Holding Q and E together is tip-toe. It also shows the aim box, kept up until both keys are released (GDD-955).
- Tip-toe rises by stance: from prone to crouch eye height, from crouching to a little under standing eye height (placeholder 0.9 of it), and from standing by a placeholder raise (0.5 in the TestRoom, tuned by the owner on December 16, 2026). This replaces the earlier few-inches-in-any-stance wording for crouching and prone. Under a low ceiling the rise is blocked (GDD-956).
- Q and E pressed or released a frame apart must not produce a sideways lean. A single lean key must be held for a short window (placeholder 0.06 seconds) before the lean starts, and once both keys have been down no lean starts until both are released (GDD-957).
- Left Ctrl, Q and E each have their own tap and hold timing in the Unity input router (placeholder 0.25 seconds each). The Workbench input catalog already has per-binding duration columns; Unity does not read them yet (GDD-958).
- Visibility to NPCs is highest standing, then crouching, then prone (GDD-959).

### Recorded
- Built in Unity-DoDA commit 768fc5f (pushed to origin/main on December 16, 2026). EditMode tests: 97 passed. Owner Play check reported working.
- Lean wall blocking exists as a sideways sphere probe (radius 0.15 plus a 0.1 margin). Whether that is the final rule is not decided.

### Still open
- Standing tip-toe as a peek over low cover: a series of raycasts or sphere casts finds the nearest collision geometry and allows the view over the top within a height limit, similar to mounting or climbing. Not designed or built (GDD-956).
- NPC sight exposure while leaning. The physical capsule does not move during a lean, so sight needs its own sample points (head, chest, pelvis, feet) with lean weights. Placeholder weights 1.0, 0.6, 0.2 and 0 were accepted by the owner. Stance exposure multipliers, how they combine with the weights, whether the same exposure applies to NPC fire, and where the values live are not decided. The player takes no locational damage, so the points are sight probes only. NPCs will lean, crouch and go prone like the player (GDD-959). Deferred until the NPC and perception systems exist (GDD-963).
- Whether tip-toe and lean aim both weapons in dual wield and Akimbo.
- Lean distance, final heights and all timing values depend on the world scale.

## Ticket 23 shot and weapon hand, December 16, 2026

Status: owner decisions and implementation facts of December 16, 2026. Where this section differs from earlier sections on this page, this section governs. The earlier text has not been edited. The built behavior is in the TestRoom only, for one weapon. See Unity-DoDA Ticket 23 (GDD-965 to GDD-969).

### Decided
- Leaning changes the weapon hand automatically. Starting a lean, or changing the lean side, sets the hand to the lean side, and releasing the lean keeps the hand. This answers the question under Weapon handling owner decisions about how leaning switches the single weapon hand (GDD-967).
- The aim box reticle changes the hand when it enters the left or right zone of the box. The middle band is the hysteresis hold band and changes nothing. A change needs a new entry into a zone, so a reticle that stays in one zone does not keep overriding a later lean (GDD-967).
- All weapon wielding modes inherit the lean and reticle hand behavior (GDD-967).
- The hand is locked while a lean is held. A reticle crossing during a lean does not change it (GDD-967).
- Shots and the visible ray start at the active hand. Tip-toe (Q and E together) shoots from the bottom centre of the view. The shot still lands where the reticle points, and a wall between the camera and the start point makes the shot start at the camera (GDD-968).
- Later on December 16, 2026: the shot, its 3D sound and the future hand sprite also have a center position when the crosshair is near or in the center of the aim box. The hand sprite placeholder is a large circle at the bottom of the screen that follows the crosshair sideways and up and down, and the shot starts at the circle. Its letter shows the sprite to use: R right hand, L left hand, C center grip. Where this differs from the previous bullet, this bullet governs (GDD-971, GDD-972).
- The Beretta M9 placeholder sound is the firing sound for now, with a small random pitch up and down, played as a 3D sound at the shot start (GDD-970).

### Recorded
- Built in Unity-DoDA commit e0e200ee3c07350f78e9044629ada60a3c9e7751. EditMode tests: 141 expected (97 existing, 24 shot and 20 hand selector tests). The owner reported the tests and the Play checks as passed (GDD-969).
- Placeholders: hand switch band 0.3 of the aim box half width on each side (the legacy hold band ratio is 30 percent), right hand offset (0.2, -0.15, 0.3), tip-toe origin offset (0, -0.15, 0.3). The Fire input is the Attack action with the left mouse button, and its Enter key binding was removed.
- Built in Unity-DoDA commit dee4da1 (local, not pushed when recorded). Hand circle layout: diameter 0.25 of the screen height, sideways travel 0.35 of the screen width, offset from the crosshair (0, -0.425) of the screen height. The shot start is the circle projected 0.3 in front of the camera. Fire sound pitch range plus or minus 1 semitone (GDD-970 to GDD-973).

### Still open
- How the reticle hand rule combines with the V hand swap in dual wield, and what the active hand means in Akimbo, where both weapons aim as one (GDD-967).
- Final band size, offsets and the wall rule for the shot start (GDD-968).
- Whether Unity reads the Workbench input catalog for these bindings. It does not yet.
- Whether a lean should move the hand circle and the shot start toward the lean side when the reticle is in the middle band (GDD-972).
- Whether the center zone needs its own band size, and whether the aim box closed should use the center (GDD-971).
- How the hand sprite layout becomes per-weapon data (GDD-972).
- Shots from a low position, such as prone with tip-toe at a wall, do not clear the wall edge. The owner deferred the fix until the sprites exist and can be tuned (GDD-974).
