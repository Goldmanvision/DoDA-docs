# Unity Time and Saves

Status: WIP. Added December 11, 2026. Documentation only. Nothing here is implemented in Unity. Child of [Unity Implementation Guide](UnityImplementationGuide.html). It builds on [Unity Foundation](UnityFoundation.html) and [Data Delivery Contract](DataDeliveryContract.html). The design below was approved by the owner as a proposal on December 11, 2026 (GDD-790 to GDD-793). Parts marked open are not decided.

## Source GDD pages

- [Time and Pacing](TimeAndPacing.html) and the [Time Settings Catalog](TimeSettingsCatalog.html).
- [Save and Profiles](SaveAndProfiles.html), which records owner decisions GDD-636 to GDD-696.
- The Workbench export `time_settings_catalog.json` (schema `doda.time_settings`, generated 2026-12-10, `runtimeImplemented` false).

## What the GDD already decides

Status: source-supported (GDD-794).

- One sim tick is one strategic minute. Inside FOIMS-X at 1x one tick passes per real second. Outside FOIMS-X strategic time runs in real time, so one tick takes 60 real seconds.
- FOIMS-X has 1x, 2x and 3x speeds. They are marked subject to change and are not available outside FOIMS-X.
- All 7 rows in the time settings catalog are inactive.
- Saves come in three types (autosave, manual, quicksave), each with its own slot limit, from 1 to 20 slots. Defaults are 5, 20 and 5. A profile holds its own saves, and a player has at most 5 profiles.
- A version mismatch on a restored profile is always rejected. An integrity failure can be force-loaded at the player's own risk.
- A checkpoint reload must restore NPCs and all props one-to-one (GDD-635).

## Gaps found in the GDD

- The Workbench JSON carries decisions TIME-06 to TIME-19 and open items TIME-OPEN-01 to TIME-OPEN-05. The Time and Pacing page lists none of them and should be brought into line.
- The Time and Pacing page lists "which actions pause the clock" as open. The JSON already records the pause rule (TIME-15): pause from the Main Menu only, plus a debug command `pausefoimsx`.
- The pacing rate is stored as 35 Doom tics per sim tick. That is a GZDoom engine detail.
- The fractional-tick accumulator outside FOIMS-X (TIME-OPEN-03) affects the save schema.

## Time design (proposed, approved as a proposal)

Recorded as GDD-790 and GDD-791.

- `SimClock` is a plain C# class, not a MonoBehaviour. It holds `long TotalTicks` as the authoritative strategic time, a fractional remainder, a mode (outside or FOIMS-X) and a speed (1, 2 or 3).
- One small MonoBehaviour calls the clock each frame with `Time.unscaledDeltaTime`.
- Math: `remainderMinutes += realDeltaSeconds * minutesPerRealSecond`. Each full `SIM_TICK_STRATEGIC_MINUTES` (default 1) fires one tick. Per-tick rates, such as sobriety decay and task progress, run from that tick.
- `Time.timeScale` is used only for pause (0 or 1). The FOIMS-X speed multiplier does not use it, because it would also speed up animation, audio and physics.
- A cap on ticks per frame stops a long frame from causing a long catch-up. The cap value is open.
- The pacing value moves from "Doom tics per sim tick" to a Unity-neutral "real seconds per tick at 1x", with default 1.

| Mode | Strategic minutes per real second | Real seconds per tick |
| --- | --- | --- |
| Outside FOIMS-X | 1/60 | 60 |
| FOIMS-X 1x | 1 | 1 |
| FOIMS-X 2x | 2 | 0.5 |
| FOIMS-X 3x | 3 | about 0.33 |

Data: the loader reads the catalog into a `TimeSettingsDef` keyed by setting ID. Values are parsed from `valueScaled` (scale 10000) to avoid float parsing. Unity recomputes the `derived` block, and the block serves only as a test oracle.

Tests (EditMode, no scene): advance a fixed delta and check tick counts; a 7-day task is 10,080 ticks, about 56 real minutes at 3x; pause stops the clock; leaving FOIMS-X returns to real time (TIME-16).

