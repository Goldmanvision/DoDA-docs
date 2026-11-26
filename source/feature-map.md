# Unity-DoDA Feature Map

Status: draft baseline v1 for owner review. Created November 23, 2026.

The structure was approved by the user on November 23, 2026 at 4:31 PM EST. Individual rows are recovered findings and recorded user decisions, not approved detailed mechanics, unless stated.

## Evidence rules

Legacy design: intended behavior documented in Project files or stated by the user.

Legacy implementation evidence: source or reports describing existing code or tools. It is not runtime validation.

Unity direction: the user's current direction. Where the Project files disagree, the user's current direction wins and the difference is recorded.

Unity status: every feature below is NOT STARTED in Unity unless stated. The setup smoke tests establish only that the Editor, Rider and a Windows x64 Mono build work.

## Recorded decisions

- The user's current direction takes precedence over Project files.
- ZDoom-style sector or zone triggers are not required.
- Light perception, sound perception, stealth, dodge, strafe and sprite rendering are to be designed from Unity references, not ported from ZDoom or GZSelaco.
- Selected GZSelaco ideas are wanted: sprite rendering concepts, squad-based enemy AI with flanking, stealth and search, missions and objects, seamless map transitions, and Datapad and Terminal interfaces. Each is a Unity design item, not an automatic port.
- Mysticism behaves like equippable weapons. A spell is equipped through the TAPLINE device and bound to the left or right hand. With no weapon in that hand, the player fires the magic as a projectile from the hand. Hand sprites are left_magic_hand and right_magic_hand.
- The user holds the first-person shot list as a separate document. It is not reproduced here and was not located in the Project files.
- The first-person view shows the player body (torso and legs) when the player looks down.

## Feature rows

- FM-01 Mysticism hand-bound casting. Legacy: the saved design treats spell-charged items as weapon-like equipment; hand binding and projectile firing are new user direction. Unity: equip via TAPLINE to the left or right hand, fire as a projectile when the hand is empty. Status: not started. Open: targeting, range, timing, effect formulas.
- FM-02 Spell effect families. Fire (damage, spread fire). Ice (reduce speed, damage). Psychic (illusion, damage). Telekinetic (physics-based, like a gravity gun). Electrical (damage, paralyze, spread shock). Necromancy (kill undead, steal health). Status: user-stated, not tuned.
- FM-03 Discipline mapping. The saved design lists ten disciplines: Necromancy, Elemental, Oneiromancy, Chronomancy, Technomancy, Abjuration, Telepathy, Alchemy, Telekinesis, Sonokinesis. Psychic spans Oneiromancy and Telepathy; how illusion and damage split between them is unresolved. Fire, ice and electrical are proposed under Elemental and are unconfirmed. Telekinetic maps to Telekinesis and necromancy to Necromancy. Chronomancy, Technomancy, Abjuration, Alchemy and Sonokinesis have no stated combat effect.
- FM-04 Mysticism progression. Legacy design only: training, spell knowledge, preparation slots, scrolls (single-use), tomes (reuse unspecified), charged items, Digital Spellbooks that bypass training. No implementation recorded. Open: preparation versus cast-expended slots, recharge, agent permissions.
- FM-05 FOIMS-X. Legacy: read-only presentation of native-owned data; Workbench previews exist. In-game parity is a planned later phase. Unity: undecided.
- FM-06 TAPLINE device. Legacy: an existing HUD element in the mod. Unity: also the spell-equip interface.
- FM-07 Missions and objectives. Legacy: a hard-coded mission terminal path in the mod, and an objectives system in GZSelaco analysis. Unity: undecided whether these merge into one mission model.
- FM-08 Datapad and Terminal interfaces. Legacy: extensive GZSelaco PDA and objectives-window analysis; terminal coverage is partial. Unity: new design.
- FM-09 Seamless map transitions. GZSelaco analysis shows level changes through a standard level-change call with an optional intermission, which is not seamless. Unity: a new requirement, not a port.
- FM-10 Squad enemy AI. GZSelaco analysis describes squad and overseer coordination, target sharing and casualty handling. Flanking, dodge and strafe were not located. Unity: new design.
- FM-11 Stealth and search. GZSelaco analysis documents patrol, return and search-for-player states. Unity: new design.
- FM-12 Light and sound perception. Nothing located in Project files. Unity: new design; community guides describe range, field of view, line-of-sight rays, and accumulating awareness.
- FM-13 Sprite rendering. Unity: SpriteRenderer, Sprite pixels-per-unit, and a camera-facing billboard script pattern. Unity's Billboard Renderer targets LOD and terrain imposters.
- FM-14 First-person presentation. Arms, one weapon with idle, fire and reload, magic hands, and a visible torso and legs when looking down. The shot list is an external user document. Open: whether the body is sprite-based or a 3D body.
- FM-15 Static NPC sprites. Proposal, unconfirmed: five photographed views with mirroring (front, front three-quarter, side, back three-quarter, back) or eight without.
- FM-16 Department simulation. Legacy: facilities, capabilities and staffing are authored in the Workbench; many capabilities are marked planned or later. Runtime simulation is not implemented.
- FM-17 Network and transfer rules. Legacy: an authoring contract with a settled state machine; the runtime flag is False.
- FM-18 Workbench and data bridge. Legacy: Python authoring tool with automated tests; manual GUI acceptance for the latest slice remained open in the last record.
- FM-19 Save and load persistence. Proposed only in the development plan (Ticket 03). Not designed.

## Open questions

- Psychic split between Oneiromancy and Telepathy, and the Elemental mapping.
- Player body representation in first person.
- Whether the mission terminal path and GZSelaco objectives merge.
- Verified local Unity Manual page links for each feature.

## Next work

Draft section pages for the highest-priority features, starting with first-person controls and hand-bound mysticism, then link tickets to each page. Verify any Unity Manual or Scripting API link against the installed documentation before adding it.