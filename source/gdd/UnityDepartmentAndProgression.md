# Unity Department and Progression

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html), [Unity Time and Saves](UnityTimeAndSaves.html), [Unity Personnel and Care](UnityPersonnelAndCare.html) and [Unity Tasks, Evidence and Network](UnityTasksEvidenceAndNetwork.html). The owner approved the design below as proposals on December 11, 2026 (GDD-833). Parts marked open are not decided.

## Source GDD pages

- [Department Management](DepartmentManagement.html), [Metrics](Metrics.html), [Congressional Support](CongressionalSupport.html), [Progression Tiers](ProgressionTiers.html), [Core Gameplay Loop](CoreGameplayLoop.html), [Tier 6 Gate and Capstone](Tier6GateAndCapstone.html) and [Time and Pacing](TimeAndPacing.html).
- The catalog pages: [Department Tracks](DepartmentTracksCatalog.html), [Metrics](MetricsCatalog.html), [Metric Tiers](MetricTiersCatalog.html), [Mission Tiers](MissionTiersCatalog.html), [Mission Tier Requirements](MissionTierRequirementsCatalog.html), [Congressional Support Inputs](CongressionalSupportInputsCatalog.html), [Congressional Support Levels](CongressionalSupportLevelsCatalog.html) and [Upgrades](UpgradesCatalog.html).
- Generated exports in `doda-core\generated\data`: `department_content.json` (12 tables: enum catalog, department tracks, metrics, metric tiers, facilities, flavor text, qualification catalog, capabilities, facility capabilities, capability staffing rules, facility capability staffing overrides and task templates), `progression_identity_catalog.json` (empty upgrades, two plot milestones, one plot item and two Tier 6 requirements) and `time_settings_catalog.json`. The location of the mission tier and Congressional Support exports is not yet established (GDD-835).

## What the data holds today

- Five metrics (all active), each 0 to 1000: Preparedness (starts 300), Intelligence Quality (200), Public Trust (500), Corruption Pressure (150, lower is better) and Staff Stress (200, lower is better). Each has four inclusive tier bands. No update formulas exist, only descriptions.
- Six mission tiers with lifetime Admissible Evidence thresholds of 1,000, 10,000, 100,000, 1 million, 10 million and 100 million. Tiers unlock automatically once every requirement is met, and only two Tier 6 milestone requirements exist (Necronomicon collected and processed). The final gate is not configured, and no upgrades are authored.
- The first ordinary Lead costs 100 Evidence and each later paid Lead costs 10 percent more.
- Congressional Support is a hidden weighted score from lifetime Evidence (logarithmic, floor 1,000, cap 100,000,000, weight 2), Preparedness (linear, floor 200, cap 1,000, weight 1) and mission success rate (linear, floor 50, cap 90, weight 1). Five levels with minimum scores of 15, 30, 45, 60 and 75 grant 2, 2, 3, 4 and 4 permanent territories. All of this is inactive, owner-approved as provisional playtest values and not final balance.
- Facility tiers in the export are Unbuilt, Operational, Modernized and Cutting-Edge. The facilities table carries an initial tier.
- The campaign clock counts whole strategic minutes: one real second is one game minute inside FOIMS-X at normal speed, and real time outside it.

## Design

Approved as proposals, recorded as GDD-833.

- **Metrics.** A `MetricsState` holds five whole numbers clamped 0 to 1000, with tier lookup from the inclusive bands. One `Apply` method takes a change and a reason. With no formulas authored, changes come only from events (for example evidence lost lowers Public Trust) through a tuning table of placeholder amounts. Those amounts must be tunable in both Unity and the Workbench.
- **Progression.** A `ProgressionState` stores the highest unlocked tier, which can only go up. It is rechecked whenever lifetime Admissible Evidence is credited. A tier unlocks when its threshold is met and every requirement is satisfied. Milestones are permanent flags in the save, so losing the Necronomicon cannot lock Tier 6.
- **Leads.** The price is stored per purchase. The first costs 100 and each later price is the previous price times 1.1, rounded half up at each step.
- **Congressional Support.** A hidden `CongressionalSupportSystem` runs at each budget cycle. It scores each input from 0 to 100 (below the floor 0, above the cap 100, otherwise along a straight or logarithmic line), takes the weighted average, and picks the highest level whose minimum is at or below it. Territory grants add up and are never taken back.
- **Budget cycle.** A `BudgetCycle` event fires after a tuning-set number of strategic minutes. It records the cycle mission success rate in a rolling list, evaluates support and credits the level funding to the ledger. The cycle length, the success window and the funding amounts are open.
- **Campaign state.** One `CampaignState` root holds the clock, ledger, personnel, tasks, transfers, facilities, metrics, progression and support, and is serialized by the save design. The step order is conditions, tasks, transfers, budget cycle, then progression check.
- **Facilities.** The first simulation uses Unbuilt and Operational only, plus a new Under construction state for the downtime between Unbuilt, Operational and upgrading. Modernized and Cutting-Edge stay placeholders. The Workbench enum has no Under construction value yet (GDD-833, GDD-835).
- **FOIMS-X.** It reads read-only snapshots. Its actions (assign, hire, select a mission) are command objects that the simulation validates and applies, so the UI never changes state directly.
- **Tuning in both places.** Tunable values are authored in the Workbench and exported, and the Unity tuning asset supplies fallback defaults. The proposal is that a Workbench value wins when it exists. The precedence is not yet decided (GDD-835).

## Tests

EditMode, no scene: the metric band edges (200 and 201, 249 and 250), the support worked example, level lookup edges, tier unlock with and without a missing requirement, lifetime versus spendable Evidence, the lead price series, the facility state changes, tuning precedence, and save reload.

The support worked example is a test: with lifetime Evidence 10,000, Preparedness 600 and a 70 percent success rate, the components are 20, 50 and 50. The weighted average is (20 times 2, plus 50, plus 50) divided by 4, which is 35, and the highest level with a minimum at or below 35 is Level 2.

## Open items

Recorded as GDD-835.

- Metric formulas and weights, and the placeholder event amounts, including the Public Trust and Congressional Support loss deductions.
- Funding amounts per level, the budget cycle length (two weeks is only a working idea), the success window and how a player learns of a hidden level change.
- The Under construction state: its duration, cost, whether people can work meanwhile, whether upgrading uses it, and the new Workbench enum value.
- Which actions pause the clock, and how the tuning precedence works between the Workbench and Unity.
- The Tier 6 final gate, the capstone and the empty upgrades, and what generated content means for Tiers 1 to 5.
- Where the mission tier and Congressional Support exports live.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [ScriptableObject (scripting)](../../en/ScriptReference/ScriptableObject.html)
- [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal, the metrics and levels map to Data Tables or Data Assets, and the campaign state to a game instance object saved with a save game. The command objects play the role of player controller requests that a game mode validates. In GZDoom the prototype kept department state in a native C++ module with ZScript reading snapshots (see [Department Management](DepartmentManagement.html)). In Unity the simulation is plain C# on the strategic clock, and the UI reads snapshots and sends commands in the same way.

## Correction, December 11, 2026

Three Tier 6 final gate settings were decided by the owner on December 1, 2026: minimum Preparedness 501, minimum 10 operational territories and a check interval of one budget cycle. The capstone Lead cost and minimum funding are undecided. Statements above that the gate is not configured refer to the requirement references in the export, not to these settings. The territory and settings export is `territory_catalog.json` (GDD-840). See [Unity Territory and Missions](UnityTerritoryAndMissions.html).