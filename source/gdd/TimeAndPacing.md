# Time and Pacing

Status: WIP. Basis: Workbench data (time settings) and owner decisions TIME-06 and TIME-07. The rows exist but are inactive, and the speeds are marked subject to change. Nothing here is verified in Unity.

## Overview

The department simulation runs on a strategic clock. One simulation tick is one strategic minute, and the per-tick rates in the activity catalogs use this tick. How fast the clock runs against real time depends on where the player is. Inside FOIMS-X at normal speed, one tick passes every real second, so one real second is one game minute. Outside FOIMS-X, strategic time runs in real time. Inside FOIMS-X the player can also speed the clock up to 2x or 3x.

This split gives the player a fast department layer and a normal-speed field layer. A week of undercover work that is slow to wait through in real time can be run at speed from an HQ terminal, while a mission plays out at ordinary pace. See [Department Management](DepartmentManagement.html) for the terminal and [Tasks](Tasks.html) for task durations, which are counted in strategic minutes.

## Settings

See the [Time Settings Catalog](TimeSettingsCatalog.html).

| Setting | Value | Meaning |
| --- | --- | --- |
| Strategic minutes per sim tick | 1 | One simulation tick equals one strategic minute |
| Tics per sim tick inside FOIMS-X at 1x | 35 | One real second per tick at the normal rate |
| Strategic seconds per real second outside FOIMS-X | 1 | Strategic time runs in real time |
| FOIMS-X speed 1x | 1 | Normal. A multiplier on the 1x rate |
| FOIMS-X speed 2x | 2 | Fast |
| FOIMS-X speed 3x | 3 | Fastest |
| Doom tics per real second | 35 | An engine constant of the prototype, informational only |

## What it means in practice

A 7-day undercover task lasts 10,080 strategic minutes. At the FOIMS-X 1x rate that is 10,080 real seconds, about 2.8 real hours. At 3x it is about 56 real minutes. The same task left running outside FOIMS-X would take a full seven real days.

The 35-tic figure and the tic rate belong to the GZDoom engine. For Unity, the pacing intent, one game minute per real second inside FOIMS-X, is separate from that engine detail. See [Legacy Translation](LegacyTranslation.html).

## Open items

- Which actions pause the clock, and whether time advances while the player is on a mission map.
- Drain and recovery rates for conditions, which depend on this tick.
- The speed multipliers are subject to change.
- All time setting rows are inactive in the catalog.
