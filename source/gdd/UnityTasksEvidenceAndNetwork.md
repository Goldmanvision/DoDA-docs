# Unity Tasks, Evidence and Network

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Time and Saves](UnityTimeAndSaves.html) and [Unity Personnel and Care](UnityPersonnelAndCare.html). The owner approved the design below as proposals on December 11, 2026 (GDD-829, GDD-830). Parts marked open are not decided.

## Source GDD pages

- [Tasks](Tasks.html), [Task Staffing and Prerequisites](TaskStaffingAndPrerequisites.html), [Evidence Types and Resources](EvidenceTypesAndResources.html), [Evidence Processing and Loss](EvidenceProcessingAndLoss.html), [Network and Transfers](NetworkAndTransfers.html) and [Facilities and Capabilities](FacilitiesAndCapabilities.html).
- The catalog pages: [Task Templates](TaskTemplatesCatalog.html), [Task Template Flows](TaskTemplateFlowsCatalog.html), [Task Staffing Rules](TaskStaffingRulesCatalog.html), [Task Prerequisites](TaskPrerequisitesCatalog.html), [Resources](ResourcesCatalog.html), [Evidence Type Instances](EvidenceTypeInstancesCatalog.html), [Collection Models](CollectionModelsCatalog.html), [Network Tiers](NetworkTiersCatalog.html), [Network Hardware Models](NetworkHardwareModelsCatalog.html), [Facilities](FacilitiesCatalog.html), [Capabilities](CapabilitiesCatalog.html), [Facility Capabilities](FacilityCapabilitiesCatalog.html), [Capability Staffing Rules](CapabilityStaffingRulesCatalog.html), [Facility Capability Staffing Overrides](FacilityCapabilityStaffingOverridesCatalog.html) and [Upgrades](UpgradesCatalog.html).
- Generated exports found in `doda-core\generated\data`: `evidence_type_instances.json`, `network_transfer_rules.json`, `task_prerequisites.json`, `task_resource_flows.json` and `task_staffing_rules.json`.

## What the data holds today

- 13 task templates, all inactive: six evidence-processing tasks (one per category, at a matching forensics station), investigation, mission deployment, three undercover tasks (7, 14 and 31 days), field surveillance and tech development. The link from a template to a capability is blank on all 13.
- 44 task flow rows, all inactive, with blank amounts and weights. 13 staffing rules, all inactive. Three prerequisite rows, all for investigation: a pistol and a matching receptacle per assigned agent, and one shared vehicle.
- 15 active resources of four kinds: stockpile, holding, headcount, and stockpiles that also track lifetime credit (Admissible Evidence and Department Funding).
- 12 active evidence instances with fixed values and 3 inactive collection models with multipliers.
- 5 network tiers, 10 hardware models (the five routers are placeholders), exact tier matching and 8 transfer states.
- 6 facilities, 6 capabilities (2 active), 2 facility capability rows, capability staffing rules and 3 staffing overrides.
- The rooms and values are temporary. The owner stated on December 11, 2026 that they were built out to prove the architecture and will be expanded later, and that only enough rooms and properties are needed for the first department simulation to work (GDD-830).
- Settled rules written into the Workbench by the October 7 decisions but not yet enforced: how interruptions treat task progress, how a transfer is lost or signed off, and how lost evidence is counted.

## Data design

Approved as proposals, recorded as GDD-829.

- The exports that exist are read into read-only definitions with the shared loader and its cross-reference checks. Task templates, facilities, capabilities, resources, collection models and equipment models have no JSON export yet. This is an open Workbench request (GDD-830), and the Unity design is written against the expected shape until the exports exist.
- A `ResourceLedger` holds whole-number balances for stockpile resources plus lifetime credit for Admissible Evidence and Department Funding. Holdings and headcounts are counted from the owning state, never stored. All changes go through one method that records the reason.
- Evidence is runtime batches (category, points, location, and a state of raw, in processing or partly processed). Collection multipliers apply when it is collected, rounded half up. Any non-fixed value roll uses the saved seeded generator.
- A facility needs only a few properties for the first simulation: ID, track, personnel capacity, starting state (unbuilt or operational), and the capabilities it hosts with their concurrency limits. Zone, panel and interaction asset are carried but not used by the simulation (GDD-830).

## Simulation

