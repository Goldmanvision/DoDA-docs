# Unity-DoDA Development Plan

Date: November 23, 2026
Status: Historical planning baseline. See [Ticket Hub](tickets.html) for current ticket numbering, scope, implementation, and acceptance. The historical proposals below do not assign current ticket numbers.

## Objective

Build a small playable loop: explore a test room, open FOIMS-X, inspect a facility and personnel, assign one eligible person to a task, advance simulation time, and observe the result. Save, relaunch the standalone player, and confirm persistence.

## Reported setup baseline

- Unity 6.3 LTS, 6000.3.29f1, installed on E:.
- Local Git checkout: E:\Dev\Unity-DoDA.
- Origin: https://github.com/Goldmanvision/Unity-DoDA.git.
- Existing local changes remain unstaged.
- Editor smoke test, Rider integration, and Windows x64 Mono smoke build passed by the user's supplied conversation summary. These establish setup readiness, not DoDA feature acceptance.
- No fresh local repository or package inspection was performed while drafting this plan. The Universal 3D template mentioned in the earlier draft is not independently verified here.

## Scope

In scope: a small test environment, decoupled aiming, a repeatable sprite import recipe, FOIMS-X presentation, a minimal personnel/task simulation, persistence, and a later bounded Workbench import.

Out of scope: VR, NPC AI, full campaign or content migration, and a Python Workbench rewrite.

## Milestone 0 - Preserve the baseline

Review outstanding project changes before deciding what to stage. Keep build outputs outside the checkout. Preserve existing local changes. Verify current repository rules and project configuration before implementation. Git commit, push, branch changes, and cleanup are separate decisions.

Acceptance: reviewed project files identified and baseline scene still opens and runs.

## Ticket 01 - Test room, free aim, and sprite import

Status: Scope approved. Items 1-3 were implemented with a recorded scope variance; items 4-5 and final acceptance remain open. See Ticket 01 in Ticket Hub for the evidence and limitations.

Deliver a separate test scene with movement and wall collision, bounded independent reticle movement, temporary field/UI input switching, and a documented sprite import recipe. Leave SampleScene unchanged. Verify both Editor Play Mode and a Windows x64 Mono standalone build.

Reticle behavior: clamp at the boundary without camera rotation. This is a test condition, not the final aiming design.

The accompanying Ticket 01 document contains the locked acceptance criteria and exclusions.

## Historical proposal - Read-only FOIMS-X (formerly labeled Ticket 02)

Display one facility, two personnel records, and one task template from a small fixture with stable IDs. Distinguish authored definitions from live state. Provide explicit empty and unavailable states. Replace the temporary input toggle with the real panel.

Acceptance: panel opens and closes, each record is inspectable, input ownership remains exclusive, and unavailable data cannot be mistaken for a populated live record. No assignment or time advancement yet.

## Historical proposal - One persistent task (formerly labeled Ticket 03)

Add an explicit assignment command, manual simulation time advancement, and one completion result. The simulation owns eligibility and mutations; FOIMS-X presents state and submits commands rather than directly editing authoritative records.

Acceptance:
- Eligible person can be assigned.
- Ineligible person is rejected with a reason and no state mutation.
- Advancing time completes the task once.
- Save, exit, and relaunch in the Windows player preserves the result without a duplicate award.

Proposed fixture: one facility offering Signal Review, one qualified person, and one unqualified person. Names, durations, and final content remain undecided.

## Historical proposal - Bounded Workbench import (formerly labeled Ticket 04)

Replace the hand-authored definition fixture with a validated subset of a Workbench export. Inspect the current export contract before choosing field mappings. Import only the IDs and fields consumed by the prototype. Keep authored definitions separate from runtime saves. No authoring write-back or unapproved schema changes.

Acceptance: a valid export supports the same loop; duplicate IDs and missing required references produce clear errors without replacing the last valid imported data.

## Decisions and limits