## Save design (proposed, approved as a proposal)

Recorded as GDD-792 and GDD-793.

- Files live under `Application.persistentDataPath`: `saves/{profileId}/profile.json`, one folder per save type, a `recently-deleted` folder, and `backups/profiles` for compressed profile backups.
- The profile ID is a generated GUID. It never changes on rename, and a restore always generates a new one (GDD-677, GDD-678).
- Each save file carries the schema and version envelope (GDD-426) and a SHA-256 hash of its payload (as in GDD-438). A version mismatch is always rejected. A hash mismatch is rejected unless the player force-loads (GDD-668, GDD-669).
- Writes go to a temporary file and then replace the real file, so a failed swap restore leaves both profiles unchanged (GDD-673).
- Compressed backups use `System.IO.Compression`. No plugin is needed.
- A `SaveSlotManager` enforces slot limits, oldest-replaced, overwrite-prompt flags and the cap of 5 in Recently Deleted. Its rules are plain logic and can be tested without a scene.
- Profile names are trimmed, 1 to 24 characters, matching `^[A-Za-z0-9-]+( [A-Za-z0-9-]+)*$`, and compared with `StringComparison.OrdinalIgnoreCase`. A duplicate gets a number added.
- A save stores `TotalTicks` and the fractional remainder. Profile playtime counts real time.
- Deferred to the first field-track entry (GDD-793): the save serializer choice and the one-to-one restore of NPCs and props. The restore needs a stable ID on every saveable object and an interface for capture and restore. `JsonUtility` stays for flat catalogs. It cannot handle dictionaries or polymorphic types, which saves will probably need.

## Open items

Recorded as GDD-795.

- Whether the Workbench exports both the Doom-tic and the Unity-neutral pacing values, or only Unity uses the new one.
- The rule for the `active` flag: honor it for settings, or ignore it.
- TIME-OPEN-01: whether the chosen FOIMS-X speed is remembered.
- TIME-OPEN-02: whether `pausefoimsx` is excluded from release builds.
- TIME-OPEN-03: the fractional-tick accumulator and its save-schema impact.
- TIME-OPEN-04: reconciling metric sampling (every 10 ticks, 50 samples) with the sim tick.
- TIME-OPEN-05: which condition bands eject the player from FOIMS-X.
- Whether time advances on a mission map, and the ticks-per-frame cap value.
- Open items already listed on [Save and Profiles](SaveAndProfiles.html), including what saving the deletion-prompt setting globally does (GDD-696).

## Unity documentation

Unity documentation describes Unity and is not evidence of a DoDA design decision. The links below were confirmed under the local `en` directory when this page was written.

- [Time.timeScale](../../en/ScriptReference/Time-timeScale.html)
- [Time.unscaledDeltaTime](../../en/ScriptReference/Time-unscaledDeltaTime.html)
- [Time.deltaTime](../../en/ScriptReference/Time-deltaTime.html)
- [Application.persistentDataPath](../../en/ScriptReference/Application-persistentDataPath.html)

## For readers from Unreal or GZDoom

GZDoom advances the game in fixed 35 Hz tics, so game time never varies. Unity's `Time.deltaTime` changes with frame rate, and `Time.timeScale` scales how fast in-game time passes. Unreal's world delta seconds and global time dilation are the closest match. Unity's fixed step defaults to 50 Hz, so it is not a 35 Hz tic. The simulation tick above is therefore DoDA's own clock and does not depend on Unity's frame loop.

## Update, December 11, 2026: mission time

Recorded as GDD-849.

- All mission time is real time: one minute is one minute. Time acceleration exists only at HQ. Timers that are defined in minutes during a mission, such as the 2-minute TOST inactivity rule, run in real time.
- A passive spell of a type still to be decided slows the global tick rate by a percentage when the player enables the aim box or aims down sights. The camera, aim box and aiming move in real time. Player movement speed follows the global tick rate.
- Open: the slow-down percentage, and how this maps to Unity time handling, which has not been designed.