# 2026 Year-End Report

Status: written December 23, 2026 (Eastern Time). This is a summary page. The [Ticket Hub](tickets.html), the [Development Plan](development-plan.html) and `records/gdd-register.csv` remain the authoritative records.

Editable source: `source/year-end-report-2026.md`. Generated output: `pages/year-end-report-2026.html`.

## Summary

The Unity project went from its initial check-in on November 23 to a test room where the player can move, aim, shoot, carry items, interact with objects and return ROSE evidence to a vase. The documentation site grew from an initial import on November 26 to 174 listed pages, and its design register reached GDD-1079.

| Measure | At this report |
| --- | --- |
| Tickets accepted | 21 of 31 |
| Tickets approved, acceptance pending | 1 (Ticket 01) |
| Tickets proposed, not approved | 9 (Tickets 04 to 12) |
| Design register | 1,079 records |
| Native application register | 255 records |
| Pages listed in `source/nav.json`, before this one | 174 |
| Commits on Unity-DoDA `main` | 42 |
| Commits on DoDA-docs `main`, before this page | 275 |
| Last recorded EditMode run | 281 of 281 passed (December 21, GDD-1050) |

## Unity build

- **FOIMS-X and aiming:** the Personnel overlay ([Ticket 02](tickets.html#ticket-2)) and the aim box edge-turn ([Ticket 03](tickets.html#ticket-3)) were accepted on November 26.
- **ROSE and vase authoring:** the Inspectors read the Workbench rules export ([Ticket 20](tickets.html#ticket-20)) and support multi-object editing and searchable pickers ([Ticket 21](tickets.html#ticket-21)).
- **Player movement and shooting:** stance, lean and tip-toe ([Ticket 22](tickets.html#ticket-22)), then the test room shot and hand selection ([Ticket 23](tickets.html#ticket-23)).
- **Inventory:** the item catalog ([Ticket 24](tickets.html#ticket-24)), grid logic ([Ticket 25](tickets.html#ticket-25)), a temporary screen ([Ticket 26](tickets.html#ticket-26)), world pickup and drop ([Ticket 27](tickets.html#ticket-27)), and item weight with ROSE items ([Ticket 29](tickets.html#ticket-29)).
- **Interaction and evidence return:** player interaction ([Ticket 28](tickets.html#ticket-28)) and vase take and return ([Ticket 30](tickets.html#ticket-30)).
- **Code clean-up:** XML documentation comments, shared helpers and 45 test renames ([Ticket 31](tickets.html#ticket-31)), accepted on December 21.

### Tooltip pass

- Commit `0de7471` (December 22) added 18 Tooltips. Commit `f2b26cd` (December 23) added 7 more, in `HandIndicator.cs`, `PlayerInteraction.cs`, `PlayerInventory.cs` and `TestRoomShooter.cs`.
- A recount at `f2b26cd` found 72 SerializeField fields: 67 have a Tooltip and 5 do not. The 5 are Unity template fields in `ReadmeEditor.cs`, left unchanged on purpose.
- The scan recorded in GDD-1068 listed 18 DoDA fields and missed these 7, so the full number at that time was 25.
- The owner ran a batch-mode compile in Unity 6000.3.29f1 before `f2b26cd` was committed. It exited with code 0, and a log search found no C# errors or warnings.

## Workbench

- The command-line interface was accepted in [Ticket 13](tickets.html#ticket-13) and extended in [Ticket 18](tickets.html#ticket-18).
- ROSE flags, 18 vase types and 111 evidence vase rules were authored in Tickets [14](tickets.html#ticket-14) to [17](tickets.html#ticket-17).
- Python bytecode was removed from version control in [Ticket 19](tickets.html#ticket-19).
- The content validation report was regenerated with zero errors and pushed as `9f11592` (GDD-1074).

## Documentation

- The [Code Documentation Standard](code-documentation-standard.html) and the [Script Reference](script-reference.html) pages were added with Ticket 31. The Script Reference is a snapshot of Unity commit `8d008d4` and does not include the Tooltip commits.
- The register audit of December 22 found no duplicate or out-of-order record IDs (GDD-1077). The time zone of GDD-636 to GDD-697 was confirmed as Eastern Time (GDD-1078).
- [Player Equipment](PlayerEquipment.html) has its own page (GDD-1079). It is a stub that copies the statements of GDD-511 to GDD-518.

## Closed in December, no further work planned

- **Validation report:** done (GDD-1074).
- **MAPS folder:** the 16 autosave and backup files were deleted after a backup (GDD-1060). The 9 map files stay in place (GDD-1073).
- **Workbench copy:** `E:\Dev\DoDA-Workbench-Source` stays in place because the launcher runs from it (GDD-1072).

On December 23 the owner confirmed that no more work should be done on these three items.

## Open going into 2027

- **Ticket 01:** items 4 and 5 (sprite import and the standalone check) and the acceptance review are pending.
- **Evidence and vase rules:** whether to keep, loosen or remove the pairing rules is undecided (GDD-930). ROSE-02 depends on that decision.
- **Vase footprints:** the real footprint positions and the VASE_TABLE naming check are open from Ticket 30 (GDD-1054).
- **Inventory values:** the base capacity and the final footprint, stack and slot values are not set (GDD-1005).
- **PlayMode tests:** there is no PlayMode test assembly. It needs its own ticket (GDD-1054).
- **Player Equipment scope:** it is not settled whether the Tier 5 shield decision in GDD-511 belongs on that page.
- **Tooltip wording:** the owner has not reviewed the texts (GDD-1071).
- **Workbench pull request:** doda-core pull request 1 is still an open draft.

## Limitations

- This page covers records dated in 2026 and is not a complete list of open questions. The register holds more.
- Test, compile and manual results were run and reported by the owner. The Tooltip recount is a text scan of the pushed code, not a compiler check.
- The 281-test run predates both Tooltip commits. No later test run is recorded.
- No record explains why 17 fields were expected when GDD-1068 found 18.
- Commit `f2b26cd` has no register record yet.
- GDD-1079 says the Player Equipment stub has no navigation entry beyond what the build generates. An entry was added later in docs commit `9aebb3e`.
- `workbench-rag-notes.md` is not listed in `source/nav.json`.
