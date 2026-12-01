# GDD Overview

Status: WIP. This page explains how the Unity-DoDA Game Design Document is organized and what is covered so far. Game Design, Systems and Rules, Data Reference and Legacy Translation each have pages. All of them are drafts awaiting owner review, and none is verified in Unity.

## Purpose

The GDD is intended to be a searchable, wiki-style design document and technical manual for DoDA (Department of Diplomagic Affairs). It translates the GZDoom prototype and the design work to date into Unity 6000.3 and C#, and explains both how the game works and how to build it.

The GDD documents every system, whether it is active or inactive, complete or incomplete. A gap is labeled WIP. It is not omitted.

## Sections

| Section | Intended contents | Current state |
| --- | --- | --- |
| Game Design | Vision, player role, tone, gameplay loops, field play, department simulation, personnel, mysticism, FOIMS-X, progression | In progress: 5 pages |
| Systems and Rules | The detailed rules behind each design area, such as time, evidence flow, task staffing, conditions, care and campaign gates | In progress: Tasks and staffing so far |
| Data Reference | One page per Workbench catalog: fields, relationships, active or inactive status, authored values, blanks and validation | Structure and reviewed findings for all 64 catalogs. Design meaning is WIP |
| Unity Implementation Manual | C# architecture, data import, simulation, UI, input, save and load, content generation and testing | Not started |
| Legacy Translation | What the GZDoom, ZScript and C++ prototype showed, what changes in Unity and what is dropped | In progress: 5 pages |
| Project Control | Milestones, tickets, source map, decisions, conflicts, glossary and open questions | Partly covered by existing pages |

## Existing pages

- [Game Design](GameDesign.html) describes the game from the player's point of view.
- [Systems and Rules](SystemsAndRules.html) describes the rules underneath.
- [Data Reference](DataReference.html) indexes the Workbench catalogs.
- [Legacy Translation](LegacyTranslation.html) records the GZDoom prototype.
- [GDD Contents and Coverage](contents.html) lists the proposed topic organization and the required coverage distinctions.
- [Feature Map](feature-map.html) holds the recorded decisions and feature rows.
- [Development Plan](development-plan.html) and the [Ticket Hub](tickets.html) hold the milestone and ticket planning.
- [Workbench Data Review](workbench-data-review.html) holds the reviewed findings about the authored data catalogs.
- [GDD Conventions](GddConventions.html) defines how GDD pages are stored, named, linked and written.

## Coverage

Each feature page keeps four things separate: legacy intended design, legacy implementation evidence, approved Unity design and Unity delivery status. See [GDD Contents and Coverage](contents.html). The Workbench data review covers 64 of 64 catalogs. That is a separate measure and does not count as GDD design coverage or as Unity implementation evidence.
