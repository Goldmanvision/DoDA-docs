# Unity Territory and Missions

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Time and Saves](UnityTimeAndSaves.html), [Unity Personnel and Care](UnityPersonnelAndCare.html), [Unity Tasks, Evidence and Network](UnityTasksEvidenceAndNetwork.html) and [Unity Department and Progression](UnityDepartmentAndProgression.html). The owner approved the design below as proposals on December 11, 2026 (GDD-836, GDD-837). Parts marked open are not decided.

## Source GDD pages

- [Territories and Maps](TerritoriesAndMaps.html), [Tier 6 Gate and Capstone](Tier6GateAndCapstone.html), [Core Gameplay Loop](CoreGameplayLoop.html), [Effect Levels](EffectLevels.html), [Prototype Mission System](PrototypeMissionSystem.html), [Prototype Map Sequence](PrototypeMapSequence.html) and [Legacy Prototype Overview](LegacyPrototypeOverview.html).
- The catalog pages: [Territories](TerritoriesCatalog.html), [Greater Territories](GreaterTerritoriesCatalog.html), [Greater Territory Tags](GreaterTerritoryTagsCatalog.html), [Greater Territory Tag Links](GreaterTerritoryTagLinksCatalog.html), [Map Formats](MapFormatsCatalog.html), [Maps](MapsCatalog.html), [Territory Settings](TerritorySettingsCatalog.html), [Authored Missions](AuthoredMissionsCatalog.html), [Authored Mission Objectives](AuthoredMissionObjectivesCatalog.html) and [Effect Levels](EffectLevelsCatalog.html).
- Generated exports in `doda-core\generated\data`: `territory_catalog.json` (territories and settings, with fixed-point values at a scale of 10000) and `authored_mission_catalog.json` (one authored mission). Where the greater territories, tags, formats and maps are exported has not been established (GDD-839).

## What the data holds today

- Six greater territories and four operational territories, all inactive: Ebon Falls (starting), Roswell (plot), Unknown Kaddath (player only, agents not allowed) and the Serena River Site (plot). Population is blank on all four. One territory ID in the export is spelled `TERR_ROSEWELL` while its display name is Roswell.
- 20 terrain tags in five categories with 27 links to greater territories, six map formats (four mission formats, a planned hub and a planned transit map) and four base maps. MAP04, the assault map, has no objective yet.
- 14 territory settings, of which three are active: starting Evidence 900, Lead base cost 100 and Lead growth 10 percent. The team size limit of 4 is inactive. Three Tier 6 gate settings are decided (minimum Preparedness 501, minimum 10 operational territories, check interval one budget cycle), and the capstone Lead cost and minimum funding are undecided.
- One authored mission, the first of the Tier 5 capstone chain (player only, no map, no objectives, inactive). The authored mission objectives table is empty.
- A territory, a mission area and a map are different things. Entering a mission loads a map. Deployed agents are resolved through stats and dice with no map.
- The generator contract is open: the data describes a mission-area map generator, and the Unity plan is to assemble missions from prefabs, placement routines and Workbench data. The fields that bridge a mission, an objective, a prefab and a placement rule are not defined.
- The prototype missions (informant, terminal, secondary file) were hand-coded in ZScript with a director, state, evidence ledger and placed objects. The engine-specific code does not carry into Unity.

## Design

Approved as proposals, recorded as GDD-836.

- **Data.** Both exports are read into read-only definitions with the shared loader. A small `FixedPoint` helper converts scaled integers so no other code touches the scale of 10000.
- **Territories.** A `TerritoryState` holds locked, unlocked or operational, and the unlock method (at start or a plot event). Plot events are the permanent milestone flags from the department entry. How a Congressional Support territory grant becomes a concrete generated territory is open.
- **Leads and mission areas.** A Lead is bought with Evidence at the stored price and opens a mission area in a territory. A `MissionArea` holds the territory, tier, chosen map, persistence timer and deployment state. An operational territory offers missions from every unlocked tier, weighted equally, picked by the saved seeded generator.
- **One mission model.** Generated and authored missions share one model: kind, chain, tier, map, objectives and a player-only flag. The prototype hand-coded missions are not a third kind. Their flow (objective, extraction authorized, extracted, debriefed) is the shared lifecycle, with failed and aborted states.
- **Director.** A `MissionDirector` is a plain C# service that owns all mission state. Scene objects (terminals, pickups, extraction points, informants) are thin components that send events to the director and never hold state.
- **Map loading.** A map entry in the data names a Unity scene. A map loads as a single scene by default. Additive loading is used when a map or area is large enough to need it, and the owner decided on December 11, 2026 to keep it for that (GDD-836).
- **Deployment.** A `DeploymentResolver` resolves agent deployments by stats and dice from the saved generator, with no map. It takes a team of up to 4, applies the personnel condition gate and qualifications, and returns success, failure, incapacity or death plus evidence. The formulas are placeholders in the tuning asset.
- **Debrief.** The debrief stores a last-mission report in the campaign state and records the result for the success-rate list used by the budget cycle.
- **Tier 6 gate.** A `Tier6GateEvaluator` runs once per budget cycle after Tier 5 unlocks and returns a list of reasons. Settings that are not configured block the gate, so a missing value can never pass it. The capstone Lead purchase does not advance the ordinary price counter, and eligibility is not rechecked after it.
- **Open world.** Free roaming through generated towns was considered and dropped from the scope of this project on December 11, 2026 (GDD-836).

