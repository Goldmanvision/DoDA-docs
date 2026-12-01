# Ticket 09 - Simulation and FOIMS-X Design

Date proposed: November 29, 2026
Status: PROPOSED / NOT APPROVED / SCOPE NOT LOCKED
Implementation: Not started
Acceptance: Not accepted
Depends on: Ticket 05

## Deliverable

Design pages for the time model, assignment, mission resolution, death and persistence, attire, and the first-mission evidence exclusion.

## Basis

Recorded user decisions of November 29, 2026 (NA-216) and the proposed time model (NA-217) apply.

The previous data and calculations were based on GZDoom, which counts 35 tics per second, so time values need a unit audit (see Ticket 10).

## Proposed work and acceptance criteria

1. Record that the player assigns recruited field agents and analysts to tasks and missions, with no autonomous mission-taking.
2. Record death rules: the player reloads a save or checkpoint, and an agent or analyst who dies is inactive unless resurrected through magic.
3. Record attire as undesigned: undercover blends in, assault always makes enemies hostile on-site, and official attire is mixed.
4. Record that evidence collection is out of scope for the first mission.
5. Record the time model: the field runs at normal speed and FOIMS-X is accelerated with colony-sim speed controls.
6. Record that a mission resolves when its primary objectives are fulfilled.
7. List unresolved questions.

## Explicit exclusions

- Enemy design, which has not been started.
- Any code.

## Decisions needed before locking

- Secondary objectives, failure and abort conditions.
- Assignment flow and time cost.
- Which unit or tick the simulation uses.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed ticket text exported November 29, 2026 16:36 with records NA-215 to NA-220. Numbering follows the proposed completion order. Order and scope remain proposals until the owner approves them.
