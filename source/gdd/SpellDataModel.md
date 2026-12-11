# Spell Data Model

Status: WIP. This page maps the Mysticism schema design onto Unity. The C# below is proposed design, not implemented code. The source document calls its tables proposed contracts, not verified repository definitions, and says no schemas are registered. This copy was read from the Project Files and has not been compared with the local repository.

## Overview

The Mysticism design separates what a spell is, written once as authored data, from how a spell is reached and cast. For Unity this means two kinds of data: authored spell records that follow the schema, and Unity-only runtime profiles that hold prefabs and behavior. The first Unity spell is a one-hand elemental projectile, see [Spellcasting Architecture](SpellcastingArchitecture.html) and [Mysticism](Mysticism.html).

## Confirmed design points

- There are ten disciplines, each with its own spells. Discipline training and spell knowledge are distinct.
- Some spells are cast through FOIMS-X, some are usable on missions, and the sets may overlap.
- Knowledge, permission, equipment and casting conditions are separate checks.
- Scrolls are always single-use. Successful direct casting consumes one scroll, and successful learning consumes one scroll.
- Spell-charged items work like usable equipment, need no discipline training, and have a set number of uses.
- TAPLINE Digital Spellbooks bypass discipline training, learned-spell knowledge and preparation slots. Other costs are undecided.
- Every mission spell is meant to be available through conventional progression and through TAPLINE progression.

## Proposed authored tables

| File | One row per | Key | Main fields |
| --- | --- | --- | --- |
| `mysticism_catalog.csv` | Discipline | `mysticism_id` | display name, technical descriptor, description, qualification reference, sort order, active |
| `spell_catalog.csv` | Spell | `spell_id` | discipline reference, display name, description, `foims_x_castable`, `mission_castable`, `preparation_slot_cost`, sort order, active |
| `spell_item_contents.csv` | Item and spell pair | `item_id` with `spell_id` | allows direct cast, allows learning, charge cost, sort order, active |
| `spell_item_profiles.csv` | Item | `item_id` | casting resource mode, max charges, recharge profile reference, active |
| `digital_spellbook_spells.csv` | Spellbook package and spell pair | `digital_spellbook_id` with `spell_id` | sort order, active |

The ten proposed discipline IDs are `MYST_NECROMANCY`, `MYST_ELEMENTAL`, `MYST_ONEIROMANCY`, `MYST_CHRONOMANCY`, `MYST_TECHNOMANCY`, `MYST_ABJURATION`, `MYST_TELEPATHY`, `MYST_ALCHEMY`, `MYST_TELEKINESIS` and `MYST_SONOKINESIS`. Qualification IDs are left unassigned until confirmed. The project's qualification data currently has four active qualifications, none of them a discipline.

## What the schema leaves out

The source document says not to import spell levels, mana, sanity costs, cooldowns, effect formulas, targeting enums or resource recovery without explicit decisions. Spell effects and execution bindings need later design. So projectile speed, cooldown, resource cost and damage are not part of the authored schema, and any Unity values for them are placeholders.

## Proposed Unity mapping

### Authored record

```csharp
// Read-only, one per spell_catalog row. Built by a catalog loader.
public sealed class SpellRecord
{
    public string SpellId { get; }
    public string MysticismId { get; }
    public string DisplayName { get; }
    public string Description { get; }
    public bool FoimsXCastable { get; }
    public bool MissionCastable { get; }

    // Blank means not configured. It is not zero.
    public int? PreparationSlotCost { get; }

    public bool Active { get; }
}

public interface ISpellCatalog
{
    bool TryGet(string spellId, out SpellRecord record);
    IReadOnlyList<SpellRecord> GetByMysticism(string mysticismId);
}
```

### Unity runtime profile

```csharp
// Unity-only behavior for one spell. Not part of the CSV schema.
[CreateAssetMenu(menuName = "DoDA/Spell Runtime Profile")]
public sealed class SpellRuntimeProfile : ScriptableObject
{
    public string SpellId;                  // must resolve to a SpellRecord
    public SpellDeliveryKind Delivery;
    public SpellProjectile ProjectilePrefab;

    // Placeholders. No values are decided.
    public float ProjectileSpeed;
    public float CooldownSeconds;
}
```

The combined `SpellDefinition` sketched on the architecture page is likely to be split into these two types.

### Cast routes and access

```csharp
public enum SpellCastRoute { Prepared, Scroll, ChargedItem, TaplineSpellbook, AgentAutomatic }

public readonly struct SpellAccessResult
{
    public bool Allowed;
    public string Reason;
}

public interface ICasterState
{
    bool Knows(string spellId);
    bool IsPrepared(string spellId);
    bool HasQualification(string qualificationId);
}

public interface ISpellAccess
{
    // Knowledge, permission, equipment and casting conditions are separate checks.
    SpellAccessResult Check(SpellRecord spell, SpellCastRoute route, ICasterState caster);
}
```

## How the hand-cast spell fits

The owner's design has the TAPLINE Spellbook select one spell per hand. In the schema, TAPLINE Digital Spellbooks bypass discipline training, learned-spell knowledge and preparation slots, so the first hand-cast spell most simply uses the `TaplineSpellbook` route. The first spell would be an `mission_castable` entry in the elemental discipline. No spell ID or discipline is assigned yet. See [Spellcasting Architecture](SpellcastingArchitecture.html) for hands, input and aiming.

## Design checks from the source

- IDs and composite keys are unique, and all references resolve.
- Active spells support FOIMS-X casting, mission casting, or both.
- Every mission spell has a conventional progression route and a Digital Spellbook path before release.
- Conventional learning needs the discipline qualification. Scroll casting, charged-item casting and TAPLINE do not.
- Charged items need a charge cost no larger than the maximum, and charges stay between zero and the maximum.
- An active catalog row does not stand in for ownership, research, permission, preparation or readiness.

## Open items

- How authored data reaches Unity is decided at route level: one-way JSON exports with base data in StreamingAssets (GDD-424, GDD-429, GDD-430). The generated ZScript catalog was a stopgap for the retired GZDoom prototype (GDD-761). The Unity loader for `spell_catalog.json` is not built.
- Whether the Spellbook lists only TAPLINE spells or also conventionally learned and prepared ones.
- Whether a charged item is a `Weapon` hand content or a new kind, and how it appears in a hand.
- The first spell, its discipline and its ID, and the real qualification IDs.
- Preparation capacity versus slots spent on casting, casting costs and recovery.
- Tome reuse and consumption, recharge rules and initial charge state.
- Targeting, effects, range, timing, interruption and failure costs.
- Agent permission and preparation defaults, including automatic casting.
- The research package definitions and TAPLINE upgrade costs.
- The source document names 5th Edition SRD as a mechanical foundation. Nothing here imports those mechanics.

## Data delivery status, December 11, 2026

Status: WIP. Added December 11, 2026. Spell data reaches Unity through the route on [Data Delivery Contract](DataDeliveryContract.html). The Workbench export `spell_catalog.json` exists in `doda-core\generated\data` (GDD-782). It carries a schema name and no `schemaVersion` yet (GDD-783). Nothing reads it in Unity.