## Mission Evidence

Recorded as GDD-837.

- Evidence collected in a mission is credited at extraction. If the player dies or aborts, it is lost (Option B).
- Exception, in the owner words: a player with a laptop, or at a computer found in the level, can send Evidence out before extraction. The player equips the laptop with both hands, which enters FOIMS-X. A standard computer must be connected to the internet (transfer system enabled), and then the player logs in to FOIMS-X. The player queues the evidence transfer and can then put the laptop away or leave the computer. This uses the existing transfer system.
- Every category can be sent except chemical forensics. Visual evidence needs a digital camera or a portable scanner. Computer equipment upgrades will be expanded later, and laptop behavior and fragility are not designed.
- This extends the rule on [Department Management](DepartmentManagement.html) that the player uses FOIMS-X only at HQ terminals. That page needs updating when the owner confirms the details (GDD-839).

## Tests

EditMode, no scene: fixed-point conversion, grant totals, unlock methods, the mission state machine (extraction stays locked until the objective is done), the team limit of 4, reproducible equal-weight tier picks, the deployment resolver with placeholder values, the gate evaluator with unset settings, the capstone price counter, and the Evidence credit rule at extraction, death and abort.

## Open items

Recorded as GDD-839.

- Whether the strategic clock speeds up while the player uses FOIMS-X inside a mission.
- Whether a queued transfer survives the player dying or aborting, and whether it is lost on link failure like any other transfer.
- Which categories count as visual Evidence, whether physical items can be sent, and whether the digital camera and portable scanner exist in the equipment catalog.
- Laptop behavior, fragility and design, and the computer equipment upgrades.
- The generator contract, the tag-to-content mapping, mission persistence time, the open mission area cap, and the objectives, maps and chain missions for the capstone.
- How a Congressional Support territory grant becomes a concrete territory, and the deployment qualification for the Serena River Site.
- Where the greater territories, tags, formats, maps, mission tiers and Congressional Support exports live.
- Whether a save can be made in the middle of a mission.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [ScriptableObject (scripting)](../../en/ScriptReference/ScriptableObject.html)
- [SceneManager](../../en/ScriptReference/SceneManagement.SceneManager.html)
- [SceneManager.LoadSceneAsync](../../en/ScriptReference/SceneManagement.SceneManager.LoadSceneAsync.html)
- [LoadSceneMode](../../en/ScriptReference/SceneManagement.LoadSceneMode.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal, a mission director plays the role of a game mode plus a mission subsystem, and map loading maps to level streaming and World Partition for large worlds. In GZDoom the prototype hard-coded missions in ZScript with MAPINFO chaining the levels (see [Prototype Mission System](PrototypeMissionSystem.html)). In Unity the director is plain C#, maps are scenes, and additive loading is used only for large maps and areas.

## Update, December 11, 2026: TOST

Recorded as GDD-842 to GDD-845. This replaces the wording in the Mission Evidence section above that a laptop or computer enters FOIMS-X.

- Outside HQ, a laptop or a computer found in the level opens a separate browser-style subsystem called FOIMS Terminal On-Site Transfer (TOST, also FOIMS-T). It is not the full FOIMS-X. The full FOIMS-X stays available only at HQ terminals, so the rule on [Department Management](DepartmentManagement.html) is unchanged. The name is a working name, and the in-world phrase is to toast the evidence.
- TOST looks similar to FOIMS-X but offers one option: transfer all collected evidence. A progress bar on the terminal shows the total data sent. The laptop is equipped with both hands, and a standard computer must be connected to the internet (transfer system enabled). Computer equipment upgrades come later.
- The player keeps the evidence if a transfer fails or the computer or laptop is destroyed. Evidence transferred successfully cannot be submitted a second time at HQ. Transferred evidence still has to be processed by analysts at an HQ location.
- The category rules apply to TOST. Chemical and physical evidence cannot be sent digitally, and visual evidence needs a digital camera or a portable scanner.
- The player can queue the transfer and leave. If the player returns to the terminal, the transferred amount persists and the progress bar shows it accurately.
- TOST needs no HQ sign-off. Sign-off happens after the terminal, computer or laptop has been inactive for 2 minutes: all transfers done or failed, and no player input or TOST UI in focus (the TOST UI is consuming input).
- The progress is per item. Evidence that has transferred immediately converts into collected evidence at HQ, to be processed. The transferred item can be discarded from the player inventory once its transfer is complete. This is mostly cosmetic, because the player collected evidence converts automatically to unprocessed evidence for analysts.
- The clock does not behave differently in TOST. Time ticks at the same rate as in the mission area, and the player has no time controls in TOST.
- Objects and projectiles that cause damage destroy computers: bullets, combat magic, explosions, melee weapons and so on. Computers and laptops have very low health, provisionally between 5 (commercial desktop) and 30 (tactical laptop). Direct hits almost always destroy them, but a tactical laptop may survive being thrown or light area damage. The values are provisional.
- Open: whether the 2 minutes are real time or strategic minutes; what happens to items still in the inventory when a device is destroyed mid-transfer (the player keeps them, per GDD-842); whether paper counts as visual evidence and whether the digital camera and portable scanner exist in the equipment catalog; and how the terms collected evidence and unprocessed evidence map to the raw stockpile.

## Dev note: TOST may be removed

Recorded as GDD-851 to GDD-853, December 11, 2026.

- Dev note: TOST may be removed in the final game. Every TOST decision on this page (GDD-842, GDD-844 and GDD-845) is provisional until the owner confirms that TOST stays.
- Data sizes and transfer rates should follow the real world. A stack of 200 papers and 20 photographs should be unfeasible to send through TOST, although the player could in principle wait in real time at the mission area for it to finish. A single very high value piece of evidence should be possible to send without much trouble or queue time.
- Hard drives weigh about the same as they always have, so modern hard drive weights are used. This removes hard drives from the placeholder weights in GDD-850.
- Open: whether TOST sends only all collected evidence (GDD-842) or lets the player pick items, since the single high value item case reads as picking; whether transfer speeds are 1993 to 1999 dial-up era rates or modern rates; the data size per evidence type, including how paper is scanned; and the estimated transfer time at which TOST stops being worth using.

## Update, December 11, 2026: item selection and mission-locked evidence

Recorded as GDD-854 to GDD-856. This amends GDD-842, where TOST had one option, transfer all collected evidence.

- The player picks the items to send through TOST.
- If an item is still transferring when the player exits the level, the connection times out. The collected evidence that has not been transferred is submitted automatically as unprocessed evidence at the end of the mission.
- Reason for TOST: a mission can require the player to send evidence that cannot leave the mission area. The term for this type of evidence has not been created yet; this page uses the placeholder mission-locked evidence.
- Mission-locked evidence is the exception to the timed-out automatic submission. The player must stay in the mission area and complete the transfer before the objective is complete.
- If every method of TOST is destroyed or inoperable before the player has sent the mission-locked evidence, the mission is failed and the player cannot replay it. The owner compared this to defending the hostage in Rainbow Six: Siege.
- TOST may still be removed (see the dev note above).
- Open: the final term for mission-locked evidence; whether mission authoring must make it a digital category, since chemical and physical evidence cannot be sent through TOST; whether its data size must be feasible at the transfer rate; what happens if the player exits before the transfer completes and whether that fails the mission; what counts as inoperable; whether the objective completes when the transfer ends or after the 2-minute sign-off; how a mission that cannot be replayed is stored in saves; and the transfer rate question in GDD-853.

## Update, December 11, 2026: evidence vocabulary and lifecycle

Recorded as GDD-857 and GDD-858. The full lifecycle is on [Unity Tasks, Evidence and Network](UnityTasksEvidenceAndNetwork.html).

- The term for evidence that cannot leave the mission area is Remain On-Site Evidence, abbreviated ROSE (plural ROSEs). It replaces the placeholder mission-locked evidence above.
- A ROSE is not Collected Evidence when it is picked up. It stays a ROSE until it is sent through TOST, and then it becomes Unprocessed Evidence. This is the exception to the automatic submission at the end of a mission.
- Evidence that is sent through TOST becomes Unprocessed Evidence directly. This corrects the wording above that transferred evidence converts into collected evidence at HQ.
- Collected Evidence that is not sent becomes Unprocessed Evidence automatically when the player returns to HQ or exits the level, and is kept in Evidence Storage.

## Update, December 11, 2026: ROSE return and vases

Recorded as GDD-859 and GDD-860.

- A ROSE must be returned to its original location after TOST. The original location (the prefab, texture or object) is called a vase. The player cannot exit the level without dropping the ROSE or placing it back in its vase.
- A ROSE returned to the wrong vase, or in the wrong order, brings a penalty of severity still to be decided. For now, a ROSE that is returned incorrectly does not count as Unprocessed Evidence after the mission exit. The in-world reason is that the cultists found the misplaced item and changed their plans, which makes the evidence useless.
- The player has to remember, or take physical notes of, where each ROSE goes.
- A vase is an interactable prefab with two visual states, in place and out of place. When the player interacts with it (F key) and it holds a ROSE, the ROSE is hidden in the prefab and added to the player inventory. When the player interacts with the vase again, the ROSE is shown again and removed from the inventory. This works whether or not the ROSE was sent through TOST.
- Example: a desk prefab with a paper file box that has a yellow cult sign painted on it. If the file box holds the ROSE, picking it up leaves the box open and empty, and returning it restores the undisturbed state. The papers are the ROSE and the desk and file box are the vase.
- Digital ROSEs, such as files on a floppy disk, CD or Zip drive, are picked up, inserted into a computer or laptop, sent through TOST, ejected and returned to the vase. Vases for them can be drawers, computers or laptops without internet access, shelves, and the pockets of dead or incapacitated cultists.
- Open: the penalty severity; what wrong order means; whether dropping a ROSE counts as an incorrect return; whether a ROSE that was sent through TOST is lost if it is returned incorrectly; whether the objective completes at the transfer or after the return; what happens when the player interacts with a vase that holds no ROSE; whether the game ever gives a hint of where a ROSE belongs; and whether Workbench evidence definitions need a vase reference (a Workbench change request).

## Update, December 11, 2026: ROSE puzzle and objectives

Recorded as GDD-861 to GDD-864. These answer the open items in GDD-860.

- Penalty, for now: a ROSE that is returned incorrectly loses all of its Collected Evidence points. This includes a ROSE that was already sent through TOST.
- Order: a vase can hold several ROSEs, for example three floppy disks of different colors (red, green, blue from left to right) on a desk. The player takes all of them with the F key while the crosshair is on the vase. Returning them opens a puzzle interface in the style of Resident Evil: player movement is locked, the movement controls rotate the ROSEs on a carousel, and F or the Fire button picks each one for a desk slot, one at a time from left to right.
- Papers inside one stack need no ordering. A vase can hold several stacks, and those must be returned in the order they were picked up.
- Instant film cameras (Polaroid style) can be researched and bought after the first few ROSE encounters. The player equips one and takes photos (real screenshots) of the order of the ROSEs. A photo gives extra Collected Evidence when the player exits the level, unless it is scanned and sent through TOST to be stored as Secured Unprocessed Evidence.
- Objectives: the transfer completes the objective. A mission can have other objectives that override the fail state. In the example mission the player either sends the ROSE through TOST, gathers a set number of evidence points, or neutralizes every hostile threat in the mission area, and each of the three gives a mission success state. Objectives completed after Mission Complete still count toward the total secured evidence.
- A vase that holds no ROSE gets a grunt sound from the player character to show there is nothing to interact with.
- Discoverability: the mission selection briefing and the TAPLINE device in the mission area tell the player what the ROSE is and what it looks like. The design avoids object markers and pickup icons. ROSEs and Hidden Evidence must not resemble basic props, prefabs or level geometry, and the player is trained to know what to look for.
- A vase type keeps its size and dimensions and roughly its place in the scene across missions, but its color, pattern or symbol can change. A floppy disk holder always holds floppy disks, but the colors differ, and the player might have to take only the blue disks. The interaction prompt and the player inventory both label the name and color of the item for accessibility.
- Open: see GDD-864.

## Update, December 11, 2026: TOST confirmed

Recorded as GDD-869 to GDD-872.

- TOST stays. The owner remembered why it is needed: it is vital to certain mission types, such as those with ROSEs. The dev note above that TOST may be removed no longer applies, and the TOST decisions are no longer provisional.
- Boundary between Workbench and Unity Editor: Workbench holds types, relationships and rules only, for example what a ROSE is, which vase types exist, which vase types may hold which evidence, and the return and penalty rules. Scene placement belongs to the Unity Editor: which desk, cabinet or pocket holds a ROSE, where it sits in a scene, and the link from a ROSE to its vase. Workbench does not record scene positions, prefab IDs or individual ROSE-to-vase links.
- Approved Workbench change requests (to be written, not yet made): the transfer rules (a failed digital transfer is restarted and loses nothing), a ROSE flag on the evidence types (without a vase reference), and any-of mission objectives.
- Editor requirement: a ROSE object has a property field in the Inspector with a vase target select button. Clicking it turns on vase selection mode, and the next prefab clicked in the scene becomes the target vase of that ROSE. The link is a plain serialized scene reference, with no separate stable ID layer.
- Open (GDD-872): a stable ID is only needed if mid-mission saves must remember which ROSEs were picked up, or if links cross scenes; a Unity Editor check that every ROSE has a vase of an allowed type is not designed.

## Update, December 11, 2026: Workbench change requests

Recorded as GDD-876 to GDD-878. The owner approved these three changes on December 11, 2026. They are requests only. None is applied in Workbench, and nothing is implemented in Unity.

- Transfer rules (GDD-876): Workbench holds the TOST transfer rules per evidence category. Digital evidence can be transferred digitally. Chemical and physical evidence cannot, and must be carried by the agent or analyst. Paper is visual evidence and must be scanned first. Routes are mission area to HQ and HQ to HQ. Transfer, data and weight values stay placeholders (GDD-868).
- ROSE flag (GDD-877): an evidence type gets a ROSE flag and no vase reference. Workbench rules name the allowed vase types. Individual ROSE-to-vase links, scene positions and prefab IDs stay in the Unity Editor and are not recorded in Workbench. How rules name vase types and whether a stable ID is needed stay open (GDD-872).
- Any-of objectives (GDD-878): an objective may list alternative conditions and is met when any one of them is met. The exact data shape is not decided.

## Update, December 12, 2026: vase picker design approved

Recorded as GDD-879 to GDD-881. These are approved design proposals. Nothing is implemented and no scripts exist. Unity documentation describes Unity and is not evidence of a DoDA design decision.

- Approved proposals (V1 to V8): (1) a RoseObject component with one plain serialized scene reference, targetVase; (2) a VaseObject marker component on vase prefabs holding a vaseTypeId, the type name used in Workbench rules; (3) a custom Inspector for RoseObject with a Pick vase button; (4) pick mode, where the next click in the Scene view picks the object under the mouse, finds the VaseObject on it or its parents and assigns it, a click with no vase does nothing and Escape cancels; (5) assignment goes through Undo and marks the scene changed; (6) non-blocking Inspector warnings for no target, a vase type not in the allowed list, and a vase in a different scene, with the rule held in a pure C# function so EditMode tests can cover it; (7) allowed vase types come from the Workbench rules export (GDD-877), and until that export exists the Inspector shows rules not loaded and gives no type warning; (8) the Editor scripts go in an Editor-only assembly, DoDA.Editor, and the validation function in the runtime DoDA.Data assembly. These names are proposals.
- Same-scene rule: a ROSE and its vase must be in the same scene.
- GDD-872 answers: no stable ID now, because a plain reference is enough within one scene; whether mid-mission saves need a vase ID is left to the save design, and adding a GUID field to VaseObject later is additive. A Workbench rule lists vase type IDs per evidence type, using the author.modname ID convention. Editor validation is a warning and not an error.
- Open (GDD-881): the local Unity page for SceneView.duringSceneGui has not been checked; the Workbench rules export for allowed vase types does not exist yet; whether the save design needs a vase ID.

## Update, December 12, 2026: verified Unity documentation links

Recorded as GDD-882. Unity documentation describes Unity and is not evidence of a DoDA design decision. Each link below was confirmed to exist under the local en directory on December 12, 2026. They support the vase picker design (GDD-879) and the proposed assembly layout.

- [SceneView](../../en/ScriptReference/SceneView.html)
- [SceneView.duringSceneGui](../../en/ScriptReference/SceneView-duringSceneGui.html)
- [HandleUtility](../../en/ScriptReference/HandleUtility.html)
- [HandleUtility.PickGameObject](../../en/ScriptReference/HandleUtility.PickGameObject.html)
- [EditorSceneManager.preventCrossSceneReferences](../../en/ScriptReference/SceneManagement.EditorSceneManager-preventCrossSceneReferences.html)
- [Undo.RecordObject](../../en/ScriptReference/Undo.RecordObject.html)
- [PropertyDrawer](../../en/ScriptReference/PropertyDrawer.html)
- [Editor](../../en/ScriptReference/Editor.html)
- [CustomEditor](../../en/ScriptReference/CustomEditor.html)
- [EditorGUILayout.ObjectField](../../en/ScriptReference/EditorGUILayout.ObjectField.html)
- [Event](../../en/ScriptReference/Event.html)
- [GlobalObjectId](../../en/ScriptReference/GlobalObjectId.html)
- [MonoBehaviour.OnValidate](../../en/ScriptReference/MonoBehaviour.OnValidate.html)
- [EditorUtility.SetDirty](../../en/ScriptReference/EditorUtility.SetDirty.html)
- [SerializedObject](../../en/ScriptReference/SerializedObject.html)
- [SerializedProperty](../../en/ScriptReference/SerializedProperty.html)
- [Assembly definition files](../../en/Manual/assembly-definition-files.html)
- [Assembly definitions introduction](../../en/Manual/assembly-definitions-intro.html)
- [Creating assembly definitions](../../en/Manual/assembly-definitions-creating.html)
- [Referencing assembly definitions](../../en/Manual/assembly-definitions-referencing.html)

## Update, December 12, 2026: vase picker code step 1

Recorded as GDD-883. The owner approved starting the vase picker code on December 12, 2026. This is the first step only: the validation rule and its EditMode tests. The owner ran the tests in the Unity Test Runner and reported that all tests were successful.

- Created under the Unity project at Assets\DoDA\Data: Runtime\DoDA.Data.asmdef, Runtime\RoseVaseValidator.cs, Tests\Editor\DoDA.Data.Tests.asmdef and Tests\Editor\RoseVaseValidatorTests.cs.
- RoseVaseValidator.Validate is a plain C# function that takes whether a target is set, whether it is in the same scene, the vase type ID and the allowed type IDs, and returns a combination of issues: none, no target, different scene, vase type not allowed and rules not loaded. A null allowed list means the Workbench export is not loaded, so no type warning is given. Type IDs are compared exactly, with case.
- Not yet implemented from the approved design (GDD-879): the RoseObject and VaseObject components, the custom Inspector, pick mode, Undo handling, reading the Workbench export, and the DoDA.Editor assembly.
- The DoDA.Data and DoDA.Data.Tests assembly names and the Assets\DoDA\Data layout now exist in the Unity project. Unity documentation: [Assembly definition files](../../en/Manual/assembly-definition-files.html) and [Creating assembly definitions](../../en/Manual/assembly-definitions-creating.html). Unity documentation is not evidence of a DoDA design decision.

## Update, December 12, 2026: vase picker code step 2

Recorded as GDD-884. The owner approved step 2 on December 12, 2026. The Unity Test Runner results file TestResults_20261212_015011.xml reports 15 of 15 EditMode tests passed, with none failed, skipped or inconclusive, in the DoDA.Data.Tests assembly. That is the 10 validator tests from step 1 and 5 component tests.

- Created under the Unity project at Assets\DoDA\Data: Runtime\VaseObject.cs, Runtime\RoseObject.cs and Tests\Editor\RoseVaseComponentTests.cs.
- VaseObject is a MonoBehaviour with one private serialized text field, vaseTypeId, empty by default, and a read-only VaseTypeId property. RoseObject is a MonoBehaviour with one private serialized VaseObject field, targetVase, null by default, and a read-only TargetVase property. Both carry DisallowMultipleComponent and hold data only.
- The tests check the defaults, the serialized field names and types, which the Inspector step will rely on, and that both components carry the DisallowMultipleComponent attribute. A test that adds a component twice was not written, because it is not known whether Unity enforces the attribute for script calls.
- Not yet implemented from the approved design (GDD-879): the custom Inspector, pick mode, Undo handling, reading the Workbench export and the DoDA.Editor assembly.

## Update, December 12, 2026: vase picker code step 3

Recorded as GDD-885. The owner approved step 3 on December 12, 2026. The Unity Test Runner results file TestResults_20261212_021157.xml reports 19 of 19 EditMode tests passed, with none failed, skipped or inconclusive: 10 validator tests, 5 component tests and 4 message tests. The owner also reported at 2:33 AM EST that the manual pick test passed and that the vase and rose components work.

- Created under the Unity project at Assets\DoDA\Data: Editor\DoDA.Editor.asmdef, Editor\RoseObjectEditor.cs, Runtime\RoseVaseMessages.cs and Tests\Editor\RoseVaseMessagesTests.cs.
- RoseObjectEditor is a custom Inspector for RoseObject. It draws the Target Vase field and a Pick vase button, and shows the validator messages: warnings for no target, a different scene or a disallowed type, and an info box when Workbench rules are not loaded. RoseVaseMessages turns validator results into those messages. DoDA.Editor is an Editor-only assembly that references DoDA.Data.
- Pick mode listens for the next Scene view click, finds the VaseObject on the clicked object or its parents, and assigns it through the serialized property, which records Undo and marks the scene changed. Escape cancels.
- Owner screenshots show a ROSE_001 object with the RoseObject component, Target Vase set to VASE_001, and the Workbench rules not loaded box. The owner reported the manual pick checks as passed, as a summary and not step by step.
- Not yet implemented from the approved design (GDD-879): reading the Workbench rules export, so the allowed vase type is never checked and the Inspector always shows rules not loaded, and highlighting the target in the Scene view.

## Update, December 12, 2026: ROSE flag and vase rules design

Recorded as GDD-886. The owner approved this design as a proposal on December 12, 2026. It answers how Workbench rules name the allowed vase types for each evidence type, which was open in GDD-872, and it is the data shape for the change request GDD-877. Nothing is applied in the Workbench and no Unity code changes.

- ROSE flag: a new is_rose column, TRUE or FALSE, on evidence_type_instances.csv. Every existing row becomes FALSE. The flag sits on the evidence instance, not on the category such as EVIDENCE_PAPER, because only some items of a category are ROSEs (GDD-863).
- Vase types: a new table vase_types.csv with vase_type_id, display_name, description, sort_order and active. A vase type is the kind of holder. Color and pattern vary between missions and are not part of the type (GDD-863). The IDs are the values of the Unity vaseTypeId field. The table starts empty.
- Allowed vase types: a new table evidence_vase_rules.csv with evidence_instance_id, vase_type_id, active and notes. Each row says that ROSE evidence may be returned to that vase type. The evidence definition holds no vase reference (GDD-877), and individual ROSE-to-vase links stay in the Unity Editor (GDD-870).
- Validation errors: duplicate IDs; a rule row whose evidence ID is unknown or is not a ROSE; a rule row that points at an unknown or inactive vase type; an is_rose value that is not TRUE or FALSE.
- Validation warning: an active ROSE evidence type with no allowed vase types.
- Export: a JSON file with vaseTypes, roseEvidence and allowedVaseTypesByEvidence and a contractVersion, following the existing rules modules.
- Unity link, a later separate code step: RoseObject gets an evidenceInstanceId field so the validator can choose the allowed list. The current validator takes a single list, so this needs its own reviewed step.

Open items that need the owner:

- How a vase that holds several ROSEs affects the rules (GDD-861).
- The penalty severity, what wrong order means, and whether dropping a ROSE counts as an incorrect return (GDD-860).
- Whether the full list of evidence instances (only the first seven rows were seen) holds other columns that affect the flag.
- Which vase types exist; the table starts empty until the owner supplies them.

## Update, December 12, 2026: vase picker committed in Unity-DoDA

Recorded as GDD-887. Steps 1 to 3 of the vase picker were committed and pushed to main in the Unity-DoDA repository as 04bffa6 (parent d889ef4), with a normal push and no force. The commit holds 27 files: the whole Assets/DoDA/Data folder (26 files, with the runtime, Editor and test assemblies) and the folder Data.meta file. Before this commit the folder was untracked, so the code and the 19 passing tests (GDD-885) were not in version control. The earlier commit d97279f in GDD-884 belongs to the documentation repository, not to Unity-DoDA.

Open item for the owner: 18 other changes in the Unity-DoDA working tree were left untouched and uncommitted.

- Deleted: Assets/Editor.meta, Assets/Editor/HubForceResolve.cs and its .meta file.
- Modified: four files under Assets/Settings, Packages/packages-lock.json, and five files under ProjectSettings.
- Untracked: Assets/Settings/Build Profiles and its .meta file, ProjectSettings/Packages, ProjectSettings/SceneTemplateSettings.json, and testResults/.

Whether these come from a Unity version change or from opening the project is not established. The owner decides what to commit, revert or ignore; testResults/ probably belongs in the ignore file.

## Update, December 12, 2026: any-of objectives design

Recorded as GDD-888. The owner approved this design as a proposal on December 12, 2026. It is the data shape for the change request GDD-878. Nothing is applied in the Workbench and no code is written.

The basis is the existing authored_mission_objectives.csv, with objective_id, mission_id, display_name, required, source_reference, description, sort_order and active. The example in GDD-862 is the reason: the player sends the ROSE through TOST, gathers a set number of evidence points, or neutralizes every hostile threat, and any one of the three gives mission success.

- New table objective_conditions.csv with objective_id, condition_id, display_name, condition_kind, description, sort_order and active. The key is objective_id plus condition_id. Each row is one alternative that can satisfy its objective.
- An objective with no active condition rows behaves as it does now. With two or more active conditions it is any-of and is met when any one condition is met. The design has no all-of objective.
- The objectives table is unchanged, so existing rows and the capstone required-objective check stay valid and no migration is needed.
- condition_kind is checked against a new OBJECTIVE_CONDITION_KIND group in the enum catalog. The three examples of GDD-862 are proposed as the first values: SEND_ROSE_THROUGH_TOST, REACH_EVIDENCE_POINTS and NEUTRALIZE_ALL_HOSTILES.
- Validation errors: a condition whose objective does not exist; a duplicate condition_id within one objective; an unknown or inactive condition_kind; an active condition on an inactive objective.
- Validation warning: an objective with exactly one active condition, which is the same as having no list.
- Export: each objective in authored_mission_catalog.json gets a conditions list and an anyOf flag that is true with two or more active conditions.
- Left out: a parameter column, because values such as the evidence point threshold are not decided, and how a condition is detected as met, which is game runtime and outside the Workbench.
- Rejected alternative: a group column on the objectives table, because the alternatives belong to one objective and are not separate objectives.

Open items for the three Workbench change requests (GDD-876, GDD-877 and GDD-878):

- GDD-876 transfer rules per evidence category: the data shape is not designed. Transfer, data and weight values stay placeholders (GDD-868). It needs the owner to review a draft.
- GDD-877 ROSE flag: designed in GDD-886. Open: the vase type list, several ROSEs in one vase (GDD-861), and the return penalty details (GDD-860).
- GDD-878 any-of objectives: designed here. Open: the evidence point threshold and other parameters, and whether the three proposed condition kinds are the right first set.
- None of the three is applied in the Workbench. Each needs a scoped ticket before any code.

## Update, December 12, 2026: evidence transfer rules design

Recorded as GDD-889. The owner approved this design as a proposal on December 12, 2026. It is the data shape for the change request GDD-876. Nothing is applied in the Workbench and no code is written.

The basis is GDD-876: digital evidence can be transferred digitally; chemical and physical evidence cannot and must be carried by the agent or analyst; paper is visual evidence and must be scanned first; the routes are mission area to HQ and HQ to HQ; transfer, data and weight values stay placeholders (GDD-868).

- New table transfer_routes.csv with route_id, display_name, from_kind (MISSION_AREA or HQ), to_kind (HQ), sort_order and active. Seeded with the two routes of GDD-876.
- New table evidence_transfer_rules.csv keyed by evidence_resource_id (the category in evidence_type_instances.csv, such as EVIDENCE_PAPER) and route_id, with transfer_mode, requires_scan, carrier_roles, data_size, weight, active and notes.
- transfer_mode is DIGITAL, CARRIED or SCAN_THEN_DIGITAL, checked against a new enum catalog group. data_size and weight stay blank, meaning unconfigured, as in the task templates (GDD-868).
- Seeded only with what GDD-876 states: digital evidence is DIGITAL, chemical evidence is CARRIED, and paper is SCAN_THEN_DIGITAL.
- Validation errors: an unknown category or route; a duplicate key; SCAN_THEN_DIGITAL without requires_scan; CARRIED without carrier roles or with roles other than AGENT and ANALYST; a DIGITAL or SCAN_THEN_DIGITAL rule that has carrier roles.
- Validation warning: an active evidence category with no rule.
- Export: an evidenceTransferRules section in the network transfer rules JSON with the contract version raised. DIGITAL and SCAN_THEN_DIGITAL rules use the existing transfer state machine in doda_network_rules.py.

Conflict to resolve: GDD-870 says a failed digital transfer is restarted and loses nothing, while the Workbench network contract of October 7, 2026 (INT-03) says a link failure during an active transfer loses it. The newer GDD-870 is expected to supersede INT-03, but the contract is not changed and the owner has not confirmed.

Open items for the owner:

- Whether photographic, audio and video evidence is digital or carried. GDD-876 names only digital, chemical, physical and paper, so no rows are seeded for them.
- Whether a scanned paper original must still be carried afterward.
- All transfer, data and weight values.
- Whether GDD-870 supersedes INT-03.