- Each strategic-minute step runs conditions first, then tasks, then transfers, so a person incapacity is known before their task advances.
- A task instance is plain state: template ID, assigned people, target, whole-number progress and a state (running, paused for shift, paused for equipment, failed, completed, cancelled). A person has one active task slot.
- The interruption rules live in one rules class, one outcome per event, with one test per row. The worked example is a test: a batch worth 100 points, 25 percent processed, gives 25 kept and 75 recorded as lost.
- A task eligibility check returns a list of reasons, not a yes or no, so FOIMS-X can say why a task cannot start. It checks staffing counts, prerequisites per agent or per task, device limits at the worker location and the personnel condition gate.
- A facility is unbuilt or operational and hosts capabilities with slots. Staffing resolves from base rules plus overrides. The proposed default is that an override replaces only its own row, with a validator warning when preferred staffing cannot fit the concurrency limit. This is not decided (GDD-832).
- A transfer system is a table-driven state machine with the 8 states and exact tier matching. A moving transfer is lost on link failure unless paused, and sign-off is a person task that restarts from zero if someone else takes it over.
- Runtime inventory is minimal counts per model per location, with no item objects until a rule needs them (GDD-830).
- Completing or losing work posts to the ledger and publishes events (evidence processed, evidence lost, transfer lost) that the metrics system listens to later. FOIMS-X reads read-only snapshots, and all state is serializable lists keyed by ID.
- Unset rates, weights, loss deductions and transfer timing sit in the tuning asset pattern from the personnel entry.

## Tests

EditMode, no scene: the loader, every interruption row, the staffing and prerequisite checks, the override rule, ledger changes, transfer state transitions, tier matching, and save reload.

## Open items

Recorded as GDD-832.

