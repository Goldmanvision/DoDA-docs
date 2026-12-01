# Ticket 04 - GDD Framework and Page Template

Date proposed: November 29, 2026
Status: PROPOSED / NOT APPROVED / SCOPE NOT LOCKED
Implementation: Not started
Acceptance: Not accepted
Depends on: None

## Deliverable

A documented GDD page template, status vocabulary, writing order and navigation plan, with one sample page.

## Basis

The GDD Contents page already requires four separate records per feature: legacy intended design, legacy implementation evidence, approved Unity design, and Unity delivery status. The template builds on those four.

Other developers practice (web research, not DoDA design evidence): a living wiki-style GDD, a one-page design first, one page per feature, and expansion only where the next milestone needs it.

## Proposed work and acceptance criteria

1. Read the existing Contents, Feature Map and Development Plan pages and list what each already covers so nothing is duplicated.
2. Define the page template: purpose, player experience, rules and numbers, controls, dependencies, the four coverage records, status, open questions, linked tickets and register records.
3. Define the status vocabulary and how a page moves from draft to reviewed to accepted, reusing existing evidence labels where they exist.
4. Define the writing order: vision, pillars, core loop, non-goals and first milestone first, then systems in dependency order, with stubs for story, art and audio.
5. Define navigation: nav.json categories, page file naming and cross-link rules.
6. Produce one sample page using the template and no other design content.

## Draft GDD feature-page template

Copy this scaffold into a new feature page. Replace the prompts with evidence or mark the entry as not reviewed, not decided, or not verified, as appropriate.

```markdown
# [Feature name]

## Legacy intended design
[Record what was intended and cite the design source. Keep intent separate from implementation.]

## Legacy implementation evidence
[Record what the inspected source demonstrates, its path and identity, and the limits of the review.]

## Approved Unity design
[Record the approved decision and its reference. If none exists, say so; keep proposals separate.]

## Unity delivery status
[State what has been implemented and what has actually been verified. Identify the build, test, or manual check and list any remaining gaps.]

## Limitations and open questions
[Record missing evidence, unresolved decisions, and follow-up checks.]
```

An uploaded source file does not establish current local implementation without supporting identity evidence. Source existence alone does not establish that a feature was tested.

## Explicit exclusions

- Writing design content beyond the sample page.
- Changing Unity or the build script.

## Decisions needed before locking

- Page naming and whether each topic is one file or several.
- Which page is the sample.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed ticket text exported November 29, 2026 16:36 with records NA-215 to NA-220. Numbering follows the proposed completion order. Order and scope remain proposals until the owner approves them.
