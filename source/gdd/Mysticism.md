# Mysticism

Status: WIP. Basis: the Mysticism and Spellcasting design handoff in the DoDA Workbench project files. That document is a design draft. It registers no schemas, and its field names, IDs and relationships are proposed contracts and not verified repository definitions. None of the files it proposes appears in the feature-branch data folder. Nothing here is implemented or verified in Unity.

## Overview

Mysticism is the department's magic system. It is built around ten disciplines, each with its own spells. People can train in a discipline or be hired already trained. Knowing a discipline and knowing a spell are different things, so a trained hire does not automatically know every spell. Some spells are cast through FOIMS-X from the strategic layer, some are usable on missions, and some are both.

Four ideas shape the design. Training, spell knowledge, permission and equipment are separate checks. Scrolls are always single-use. Charged items work like weapons and need no training. And the TAPLINE Digital Spellbook is a research route that bypasses conventional training. The stated mechanical foundation is the 5th Edition SRD, with indirect Call of Cthulhu influence. The design says not to import external mechanics automatically, and it makes no ownership or licensing claim. See [Training](TrainingCatalog.html) for existing training rows and [Equipment and Devices](EquipmentAndDevices.html) for items.

## The ten disciplines

Each discipline has a descriptive term. The terms are descriptive and not gameplay categories. Several are tentative.

| Discipline | Descriptor | Status of the descriptor |
| --- | --- | --- |
| Necromancy | Entropic | Supplied |
| Elemental | Syntropic | The intended scope of syntropy needs confirming |
| Oneiromancy | Hypnic | Supplied |
| Chronomancy | Spatiotemporic | Spelling kept as supplied pending review |
| Technomancy | Electronic Hacking | Tentative |
| Abjuration | Preventative | Supplied |
| Telepathy | Parapsychology | Supplied |
| Alchemy | Ethnopharmacology | Whether it is a whole discipline or a branch needs confirming |
| Telekinesis | Paraphysics | Tentative |
| Sonokinesis | Parasonologic | Tentative |

## Training, knowledge and permission

A person may train in a discipline, which grants one recognized qualification per discipline. Hiring uses the same qualification, and hiring settings for starting qualifications are separate from starting spell knowledge. A person learns spells through scrolls or tomes, and can memorize or prepare them using preparation slots. Field agents may cast automatically only when permitted to use that spell, an idea inspired by companion permissions in Caves of Qud.

Four checks stay separate: knowledge, permission, equipment and casting conditions. Permission does not grant knowledge, and an item route does not need learned knowledge just because conventional casting does.

## Routes to a spell

| Route | What it needs | Notes |
| --- | --- | --- |
| Conventional learning | Training in the discipline, then a scroll or tome to learn from | Learning from a scroll uses it up |
| Scroll casting | Nothing. Untrained people can cast from scrolls | A successful cast uses up the scroll. Casting and learning are alternatives, not two outcomes from one scroll |
| Tome | Not decided | Whether tomes are consumed, reused or can be cast from is open |
| Charged item | Nothing. No training is needed | Behaves like a weapon. It has a set number of uses, stays after it runs out, and must be recharged |
| TAPLINE Digital Spellbook | Research | Bypasses discipline training, learned-spell knowledge and preparation slots. Other costs are undecided |

Technomancers can be assigned to research Digital Spellbooks and upgrade TAPLINE. The design describes glyphs and words of power being scanned, translated and rendered at low resolution for TAPLINE screens. That is lore and research flavor and is not an approved mechanical stage. Every mission spell is meant to be available to the player through both the conventional route and the TAPLINE route, though access may still require learning or research.

## Proposed data

The design proposes five tables. They are proposals and have not been created.

| Proposed table | Holds |
| --- | --- |
| Mysticism catalog | One row per discipline, with its qualification |
| Spell catalog | One row per spell, with its discipline, whether it works through FOIMS-X or on missions, and a preparation slot cost |
| Spell item contents | Which spells an item contains, whether it can cast or teach them, and the charge cost |
| Spell item profiles | Whether an item is used up or uses charges, and its maximum charges and recharge rule |
| Digital Spellbook spells | Which spells a Digital Spellbook package unlocks |

Rules the design wants checked include unique IDs, references that resolve, and that every mission spell has both a conventional route and a Digital Spellbook path before release. Charge costs must not exceed the maximum charges, and a charged item that runs out cannot cast. A blank field means unconfigured, not free or unrestricted. New rows stay inactive until their relationships are configured and validated.

## Open items

- Whether preparation is a capacity limit or slots are spent on casting, plus casting costs and recovery.
- Whether tomes are consumed or reused, and their teaching and casting rules.
- Research package definitions, staffing, and TAPLINE resource costs.
- Recharge mechanics and the starting charge of a new item.
- Targeting, effects, range, timing, and the cost of a failed or interrupted cast.
- Default permissions and preparation for agents, including automatic casting from items.
- The spell roster, the scroll and tome item definitions, the training and hiring records, and the qualification IDs. Owner design, December 1, 2026: the player casts spells with one open, unarmed hand. The TAPLINE Spellbook can select one spell per hand. Weapon enchantment spells, which imbue weapons with spell effects, come later. The first target is a one-hand projectile spell such as an elemental fireball, for the FPS combat tests. Damage, element, casting cost and engine behavior are not yet defined.
- The existing magic training row stays as it is until its real outcomes are inspected.

## Spellcasting architecture

The Unity-only spellcasting design, with proposed C# types and method definitions, is on [Spellcasting Architecture](SpellcastingArchitecture.html). It is documentation only, and no Unity code exists for it.

## Spell data model

How the Mysticism schema maps onto Unity data is on [Spell Data Model](SpellDataModel.html). It is documentation only, and no schema is registered.