- The missing JSON exports (task templates, resources, facilities, capabilities, collection and equipment models) are an open Workbench request.
- Whether an override replaces only its own row (the proposed default) or the whole set for that capability at the facility.
- Processing rates, flow amounts and weights, undercover chances and rewards, the Public Trust and Congressional Support deductions and the rolling success window.
- Physical evidence processing, and no transfer task template or evidence kind for transfers.
- How mission deployment finishes, and how evidence, injury and death are resolved.
- How a facility goes from unbuilt to operational and what it costs, and the empty Upgrades catalog.
- Runtime inventory, vehicle allocation and capacity, and missing-receptacle behavior.
- Device bandwidth upgrades, transfer timing units, and whether the placeholder routers stay.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [ScriptableObject (scripting)](../../en/ScriptReference/ScriptableObject.html)
- [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal, the definitions map to Data Tables or Data Assets, and the runtime state to plain objects stored in a save game. The ledger plays the role of a currency or inventory component, and a transfer is a state machine like a Gameplay Ability task. In GZDoom the prototype had no such layer, so there is nothing to port. In Unity this is plain C# on the strategic clock, with the UI reading snapshots.

## Correction, December 11, 2026

The data design section above says several exports are missing and calls this an open Workbench request. A later check of the generated data folder corrected that. `department_content.json` holds the task templates, facilities, capabilities, facility capabilities, capability staffing rules and overrides, and the qualification catalog. `resource_catalog.json`, `collection_models.json`, `collection_receptacles.json`, `equipment_catalog.json` and `vehicle_catalog.json` also exist. The statement that these exports are missing is superseded (GDD-834). Facility tiers in the export are Unbuilt, Operational, Modernized and Cutting-Edge. The first simulation uses Unbuilt and Operational plus a new Under construction state (GDD-833). See [Unity Department and Progression](UnityDepartmentAndProgression.html).

## Update, December 11, 2026: transfers and processing

Recorded as GDD-845 and GDD-846.

- Transferring and processing are different tasks. Evidence can be transferred from mission areas to HQ locations and between HQ locations, for example when one location is understaffed or overworked, or when another location has a facility the first does not.
- A failed digital transfer can simply be restarted and loses no evidence. If processing fails, the evidence is lost.
- Chemical and physical evidence cannot be transferred digitally. A field agent or analyst must carry it to another HQ location.
- For digital transfers this replaces the rule on [Network and Transfers](NetworkAndTransfers.html) that an active transfer is lost when the link fails. That GDD page and the Workbench transfer rules have not been updated yet.
- Implications for the design above, not decided: evidence stockpiles need a location, so the per-category totals in the ledger become sums over HQ locations (T2 and T3); the Lost transfer state and the sign-off rule in T8 change; and a transfer task, an HQ-to-HQ transfer and a carry task for chemical and physical evidence each need a template, and none is authored.

## Update, December 11, 2026: evidence pipeline and storage

Recorded as GDD-847, GDD-848 and GDD-850.

- Evidence moves through four steps: collected, unprocessed, processed, then used to purchase or unlock leads. A digital transfer never loses collected evidence. Unprocessed evidence can be lost while it is processed.
- Every HQ has its own evidence storage, so stockpiles are kept per HQ location. This approves the per-location change that GDD-846 listed as open.
- One weight value on each object drives both storage and physics (carrying, throwing, telekinesis, being launched by an explosion). Digital evidence lives on physical media of period-appropriate sizes (1993 to 1999), such as hard drives, CDs and floppy disks, and the weight comes from the medium.
- Processed evidence that has been submitted for leads can be destroyed to free room. The more evidence the player keeps at one time, the more Congressional Support and Department Funding the player earns.
- Open: the weight unit and each HQ capacity; the formula for the Support and Funding reward; the data size of a digital file against the capacity of its medium; and weight tuning for very heavy items such as a van.

## Update, December 11, 2026: evidence vocabulary and lifecycle

Recorded as GDD-857 and GDD-858.

| Term | Short | Meaning |
|---|---|---|
| Hidden Evidence | HE | Evidence that has not been collected yet. |
| Collected Evidence | CE | Evidence in the player inventory. |
| Remain On-Site Evidence | ROSE | Evidence that must be sent through TOST and cannot leave the mission area. It stays a ROSE until it is sent. |
| Unprocessed Evidence | UE | Evidence kept in Evidence Storage at an HQ, or sent through TOST, waiting for analysts. |
| Processed Evidence | PE | Evidence an analyst processed successfully. |

- Lifecycle: HE, then CE or ROSE once collected. A CE is sent through TOST or stored at HQ on level exit, and a ROSE can only be sent through TOST. Both become UE. The player assigns an analyst to a facility, then assigns that analyst to the UE. Processing success makes it PE, and processing failure destroys the evidence.
- PE is used to purchase Mission Leads. Mission Leads purchase new Territories made of new mission areas, with higher tier enemies and higher value evidence and loot.
- Open: whether a ROSE takes inventory room and weight, and whether it can be dropped or stolen; whether a ROSE destroyed in the field fails the mission; what happens if the player exits with an untransferred ROSE; and a ROSE flag on the Workbench evidence definitions, which is a Workbench change request.

## Update, December 11, 2026: ROSE return and vases

Recorded as GDD-859 and GDD-860. A ROSE that has been picked up is in the player inventory. After it is sent through TOST it must be returned to its vase before the player exits the level. See [Unity Territory and Missions](UnityTerritoryAndMissions.html) for the rules, the penalty and the open questions. A ROSE that is returned incorrectly does not count as Unprocessed Evidence after the mission exit.

## Update, December 11, 2026: Secured Unprocessed Evidence

Recorded as GDD-862.

- Unprocessed Evidence (UE) is renamed Secured Unprocessed Evidence (SUE). The name is a play on words: the player takes a ROSE from a vase for SUE. Earlier pages and register rows that say Unprocessed Evidence mean SUE.
- Photos from an instant film camera are physical items that give extra Collected Evidence at the exit, unless they are scanned and sent through TOST to be stored as SUE (GDD-861).
- Evidence secured after Mission Complete still counts toward the total SUE (GDD-862).

## Update, December 11, 2026: placeholder units and rates

Recorded as GDD-868.

- Transfer rates follow dial-up, as in 1993 to 1999. A V.90 56K modem received at most 53 kbps in practice and sent at about 31.2 to 33.6 kbps, and TOST sends, so the placeholder upload rate is 33.6 kbps (about 4.2 KB per second).
- Paper counts as visual evidence and must be scanned before it can be sent through TOST.
- Placeholder units and values, proposed by the assistant and accepted by the owner for now, none of them sourced: weight in kilograms; HQ evidence storage capacity 10,000 kg; paper sheet 0.005 kg; photo print 0.005 kg; 3.5-inch floppy disk 0.02 kg; CD-R 0.015 kg; 3.5-inch hard drive 0.7 kg; paper file box 2 kg; van 1,800 kg. Data size of a scanned page 50 KB and of a scanned photo 1 MB.
- At those placeholders one scanned page takes about 12 seconds, a photo about 4 minutes, and 200 pages with 20 photos (about 30 MB) about two hours.
- Placeholder reward rule: the Support and Funding bonus for kept evidence grows with the stored weight as a share of the HQ capacity. The formula is a Workbench tunable and is not set.