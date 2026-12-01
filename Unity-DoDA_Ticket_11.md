# Ticket 11 - Tick-Based Game Clock

Date proposed: November 29, 2026
Status: PROPOSED / NOT APPROVED / SCOPE NOT LOCKED
Implementation: Not started
Acceptance: Not accepted
Depends on: Ticket 09

## Deliverable

A game clock driven by ticks, with runtime-adjustable base rate and colony-sim speed controls, shown on a debug readout.

## Basis

Recorded user decisions of November 29, 2026 (NA-216) and the proposed time model (NA-217) apply.

## Proposed work and acceptance criteria

1. Base rate is one setting in real seconds per game minute, default 1.0, adjustable during Play Mode without losing the partial minute.
2. Speed presets of pause plus placeholder multipliers (for example 1x, 3x and 6x) multiply on top of the base rate.
3. The field runs at normal speed and FOIMS-X allows the presets.
4. Use an own tick accumulator with a cap on ticks per frame, an own pause flag, and no changes to Time.timeScale or Time.fixedDeltaTime.
5. Debug readout shows base rate, preset, effective ticks per second and game time.
6. Verify a mid-run rate change causes no time jump, pause and resume keep the partial minute, a very high rate reaches the cap without a hitch, and presets combine correctly with a non-default base rate.

## Explicit exclusions

- Save and load, personnel and task simulation, day and night visuals.

## Decisions needed before locking

- Preset multipliers.
- Whether the chosen FOIMS-X speed is restored when the overlay reopens.
- Whether alerts drop the speed to normal.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed ticket text exported November 29, 2026 16:36 with records NA-215 to NA-220. Numbering follows the proposed completion order. Order and scope remain proposals until the owner approves them.
