# Ticket 10 - CSV Schema Import Definition

Date proposed: November 29, 2026
Status: PROPOSED / NOT APPROVED / SCOPE NOT LOCKED
Implementation: Not started
Acceptance: Not accepted
Depends on: Ticket 09

## Deliverable

A read-only inventory of the Content Workbench tables Unity needs, with a proposed import approach, and a unit audit of time-related columns.

## Basis

The CSV schema imports have no defined source or target. The first import excludes evidence tables. Project files include doda-workbench/DoDA_Mysticism_Schema_Design.md and doda_hostile_rules.py, which have not been read for this ticket.

## Proposed work and acceptance criteria

1. Inventory each table: file, columns, row counts and enum fields.
2. Record the unit of every time, duration and rate column, because earlier values assume 35 tics per second.
3. Identify the tables the Personnel and Facility screens need.
4. Propose how the tables become Unity data and decide between a scripted importer and an editor generation command.
5. Propose and get approved a short list of tables for the first import.

## Explicit exclusions

- Importing anything, changing a schema, and the evidence tables.

## Decisions needed before locking

- Which tables the first import covers.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed ticket text exported November 29, 2026 16:36 with records NA-215 to NA-220. Numbering follows the proposed completion order. Order and scope remain proposals until the owner approves them.
