# Unity Personnel and Care

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented or tested in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html) and [Unity Time and Saves](UnityTimeAndSaves.html). The owner approved the design below as proposals on December 11, 2026 (GDD-825, GDD-826). Parts marked open are not decided.

## Source GDD pages

- [Personnel](Personnel.html), [Personnel Conditions](PersonnelConditions.html), [Sobriety](Sobriety.html), [Care and Recovery](CareAndRecovery.html) and [Recreation and Places](RecreationAndPlaces.html).
- The catalog pages: [Condition Stats](ConditionStatsCatalog.html), [Condition Bands](ConditionBandsCatalog.html), [Personnel Traits](PersonnelTraitsCatalog.html), [Training](TrainingCatalog.html), [Qualification](QualificationCatalog.html), [Care Services](CareServicesCatalog.html), [Personal Care Actions](PersonalCareActionsCatalog.html), [Recreation Activities](RecreationActivitiesCatalog.html) and [Sobriety Stages](SobrietyStagesCatalog.html).
- Six Workbench exports in `doda-core\generated\data`: `care_services_catalog.json` (0.4.0, 8 KB), `personal_care_catalog.json` (81 KB), `personnel_attributes_catalog.json` (0.3.0, 9 KB), `personnel_conditions_catalog.json` (0.3.0, 33 KB), `recreation_content_catalog.json` (26 KB) and `sobriety_catalog.json` (5 KB). All were generated 2026-12-10, and every row read is inactive.

## What the data holds today

- Ten condition stats: Health, Current Health Points, Base Health Points, Injury, Fatigue, Nutrition, Stress, Workload, Loyalty and Intoxication. Each has a range (0 to 100, or up to 120 for the HP stats), a default or creation rule, a direction, a storage model of `DIRECT` or `DERIVED`, and a visibility to the player.
- Health is derived: it averages its contributing stats, with bad stats inverted, and it is presentation only. Current Health Points counts as a percent of Base HP, and Dead is a separate state at 0 or below. Workload is derived from assignments.
- 35 bands map stat ranges to named bands. A band sets an effect on assignments (minor or major penalty, a block on high-risk or new tasks, a hard block, forced off duty) and can suggest an action or a care service.
- Three traits (Courage, Agility, Paranormal Sensitivity) are random in range at creation and do not change over time. The training catalog has 9 rows and the qualification catalog has 4 rows, none of them a magic discipline.
- Eight care services need a place with the right feature. Emergency services are automatic and free, and the others are player-assigned and costed. Personal care actions (eating, resting, scheduled off duty time, decompression) improve with training.
- 20 place types and 52 recreation activities, with effect levels, durations, company options and minimum energy. Drinks are off-duty activities that raise intoxication.
- Sobriety has four stages starting at 0, 15, 45 and 75 with skill multipliers. Intoxication decays 0.2 points per strategic minute, an unconscious person wakes below 60, and low-loyalty staff can arrive for a shift impaired.
- Missing: drain and recovery rates, penalty sizes, care effect amounts, parts of the effect-level numbers, and recruitment, permanent death and replacement rules.

## Data design

Approved as proposals, recorded as GDD-825.

- Each export is read with `JsonUtility` into read-only definitions. A shared loader checks cross-references at load time and reports problems as a list, for example a band range with gaps or an ID that does not resolve.
- Rates, penalty sizes and effect-level numbers live in a `ConditionTuningDef` ScriptableObject until the owner sets them (GDD-826). Any numbers the catalogs already hold take precedence.
- Runtime state is a plain C# `PersonState`: ID, type (agent or analyst), trait values, trainings and qualifications, a value per stat ID, state flags (dead, incapacitated, off duty, deployed) and the current activity. It has no GameObject and is serializable for the save design.

## Simulation

- The simulation runs in strategic-minute steps (GDD-826). At normal FOIMS-X speed that is one step per real second, and at higher speeds several steps run per frame. The steps are cheap arithmetic.
- A `ConditionSystem` advances each person once per step, resolves bands by lookup, and returns the effects (penalty category, blocks, forced off duty, suggested actions). Derived stats are computed when read.
- Sobriety is a small rules class: decay per minute from the catalog setting, stage lookup with its skill multiplier, the unconscious and wake threshold, and the loyalty-based worst arrival stage for shifts.
- Care is a timed job. The player assigns it, or a band triggers it automatically for emergencies. It needs a place with the right feature, charges its cost to the department, applies recovery each minute and chains to its follow-up service.
- Personal care actions and recreation are also timed jobs with a duration, company choice, minimum energy and effect levels. Drinks are off-duty only.
- All random rolls come from one seeded generator whose state is saved with the game, so a save reloads to the same results (GDD-826).

## Links to other systems

- The condition system exposes a read-only gate to the task system: whether a person can start a task, the penalty applied, and forced off duty. Incapacity and death are published as events that tasks and evidence loss listen to.
- FOIMS-X reads read-only snapshots of person state, and the simulation holds no UI logic.
- Place generation in a territory, and what happens to a deployed agent on a mission, belong to the territory and missions entry.

## Tests

EditMode, no scene: the loader and its cross-reference checks, band lookup at every boundary, derived stats, the minute step, sobriety stages and arrival, care chains, activity jobs, the seeded generator, and save and reload determinism.

## Open items

Recorded as GDD-828.

- Permanent death, replacement and recruitment sources, costs and limits.
- The role of analysts and the SAC class.
- Drain and recovery rates, what pauses them, penalty sizes, care effect amounts and the missing effect-level numbers.
- The hospital transport concurrent unit count, the Hike activity values, and how the cafe variant works.
- How place generation, availability and distance work in a territory.
- How training and traits change self-care, hiring and task outcomes, and how a magic discipline qualification is added.
- The Effect Levels catalog (49 rows), the personal care and recreation exports and the sobriety export were not read in full for this page.

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [JsonUtility](../../en/ScriptReference/JsonUtility.html)
- [ScriptableObject (manual)](../../en/Manual/class-ScriptableObject.html)
- [ScriptableObject (scripting)](../../en/ScriptReference/ScriptableObject.html)
- [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html)
- [MonoBehaviour](../../en/ScriptReference/MonoBehaviour.html)

## For readers from Unreal or GZDoom

In Unreal, the closest match is a set of Data Tables or Data Assets for the definitions, with each person's stats as attributes on a plain object that goes into a save game. The `ConditionTuningDef` ScriptableObject is the data asset. GZDoom had no management layer. In the prototype a native C++ module held the department state and ZScript only read snapshots of it (see [Department Management](DepartmentManagement.html)). In Unity the simulation is plain C# that runs on the strategic clock, and the UI reads snapshots in the same way.

## Correction, December 11, 2026

The Effect Levels catalog and its design page have now been read. It has 49 rows: seven scales of seven levels (Minimal, Very Low, Low, Moderate, High, Very High, Full). Four scales have values: stress reduction and fatigue cost per strategic minute, and hunger restored and intoxication gained as percentages of the range. Energy restore, stress gain and hunger loss have no values. This narrows the open item above about missing effect-level numbers and the unread catalog (GDD-840). See [Effect Levels](EffectLevels.html).