- Manual Advance Time is proposed for the first simulation proof; final strategic-time policy is open.
- Camera control beyond the fixed-orientation aim test is open.
- Input package, Unity UI technology, sprite orientation implementation, save format, exact file layout, and numerical tuning require bounded project inspection and implementation review.
- No schedule estimate is committed.
- Installation, automated tests, manual checks, standalone checks, and acceptance must be recorded separately.

## Export and implementation status

This downloadable document does not install files on the workstation or constitute paired local Markdown/CSV integration.

Confirmed intended local export root: E:\Dev\Unity Hub\Documentation\Unity-DoDA.
Active batch, exact local filenames, CSV schemas, and existing target identities remain unconfirmed. Local export remains pending; preserve Unity's offline documentation outside the dedicated Unity-DoDA subfolder.

Future CLI blocks must include a copy-to-clipboard step.

## Player and inventory phase (decided December 16, 2026; GDD-945 to GDD-950)

The owner set the order of work before the ROSE, VASE and TOST tasks: the player must be able to move, shoot, pick up objects and carry them first. ROSE-02 and the compatibility rules question (GDD-930) stay open and unchanged until this phase is done.

- Ticket order (approved): 22 player movement, stance and lean; 23 ray cast shot, impact physics and last-hit record; 24 Workbench item and gear schema with export; 25 Unity inventory logic and tests; 26 temporary inventory screen with auto-sort and auto-stack; 27 world pickup and drop, gear-driven capacity and the auto-drop option.
- Inventory model (GDD-946): items have shape-conforming footprints with rotation, one stack per footprint with a per-item stack limit, one grid sized to the maximum cells with unused cells hidden, capacity from worn items, width the square root of capacity rounded up, a centered partial last row, cells enabled right to left, repack first and drop what does not fit when capacity shrinks, no weight limit, auto-sort and auto-stack.
- Worn items (GDD-947): slot values and typed slots per item, one worn item per category, belt sub-categories, and item data held in Workbench and read by Unity through an export.
- Player and shot (GDD-948): first-person capsule body for now, sprite characters with a hidden 3D skeleton later, ray cast shot, physical projectiles reserved for the slow-motion spell.
- Open (GDD-949): what the auto-drop option changes, base capacity with nothing worn, final footprint and slot values, and sprint stamina once player stats exist.
- Ticket 22 is implemented, accepted and pushed to origin/main on December 16, 2026 (GDD-953, GDD-954): Unity-DoDA commit 768fc5f, then editor-generated commits bf83365 and 200ac42 (GDD-961), then the scene with Tip Toe Raise 0.5 in e05e305 (GDD-963). Open design items: the standing tip-toe ledge peek (GDD-956). NPC sight exposure while leaning is deferred until the NPC and perception systems exist (GDD-959, GDD-963). Next in the approved order is Ticket 23, ray cast shot, impact physics and last-hit record; no ticket document has been written for Tickets 23 to 27 yet.
- Ticket 23 is implemented and accepted on December 16, 2026 (GDD-965, GDD-966): Unity-DoDA commit e0e200ee3c07350f78e9044629ada60a3c9e7751 (local, not pushed when recorded). The TestRoom shot casts from the active hand. Leaning and the reticle zone set the hand, locked while a lean is held (GDD-967), and tip-toe shoots from the bottom centre (GDD-968). Open: how the reticle rule combines with the V hand swap in dual wield and Akimbo (GDD-967).
- Ticket 23 later changes, December 16 to 17, 2026 (GDD-970 to GDD-973): Unity-DoDA commit dee4da1 (local, not pushed when recorded) adds the Beretta M9 placeholder fire sound with random pitch as a 3D sound, a center grip position, and a hand circle placeholder that follows the crosshair and is the shot start, with the letters R, L and C. Commit e0e200e and docs commit 8d9dfdc were pushed to origin/main on December 16, 2026. Open: the lean versus the circle position, and the per-weapon sprite layout (GDD-972).
- Ticket 23 pushed: Unity-DoDA dee4da1 and docs 7ec4c9a were pushed to origin/main on December 17, 2026 (GDD-975). The owner deferred the shot over a wall while prone with tip-toe until the sprites exist and can be tuned, with the direction to build the framework for all functionality first and tune later (GDD-974).
- Tickets 24 to 28 proposed December 17, 2026 (GDD-976, GDD-977): 24 Workbench item and gear schema with export, 25 Unity inventory logic and tests, 26 temporary inventory screen, 27 world pickup and drop with gear-driven capacity and the auto-drop option, and 28 player interaction (F key, aim and click, half-reach), added at the owner reply as its own ticket after 27. The owner approved the five pages as written on December 17, 2026 (GDD-978), with the open questions still open. They are embedded in the Ticket Hub.
- Ticket 24 started December 17, 2026 (GDD-979, GDD-980): the five tickets are built in order, 24 first. Item 1, the read-only inspection, found that the Workbench has no item or gear tables (its equipment tables describe FOIMS task devices), that the rose and vase export is the pattern to follow, and that Unity has no item or inventory code. The Ticket 24 page has the inspection record.
- Ticket 24 owner answers, December 17, 2026 (GDD-981, GDD-982): weapons link to item rows, the Unity loader stays in Ticket 24, a script copies the export into Unity, and the prototype second ranged weapon is the .38 hammerless revolver (5 shot) instead of the shotgun and the MP5kSD, for swapping and combo dual wield (two different weapons for akimbo).
- Ticket 24 Workbench side built December 17, 2026 (GDD-983, GDD-984): items.csv, doda_item_rules.py, six enum rows and four doda_headless.py edits in doda-core (uncommitted), exporting generated/data/item_catalog.json with 5 placeholder items. The checks passed with no new errors. The Unity loader, the copy script and the Workbench editor page are not done.
- Ticket 24 Unity side and copy script built and tested December 17, 2026 (GDD-985, GDD-986): the export moved to contract 2026-12-17.2, Copy-ItemCatalogToUnity.ps1 copies it into the Unity project, and the DoDA.Data loader (ItemCatalog, ItemCatalogLoader, ItemCatalogStore, 23 tests) keeps the last valid catalog. The EditMode run passed 164 of 164. Nothing is committed in Unity-DoDA or doda-core, and the Workbench editor page is not built.
- Ticket 24 accepted by the owner December 17, 2026 (GDD-987, GDD-988): doda-core commit 677560b and Unity-DoDA commit 4663cba, both local and not pushed when recorded. The Workbench editor page for items is deferred. Ticket 25 followed on the same day (GDD-993, GDD-994).
- Wall clearance evidence added December 17, 2026 (GDD-989): an owner screenshot of a standing aim-mode shot that clips a block, with measurements, in the Ticket 23 page. The fix stays deferred (GDD-974).
- Ticket 25 accepted by the owner December 17, 2026 (GDD-993, GDD-994): the inventory logic and tests are in Unity-DoDA commit 538dc73 and the records in docs commit 67633b4, both local and not pushed when recorded. 219 of 219 EditMode tests pass (GDD-992). Next in the approved order is Ticket 26, the temporary inventory screen.
- Ticket 26 item 1 done and the owner decisions recorded December 17, 2026 (GDD-995 to GDD-997): Tab opens the temporary inventory screen as the TAPLINE stand-in, UI Toolkit, click to select and move, R to rotate, capacity buttons, a colored placeholder fixture. Docs and Unity-DoDA were pushed through 65df2ca and 538dc73 (GDD-995). The build of the screen has not started.
- Ticket 26 screen built and checked by the owner December 17, 2026 (GDD-998 to GDD-1000): drag, a move onto the clicked cell, a rotation that shifts to a fit, a worn items table with wear and unequip, a warning before items are dropped, and capacity as base plus worn. The owner reported all tests successful. Not yet accepted; nothing is committed in Unity-DoDA.
- Ticket 26 accepted by the owner December 17, 2026 (GDD-1001, GDD-1002): the screen, the worn items loadout and the drag and move rules are in Unity-DoDA commit 10e937d, local and not pushed when recorded. Next in the approved order is Ticket 27, world pickup and drop with gear-driven capacity and the auto-drop option.
- Ticket 27 inspection and design recorded December 18, 2026 (GDD-1003 to GDD-1005): F is the temporary pickup, Drop selected drops a stack, and the auto-drop option is a setting that decides whether the player is asked first. The auto-drop meaning, the base capacity and the final item values stay open.
- Ticket 27 accepted by the owner December 18, 2026 (GDD-1006 to GDD-1008): world pickup and drop, the shared player inventory and the auto-drop setting are in Unity-DoDA commit d206309, local and not pushed when recorded. 241 of 241 EditMode tests pass. A fixture defect from Ticket 26 that stopped items from being worn was found in the check and fixed in 9d90fdc (GDD-1006). Next in the approved order is Ticket 28, player interaction.
- Ticket 28 inspection and design recorded December 18, 2026 (GDD-1009 to GDD-1011): H becomes the holster key, the Interact action already exists on F, and the half-reach animation start is a setting whose final trigger stays open. The build has not started.
- Ticket 28 accepted by the owner December 19, 2026 (GDD-1012, GDD-1013): player interaction with the half-reach placeholder animation, the H holster key and the interactable contract. EditMode tests 252 of 252. Unity-DoDA commit 9644260. The final animation trigger stays open (GDD-1011).
- Ticket 29 approved by the owner December 19, 2026 (GDD-1019); Ticket 30 stays proposed, with the shared-grid return idea recorded as open (GDD-1020).
- Ticket 29 accepted by the owner December 19, 2026 (GDD-1024, GDD-1025): item weight in kilograms through the Workbench, the export and Unity, two placeholder ROSE items linked to evidence types by a new items.csv column, dropped item mass from weight, and a carried-weight label with no limit. EditMode tests 254 of 254. doda-core commit 55c67a8, Unity-DoDA commit d82eb69 and docs commit ab71189, all local and not pushed when recorded. Ticket 30 is proposed and not yet approved.
- Ticket 30 approved by the owner December 19, 2026 (GDD-1026), scope locked as the page reads: take a ROSE with F into the player inventory, one interaction volume per ROSE, a dual panel with the grid of that space, a return record of right, wrong space or dropped, and the owner manual check. The carousel, TOST, penalties and final art stay out. The shared grid idea (GDD-1020) and the wrong space, order and space authoring questions stay open. Next: item 1, the read-only inspection.
- Ticket 30 scope changed by the owner December 19, 2026 (GDD-1030): one return grid per vase with a footprint for each of its ROSEs, a ROSE counts as returned only at its own footprint position and rotation, and the check is not player facing until the debrief. The shared grid idea (GDD-1020) is resolved in this form; where the footprint positions are authored and what the world shows after a ROSE is placed stay open.
- Tickets 29 and 30 proposed December 19, 2026 (GDD-1014 to GDD-1018), scope not approved: 29 item weight and ROSE items, 30 vase take and return in the TestRoom with a dual inventory panel in place of the carousel. The Ticket 28 push to origin/main is recorded in GDD-1014.
- Ticket 28 amended by the owner December 19, 2026 (GDD-1034): one animation per F press, and with the hand occupied a four-step sequence (lower, rise empty and interact, lower, rise holding the first item) with fire blocked while it plays. Unity-DoDA commit 74b573f.
- Ticket 30 built and accepted by the owner December 19, 2026 (GDD-1035, GDD-1036): Unity-DoDA commit 253edd7, pushed to origin/main.
- Ticket 31 proposed December 19, 2026 (GDD-1037, GDD-1038), scope not approved: a behavior-preserving clean-up and documentation pass over the Unity C# code (71 files), script reference pages and GDD updates.
- Ticket 31 approved by the owner December 19, 2026 (GDD-1039), scope locked as the page reads: a behavior-preserving clean-up and documentation pass over the Unity C# code, starting with the documentation standard page.
- Ticket 31 passes done December 19 to 21, 2026 (GDD-1040 to GDD-1051): the documentation standard page (GDD-1040), XML documentation comment passes over the Data (GDD-1041, GDD-1042), Gameplay (GDD-1043), FoimsX (GDD-1044, GDD-1045) and TestRoom assemblies (GDD-1046, GDD-1050), the shared helpers FoimsXTicketBuild, TestRoomUi and TestCells (GDD-1044, GDD-1046, GDD-1048), 45 test method renames (GDD-1049) and the Script Reference pages (GDD-1051). EditMode suite 281 of 281 (Data 85, Gameplay 196). All Unity commits are local; nothing is pushed.
- Ticket 31 item 8 done December 21, 2026 (GDD-1052): these plan entries and a record that corrects the reported_at, affected_path, evidence_reference, limitations and follow_up of GDD-1032 and GDD-1033. The same Ticket 26 values stand on GDD-1003 to GDD-1031 and are left for an owner decision. The owner acceptance of Ticket 31 is not recorded yet.
- Register metadata corrected December 21, 2026 (GDD-1053), approved by the owner: the Ticket 26 reported_at and affected_path values on GDD-1003 to GDD-1031 (29 rows) are replaced by the docs commit times and the Ticket pages those commits touched. GDD-1052 named GDD-1002 to GDD-1031; GDD-1001 and GDD-1002 are correct, so the range is one row narrower.
- Ticket 31 accepted by the owner December 21, 2026 (GDD-1054): items 1 to 8 done, EditMode suite 281 of 281 (Data 85, Gameplay 196), the standard page keeps the wording Subject_Condition_Result, and nothing is pushed.
- Unity working tree cleaned December 21, 2026 (GDD-1055): the uncommitted TestRoom scene changes (the InventoryScreen object, six large balls and four south walls) are committed as Unity-DoDA commit 2346bae, local; the Unity Cloud link and service settings that the Editor had written to the two ProjectSettings files were reverted because the owner does not use Unity Cloud. Nothing is pushed; local main is 14 commits ahead of origin/main.
- Workbench copied to E:\Dev\DoDA-Workbench-Source and the launcher rebuilt December 21, 2026 (GDD-1056): 1505 files copied with matching hashes, a new .venv with Pillow 12.3.0 (the GUI needs it), and DoDAWorkbenchLauncher.exe 0.1.3.0 starting the Workbench from the copy with the DoDA icon; the owner confirmed it opens. The copy is not a git repository.
- doda-core moved from E:\Dev to D:\doda-core December 21, 2026 (GDD-1057), approved by the owner: verified copy (15219 files, 685 hashes, HEAD 55c67a8), a verified git bundle on E:, then the E: folder deleted; the two commits 677560b and 55c67a8 are still not pushed, and 16 MAPS autosave files exist only on D:.
- Unity ProjectSettings scripting defines committed December 22, 2026 (GDD-1058): the Editor wrote the Standalone defines SENTIS_ANALYTICS_ENABLED;APP_UI_EDITOR_ONLY to ProjectSettings/ProjectSettings.asset, and they are committed as Unity-DoDA commit 029a58a, local; the Cloud-link fields did not change. Nothing is pushed; local main is 15 commits ahead of origin/main.
- Cloud-unlink question closed December 22, 2026 (GDD-1059): the owner is not signed in to Unity and neither ProjectSettings file changed in the Cloud-link fields after the Editor was reopened and closed, so unlinking was not needed; a whitespace-only change to Assets/InputSystem_Actions.inputactions was discarded.
- doda-core MAPS autosave files deleted December 22, 2026 (GDD-1060), approved by the owner: the 16 autosave and backup files for MAP01.wad and MAP05.wad are GZDoom and Ultimate Doom Builder artifacts that are no longer in use; copies are in E:\Dev\DoDA-Ops, and three verified full-history bundles (Unity-DoDA, DoDA-docs, doda-core) were made first. The two doda-core commits are still not pushed.
- Register audit corrections appended December 22, 2026 (GDD-1061 to GDD-1064), approved by the owner: 62 reported_at values in GDD-636 to GDD-697 restated as ISO 8601 with an assumed -05:00 offset; 8 empty reported_at rows recorded as unresolved; GDD-897, GDD-901 and GDD-914 recorded as column-shifted and not yet corrected; 52 unresolved affected_path values grouped, with six Unity paths checked against the working tree. The original rows are unchanged.
- Column-shift corrections appended December 22, 2026 (GDD-1065 to GDD-1067): GDD-897, GDD-901 and GDD-914 had two extra commas in evidence_reference, which shifted their later fields two columns right. The corrected restatements keep the original timestamps, status and sha256 values (not recomputed). The original rows are unchanged. This resolves the follow-up in GDD-1063.
- SerializeField fields without a Tooltip recorded December 22, 2026 (GDD-1068): 23 found in 74 scripts, 18 in DoDA scripts and 5 in the Unity TutorialInfo template. The owner expected 17, so 17 versus 18 is an open question. No Unity file was changed; adding Tooltips needs a separate approval.
- Workbench copy decision recorded December 22, 2026 (GDD-1069): E:\Dev\DoDA-Workbench-Source is identical to D:\doda-core\tools\doda_content_workbench (1298 files, .venv excluded, 0 differences), and the owner approved treating doda-core as the single source. The copy was not deleted or moved.
- Pushes recorded December 22, 2026 (GDD-1070), approved by the owner: Unity-DoDA main 253edd7..029a58a (15 commits), DoDA-docs main 08b8ec3..4e952b6 (21 commits) and doda-core feature/workbench-data-bridge d6e35ef..55c67a8 (2 commits), all ordinary pushes with no force. The doda-core validation report change is still uncommitted.
- Tooltips added December 22, 2026 (GDD-1071), approved by the owner: 18 DoDA SerializeField fields in 6 scripts, Unity-DoDA commit 0de7471 pushed to origin/main. A batch-mode compile showed 0 compiler errors. The texts come from field names and types and are open to rewording. The 5 ReadmeEditor.cs template fields were not changed.
- Workbench copy not archived, December 22, 2026 (GDD-1072): the launcher starts the Workbench from the .venv inside E:\Dev\DoDA-Workbench-Source, so that folder is the live runtime and stays in place. Its files are identical to doda-core (1298 files, .venv excluded). Repointing the launcher would need a new .venv and a rebuilt .exe and is left to the owner.
- MAPS files kept, December 22, 2026 (GDD-1073): by owner decision the 9 files in D:\doda-core\MAPS are not deleted and stay tracked while they remain on drive D. The earlier deletion plan (GDD-1060) was not carried out.
- Validation report regenerated, December 22, 2026 (GDD-1074): doda-core commit 9f11592 replaces the stale report with a current run from D:\doda-core (0 errors, 18 vase types, 111 vase rules, 69 enum catalog entries) and is pushed.
- Register audit, December 22, 2026 (GDD-1075 to GDD-1077): 73 reported_at values are not valid timestamps (8 blank, 62 without an offset, 3 column-shifted rows already restated). The Unity page labels in GDD-847 to GDD-850 are corrected in GDD-1075. GDD-1076 records that source\gdd\PlayerEquipment.md, cited by GDD-511 to GDD-518, never existed and is waiting for an owner answer. The audit summary is GDD-1077.
