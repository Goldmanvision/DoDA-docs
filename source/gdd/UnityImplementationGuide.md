# Unity Implementation Guide

Status: WIP. Added December 11, 2026. Documentation only. This is the hub for the system-by-system Unity implementation entries. Nothing here is implemented or tested in Unity. It is a child of [Unity Architecture Overview](UnityArchitectureOverview.html) and builds on [Unity Foundation](UnityFoundation.html) and [Data Delivery Contract](DataDeliveryContract.html).

## Purpose

The owner is new to Unity and comes from Unreal Engine 5.5 and GZDoom. This guide explains, for each DoDA system, how to build it in Unity from the GDD: the JSON data, the classes and methods, the math, the Unity features and the packages. An entry is written only after the GDD pages for that system have been read. Proposed code stays labelled as proposed until a script exists in the Unity project.

## Owner-accepted

Recorded as GDD-787.

- This hub page, with one child page per system group.
- The build order below: data foundation, then time and a save design, then the field track, then the management track.

## Entry template

Every system entry uses the same parts, so systems can be compared:

1. The GDD pages and Workbench tables the system comes from.
2. The JSON exports and their row types.
3. The definition, runtime state and system classes, with method names and what each method does.
4. The math, taken from the GDD, with undecided numbers marked open and the place where tunable values will live.
5. The Unity features used, with local links to verified Unity documentation pages.
6. Any package needed beyond the installed set.
7. The tests, and the open questions.
8. A short note on how Unity does this, for a reader coming from Unreal or GZDoom.

## Rules for entries

- Proposed C# is labelled as proposed design. It becomes implemented only when the file path and commit are recorded here and in a register row.
- Unity documentation links point only to pages checked under the sibling `en` directory. Unity documentation describes Unity and is not evidence of a DoDA design decision.
- Numbers the GDD has not decided stay open. Several are deferred to Unity tuning, for example the spell numbers in GDD-743.
- No package is added until a system needs one. The project has Input System 1.20.1, Test Framework 1.6.0, Universal Render Pipeline 17.3.0, uGUI 2.0.0 and AI Navigation 2.0.16. UI Toolkit is built in and the FOIMS-X overlay already uses it.
- Authored definitions stay separate from runtime state, which follows the accepted split that the Workbench owns authored content and Unity owns runtime state (GDD-424).

## Concept map for newcomers

Status: general orientation, not a DoDA decision. The mappings are approximate.

| From Unreal or GZDoom | Closest Unity idea | Main difference |
| --- | --- | --- |
| Actor, or a GZDoom actor | GameObject with [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html) components | Behavior is split across small components. See [Creating scripts](../../en/Manual/creating-scripts.html) |
| Blueprint class | Prefab | A saved GameObject setup, not a class |
| Data Asset, data table, DECORATE defaults | [ScriptableObject](../../en/Manual/class-ScriptableObject.html) | An asset that holds data and has no scene presence |
| Level, or a GZDoom map | Scene | Scenes are loaded one at a time or added together |
| Enhanced Input, KEYCONF | [Input System package](../../en/Manual/com.unity.inputsystem.html) | Actions are defined in an asset and read in code |
| UMG | UI Toolkit or uGUI | UI Toolkit uses UXML and USS files |
| ZScript states, A_Chase | A C# state machine plus AI Navigation | You write the states, and the NavMeshAgent handles pathing |

Documentation for the AI Navigation and UI Toolkit packages is not linked here, because those pages are not confirmed under the installed `en` directory.

## System groups and order

Status: WIP. The groups come from page titles and sizes in the GDD page inventory (GDD-788). The pages were not read to build this table.

| Order | Group | GDD pages | Entry status |
| --- | --- | --- | --- |
| 1 | Data foundation | Unity Foundation, Data Delivery Contract, Data Reference, Enum Catalog | Started on [Unity Foundation](UnityFoundation.html) |
| 2 | Time and save design | Time and Pacing, Time Settings catalog, Save and Profiles | Drafted on [Unity Time and Saves](UnityTimeAndSaves.html) |
| 3 | Player and input | Player Character, Player Combat and Movement, Input Bindings, Prototype Controls and Weapon Handling | Drafted on [Unity Player and Input](UnityPlayerAndInput.html) |
| 4 | Weapons and vehicles | Weapons, Vehicles and Collection Gear, Weapons catalog, Vehicle Types catalog | Drafted on [Unity Weapons](UnityWeapons.html) |
| 5 | Hostiles and AI | Hostiles and Missions, Cultist Enemy Classes with its 11 tier pages, Hostiles catalog | Drafted on [Unity Hostiles](UnityHostiles.html) |
| 6 | Mysticism and spells | Mysticism, Spell Data Model, Spellcasting Architecture, Spells and Tier Spells catalogs | Drafted on [Unity Spells](UnitySpells.html) |
| 7 | Personnel and care | Personnel, Personnel Conditions, Sobriety, Care and Recovery, Recreation and Places, Effect Levels and their catalogs | Drafted on [Unity Personnel and Care](UnityPersonnelAndCare.html) |
| 8 | Tasks, evidence and network | Tasks, Task Staffing and Prerequisites, Evidence Types and Resources, Evidence Processing and Loss, Network and Transfers | Drafted on [Unity Tasks, Evidence and Network](UnityTasksEvidenceAndNetwork.html) |
| 9 | Department and progression | Department Management, Facilities and Capabilities, Equipment and Devices, Metrics, Progression Tiers, Tier 6 Gate and Capstone, Congressional Support | Drafted on [Unity Department and Progression](UnityDepartmentAndProgression.html) |
| 10 | Territory and missions | Territories and Maps, Prototype Mission System, authored mission and plot catalogs | Drafted on [Unity Territory and Missions](UnityTerritoryAndMissions.html) |

Groups 3 to 6 are the field track. They come first because the Workbench already exports catalogs for them: weapons, hostiles, input bindings, spells and vials. Groups 7 to 10 are the management track.

## Open items

- Whether the Workbench-side pages (Native Applications and Workbench Data Review) and the story memos are left out of the guide. This is an assumption from their titles and has not been reviewed by the owner.
- Where the save design sits in the order, since every runtime state class has to fit it.
- The order inside the management track.
- How to read the largest pages, for example Input Bindings at about 75 KB, in sections.