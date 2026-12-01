<!-- doda-workbench-rag:v1 -->
# Content Workbench research notes

Checkpoint ID: 0d67a91e37ae4643bbbe8959a4c9d8a5

Working notes only. Not an approved design or findings export.

## Mission CSV review

- Coverage: 64 authored CSVs inventoried by filename; 2 reviewed by content.
- The mission table contains one inactive, player-only Tier 5 capstone draft with a blank map ID and Tier 6 named as its unlock target.
- The objectives table has a header and no rows. Objective linkage was not exercised; tier, territory, and map references were not validated.
- Workbench validation, Unity import, and runtime behavior were not tested.
- Ticket 10 candidate: distinguish draft retention from eligibility for runtime use. No schema or progression decision was approved.

## Next queued task

Compare existing mission validation with the relevant tier, territory, and map catalogs. Check only the relevant references and inactive-row rules.
Paired Markdown/CSV integration is deferred for the mission review; no export destination has been confirmed.

<!-- workbench-review:mission-reference-check-v1 -->
### Mission catalog reference check

- In the captured catalogs, TIER_5 and TIER_6 each matched once in mission_tiers.csv (tier_id); TERR_SRS_NUCLEAR_FACILITY matched once in territories.csv (territory_id).
- mission_tiers.csv SHA256: 0163DE752373E6C1883FFEB47134273DCFC9441CD00E94F8CB5974ECBE6FD6FB
- territories.csv SHA256: 43CB38CE560002C4FB9A3861C3ED4982AFE4DF69937149041ED75CCD7E7439D5
- These were targeted reference checks, not full catalog reviews. Matched-row activation was not checked. The map ID is blank and no objective rows exist.
- No validator execution, Unity import, or runtime progression was verified.

<!-- workbench-review:mission-validator-v1 -->
### Mission validator source review

- Source: tools/doda_content_workbench/doda_authored_mission_rules.py
- Working-copy SHA256: 0BBC94126D8DFF940F26C44334AFA71C9755CBA6A5D13E8028EA9DB4C563A633
- A blank capstone map produces a warning. Inactive missions are still represented in parsed data; unknown references can still produce errors.
- The final capstone chain mission alone must declare the unlock tier, which must sort after the mission tier. This is a data rule, not a runtime trigger.
- An active objective attached to an inactive mission is an error. A separate capstone check flags inactive missions and checks active, required objective coverage.
- Pending: confirm how capstone check results are used. No validator execution, Workbench UI behavior, Unity import, runtime eligibility, or progression verified.

<!-- workbench-review:capstone-readiness-v1 -->
### Capstone readiness versus catalog export

- Evidence: tools/doda_content_workbench/doda_authored_mission_rules.py, lines 65-83 and 214-236; working-copy SHA256 0BBC94126D8DFF940F26C44334AFA71C9755CBA6A5D13E8028EA9DB4C563A633.
- The validator returns capstoneStatus alongside parsed missions and objectives. Export gates on res.valid, not directly on capstoneStatus.configured. The payload declares runtimeImplemented: False.
- Expected helper result for the captured draft, conditional on parsing: configured=False; CAPSTONE_MISSIONS_INACTIVE, CAPSTONE_MAPS, CAPSTONE_REQUIRED_OBJECTIVES. CAPSTONE_TERRITORY is not expected because the field is populated; this helper does not check territory activation.
- Ticket 10 candidate: keep draft retention, authoring readiness, catalog export and runtime eligibility distinct. No design decision approved.
- Not verified: actual validation result, generated catalog, Workbench UI visibility, Unity import, runtime eligibility or unlock trigger.
- Source-review follow-up, if needed: trace how res.valid is computed and where capstoneStatus is consumed. Do not treat the readiness finding as a runtime test.

<!-- workbench-review:mission-export-consumers-v1 -->
### Mission export gate and source consumers

- Source trace at HEAD 11409f9815821851940ea36845e91e2b3a13343f. The mission validator matched its previously reviewed working-copy hash.
- doda_authored_mission_rules.py:11 imports doda_network_rules; doda_network_rules.py:146-154 defines Result.valid as not self.errors. Warnings and configured=False do not directly block the mission catalog exporter.
- Live doda_territory_rules.py:213-218 reads capstoneStatus and can extend missing_gate with its reasons. Lines 245-249 expose the status and missing configuration. Exact branch and final flag pending context.
- Live doda_content_gui.py:1771 and :1798 call mission export and validation. Call conditions, row visibility, Unity consumption, and runtime behavior have not been verified. Generated test snapshots were not used as live-source evidence.

<!-- workbench-review:mission-source-handoff-v1 -->
### Mission source review handoff

- Territory evidence: tools/doda_content_workbench/doda_territory_rules.py:190-252,588-597; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7.
- Territory validation calls authored mission validation with the shared result when either mission source file exists. It builds missionProgression only when that result is valid.
- The territory contract adds capstone missing-configuration reasons to finalGate.missingConfiguration, or adds CAPSTONE_MISSION_REFERENCE when status is absent. finalGate.configured requires the entire missing list to be empty; tier thresholds, settings, and progression references are separate inputs.
- The territory contract declares isCampaignEligibilityResult=False, unconfiguredPolicy=DO_NOT_PURCHASE_OR_AUTO_UNLOCK, and runtimeImplemented=False. These are authoring contract fields, not runtime verification.
- GUI evidence: tools/doda_content_workbench/doda_content_gui.py:1751-1809; working-copy SHA256 1826638F4EE262FBF4DEF302A398C00DB6E56ADD401805B3BF5AE641BB81AEC0. The shown export path calls mission export and aggregates its diagnostics; the validation branch directly calls mission validation.
- Review disposition: mission source trace complete for this pass. Draft retention, standalone catalog export, territory readiness, and campaign eligibility are distinct. No Ticket 10 design decision or ticket-order change is approved by this review.
- Still unverified: actual validation result, generated catalog contents, inactive-row visibility, Unity import, and runtime unlock trigger. No further mission capture is queued by this entry.
- Handoff: continue with the next authored CSV investigation. The JSON nextTask is the original seed; use this verified Markdown handoff for mission review status. Paired formal exports remain deferred.

<!-- workbench-review:tier-5-6-targeted-v1 -->
### Tier 5 and Tier 6 targeted catalog review

- Evidence: data_authoring/source/mission_tiers.csv; SHA256 0163DE752373E6C1883FFEB47134273DCFC9441CD00E94F8CB5974ECBE6FD6FB. Two of six rows reviewed. Both rows cite User decisions 2026-10-08 (mission tiers).
- TIER_5: inactive; lifetime admissible Evidence threshold 10000000; sort order 50; authored_content=false. Description identifies it as a generated mission tier.
- TIER_6: inactive; lifetime admissible Evidence threshold 100000000; sort order 60; authored_content=true. Description specifies automatic unlock when every requirement is met, including completion of the protected Tier 5 capstone after department eligibility checks.
- The captured sort orders satisfy the reviewed unlock ordering rule for this pair. The territory final gate would report TIER_5_ACTIVE_WITH_THRESHOLD and TIER_6_ACTIVE_WITH_THRESHOLD if built from these rows: both thresholds are populated, but both rows are inactive.
- The Tier 6 description records progression intent, not runtime enforcement. It does not show that completing the sole authored row is sufficient. Actual validation, complete requirement references, and runtime behavior remain unverified.
- Coverage: targeted review only; no full-file credit. Formal exports remain deferred.

<!-- workbench-review:tier-6-requirements-v1 -->
### Tier 6 authored requirements

- Evidence: data_authoring/source/mission_tier_requirements.csv; SHA256 089028C084CB602B800DA9EF3479B070AC40C8F203200143AF0030FE5C9F1E31. Both data rows reviewed.
- REQUIREMENTS_FILE was resolved from tools/doda_content_workbench/doda_progression_identity_rules.py; working-copy SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64.
- REQ_TIER6_NECRONOMICON_COLLECTED references PLOT_NECRONOMICON_COLLECTED, sort order 10. REQ_TIER6_NECRONOMICON_PROCESSED references PLOT_NECRONOMICON_PROCESSED, sort order 20.
- Both rows are inactive drafts with blank upgrade_id and plot_item_id and cite User decision 2026-10-08 (PLOT-01). Neither would enter the active Tier 6 requirement list in doda_territory_rules.py:206-227. Capstone readiness is handled separately.
- Not verified: milestone reference resolution, activation conditions, runtime sequence, or campaign eligibility. Sort order does not establish execution order.
- Next bounded check: identify the milestone catalog from the progression identity validator, then resolve the two milestone IDs and inspect their activation flags. Reconcile JSON coverage separately; formal exports remain deferred.

<!-- workbench-review:tier-6-milestone-references-v1 -->
### Tier 6 milestone reference check

- Evidence: data_authoring/source/plot_milestones.csv; SHA256 8E3801E41E12DB5CA2630BED8A45DBE3351ACBCA5636E8DE3F06B46F5729DB94. The verified progression validator identifies it as MILESTONES_FILE.
- PLOT_NECRONOMICON_COLLECTED and PLOT_NECRONOMICON_PROCESSED each matched exactly one milestone_id row, and both rows had active=false.
- The referencing Tier 6 requirement rows are also inactive. This is a reference and activation check, not a validation run or a test of completion order, activation behavior, or campaign eligibility.
- Coverage: milestone IDs and activation checked for both catalog rows; no full-file credit. The full two-row requirements review is recorded separately; JSON coverage reconciliation is pending.
- Next: reconcile JSON coverage and the queued task before continuing the CSV investigation. Formal exports remain deferred.

<!-- workbench-review:mission-tiers-full-v1 -->
### Mission tier catalog: full review

- Evidence: data_authoring/source/mission_tiers.csv; SHA256 0163DE752373E6C1883FFEB47134273DCFC9441CD00E94F8CB5974ECBE6FD6FB. All six rows reviewed across two captures at the same hash.
- TIER_1 through TIER_6 are inactive. Lifetime admissible Evidence thresholds in order: 1000, 10000, 100000, 1000000, 10000000, 100000000. Sort orders: 10, 20, 30, 40, 50, 60.
- Tiers 1-5 are described as generated (authored_content=false); Tier 6 is authored (authored_content=true). All six cite User decisions 2026-10-08 (mission tiers).
- Tier 1 describes a tutorial before the first generated tier, from 900 starting Evidence. Tier 6 describes automatic unlock only after all requirements, including protected Tier 5 capstone completion after department eligibility checks.
- Catalog review only. No activation decision, validation result, Unity import, or runtime progression verified.
- Next: finish the plot milestone catalog review at its prior hash. Formal exports remain deferred.

<!-- workbench-review:plot-milestones-full-v1 -->
### Plot milestone catalog: full review

- Evidence: data_authoring/source/plot_milestones.csv; SHA256 8E3801E41E12DB5CA2630BED8A45DBE3351ACBCA5636E8DE3F06B46F5729DB94. Both data rows and all columns reviewed.
- PLOT_NECRONOMICON_COLLECTED: Necronomicon Collected; sort order 10; inactive. Description says the collection record is permanent even if the item is lost or consumed.
- PLOT_NECRONOMICON_PROCESSED: Necronomicon Forensically Processed; sort order 20; inactive. Description refers to forensic processing of the collected item.
- Both rows cite User decision 2026-10-08 (PLOT-01). Both inactive Tier 6 requirement rows point to milestones, not held-item IDs.
- The CSV has no prerequisite field. Descriptions and sort order do not verify processing order, milestone persistence, or runtime enforcement.
- Next: Inspect progression validator rules for active requirements referencing inactive milestones. Formal exports remain deferred.

<!-- workbench-review:tier-6-reference-validator-v1 -->
### Tier 6 requirement activation and reference readiness

- Evidence: tools/doda_content_workbench/doda_progression_identity_rules.py:129-149,163-180; working-copy SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64.
- Draft requirements still need a known tier and exactly one known reference. Inactive tier or target errors apply when the requirement is active. Duplicate logical requirements are also checked.
- Activating either captured Tier 6 requirement alone would produce inactive-tier and inactive-target errors, based on the captured flags. No flags were changed and the validator was not run.
- Reference readiness requires a valid result plus at least one active Tier 6 upgrade requirement and at least one active Tier 6 milestone or held-item requirement.
- Neither captured draft counts toward those categories. Expected missing codes: REQUIRED_UPGRADE_REFERENCES and REQUIRED_PLOT_MILESTONE_OR_ITEM_REFERENCES. This is not a campaign eligibility result.
- Next: Inspect upgrades.csv coverage and activation for the Tier 6 reference review. Formal exports remain deferred.

<!-- workbench-review:upgrades-full-v1 -->
### Upgrades catalog: full review

- Evidence: data_authoring/source/upgrades.csv; SHA256 57E851A6E930A7752AF6486164013798A6B9638AE1C7C515168D4FECEAE8DC89. Header: upgrade_id,display_name,track_id,source_reference,description,sort_order,active. Zero data rows.
- No upgrade definitions exist, so no Tier 6 requirement can reference an upgrade. REQUIRED_UPGRADE_REFERENCES remains expected in the final-gate missing list.
- The track_id reference rule could not be exercised with an empty file.
- Open design question: whether Tier 6 should require an upgrade, and which one. Not decided.
- Next: Capture department_tracks.csv, the catalog referenced by upgrade track_id. Formal exports remain deferred.

<!-- workbench-review:department-tracks-full-v1 -->
### Department tracks catalog: full review

- Evidence: data_authoring/source/department_tracks.csv; SHA256 19D3E67C58C6A7CCF21EB77DB057333BB380D9C260779636580F8BF06C5B0E73. Header: track_id,display_name,description,sort_order,active. Six data rows, all reviewed.
- Tracks (sort order): EVIDENCE_HANDLING 1, FIELD_OPERATIONS 2, INTELLIGENCE 3, PUBLIC_COMMUNICATION 4, INTERNAL_AFFAIRS 5, TECHNICAL_INFRASTRUCTURE 6. All six have raw active value TRUE.
- Correction: the capture script reported 0 active rows because its comparison was case-sensitive against lowercase true. The raw values are uppercase TRUE, so that count is a script artifact. The same flaw affected the upgrades.csv active count, which had no rows.
- Not verified: whether the progression validator treats TRUE the same as true. Future captures must compare active values case-insensitively and report raw values.
- Next: Inspect boolean and external-lookup parsing in doda_network_rules.py for case handling of active values. Formal exports remain deferred.

<!-- workbench-review:bool-parsing-v1 -->
### Boolean parsing in doda_network_rules.py

- Evidence: tools/doda_content_workbench/doda_network_rules.py:168-193; working-copy SHA256 9966DCB19FC9093DB1F6E2CC09648D70EC5C084A1A8FEA8E05D57F0956BDD19A.
- _bool lowercases and strips input; accepts true/1/yes and false/0/no; any other value adds an error. TRUE parses as true.
- The row reader strips cell whitespace, skips fully blank rows, and reads UTF-8 with BOM handling.
- Not verified: how _external in the progression validator reads active. It did not match the excerpt. The mission validator uses its own lowercasing _flag helper.
- Next: Locate the _external definition in doda_progression_identity_rules.py and read how it parses active. Formal exports remain deferred.

<!-- workbench-review:external-lookup-v1 -->
### External lookup and upgrade track rules

- Evidence: tools/doda_content_workbench/doda_progression_identity_rules.py:58-100; working-copy SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64.
- _external parses each active value with net._bool, which is case-insensitive. By source, the six TRUE rows in department_tracks.csv read as active. No validation run confirmed this.
- Definitions require a nonblank unique key, a display_name, and a nonnegative integer sort_order. A nonblank upgrade track_id must exist in the tracks catalog, and an active upgrade may not use an inactive track. A blank track_id is allowed.
- With six active tracks and zero upgrade rows, the upgrade track rules are not exercised. Whether upgrades must carry a track is an open design question.
- Next: Capture plot_items.csv, the third reference catalog named by the progression validator. Formal exports remain deferred.

<!-- workbench-review:plot-items-partial-v1 -->
### Plot items catalog: partial capture

- Evidence: data_authoring/source/plot_items.csv; SHA256 D425E753F2E6EE99EA0AA8E2DE7C27B10C41EF83B49D01E28EE718BBBAD9B5F5; 289 bytes; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: plot_item_id,display_name,source_reference,description,sort_order,active. One data row: PLOT_ITEM_NECRONOMICON (Necronomicon), source reference "User decision 2026-10-08 (PLOT-01)", active raw value false.
- The visible description says the item is not a gate requirement because collection and processing are milestones, so losing or consuming it cannot lock a tier. The capture truncated the description at 200 characters; the remainder is not captured.
- Path ambiguity: git tracks eight plot_items.csv files. data_authoring/source/plot_items.csv is the live authored file; seven others are tool backup snapshots under tools/doda_content_workbench/backups and receive no review credit.
- Not verified: that the progression validator loads plot_items.csv as a reference catalog; no tier requirement use of this item was found.
- Coverage unchanged at 7 of 64. plot_items.csv is not credited as fully reviewed until the full row is captured.
- Next: Capture the full untruncated plot_items.csv data row and confirm how the progression validator loads it. Formal exports remain deferred.

<!-- workbench-review:plot-items-full-v1 -->
### Plot items catalog: full review

- Evidence: data_authoring/source/plot_items.csv; SHA256 D425E753F2E6EE99EA0AA8E2DE7C27B10C41EF83B49D01E28EE718BBBAD9B5F5; one data row; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Row: PLOT_ITEM_NECRONOMICON (Necronomicon), sort_order 10, active false, source reference "User decision 2026-10-08 (PLOT-01)".
- Full description (133 characters): the book itself; not a gate requirement; collection and processing are milestones so losing or consuming the item cannot lock Tier 6. This is a documented user decision, not Unity documentation.
- Validator evidence (doda_progression_identity_rules.py, SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64): ITEMS_FILE is plot_items.csv (line 17), loaded via _definitions with the item columns (lines 23, 114-115); plot_item_id maps to requirement type PLOT_ITEM_HELD (lines 28-32, 119).
- Readiness rule (lines 164-169): active final requirements need at least one UPGRADE_ACQUIRED and at least one MILESTONE_COMPLETED or PLOT_ITEM_HELD; flags are REQUIRED_UPGRADE_REFERENCES and REQUIRED_PLOT_MILESTONE_OR_ITEM_REFERENCES. With zero upgrade rows, the upgrade rule cannot currently be satisfied.
- Not verified: how requirement rows that reference inactive items are handled (loop at lines 122-163 not captured). No validation run.
- Coverage: plot_items.csv credited as fully reviewed; 8 of 64. Seven other plot_items.csv paths are backup snapshots and receive no credit.
- Next: Read the requirement-row loop in doda_progression_identity_rules.py lines 120-175 for inactive reference handling and active_final. Formal exports remain deferred.

<!-- workbench-review:requirement-loop-v1 -->
### Requirement-row rules in the progression validator

- Evidence: tools/doda_content_workbench/doda_progression_identity_rules.py:120-169 (228 lines); working-copy SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Per requirement row: requirement_id must be nonblank and unique; unknown tier_id is an error; an active requirement on an inactive tier is an error; exactly one of upgrade_id, milestone_id or plot_item_id must be set (otherwise error and the row is skipped); an unknown target is an error; an active requirement on an inactive target is an error; a duplicate (tier, reference type, target) is an error regardless of active; sort_order must be a nonnegative integer.
- Inactive-reference errors apply only to active requirement rows. An inactive row may reference an inactive tier or target, but the target must exist.
- active_final means active requirements whose tierId equals the hardcoded string TIER_6. Missing flags REQUIRED_UPGRADE_REFERENCES (no active UPGRADE_ACQUIRED) and REQUIRED_PLOT_MILESTONE_OR_ITEM_REFERENCES (no active MILESTONE_COMPLETED or PLOT_ITEM_HELD) are computed at lines 163-169.
- Not verified: how the missing flags are returned or reported (lines 170-228 not yet read), and whether they are errors, warnings or data only.
- Coverage unchanged at 8 of 64; this is a source read, not a new file review.
- Next: Read doda_progression_identity_rules.py lines 170-228 to see how the missing readiness flags are returned or reported. Formal exports remain deferred.

<!-- workbench-review:readiness-reporting-v1 -->
### Final gate readiness reporting

- Evidence: tools/doda_content_workbench/doda_progression_identity_rules.py:170-228; working-copy SHA256 D450A9F5D6B5048CA29AAF8C9F47B1221E37E2F975651EBCC52AFD33D9089C64; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation or export run.
- The missing readiness flags are data only. finalGateReferenceStatus holds configured (res.valid and no missing flags), missingConfiguration, and isCampaignEligibilityResult false (lines 177-181).
- PASS or FAIL depends only on res.valid (lines 215-223); the missing flags cannot change it. An unresolved Tier 6 gate is visible in exported status, not as a failure.
- export returns no output when validation fails; otherwise it writes generated/data/progression_identity_catalog.json with runtimeImplemented false and the open items (lines 185-200). Neither validate nor export was run.
- By source, with upgrades.csv empty, no upgrade requirement can resolve, so REQUIRED_UPGRADE_REFERENCES must be among the missing flags.
- Tier 6 reference thread closed for source reading. Open design questions: whether Tier 6 requires an upgrade and which one; the capstone mission map and objectives.
- Coverage unchanged at 8 of 64; this is a source read, not a new file review.
- Next: List unreviewed CSV names and sizes in data_authoring/source for next-file selection. Formal exports remain deferred.

<!-- workbench-review:unreviewed-listing-v1 -->
### Unreviewed CSV listing and next-file selection

- Evidence: read-only listing of tracked CSVs directly in data_authoring/source; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- The folder holds 64 tracked CSVs, matching the inventoried total; 56 are unreviewed (64 minus 8 reviewed). No inventoried CSVs lie outside this folder.
- Row counts in the listing are physical lines minus the header and are approximate; rows with embedded line breaks would inflate them.
- Selection rationale: territories.csv (1224 bytes, about 4 rows) is next because the capstone draft targets TERR_SRS_NUCLEAR_FACILITY and the earlier check found the ID once without checking whether the row is active. maps.csv and map_formats.csv follow because the capstone map is blank. This ordering is a working choice, not a design decision.
- Coverage unchanged at 8 of 64.
- Next: Capture territories.csv in full, including raw active values and the TERR_SRS_NUCLEAR_FACILITY row. Formal exports remain deferred.

<!-- workbench-review:territories-full-v1 -->
### Territories catalog: full review

- Evidence: data_authoring/source/territories.csv; SHA256 43CB38CE560002C4FB9A3861C3ED4982AFE4DF69937149041ED75CCD7E7439D5; 1224 bytes; 4 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: territory_id,display_name,locality,region,kind,hq_name,agents_allowed,population,source_reference,description,sort_order,active.
- Rows (all active raw value false): TERR_EBON_FALLS (STARTING, GT_UPSTATE_NEW_YORK, TERR-22, sort 10); TERR_ROSEWELL (PLOT, GT_NEW_MEXICO, TERR-23, sort 20); TERR_UNKNOWN_KADDATH (PLAYER_ONLY, GT_THE_DREAMLANDS, agents_allowed false, TERR-23, sort 30); TERR_SRS_NUCLEAR_FACILITY (PLOT, GT_SOUTH_CAROLINA, agents_allowed true, CAP-02, sort 40). Population is blank in all four.
- Capstone territory: TERR_SRS_NUCLEAR_FACILITY is inactive. Its description says the deployment qualification is undecided and the site name is fictional. By the validator rule recorded earlier, the inactive capstone mission avoids the active-territory check; activating it would need an active territory and a map. Source reading only; no validation run.
- Open questions: the capstone mission is player-only while its territory allows agents (different fields; not recorded as a conflict); the deployment qualification is undecided.
- Not verified: whether region values such as GT_SOUTH_CAROLINA must resolve in greater_territories.csv, and whether any validator enforces it.
- Coverage: territories.csv credited as fully reviewed; 9 of 64.
- Next: Capture maps.csv in full, including raw active values and any rows relevant to the Tier 5 capstone map. Formal exports remain deferred.

<!-- workbench-review:maps-full-v1 -->
### Maps catalog: full review

- Evidence: data_authoring/source/maps.csv; SHA256 6A09513784E25701C6698F4A5CE2F4EB2AD31C499B5080EAE807472D9CCEFFB4; 670 bytes; 4 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: map_id,format_id,display_name,has_objective,agent_deployable,source_reference,description,sort_order,active.
- Rows (all active raw value false; source reference User decision 2026-10-08 (TERR-03)): MAP01 FMT_BRIEFING_ROOM (objective true, sort 10); MAP02 FMT_COMPUTER_LAB (objective true, sort 20); MAP03 FMT_STEALTH (objective true, sort 30); MAP04 FMT_ASSAULT (objective false, sort 40; description says it has no objective yet so the level cannot end). All four have agent_deployable true; the MAP01-MAP03 descriptions say to change agent_deployable if the map is player-only.
- No row mentions the capstone territory, the Serena River site or the capstone mission, and the file has no territory or mission column. No map is designed for the capstone; the capstone mission map remains blank.
- Not verified: whether the FMT_ format IDs resolve in map_formats.csv or whether any validator requires it; any rule governing agent_deployable for a player-only mission. No validation run.
- Coverage: maps.csv credited as fully reviewed; 10 of 64.
- Next: Capture map_formats.csv in full, including raw active values and whether the four FMT_ IDs used by maps.csv exist. Formal exports remain deferred.

<!-- workbench-review:map-formats-full-v1 -->
### Map formats catalog: full review

- Evidence: data_authoring/source/map_formats.csv; SHA256 1D5A5F1A59114F759A573924BE80EC1A3D330A5594D51A50072EDCB53A0CABAB; 835 bytes; 6 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: format_id,display_name,role,source_reference,description,sort_order,active.
- Rows (all active raw value false): FMT_BRIEFING_ROOM, FMT_COMPUTER_LAB, FMT_STEALTH, FMT_ASSAULT (role MISSION, TERR-03, sort 10-40; the first three have one objective each, FMT_ASSAULT needs an objective to end the level); FMT_OUTDOOR_HUB (role HUB, TERR-04, sort 50, planned outdoor level with exits to other maps); FMT_PRIVATE_JET (role TRANSIT, TERR-15, sort 60, planned static FBI jet map with a moving skybox, plot device).
- Each of the four format IDs used by maps.csv exists exactly once in format_id as an exact match; all four targets are inactive, consistent with all maps being inactive.
- No format exists for the capstone Serena River site; whether one is needed is a design question.
- Not verified: whether any validator treats an inactive format as an error for an active map; the map validator source has not been read. No validation run.
- Coverage: map_formats.csv credited as fully reviewed; 11 of 64.
- Next: Search tracked validator sources outside backups for rules referencing map_formats.csv or format_id and report matching lines with context. Formal exports remain deferred.

<!-- workbench-review:map-format-rules-v1 -->
### Map and format validator rules (partial)

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), lines 31-44 and 501-542; tools/doda_content_workbench/doda_page_registry.py lines 466-483 (SHA256 ECA8FB81567524B36756E01A87307FD4DB1EE853274BD027B6428F7C564E4DE5); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Search covered 187 tracked .py files outside backups. Source reading only; no validation run.
- Files and columns: FORMATS_FILE is map_formats.csv and MAPS_FILE is maps.csv; FORMAT_COLUMNS and MAP_COLUMNS match the CSV headers captured earlier.
- Format rules seen: blank or duplicate format_id is an error; display_name is checked (lines 501-510).
- Map rules seen: unknown format_id is an error; an active map that uses an inactive format is an error; has_objective, agent_deployable and active are parsed with the case-insensitive net._bool (lines 535-542). With all maps and formats inactive, the active-map rule is not triggered today; activating a map would need its format active first, by source.
- Editor: maps.format_id is a reference field to map_formats; format role is a choice field from territory_rules.FORMAT_ROLES (doda_page_registry.py lines 472, 481). The allowed role values were not captured.
- Not captured: lines 510-531 and 543 onward of doda_territory_rules.py (any rules on role, agent_deployable, has_objective); the 7 matching lines in tests/test_territory_rules.py were not shown; only .py files were searched, not C# sources, JSON schemas or docs.
- Coverage unchanged at 11 of 64; this is a source read, not a new file review.
- Next: Read FORMAT_ROLES and doda_territory_rules.py lines 501-580 for remaining map and format rules including role, agent_deployable and has_objective. Formal exports remain deferred.

<!-- workbench-review:map-format-rules-full-v1 -->
### Map and format validator rules (complete for lines 501-580)

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), lines 46-48 and 501-563; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Format rules: FORMAT_ROLES is MISSION, HUB, TRANSIT; role is uppercased and any other value is an error. Blank or duplicate format_id, missing display_name, invalid sort_order and invalid active are errors. All six captured formats fit (four MISSION, one HUB, one TRANSIT).
- Map rules: unknown format_id is an error; an active map on an inactive format is an error; a map on a MISSION format with has_objective false produces a warning only (the level cannot end), which MAP04 would trigger; a map on a HUB or TRANSIT format that is agent_deployable is an error. All four existing maps use MISSION formats, so the deployability error is not triggered.
- No rule seen forces a MISSION map to be deployable or non-deployable; player-only is expressed by agent_deployable false. The capstone map choice remains a design question.
- Territory kinds: STARTING, PLOT, PLAYER_ONLY (lines 46-47); STARTING unlocks AT_START, PLOT and PLAYER_ONLY unlock by PLOT_EVENT. The capstone territory kind is PLOT.
- validate_territory passes the greater-territory IDs into the territories check (line 560), suggesting region is checked against greater_territories.csv; the _validate_territories body has not been read, so this is unconfirmed.
- Coverage unchanged at 11 of 64; this is a source read, not a new file review.
- Next: Read _validate_territories in doda_territory_rules.py for region, kind, agents_allowed and active rules. Formal exports remain deferred.

<!-- workbench-review:territories-rules-v1 -->
### Territory validator rules

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), _validate_territories lines 389-430; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Kind and agents: a PLAYER_ONLY territory must set agents_allowed false; STARTING and PLOT territories must set it true. All four captured territory rows comply.
- HQ name: a STARTING territory needs hq_name (error); a PLOT territory without one warns; an hq_name not following "<locality> DoDA Office" warns (PLAYER_ONLY exempt). The captured rows with a locality follow the pattern.
- Region: a nonblank region must be a known greater_territory_id (error) when the greater-territory IDs loaded; a blank region warns.
- Exactly one territory must have kind STARTING (error otherwise); the count ignores active, so the inactive Ebon Falls row satisfies it.
- The active flag is only parsed in this function; no activation dependency rule is attached to territories here. Population goes through _opt_int with argument 1; that helper has not been read.
- Resolved: the capstone territory must allow agents because its kind is PLOT; the player-only mission flag is separate, so this is not a validator conflict. Making the site player-only would require kind PLAYER_ONLY with agents_allowed false (design decision, undecided).
- Not verified: whether the region IDs GT_UPSTATE_NEW_YORK, GT_NEW_MEXICO, GT_THE_DREAMLANDS and GT_SOUTH_CAROLINA exist in greater_territories.csv.
- Coverage unchanged at 11 of 64; this is a source read, not a new file review.
- Next: Capture greater_territories.csv in full, including raw active values and whether GT_UPSTATE_NEW_YORK, GT_NEW_MEXICO, GT_THE_DREAMLANDS and GT_SOUTH_CAROLINA exist. Formal exports remain deferred.

<!-- workbench-review:greater-territories-full-v1 -->
### Greater territories catalog: full review

- Evidence: data_authoring/source/greater_territories.csv; SHA256 649B649FB5384D4C9F7FCA980E81023B05B7F64363033D853BA008D58558E473; 1214 bytes; 6 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header: greater_territory_id,display_name,source_reference,description,sort_order,active.
- Rows (all active raw value false; source reference User decision 2026-10-08 (TERR-34)): GT_UPSTATE_NEW_YORK (sort 10, contains Ebon Falls); GT_NEW_YORK_CITY (20, planned, contains Manhattan); GT_NEW_MEXICO (30, contains Roswell); GT_SOUTH_CAROLINA (40, contains the Serena River Site); GT_MARYLAND (50, planned, will contain Washington D.C. and Baltimore as separate operational territories); GT_THE_DREAMLANDS (60, contains Unknown Kaddath).
- Each row is described in source text as a biome-like grouping label read by the mission-area map generator; whether that generator exists or reads these labels was not checked.
- The four region IDs used by territories.csv (GT_UPSTATE_NEW_YORK, GT_NEW_MEXICO, GT_THE_DREAMLANDS, GT_SOUTH_CAROLINA) each exist exactly once as exact matches; all four targets are inactive. This resolves the earlier open region-reference question for these rows.
- No rule seen blocks an active territory from using an inactive region; _validate_territories only checks that the region exists. The _validate_greater_territories source has not been read. No validation run.
- Coverage: greater_territories.csv credited as fully reviewed; 12 of 64.
- Next: Read _validate_greater_territories in doda_territory_rules.py for id, active, sort_order and cross-file rules. Formal exports remain deferred.

<!-- workbench-review:greater-territories-rules-v1 -->
### Greater territory validator rules

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), _validate_greater_territories lines 300-324; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- If greater_territories.csv is missing, the function returns an empty list and None with no message; _validate_territories then skips every region check silently. The file exists in the reviewed source.
- A blank or duplicate greater_territory_id is an error (case-sensitive) and the row is skipped. display_name is required; a duplicate display_name is an error compared with casefold().
- sort_order is parsed by net._int and active by net._bool; no dependency rule uses active.
- The returned known-ID set contains every row with a nonblank, non-duplicate ID regardless of active, so a territory whose region is inactive raises no error from this function or from the region check in _validate_territories. All six reviewed greater territories are inactive, so this is the current data state.
- The six reviewed rows have unique IDs and display names and sort orders 10-60, so they would satisfy these rules by source reading. net._int minimum and parse behavior not read.
- Open: whether validate_territory or a cross-file check restricts an active territory or map from using an inactive greater territory.
- Coverage unchanged at 12 of 64; this is a source read, not a new file review.
- Next: Read validate_territory in doda_territory_rules.py for cross-file rules, greater_ids flow and map-territory references. Formal exports remain deferred.

<!-- workbench-review:validate-territory-flow-v1 -->
### validate_territory orchestration

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), validate_territory lines 555-597; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Order: formats, greater territories, greater-territory tags (receives greater_ids), territories (receives greater_ids), settings, mission tiers, maps.
- _validate_maps receives only formats and the result object; validate_territory passes it no territory or greater-territory IDs. Any map-to-territory reference check would have to be inside _validate_maps (not yet read).
- No cross-file rule in validate_territory forbids an active territory from using an inactive greater territory. Remaining unread places for such a rule: _validate_greater_territory_tags and _validate_maps.
- greaterTerritories output is emitted only when greater_ids is not None; each item gets a sorted tags list, and tag catalog and links are added only when tag items loaded.
- Progression identities are validated when any of the upgrade, milestone, item or requirement files exists or when tools/doda_content_workbench exists; in this checkout the directory exists, so this is effectively unconditional.
- Authored missions validate when the missions or objectives file exists; congressional support validates when its inputs or levels file exists.
- missionProgression is built only when res.valid is true; the definition of valid (whether warnings block it) was not read.
- Coverage unchanged at 12 of 64; this is a source read, not a new file review.
- Next: Read _validate_maps in doda_territory_rules.py for territory, region and format references and active rules. Formal exports remain deferred.

<!-- workbench-review:validate-maps-rules-v1 -->
### Map validator rules

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), _validate_maps lines 522-552; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- The map record carries mapId, formatId, displayName, hasObjective, agentDeployable, sourceReference, description, sortOrder and active. No territory, region or greater-territory field is read or emitted, so this validator checks no map-to-territory or map-to-region reference.
- A blank or duplicate map_id is an error (case-sensitive) and the row is skipped; display_name is required; there is no duplicate display_name check for maps.
- format_id must match a known format exactly (case-sensitive) or it is an error; an active map using an inactive format is an error.
- A MISSION-role map with has_objective false warns that its level cannot end; any non-MISSION map with agent_deployable true is an error. No rule requires or forbids deployability for a MISSION map (capstone map choice stays open).
- sort_order is parsed by net._int and the three flags by net._bool. Behavior of net.read_table for a missing maps file or missing columns was not read.
- No rule about inactive greater territories exists in _validate_maps; the only unread place left is _validate_greater_territory_tags.
- Coverage unchanged at 12 of 64; this is a source read, not a new file review.
- Next: Read _validate_greater_territory_tags in doda_territory_rules.py for tag, link, greater_ids and active rules. Formal exports remain deferred.

<!-- workbench-review:greater-territory-tags-rules-v1 -->
### Greater territory tag validator rules

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), _validate_greater_territory_tags lines 327-386; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- If the tags file is missing the function returns None and an empty list with no message, and the tag-links file is not read, so all link rules are skipped. A missing links file alone is allowed and treated as no links.
- Tags: blank or duplicate tag_id is an error (row skipped); tag_id must match lowercase letter start then lowercase letters, digits and underscores; category is uppercased and must be in TAG_CATEGORIES (values not yet seen); display_name required, duplicate display_name is an error (casefold); sort_order and active are parsed only.
- Links: blank or duplicate link_id is an error (row skipped); greater_territory_id must be a known greater_territory_id (only checked when the known set loaded); tag_id must be a known tag_id; a repeated greater-territory and tag pair is an error.
- Each known greater territory with no links gets a warning "has no tags yet"; the check ignores active.
- No rule in this chain checks active across files: _validate_greater_territories, the tag validator, _validate_territories and _validate_maps place no restriction on active territories, links or maps using inactive greater territories or tags (beyond the active-map inactive-format error). Closes the inactive-region question for this module; progression-identity, authored-mission and congressional-support validators and build_mission_progression remain unread.
- Constants (file names, column lists, TAG_CATEGORIES, KINDS, KIND_UNLOCK) not yet read; tag CSV file names are not asserted here.
- Coverage unchanged at 12 of 64; this is a source read, not a new file review.
- Next: Read the module constants in doda_territory_rules.py (file names, column lists, KINDS, TAG_CATEGORIES, KIND_UNLOCK) before capturing the tag CSVs. Formal exports remain deferred.

<!-- workbench-review:territory-module-constants-v1 -->
### Territory module constants

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), lines 1-140 of the 148-line header region (lines 141-148 not captured); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Source CSV names: territories.csv, greater_territories.csv, greater_territory_tags.csv, greater_territory_tag_links.csv, territory_settings.csv, mission_tiers.csv, map_formats.csv, maps.csv.
- Tag columns: tag_id, category, display_name, source_reference, description, sort_order, active. Tag link columns: link_id, greater_territory_id, tag_id, source_reference, sort_order, active. TAG_CATEGORIES: TERRAIN, CLIMATE, SETTLEMENT, INSTITUTION, THEME.
- KINDS (STARTING, PLOT, PLAYER_ONLY), KIND_UNLOCK (AT_START, PLOT_EVENT, PLOT_EVENT) and FORMAT_ROLES (MISSION, HUB, TRANSIT) match the earlier validator readings.
- REQUIRED_SETTINGS is built at line 72 from the four original setting units; the ten progression settings are added to SETTING_UNITS at line 85 afterward, so by source order they are known units but not required settings unless redefined later (rest of header unread).
- Constants state: final gate checks begin after TIER_5; capstone tier is TIER_5 with special separate price, no expiry, completion by authored objectives, unlocking TIER_6. To be compared with mission_tiers.csv.
- GENERATION_RULES: operational territories are placed randomly across greater territories; authored territories are excluded until unlocked; territory unlock mechanism is congressional support.
- Observation: module docstring cites design decisions TERR-01 to TERR-26 while greater_territories.csv rows cite TERR-34; may be a stale docstring, not confirmed.
- Coverage unchanged at 12 of 64; this is a source read, not a new file review.
- Next: Capture greater_territory_tags.csv in full, including raw active values, category values against TAG_CATEGORIES, and the tag_id pattern. Formal exports remain deferred.

<!-- workbench-review:greater-territory-tags-full-v1 -->
### Greater territory tags catalog: full review

- Evidence: data_authoring/source/greater_territory_tags.csv; SHA256 BFAE10EDF3B678A8300E0678D181000F0508608F2939F0F9AA327063FBA68C7F; 2466 bytes; 20 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header matches TAG_COLUMNS exactly: tag_id,category,display_name,source_reference,description,sort_order,active.
- All 20 rows have raw active value false. Categories: TERRAIN 4, CLIMATE 4, SETTLEMENT 4, INSTITUTION 3, THEME 5; all within TAG_CATEGORIES.
- Tag IDs (sort order 10-200, step 10): forest, desert, swamp, coastal, cold, arid, humid, temperate, urban, suburban, small_town, rural, industrial, military, government, gothic, cosmic, hazardous, surreal, otherworldly.
- All tag_ids pass the lowercase pattern; no duplicate tag_ids; no duplicate display_names (case-insensitive); no blank display_names. By source reading all rows satisfy the recorded tag rules; no validation run.
- Every row cites User decision 2026-10-08 (TERR-46) and is described as a draft tag whose generator mapping is not defined yet. How tags affect generation is an open design item.
- Coverage: greater_territory_tags.csv credited as fully reviewed; 13 of 64.
- Next: Capture greater_territory_tag_links.csv in full, including raw active values, duplicate pairs, and references to the six greater territory IDs and 20 tag IDs. Formal exports remain deferred.

<!-- workbench-review:greater-territory-tag-links-full-v1 -->
### Greater territory tag links: full review

- Evidence: data_authoring/source/greater_territory_tag_links.csv; SHA256 FDC35F6AB8543E24589BBED466CA3B2AAECF21DF0472100C6FDC3192ED3D35CF; 2695 bytes; 27 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header matches TAG_LINK_COLUMNS exactly: link_id,greater_territory_id,tag_id,source_reference,sort_order,active.
- All 27 rows have raw active value false; sort order 10-270 in steps of 10; every row cites User decision 2026-10-08 (TERR-46).
- Links per greater territory: GT_UPSTATE_NEW_YORK 5 (forest, cold, rural, small_town, gothic); GT_NEW_YORK_CITY 3 (urban, temperate, industrial); GT_NEW_MEXICO 5 (desert, arid, small_town, military, cosmic); GT_SOUTH_CAROLINA 6 (forest, swamp, humid, industrial, government, hazardous); GT_MARYLAND 5 (urban, suburban, coastal, temperate, government); GT_THE_DREAMLANDS 3 (otherworldly, surreal, cosmic).
- All greater_territory_ids and tag_ids resolve to the six reviewed greater territories and 20 reviewed tags; no blank or duplicate link_ids (exact or case-insensitive); no repeated pairs; all 20 tags are linked at least once.
- By source reading the file satisfies the recorded link rules and every greater territory has at least one link, so the no-tags-yet warning would not fire; no validation run.
- Whole greater-territory, tag and link chain is inactive and draft; no validator enforces activation order, so activation remains a separate design decision.
- Coverage: greater_territory_tag_links.csv credited as fully reviewed; 14 of 64.
- Next: List the unreviewed CSVs in data_authoring/source (name, bytes, data rows) so the next full capture can be chosen. Formal exports remain deferred.

<!-- workbench-review:unreviewed-csv-inventory-v1 -->
### Unreviewed CSV inventory

- Evidence: read-only listing of data_authoring/source; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. 64 CSVs in directory (matches inventory); 14 reviewed; 50 unreviewed; no reviewed file missing and no reviewed hash changed.
- Progression and territory-adjacent (8): territory_settings (14 rows), congressional_support_inputs (3), congressional_support_levels (5), metrics (5), metric_tiers (20), flavor_text (20), hostiles (4), weapons (3).
- Care and personal care (12): care_location_features (3), care_service_locations (8), care_services (8), personal_care_actions (4), personal_care_during_care (2), personal_care_features (5), personal_care_locations (8), personal_care_place_type_features (26), personal_care_place_types (20), personal_care_trainings (7), training_catalog (9), personnel_traits (3).
- Conditions, sobriety, recreation (7): condition_bands (35), condition_stats (10), effect_levels (49), recreation_activities (52), sobriety_settings (2), sobriety_shift_rules (3), sobriety_stages (4).
- Tasks, facilities, equipment (15): capabilities (6), capability_staffing_rules (4), facilities (6), facility_capabilities (2), facility_capability_staffing_overrides (3), qualification_catalog (4), task_prerequisites (3), task_staffing_rules (13), task_template_flows (44), task_templates (13), equipment_families (11), equipment_models (13), network_hardware_models (10), network_tiers (5), vehicle_types (2).
- Collection, evidence, resources (5): collection_device_types (1), collection_models (3), collection_receptacles (2), evidence_type_instances (12), resources (15).
- Other (3): book_titles (23), enum_catalog (27), time_settings (7).
- Chosen next: territory_settings.csv, because it holds the capstone price, final-gate thresholds and lead pricing settings and its row count (14) equals the four original plus ten progression setting units in the module constants (not yet compared).
- Coverage unchanged at 14 of 64; this is an inventory listing, not a file review.
- Next: Capture territory_settings.csv in full, including raw value, unit and active values, and compare setting_ids with SETTING_UNITS and REQUIRED_SETTINGS. Formal exports remain deferred.

<!-- workbench-review:territory-settings-full-v1 -->
### Territory settings catalog: full review

- Evidence: data_authoring/source/territory_settings.csv; SHA256 EE6CBC33490E93A5CD4E7E8C3B9151A5FC9096CC5A9FF8290985809105246C79; 2883 bytes; 14 data rows; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f.
- Header matches SETTING_COLUMNS exactly: setting_id,display_name,value,unit,source_reference,description,sort_order,active.
- The 14 setting_ids equal the 14 known units (four original plus ten progression); none missing, none extra; every unit matches the module constants; no blank or duplicate setting_ids; all four original required settings present.
- Values present (4 of 14): TEAM_SIZE_LIMIT 4 AGENTS; LEAD_BASE_COST 100 EVIDENCE_POINTS; LEAD_COST_GROWTH_PERCENT 10 PERCENT; STARTING_EVIDENCE 900 EVIDENCE_POINTS. Ten values are blank (undecided or unconfirmed): OPEN_MISSION_AREA_CAP, MISSION_PERSISTENCE_MINUTES, MAX_AGENT_SHARE_PER_HOUSING_PLACE, FINAL_GATE_CHECK_MINUTES, CAPSTONE_LEAD_COST, FINAL_MIN_AVAILABLE_FUNDING, FINAL_MIN_PREPAREDNESS, FINAL_MIN_OPERATIONAL_TERRITORIES, BUDGET_CYCLE_MINUTES, SUCCESS_RATE_WINDOW_CYCLES.
- Active raw values: true for LEAD_BASE_COST, LEAD_COST_GROWTH_PERCENT and STARTING_EVIDENCE (3); false for the other 11, including TEAM_SIZE_LIMIT, which has a value.
- The Tier 5 capstone price and all four final-gate settings are blank, inactive and marked undecided (MTIER-03 to MTIER-11). BUDGET_CYCLE_MINUTES notes a working idea of two weeks that is not confirmed.
- Source references: TERR-17, TERR-18, TERR-19 and TERR-26 (2026-10-08); MTIER-14 starting values for lead pricing (expected to be tuned); MTIER-03 to MTIER-11; PROG-01 for starting evidence; CONG-09 (2026-10-09) for budget settings. sort_order 10-140.
- Open: the four original required settings are present but three have blank values and all four are inactive; whether the validator accepts this depends on _validate_settings (not yet read). No validation run.
- Coverage: territory_settings.csv credited as fully reviewed; 15 of 64.
- Next: Read _validate_settings in doda_territory_rules.py for required settings, blank values, active, percent and unit rules. Formal exports remain deferred.

<!-- workbench-review:validate-settings-rules-v1 -->
### Territory settings validator rules

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), _validate_settings lines 433-464; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- A blank value is accepted for every setting, including the four required ones: it becomes no value and raises no error or warning. The ten blank values in territory_settings.csv are therefore valid for this function.
- A blank or duplicate setting_id is an error (row skipped); an ID outside SETTING_UNITS (14 known units at run time) is an error; a unit not matching after uppercasing is an error; display_name is required.
- Nonblank values: LEAD_COST_GROWTH_PERCENT and MAX_AGENT_SHARE_PER_HOUSING_PLACE go through _percent; all other settings go through _opt_int with argument 1. Neither helper has been read, so their limits are not confirmed.
- Output carries a normalized string value and a scaled integer (value times 10000).
- Required settings (the original four) are checked for presence only; value and active are not checked. The ten progression settings are known units but not required, so omitting one raises no error here.
- The active flag is parsed only; an inactive setting with a value (TEAM_SIZE_LIMIT) is accepted, and nothing requires an active setting to have a value.
- Open: whether blank final-gate or capstone settings are tolerated by build_mission_progression (runs only when res.valid); that function has not been read.
- Coverage unchanged at 15 of 64; this is a source read, not a new file review.
- Next: Read build_mission_progression in doda_territory_rules.py for blank settings handling, final gate and capstone requirements. Formal exports remain deferred.

<!-- workbench-review:build-mission-progression-v1 -->
### Mission progression builder

- Evidence: tools/doda_content_workbench/doda_territory_rules.py (641 lines; working-copy SHA256 5C93D915106AB9DF7269CE4BFAFDC8B9CAC069B72F316204AA86E3F844AB59D7), build_mission_progression lines 172-253 and OPEN_ITEMS lines 256-263; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- A setting is usable only if it exists, is active and has a value; otherwise it is treated as not configured (blank or inactive never raises an error here). Percent settings are read as scaled integers, others as plain integers.
- Ordinary pricing is configured when LEAD_BASE_COST and LEAD_COST_GROWTH_PERCENT are both usable. In territory_settings.csv both are active with values (100 and 10), so by source reading this part is configured.
- Final gate needs five usable numeric settings: FINAL_GATE_CHECK_MINUTES, CAPSTONE_LEAD_COST, FINAL_MIN_AVAILABLE_FUNDING, FINAL_MIN_PREPAREDNESS, FINAL_MIN_OPERATIONAL_TERRITORIES. In territory_settings.csv all five are blank and inactive, so by source reading the gate reports not configured with all five missing.
- TIER_5 and TIER_6 must exist, be active and carry a lifetime-evidence threshold; not yet compared with the reviewed mission_tiers.csv rows.
- The gate also adds missingConfiguration from the progression-identity reference status, and CAPSTONE_MISSION_REFERENCE (or the capstone status missingConfiguration and chainId) from authoredMissions; active requirements are taken for TIER_6 from the identity rules.
- The result carries unconfiguredPolicy DO_NOT_PURCHASE_OR_AUTO_UNLOCK, runtimeImplemented false and isCampaignEligibilityResult false; contractVersion 2026-10-08.5.
- OPEN_ITEMS lists TERR-OPEN-01 to TERR-OPEN-06. TERR-OPEN-06 (MAP04 objective; HQ names for Rosewell, if any) matches the MAP04 no-objective warning and the plot-territory no-hq_name warning.
- Observation: OPEN_ITEMS spells Rosewell while the GT_NEW_MEXICO description in greater_territories.csv spells Roswell; whether this is intentional is unconfirmed.
- Open: how authoredMissions derives capstoneStatus (not yet read). Coverage unchanged at 15 of 64; this is a source read, not a new file review.
- Next: Read the capstoneStatus logic in doda_authored_mission_rules.py (how missingConfiguration and chainId are derived). Formal exports remain deferred.

<!-- workbench-review:authored-mission-capstone-rules-v1 -->
### Authored mission and capstone validator rules (partial)

- Evidence: tools/doda_content_workbench/doda_authored_mission_rules.py (264 lines; working-copy SHA256 0BBC94126D8DFF940F26C44334AFA71C9755CBA6A5D13E8028EA9DB4C563A633); validate_authored_missions lines 86-205 shown (function runs to line 220); capstone-related line mentions only for the rest; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Top-level functions: _lookup (44), _flag (54), _order (58), _capstone_status (65), validate_authored_missions (86), export (221), main (239). The function reads mission_tiers.csv, territories.csv and maps.csv for lookups.
- A missing authored-missions or objectives file is an error; the function is only called when at least one of them exists.
- Missions: mission_id nonblank and unique; display_name required; kind in PLOT_MISSION or TIER_CAPSTONE; chain_id required; chain_position at least 1; sort_order nonnegative; a PLOT_MISSION must be player_only (no equivalent rule for the capstone).
- Tiers: a capstone needs tier_id; tier_id must exist and an active mission cannot use an inactive tier; unlocks_tier_id only on a capstone, must exist, and must sort after the mission tier.
- territory_id and map_id are optional; if given they must exist and an active mission cannot use an inactive territory or map; a capstone with no map_id only warns.
- Chains: only one capstone chain; missions in a chain share a kind; chain positions unique and contiguous from 1; capstone missions share one tier_id; exactly the final mission (highest position) must set unlocks_tier_id.
- Objectives: objective_id nonblank and unique; display_name required; sort_order nonnegative; mission_id must match an existing mission; remaining objective rules (lines 206-220) not yet seen.
- Capstone status (from line mentions only): no capstone missions gives configured false with CAPSTONE_MISSION_REFERENCE missing; otherwise it can add CAPSTONE_MISSIONS_INACTIVE, CAPSTONE_MAPS, CAPSTONE_TERRITORY and CAPSTONE_REQUIRED_OBJECTIVES. Conditions and chainId derivation not yet seen.
- Module open items seen: CAP-OPEN-02 (capstone territory HQ name and deploy qualification) and CAP-OPEN-04 (whether one capstone Lead opens the whole chain; leaning no).
- Coverage unchanged at 15 of 64; this is a partial source read, not a file review.
- Next: Read doda_authored_mission_rules.py lines 1-85 and 206-220 (constants, file names, columns, _capstone_status, objective rules tail). Formal exports remain deferred.

<!-- workbench-review:authored-mission-capstone-status-v1 -->
### Authored mission files, capstone status and open items

- Evidence: tools/doda_content_workbench/doda_authored_mission_rules.py (264 lines; working-copy SHA256 0BBC94126D8DFF940F26C44334AFA71C9755CBA6A5D13E8028EA9DB4C563A633), lines 1-85 and 206-220; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Source files: authored_missions.csv and authored_mission_objectives.csv. Neither appears in the unreviewed CSV list; whether each is reviewed or absent from the directory is not yet confirmed.
- Mission columns: mission_id, display_name, kind, chain_id, chain_position, tier_id, unlocks_tier_id, territory_id, map_id, player_only, source_reference, description, sort_order, active. Objective columns: objective_id, mission_id, display_name, required, source_reference, description, sort_order, active.
- _capstone_status: with no TIER_CAPSTONE missions it returns no chain, not configured, and CAPSTONE_MISSION_REFERENCE missing. Otherwise capstone missions are sorted by chain position; chainId is the first mission chain_id and unlocksTierId is the last mission unlocks_tier_id.
- Missing configuration items: CAPSTONE_MISSIONS_INACTIVE (any capstone mission inactive), CAPSTONE_MAPS (any without map), CAPSTONE_TERRITORY (any without territory), CAPSTONE_REQUIRED_OBJECTIVES (any capstone mission without an active required objective). Configured only when none are missing. These are status flags, not errors; build_mission_progression adds them to the final gate missing list.
- The status does not check the capstone territory kind or HQ name; the open items say the HQ name and deploy qualification are undecided.
- An active objective belonging to an inactive mission is an error. _lookup returns an empty set for a missing tiers, territories or maps file (so references then report as unknown) and drops lookup warnings, keeping only errors; _flag accepts true, 1 or yes; _order falls back to 0.
- Rules constants include: tier6UnlockTrigger ALL_REQUIREMENTS_MET_AUTOMATIC; oneLeadPurchaseUnlocksWholeChain UNDECIDED_LEANING_NO_LEADS_STILL_OPEN_MISSION_AREAS; capstoneRequiresRequiredObjectivePerMission true (enforced only through the status flag).
- Open items: CAP-OPEN-01 legal review deferred, site name Serena River Site is fictional for now; CAP-OPEN-02 capstone territory HQ name and deploy qualification; CAP-OPEN-03 chain mission names, maps and authored objectives; CAP-OPEN-04 whether one capstone Lead opens the whole chain (leaning no).
- Coverage unchanged at 15 of 64; this is a source read, not a file review.
- Next: Report the reviewedFiles names and data rows from state, and whether authored_missions.csv and authored_mission_objectives.csv exist and are reviewed. Formal exports remain deferred.

<!-- workbench-review:authored-mission-files-confirmed-v1 -->
### Authored mission files confirmed reviewed

- Evidence: reviewed-files report; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. All 15 reviewed files exist and match their saved hashes. Read-only; no validation run.
- authored_missions.csv: reviewed, 521 bytes, 1 data row, header matches MISSION_COLUMNS. authored_mission_objectives.csv: reviewed, 94 bytes, 0 data rows, header matches OBJECTIVE_COLUMNS.
- Reviewed data rows: mission_tier_requirements 2, mission_tiers 6, plot_milestones 2, upgrades 0, department_tracks 6, plot_items 1, territories 4, maps 4, map_formats 6, greater_territories 6, greater_territory_tags 20, greater_territory_tag_links 27, territory_settings 14.
- Source-reading inference (not a validator result): with 0 objective rows no mission can have an active required objective, so the capstone status cannot be configured. If the single mission is a TIER_CAPSTONE it is flagged CAPSTONE_REQUIRED_OBJECTIVES; if it is a PLOT_MISSION there is no capstone chain and CAPSTONE_MISSION_REFERENCE is flagged. The mission kind is not yet recorded here.
- Coverage unchanged at 15 of 64.
- Next: Report the single authored_missions.csv row and the tier, territory and map rows it references (id, active, sort_order). Formal exports remain deferred.

<!-- workbench-review:authored-capstone-row-v1 -->
### Authored capstone row and expected status

- Evidence: authored mission row report; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. The row and referenced rows are source facts; the expected results below are source-reading inferences, not validator output.
- authored_missions.csv single row: MISSION_TIER5_CAPSTONE_01, kind TIER_CAPSTONE, chain CHAIN_TIER5_CAPSTONE position 1, tier_id TIER_5, unlocks_tier_id TIER_6, territory_id TERR_SRS_NUCLEAR_FACILITY, map_id blank, player_only true, sort_order 10, active false, source User decision 2026-10-08 (CAP-01 to CAP-05). Description says the map, objectives and further chain missions are not yet designed and the site name is fictional.
- Referenced rows: TIER_5 active=false sort_order=50; TIER_6 active=false sort_order=60; TERR_SRS_NUCLEAR_FACILITY active=false sort_order=40. authored_mission_objectives.csv has 0 rows.
- Expected by source reading: no validator errors from this row (TIER_6 sorts after TIER_5; one capstone chain with contiguous position 1; the final mission sets unlocks_tier_id; the mission is inactive so inactive tier and territory references are not errors). One expected warning: capstone mission has no map yet.
- Expected capstoneStatus: chainId CHAIN_TIER5_CAPSTONE; unlocksTierId TIER_6; configured false; missingConfiguration CAPSTONE_MISSIONS_INACTIVE, CAPSTONE_MAPS, CAPSTONE_REQUIRED_OBJECTIVES. CAPSTONE_TERRITORY is not missing because a territory is set.
- To activate the mission, TIER_5, the territory and any map must be active; this validator does not check that TIER_6 is active, but build_mission_progression separately requires TIER_5 and TIER_6 active with evidence thresholds.
- Not verified: whether TERR_SRS_NUCLEAR_FACILITY links to GT_SOUTH_CAROLINA; no runtime behavior inferred.
- Coverage unchanged at 15 of 64.
- Next: Report the unreviewed CSV names with byte sizes and data row counts, to choose the next file to review. Formal exports remain deferred.

<!-- workbench-review:unreviewed-csv-groups-v1 -->
### Unreviewed CSV inventory by area

- Evidence: unreviewed CSV report; branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Directory holds 64 CSVs; 15 reviewed; 49 unreviewed. Read-only inventory; file contents not reviewed.
- Care and sobriety (13): care_location_features, care_service_locations, care_services, personal_care_actions, personal_care_during_care, personal_care_features, personal_care_locations, personal_care_place_type_features, personal_care_place_types, personal_care_trainings, sobriety_settings, sobriety_shift_rules, sobriety_stages.
- Tasks, staffing, capabilities (12): capabilities, capability_staffing_rules, facilities, facility_capabilities, facility_capability_staffing_overrides, task_prerequisites, task_staffing_rules, task_template_flows, task_templates, qualification_catalog, training_catalog, personnel_traits.
- Equipment, network, collection (10): network_hardware_models, network_tiers, equipment_families, equipment_models, weapons, vehicle_types, hostiles, collection_device_types, collection_models, collection_receptacles.
- Conditions and metrics (5): condition_bands, condition_stats, effect_levels, metrics, metric_tiers.
- Support and evidence (4): congressional_support_inputs, congressional_support_levels, evidence_type_instances, resources.
- Reference and content (5): enum_catalog, book_titles, flavor_text, recreation_activities, time_settings.
- Proposed order: enum_catalog.csv first (likely shared allowed values; inferred from the name, not confirmed), then qualification_catalog.csv (relates to CAP-OPEN-02), then network_tiers.csv and network_hardware_models.csv.
- Coverage unchanged at 15 of 64.
- Next: Capture and review enum_catalog.csv (27 data rows, 2838 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:enum-catalog-v1 -->
### enum_catalog.csv review

- Evidence: data_authoring/source/enum_catalog.csv (working-copy SHA256 E981A5243EE973C9F6C3E2FCDBCA7DD017F06CA84C0C3B2374C11E131532E6AD; 2838 bytes; 27 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: enum_group, enum_value, display_label, description, sort_order, active. All 27 rows are active, written as the quoted string TRUE.
- FACILITY_TIER (5): UNBUILT 0, OPERATIONAL 1, MODERNIZED 2, CUTTING_EDGE 3, OUTDATED 10. METRIC_POLARITY (3): MIDDLE_IS_BETTER 0, HIGHER_IS_BETTER 1, LOWER_IS_BETTER 2. METRIC_DISPLAY_MODE (4): TIERED_BAR 1, NUMERIC 10, PERCENTAGE 20, HIDDEN 30.
- TRACK_ID (6): EVIDENCE_HANDLING, FIELD_OPERATIONS, INTELLIGENCE, PUBLIC_COMMUNICATION, INTERNAL_AFFAIRS, TECHNICAL_INFRASTRUCTURE (sort 1-6). TASK_PRIORITY (4): LOW 10, NORMAL 20, HIGH 30, CRITICAL 40. ALLOCATION_POLICY (5): AUTO 10, PREFER 20, PROTECT 30, RESERVE 40, MANUAL_ONLY 50.
- Findings: the PERCENTAGE label reads "Perrcent" (line 18). MIDDLE_IS_BETTER has the label "Media Attention" and a flavour-text description (line 15), which is metric-specific wording in a generic enum; intent is a design question. OUTDATED has sort_order 10, after CUTTING_EDGE, although the name suggests the lowest tier; whether sort_order means display order or tier rank is unconfirmed.
- Layout: groups are interleaved and sort_order steps change from 1 to 10 in later rows, which looks like later additions.
- Not checked: the five other groups against consuming code and columns; the TRACK_ID values against department_tracks.csv; whether the network reader _bool accepts the uppercase TRUE casing.
- Coverage: 16 of 64 once this checkpoint is confirmed.
- Next: Capture and review qualification_catalog.csv (4 data rows, 478 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:qualification-catalog-v1 -->
### qualification_catalog.csv review

- Evidence: data_authoring/source/qualification_catalog.csv (working-copy SHA256 4310980996E37628C20F94B54B5888147DA250B99879BA21861C63A9F6C55DD3; 478 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: qualification_id, display_name, description, sort_order, active. All 4 rows are active, written as the quoted string TRUE.
- Rows: SIGNALS_ANALYSIS (Signals Analysis, 10), DATA_SYSTEMS (Data Systems, 20), FIELD_RESPONSE (Field Response, 30), OCCULT_RESPONSE (Occult Response, 40).
- CAP-OPEN-02 (qualification agents need to deploy to the capstone territory) remains open. FIELD_RESPONSE and OCCULT_RESPONSE are plausible candidates by name only; nothing in this file ties any qualification to a territory. The territory validator read earlier has no qualification field.
- Not checked: which files reference these qualification IDs (candidates by name: training_catalog, staffing rules, personnel_traits); whether the network reader _bool accepts the uppercase TRUE casing.
- Coverage: 17 of 64 once this checkpoint is confirmed.
- Next: Capture and review training_catalog.csv (9 data rows, 3845 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:training-catalog-v1 -->
### training_catalog.csv review

- Evidence: data_authoring/source/training_catalog.csv (working-copy SHA256 8C8DCD08FD98B5123C0761DFF277525C0062D4EEB3FC9BD0BBD022E25F00E05C; 3845 bytes; 9 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: training_id, display_name, training_category, eligible_at_creation, primary_uses, related_systems, source_reference, description, sort_order, active.
- Rows (category, sort): TRAIN_COMBAT (TACTICAL, 10), TRAIN_INVESTIGATIVE (INVESTIGATIVE, 20), TRAIN_MEDICAL (MEDICAL, 30), TRAIN_RESEARCH (RESEARCH, 40), TRAIN_ADMINISTRATIVE (ADMINISTRATIVE, 50), TRAIN_CULINARY (PERSONAL_CARE, 60), TRAIN_HOSPITALITY (PERSONAL_CARE, 70), TRAIN_SURVIVALIST (PERSONAL_CARE, 80), TRAIN_MAGIC (ARCANE, 90).
- All 9 rows have active=false and eligible_at_creation=true. Whether an inactive training can still be assigned is not stated in the data.
- There is no qualification column and no qualification ID in the text, so this file gives no support for linking trainings to qualifications; CAP-OPEN-02 remains open.
- Decision references in the rows: PERS-15 (binary: an agent is trained or not; supersedes the TRAIN_COMBAT workbook note), PERS-18 (personal-care trainings allow actions without a designated location). TRAIN_MAGIC cites a deferred resurrection action and open item TREE-03 (Digital Encantation). TRAIN_RESEARCH and TRAIN_ADMINISTRATIVE are described as deferred; TRAIN_ADMINISTRATIVE points at the placeholder FUTURE_ADMIN_TASKS.
- Referenced IDs not yet checked against other files: TASK_RETRIEVE_INCAPACITATED, TASK_INTERVIEW, TASK_SECURE_EVIDENCE, TASK_SURVEY, TASK_HEAL, TASK_ANALYZE_EVIDENCE, FIELD_OPERATION, EVENT_COMBAT_EXPOSURE, EVENT_COMBAT_INJURY, EVENT_TASK_COMPLETED, EVENT_MEDICAL_TREATMENT, EVENT_PARANORMAL_EXPOSURE, REMED_EATING, REMED_RESTING, REMED_DECOMPRESSION, REMED_INJURY_STABILIZATION, REMED_EMERGENCY_TRANSPORT, REMED_RESURRECTION. related_systems text has two formats (labelled Tasks/Events/Personal care/Care, and bare).
- training_category has no group in enum_catalog.csv; whether it is validated is unknown. Boolean style is unquoted lowercase true/false here (accepted by the network reader _bool), unlike the quoted TRUE in enum_catalog and qualification_catalog. source_reference values cite workbook files that were not inspected.
- Coverage: 18 of 64 once this checkpoint is confirmed.
- Next: Capture and review task_templates.csv (13 data rows, 3843 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:task-templates-v1 -->
### task_templates.csv review

- Evidence: data_authoring/source/task_templates.csv (working-copy SHA256 4A942B252627A46B22941A7AF675A9007F2E9A5160B9AAA9C76645A42A9248F8; 3843 bytes; 13 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: task_template_id, display_name, description, capability_id, priority, target_type, target_family_id, loop_task, time_to_complete_minutes, reward_mode, payout_count, sort_order, active. This file uses LF line endings; enum_catalog, qualification_catalog and training_catalog use CRLF.
- Rows: PROCESS_EVIDENCE_PAPER, _PHOTOGRAPHIC, _DIGITAL, _AUDIO, _VIDEO, _CHEMICAL (STATION, looping, CONTINUOUS, sort 10-60; target_family_id PAPER_FORENSICS, PHOTO_FORENSICS, DIGITAL_FORENSICS, AUDIO_FORENSICS, VIDEO_FORENSICS, CHEMICAL_FORENSICS); INVESTIGATE (TERRITORY, looping, 70); MISSION_DEPLOYMENT (MISSION_AREA, not looping, 80); UNDERCOVER_7_DAY, UNDERCOVER_14_DAY, UNDERCOVER_31_DAY (TERRITORY, not looping, PERIODIC_LUMP_SUM, 3 payouts, 10080, 20160 and 44640 minutes, sort 90-110); FIELD_SURVEILLANCE (TERRITORY, looping, 120); TECH_DEVELOPMENT (STATION, looping, 130).
- All 13 rows have active=FALSE, capability_id blank, priority NORMAL (a TASK_PRIORITY value).
- Undercover descriptions: cover risk is checked at each payout; blown cover kills the agent and forfeits that payout and the remaining payouts; 7 days is the highest-risk duration and 31 days the safest; chances and reward amounts are not configured. Many other descriptions state that skills, rates, weights, equipment or staffing are not configured.
- FIELD_SURVEILLANCE requires surveillance equipment and at least three analysts per its description only; whether staffing rules or prerequisites carry this is not yet checked. MISSION_DEPLOYMENT is not looping and has a blank duration; how it completes is not stated in this file.
- target_type and reward_mode have no group in enum_catalog.csv; whether they are validated is unknown. Boolean style here is unquoted uppercase TRUE/FALSE; acceptance by the network reader _bool is unconfirmed.
- None of the task IDs cited by training_catalog.csv (TASK_RETRIEVE_INCAPACITATED, TASK_INTERVIEW, TASK_SECURE_EVIDENCE, TASK_SURVEY, TASK_HEAL, TASK_ANALYZE_EVIDENCE, FIELD_OPERATION) match a template ID in this file; they may exist elsewhere. target_family_id values not yet checked against equipment files.
- Coverage: 19 of 64 once this checkpoint is confirmed.
- Next: Capture and review task_staffing_rules.csv (13 data rows, 684 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:task-staffing-rules-v1 -->
### task_staffing_rules.csv review

- Evidence: data_authoring/source/task_staffing_rules.csv (working-copy SHA256 C984B66A46ABFC9ACD8B090B185FD4405DAFA3C1A0179616C59D2EB5FA7A4F35; 684 bytes; 13 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: task_template_id, personnel_role, min_contributors, preferred_contributors, max_contributors, sort_order, active.
- Rows (role, min/preferred/max): FIELD_SURVEILLANCE ANALYST 3/4/6; INVESTIGATE AGENT 1/2/4; PROCESS_EVIDENCE_PAPER ANALYST 1/2/3; PROCESS_EVIDENCE_PHOTOGRAPHIC ANALYST 1/2/3; PROCESS_EVIDENCE_DIGITAL ANALYST 1/4/8; PROCESS_EVIDENCE_AUDIO ANALYST 1/2/3; PROCESS_EVIDENCE_VIDEO ANALYST 2/4/8; PROCESS_EVIDENCE_CHEMICAL ANALYST 2/4/6; MISSION_DEPLOYMENT AGENT 1/4/4; UNDERCOVER_7_DAY, UNDERCOVER_14_DAY and UNDERCOVER_31_DAY AGENT 1/1/2; TECH_DEVELOPMENT ANALYST 1/1/2. Sort orders 10-130.
- The 13 rows match the 13 template IDs in task_templates.csv exactly, one row and one role each. In every row min is at most preferred and preferred is at most max. All 13 rows are active=false (unquoted lowercase).
- FIELD_SURVEILLANCE min 3 analysts matches the "at least three analysts" in its template description. The surveillance equipment requirement is not in this file; its location is still open.
- personnel_role (AGENT, ANALYST) has no group in enum_catalog.csv; whether it is validated is unknown. MISSION_DEPLOYMENT has a staffing row (1 to 4 agents) although its template has no duration. Sort order differs from the template order (FIELD_SURVEILLANCE and INVESTIGATE first).
- Not checked: any code that compares these rules with the templates; whether training or qualification is required to fill a role.
- Coverage: 20 of 64 once this checkpoint is confirmed.
- Next: Capture and review task_prerequisites.csv (3 data rows, 866 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:task-prerequisites-v1 -->
### task_prerequisites.csv review

- Evidence: data_authoring/source/task_prerequisites.csv (working-copy SHA256 1C79E6E8EB41E21F5FA6C43B7E67056CB59A9BCE4F560B78D352830BD1E163CF; 866 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: prerequisite_id, task_template_id, requirement_kind, scope, personnel_role, requirement_value, min_quantity, description, sort_order, active.
- Rows: PRE_INVESTIGATE_PISTOL (WEAPON_TYPE, PER_ASSIGNED_AGENT, role AGENT, value PISTOL, min 1, sort 10); PRE_INVESTIGATE_RECEPTACLE (APPLICABLE_COLLECTION_RECEPTACLE, PER_ASSIGNED_AGENT, role AGENT, no value, min 1, sort 20); PRE_INVESTIGATE_VEHICLE (MOTOR_VEHICLE, TASK, no role, no value, min 1, sort 30). All three belong to INVESTIGATE and are active=false (unquoted lowercase).
- No other template has a prerequisite row, so the FIELD_SURVEILLANCE surveillance equipment and the forensics station and device access described for the evidence-processing templates are not in this file; their location is open.
- Row text: each assigned agent carries a pistol with no brand or model restriction; each assigned agent carries a receptacle whose model collects the evidence category, and the missing-category selection policy remains open; one shared motor vehicle per Investigation assignment, a standard vehicle supports teams up to 4 and a van up to 6, staffing limits remain separate, generic vehicle types are cataloged, and runtime capacity enforcement and allocation are not implemented (the row own statement; code not checked). INVESTIGATE staffing max is 4, below the van capacity of 6.
- requirement_kind and scope have no group in enum_catalog.csv; whether they are validated is unknown. Not checked: whether PISTOL exists in weapons.csv; the vehicle capacities against vehicle_types.csv; receptacle models against the collection files.
- Coverage: 21 of 64 once this checkpoint is confirmed.
- Next: Capture and review vehicle_types.csv (2 data rows, 335 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:vehicle-types-v1 -->
### vehicle_types.csv review

- Evidence: data_authoring/source/vehicle_types.csv (working-copy SHA256 C738588DFF81934E7B978ED0A9D8D8F5DC89BABBCA976AB295F3404EA499E673; 335 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: vehicle_type_id, display_name, max_team_members, description, sort_order, active.
- Rows: STANDARD_MOTOR_VEHICLE (Standard Motor Vehicle, max 4, sort 10, active true); VAN (Van, max 6, sort 20, active true). Both descriptions say no brand model or owned vehicle is created.
- The capacities (4 and 6) match the PRE_INVESTIGATE_VEHICLE prerequisite text. The INVESTIGATE staffing maximum is 4, so only the van exceeds it. These are the first active rows seen among the task-related files; the prerequisite that would use them is inactive.
- The prerequisite row has a blank requirement_value, so no data links a prerequisite to a specific vehicle_type_id; how a vehicle is chosen is not in these files.
- Not checked: any code that enforces the capacities (the prerequisite row says runtime capacity enforcement is not implemented).
- Coverage: 22 of 64 once this checkpoint is confirmed.
- Next: Capture and review weapons.csv (3 data rows, 459 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:weapons-v1 -->
### weapons.csv review

- Evidence: data_authoring/source/weapons.csv (working-copy SHA256 E16990808AEFA674DCF1BBAE04386AE2C40E495167A3D2DDCE875AB20B585FFB; 459 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: weapon_id, display_name, weapon_type, engine_class, tags, source_reference, description, sort_order, active.
- Rows: WPN_BERETTA_M92 (Beretta M92, PISTOL, sort 10); WPN_PUMP_SHOTGUN (Pump-Action Shotgun, SHOTGUN, sort 20); WPN_MP5KSD (MP5kSD, SMG, tag SUPPRESSED, sort 30). All rows cite User decision 2026-10-08 (TERR-09), have a blank engine_class (descriptions say it stays blank until supplied), and are active=false.
- PISTOL is the weapon_type of WPN_BERETTA_M92, so the value required by PRE_INVESTIGATE_PISTOL exists as a weapon type (value match only; code not checked). No active pistol exists yet, and only one pistol model is present although the prerequisite states no brand or model restriction.
- weapon_type has no group in enum_catalog.csv; whether it is validated is unknown.
- Coverage: 23 of 64 once this checkpoint is confirmed.
- Next: Capture and review collection_receptacles.csv (2 data rows, 377 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:collection-receptacles-v1 -->
### collection_receptacles.csv review

- Evidence: data_authoring/source/collection_receptacles.csv (working-copy SHA256 9B4C4DCAEACCA5036E969BCF5C59081854C4ED00554F18CB05791A72FBBFAE14; 377 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: receptacle_id, display_name, description, sort_order, active.
- Rows: EVIDENCE_BAGS (Evidence Bags, sort 10, active true) described as receptacles for baggable evidence, with evidence retaining its original category; CHEMICAL_COLLECTION_KIT (Chemical Collection Kit, sort 20, active true) described as a receptacle for chemical evidence. Capacity and consumption are not configured for either.
- There is no category column, so the mapping of receptacles to evidence categories is not data in this file. The PRE_INVESTIGATE_RECEPTACLE prerequisite says the receptacle model collects the evidence category; the model data is in collection_models.csv, not yet read.
- Both rows are active, unlike the inactive prerequisite row that refers to receptacles.
- Coverage: 24 of 64 once this checkpoint is confirmed.
- Next: Capture and review collection_models.csv (3 data rows, 701 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:collection-models-v1 -->
### collection_models.csv review

- Evidence: data_authoring/source/collection_models.csv (working-copy SHA256 8976A44A7841C252B5E1703E511A2A23F61E42065BE6245085E968F1FF183A2F; 701 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: model_id, display_name, collection_kind, collection_type_id, brand, model_name, evidence_types, evidence_value_multiplier, description, sort_order, active.
- Rows: COLL_BAGS_DEFAULT (RECEPTACLE, EVIDENCE_BAGS, evidence EVIDENCE_PAPER;EVIDENCE_DIGITAL;EVIDENCE_AUDIO;EVIDENCE_VIDEO;EVIDENCE_PHYSICAL, multiplier 1, sort 10); COLL_CHEMICAL_KIT_INITIAL (RECEPTACLE, CHEMICAL_COLLECTION_KIT, EVIDENCE_CHEMICAL, multiplier 3, sort 20); COLL_FILM_CAMERA_INITIAL (DEVICE, FILM_CAMERA, EVIDENCE_PHOTOGRAPHIC, multiplier 2, sort 30). All rows are active=false with brand and model_name blank.
- The two RECEPTACLE rows use type IDs matching collection_receptacles.csv. Photographic evidence is collected by a DEVICE model, and PRE_INVESTIGATE_RECEPTACLE only requires a receptacle per assigned agent; no prerequisite row covers devices.
- Bags collect EVIDENCE_PHYSICAL but no task template targets physical evidence processing (templates cover paper, photographic, digital, audio, video, chemical). The bags description says evidence selections await authoring although the evidence list is filled in; the other two rows are marked provisional with brand and version unspecified.
- Not checked: the EVIDENCE_* IDs against evidence_type_instances.csv; FILM_CAMERA against collection_device_types.csv; what the multipliers affect.
- Coverage: 25 of 64 once this checkpoint is confirmed.
- Next: Capture and review collection_device_types.csv (1 data rows, 151 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:collection-device-types-v1 -->
### collection_device_types.csv review

- Evidence: data_authoring/source/collection_device_types.csv (working-copy SHA256 2C2702DC034FDED42BD070B09CAFD8023FAEA10AE0E3E2C533BDA381F5F3A30E; 151 bytes; 1 data row; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: device_type_id, display_name, description, sort_order, active.
- Row: FILM_CAMERA (Film Camera, sort 10, active true), described as a photographic evidence collection device that is not a receptacle.
- The FILM_CAMERA type used by COLL_FILM_CAMERA_INITIAL in collection_models.csv is defined here and active. Because it is not a receptacle, PRE_INVESTIGATE_RECEPTACLE does not cover photographic collection; whether a device prerequisite is needed is a design question and remains open.
- All three collection files are now reviewed: the receptacle and device types are active while the three collection model rows are inactive.
- Coverage: 26 of 64 once this checkpoint is confirmed.
- Next: Capture and review evidence_type_instances.csv (12 data rows, 1950 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:evidence-type-instances-v1 -->
### evidence_type_instances.csv review

- Evidence: data_authoring/source/evidence_type_instances.csv (working-copy SHA256 C6E18C9A1E0B79AB7A873B546BA022C0E9615677C49DE59925D71C2FE5283650; 1950 bytes; 12 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: evidence_instance_id, display_name, evidence_resource_id, base_value_min, base_value_max, description, sort_order, active.
- EVIDENCE_PAPER instances: EVI_HANDWRITTEN_NOTE 1, EVI_HANDWRITTEN_LETTER 5, EVI_TYPED_DOCUMENT 3, EVI_SIGNED_TYPED_DOCUMENT 6.
- EVIDENCE_PHOTOGRAPHIC instances: EVI_PHOTO_SUSPECT 5, EVI_PHOTO_VICTIM 10, EVI_PHOTO_CRIME 20, EVI_PHOTO_CRIME_SUSPECT 50, EVI_PHOTO_CRIME_VICTIM 30.
- EVIDENCE_DIGITAL instances: EVI_HARD_DRIVE_CONTRABAND 100, EVI_INTERNET_TRAFFIC_LOG 20, EVI_ILLEGAL_INTERNET_TRAFFIC_LOG 100.
- All 12 rows are active with sort orders 10 to 120. base_value_min equals base_value_max on every row. Descriptions call the value a starting definition in points per piece before collection modifiers.
- The evidence_resource_id values use the same EVIDENCE_* IDs as evidence_types in collection_models.csv. The file defining those resource IDs is not yet identified or checked.
- Coverage gap: no instances exist for EVIDENCE_AUDIO, EVIDENCE_VIDEO, EVIDENCE_PHYSICAL or EVIDENCE_CHEMICAL, although the bags and chemical kit models list them. Collection model multipliers (1, 3, 2) fit the before-collection-modifiers wording, but the code applying them was not checked.
- Coverage: 27 of 64 once this checkpoint is confirmed.
- Next: Identify the CSV that defines the EVIDENCE_* evidence_resource_id values, then capture and review it in full. Formal exports remain deferred.

<!-- workbench-review:resources-v1 -->
### resources.csv review

- Evidence: data_authoring/source/resources.csv (working-copy SHA256 64316E1B8095CD65DD47F52F00B0F8DFE1BF73CFA1B8DD2DFB3574EF9B9877EC; 1810 bytes; 15 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: resource_id, display_name, description, resource_kind, tracks_lifetime, sort_order, active.
- All seven EVIDENCE_* IDs are defined, active, STOCKPILE, tracks_lifetime false: PAPER (10), PHOTOGRAPHIC (20), DIGITAL (30), AUDIO (40), VIDEO (50), CHEMICAL (60), PHYSICAL (65). Every ID used by collection_models.csv and evidence_type_instances.csv exists here (the collection models use seven IDs, not six).
- EVIDENCE_PHYSICAL is the last row (line 16) with sort order 65, described as weapons, clothing and objects that fit no other category. It has no evidence instances and no processing template.
- Lifetime tracking: only ADMISSIBLE_EVIDENCE and DEPARTMENT_FUNDING have tracks_lifetime true. ADMISSIBLE_EVIDENCE is described as pooled processed evidence whose lifetime credits drive mission-tier thresholds.
- Other rows: RESEARCH_POINTS (STOCKPILE); LEADS and OPERATIONAL_TERRITORIES (HOLDING); AGENTS, ANALYSTS and CONFIDENTIAL_INFORMANTS (HEADCOUNT, derived from personnel records). Kind counts: 10 STOCKPILE, 2 HOLDING, 3 HEADCOUNT.
- Not checked: allowed resource_kind values, code that reads this file, and the ADMISSIBLE_EVIDENCE threshold logic.
- Coverage: 28 of 64 once this checkpoint is confirmed.
- Next: Select the next unreviewed CSV from the inventory, then capture and review it in full. Formal exports remain deferred.

<!-- workbench-review:task-template-flows-v1 -->
### task_template_flows.csv review

- Evidence: data_authoring/source/task_template_flows.csv (working-copy SHA256 DD377548BEF22B4504712833C023C754F1FE1CF786719052B0F65A86559B5676; 2771 bytes; 44 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: task_template_id, direction, resource_id, flow_mode, amount, weight, sort_order, active.
- Flows: six PROCESS_EVIDENCE_* templates (PAPER, PHOTOGRAPHIC, DIGITAL, AUDIO, VIDEO, CHEMICAL), each IN the matching evidence resource and OUT ADMISSIBLE_EVIDENCE, FIXED (12 rows). INVESTIGATE: OUT all seven evidence resources including EVIDENCE_PHYSICAL, WEIGHTED (7). UNDERCOVER_7_DAY, UNDERCOVER_14_DAY and UNDERCOVER_31_DAY: OUT all seven evidence resources each, WEIGHTED (21). FIELD_SURVEILLANCE: OUT EVIDENCE_PHOTOGRAPHIC, EVIDENCE_AUDIO, EVIDENCE_VIDEO, WEIGHTED (3). TECH_DEVELOPMENT: OUT RESEARCH_POINTS, FIXED (1).
- All 44 rows are active=false. amount and weight are blank on every row, including FIXED rows.
- EVIDENCE_PHYSICAL is produced by INVESTIGATE and the three UNDERCOVER templates, but no PROCESS_EVIDENCE_PHYSICAL template converts it to ADMISSIBLE_EVIDENCE, and evidence_type_instances.csv has no physical instances.
- All nine resource IDs used (seven EVIDENCE_*, ADMISSIBLE_EVIDENCE, RESEARCH_POINTS) exist and are active in resources.csv.
- FIELD_SURVEILLANCE yields only photographic, audio and video evidence. Photographic matches the FILM_CAMERA device; audio and video have no device type and are listed only by the bags model.
- Physical flows use sort orders 440 to 470; sort orders 370, 390 and 420 are unused. No inference drawn.
- Not checked: whether each task_template_id exists in the task template file, allowed direction and flow_mode values, and code that normalizes weights.
- Coverage: 29 of 64 once this checkpoint is confirmed.
- Next: Capture and review hostiles.csv (4 data rows, 720 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:hostiles-v1 -->
### hostiles.csv review

- Evidence: data_authoring/source/hostiles.csv (working-copy SHA256 FB525309BE66B754D453E9FD3AAB268C0D2245ECDD86B7D9AB3D47A998374F90; 720 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: hostile_id, display_name, engine_class, weapon_id, tier_id, authored_only, placeholder, source_reference, description, sort_order, active.
- Rows: HOSTILE_SAILOR (Sailor, sort 10, Freedoom Phase 2 blue uniformed enemy, primary hostile for now); HOSTILE_ZOMBIE (Zombie, 20); HOSTILE_SHOTGUN_ZOMBIE (Shotgun Zombie, 30); HOSTILE_MINIGUN_ZOMBIE (Minigun Zombie, 40). The three zombie rows are described as Freedoom placeholders and lower tier hostiles.
- All four rows are active=false, placeholder=true and authored_only=false. engine_class, weapon_id and tier_id are blank on every row; the Sailor description says class name and weapon stay blank until confirmed. Every row cites User decision 2026-10-08 (HOST-01).
- No hostile references weapons.csv because weapon_id is blank. weapons.csv has only the pistol, pump shotgun and MP5KSD (all inactive, TERR-09) and no minigun row. The file defining hostile tiers is not identified; tier_id columns in metric_tiers.csv and network_tiers.csv may be unrelated.
- Not checked: allowed engine_class values and how code uses authored_only and placeholder.
- Coverage: 30 of 64 once this checkpoint is confirmed.
- Next: Capture and review metrics.csv (5 data rows, 1455 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:metrics-v1 -->
### metrics.csv review

- Evidence: data_authoring/source/metrics.csv (working-copy SHA256 09BDC0A244BBFD238710328CB7D9A9E1140042CEEEEC1F984383251AC6E8B7BC; 1455 bytes; 5 data rows; UTF-8 BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: metric_id, display_name, description, owner_system, internal_min, internal_max, default_value, polarity, ui_display_mode, update_notes, active.
- Rows: PREPAREDNESS (default 300, HIGHER_IS_BETTER); INTEL_QUALITY (200, HIGHER_IS_BETTER); PUBLIC_TRUST (500, HIGHER_IS_BETTER); CORRUPTION_PRESSURE (150, LOWER_IS_BETTER); STAFF_STRESS (200, LOWER_IS_BETTER). All five use owner_system NativeStrategicCore, range 0 to 1000, ui_display_mode TIERED_BAR, and are active.
- The file has a UTF-8 BOM, unlike most files captured so far; any later guarded write must preserve it. active is written TRUE rather than lowercase true/false used in other reviewed files; loader handling is unchecked.
- update_notes list the inputs that affect each metric (for example facilities, staff capacity and mission readiness for PREPAREDNESS; evidence quality for INTEL_QUALITY; evidence integrity for PUBLIC_TRUST). They read as descriptive; whether code uses them was not checked, and no formula exists in this file. There is no source_reference column.
- metric_tiers.csv has 20 rows (possibly four tiers per metric, unconfirmed) and congressional_support_inputs.csv has a metric_id column; both are still to be reviewed.
- Not checked: allowed owner_system, polarity and ui_display_mode values, and code that reads this file.
- Coverage: 31 of 64 once this checkpoint is confirmed.
- Next: Capture and review metric_tiers.csv (20 data rows, 2673 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:metric-tiers-v1 -->
### metric_tiers.csv review

- Evidence: data_authoring/source/metric_tiers.csv (working-copy SHA256 C70036F74E1B3E9161E0FBA1697C6AB0ED27F9A2F74DE6E4F98A3B716FC9DA26; 2673 bytes; 20 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: metric_id, tier_id, min_inclusive, max_inclusive, display_label, short_status, ui_color, flavor_text_id, sort_order. There is no active or source_reference column.
- Tiers (four per metric, sort 1 to 4): PREPAREDNESS FRAGILE 0-200, OPERATIONAL 201-500, HARDENED 501-800, OVEREXTENDED 801-1000. INTEL_QUALITY ANECDOTAL 0-249, STRUCTURED 250-599, CORRELATED 600-849, PREDICTIVE 850-1000. PUBLIC_TRUST CONTESTED 0-249, TOLERATED 250-499, ESTABLISHED 500-749, RESILIENT 750-1000. CORRUPTION_PRESSURE CONTAINED 0-249, LATENT 250-499, ENTRENCHED 500-749, CRITICAL 750-1000. STAFF_STRESS STEADY 0-249, STRAINED 250-499, EXHAUSTED 500-749, BREAKING 750-1000.
- Each metric tiers run 0 to 1000 in whole numbers with no gaps or overlaps, matching internal_min and internal_max in metrics.csv. Every metrics.csv default falls in a tier: PREPAREDNESS 300 OPERATIONAL, INTEL_QUALITY 200 ANECDOTAL, PUBLIC_TRUST 500 ESTABLISHED, CORRUPTION_PRESSURE 150 CONTAINED, STAFF_STRESS 200 STEADY.
- The file uses LF line endings (most files captured so far use CRLF); any later guarded write must preserve LF. ui_color uses six hex values; five are shared (#EF5B5B, #58A6FF, #5CCB72, #F4B942, #8C939F) and #FF80FF appears only on CORRUPTION_PRESSURE LATENT. Whether that is intended is a design question.
- The 20 flavor_text_id values all follow the FLV_METRIC_* pattern; flavor_text.csv also has 20 data rows but the IDs have not been matched.
- Not checked: code that selects a tier for a value and how the inclusive bounds are parsed.
- Coverage: 32 of 64 once this checkpoint is confirmed.
- Next: Capture and review flavor_text.csv (20 data rows, 3985 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:flavor-text-v1 -->
### flavor_text.csv review

- Evidence: data_authoring/source/flavor_text.csv (working-copy SHA256 89D1684320406ECF2DE93F58B02FBD71F125C808152CAC9D3A2FA1F55B6C4B68; 3985 bytes; 20 data rows; UTF-8 BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: flavor_text_id, category, title, body, active. There is no sort_order or source_reference column.
- The 20 flavor_text_id values match the 20 flavor_text_id values in metric_tiers.csv one to one: every tier has a text row and no row is unused (PREPAREDNESS, INTEL, TRUST, CORRUPTION and STRESS, four each).
- All 20 rows have category METRIC and active TRUE; no other category appears. Titles read Metric name: Tier label and match the tier display_label. Metric names match metrics.csv except preparedness, titled Preparedness here but Department Preparedness in metrics.csv.
- Bodies are short in-world narrative passages for each tier, quoted because of embedded commas; the text is not reproduced in these notes.
- The file has a UTF-8 BOM, CRLF line endings and TRUE casing, like metrics.csv and unlike metric_tiers.csv (no BOM, LF); any later guarded write must preserve each file own format.
- Not checked: code that reads this file, whether other categories are expected, and any length or blank-body rules.
- Coverage: 33 of 64 once this checkpoint is confirmed.
- Next: Capture and review congressional_support_inputs.csv (3 data rows, 1035 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:congressional-support-inputs-v1 -->
### congressional_support_inputs.csv review

- Evidence: data_authoring/source/congressional_support_inputs.csv (working-copy SHA256 CF3743F3DB9422611EC368F87815822FAB9154558C6EBCA94610A0610DA1D420; 1035 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: input_id, display_name, source_type, metric_id, scale, floor_value, cap_value, weight, source_reference, description, sort_order, active.
- Rows: CS_INPUT_EVIDENCE (LIFETIME_EVIDENCE, metric_id blank, LOG10, floor 1000, cap 100000000, weight 2, sort 10); CS_INPUT_PREPAREDNESS (METRIC, PREPAREDNESS, LINEAR, floor 200, cap 1000, weight 1, sort 20); CS_INPUT_SUCCESS_RATE (MISSION_SUCCESS_RATE, metric_id blank, LINEAR, floor 50, cap 90, weight 1, sort 30).
- STATUS: all three rows are active=false and every source_reference reads PROPOSED (assistant strawman 2026-10-09, inactive; tune freely). These values are proposals, not accepted user decisions, and must not be recorded as accepted.
- Cross-checks: PREPAREDNESS exists in metrics.csv; the floor 200 equals the top of the FRAGILE tier (0-200) in metric_tiers.csv; the cap 1000 equals the metric internal_max. The description says higher is always better to Congress, including the OVEREXTENDED tier.
- CS_INPUT_EVIDENCE spans five powers of ten (1000 to 100000000). The description says floor and cap match the Tier 1 and Tier 6 thresholds so each tier is worth 20 points; this is consistent with a 0 to 100 component scale only if the component is scaled that way, and the tier threshold file has not been reviewed, so it is unconfirmed. resources.csv says ADMISSIBLE_EVIDENCE lifetime credits drive mission-tier thresholds, which plausibly matches LIFETIME_EVIDENCE, but this file does not name that resource.
- CS_INPUT_SUCCESS_RATE is the percentage of successful missions over a window of recent budget cycles; the threshold is described as a soft floor that a strong input can offset. The window length is not stated. Only PREPAREDNESS among the five metrics is used. Weights are 2, 1 and 1; normalization is unchecked.
- Not checked: allowed source_type and scale values, clamping below the floor, and the code that computes the score.
- Coverage: 34 of 64 once this checkpoint is confirmed.
- Next: Capture and review congressional_support_levels.csv (5 data rows, 1467 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:congressional-support-levels-v1 -->
### congressional_support_levels.csv review

- Evidence: data_authoring/source/congressional_support_levels.csv (working-copy SHA256 8FB3DD4672868D3A4248A6ED64C21A3BC67092EF26BF27343A469FF69A713407; 1467 bytes; 5 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: level_id, display_name, min_score, grant_funding, grant_territories, source_reference, description, sort_order, active.
- Rows: CS_LEVEL_1 (min_score 15, grant_territories 2); CS_LEVEL_2 (30, 2); CS_LEVEL_3 (45, 3); CS_LEVEL_4 (60, 4); CS_LEVEL_5 (75, 4). grant_funding is blank on every row; sort orders 10 to 50.
- STATUS: all five rows are active=false and every source_reference reads PROPOSED (assistant strawman 2026-10-09, inactive; tune freely). These values are proposals, not accepted user decisions, and must not be recorded as accepted.
- Every description says: hidden level; territory grants are permanent once reached; recurring budget follows the current level and can be lost; funding amount is undecided.
- Open: grant_territories values 2, 2, 3, 4, 4 could be per-level additions or running totals and the file does not say which. The score scale is not recorded here; thresholds step evenly by 15 from 15 to 75, and congressional_support_inputs.csv uses weights 2, 1 and 1, so whether 75 is reachable is unconfirmed. Hidden status exists only in the description (no column). No row covers a score below 15.
- resources.csv says owned operational territories are counted from campaign territory state; how a grant changes that state was not checked.
- Not checked: code that selects a level and how losing a level affects recurring budget.
- Coverage: 35 of 64 once this checkpoint is confirmed.
- Next: Capture and review capabilities.csv (6 data rows, 1086 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:capabilities-v1 -->
### capabilities.csv review

- Evidence: data_authoring/source/capabilities.csv (working-copy SHA256 5989BA3EB460E6B62AC7F30DE8A2BE50AA55F0DEB8D27624DC4CC00D9EE70A6A; 1086 bytes; 6 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: capability_id, display_name, description, standing_operation_label, sort_order, active. There is no source_reference column.
- Rows: ELECTRONIC_SURVEILLANCE (Electronic Surveillance, label Signal Monitoring, sort 10, TRUE); OCCULT_RESPONSE (Occult Response, label Response Readiness, sort 20, TRUE); CAP_EMERGENCY_TRANSPORT (Emergency Transport, sort 70, FALSE); CAP_RESEARCH (Research Facility, sort 80, FALSE); CAP_EVIDENCE_STORAGE (Evidence Storage, sort 90, FALSE); CAP_ANOMALOUS_CONTAINMENT (Anomalous Containment, sort 100, FALSE).
- Only the first two capabilities are active and have a standing_operation_label. The other four have blank labels and descriptions starting V107 draft stating that staffing and facility mapping are not yet configured.
- Observations: the two active IDs have no CAP_ prefix while the four drafts do (naming decision left open); sort orders jump from 20 to 70; CAP_RESEARCH has display name Research Facility although the file lists capabilities.
- Every field is quoted, including the header and numeric values such as 10 and TRUE; any later guarded write must preserve that quoting style. The facilities.csv header is also quoted but the rest of that file has not been checked.
- Not checked: how these IDs are used in capability_staffing_rules.csv (4 rows), facility_capabilities.csv (2 rows) and facilities.csv (6 rows); the purpose and allowed values of standing_operation_label.
- Coverage: 36 of 64 once this checkpoint is confirmed.
- Next: Capture and review capability_staffing_rules.csv (4 data rows, 303 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:capability-staffing-rules-v1 -->
### capability_staffing_rules.csv review

- Evidence: data_authoring/source/capability_staffing_rules.csv (working-copy SHA256 6424B41E3697230C88773C9A4C653D19B214F7FA3D111A3B731F409A028DA35F; 303 bytes; 4 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: capability_id, qualification_id, min_contributors, preferred_contributors, max_contributors, sort_order, active. There is no source_reference column.
- Rows (all active TRUE): ELECTRONIC_SURVEILLANCE with SIGNALS_ANALYSIS (min 1, preferred 2, max 2, sort 10) and DATA_SYSTEMS (1, 1, 2, sort 20); OCCULT_RESPONSE with FIELD_RESPONSE (1, 2, 2, sort 10) and OCCULT_RESPONSE (1, 1, 2, sort 20).
- On every row min is no more than preferred and preferred is no more than max. Each of the two capabilities totals min 2, preferred 3, max 4 across its two qualifications.
- Both capabilities that are active in capabilities.csv have rules; the four V107 draft capabilities have none, consistent with their staffing not yet configured notes.
- OCCULT_RESPONSE is both a capability_id and a qualification_id (different columns); whether this is intended was not confirmed.
- The file is unquoted with LF line endings, unlike the fully quoted CRLF capabilities.csv; any later guarded write must preserve each file own style.
- Not checked: the file that defines SIGNALS_ANALYSIS, DATA_SYSTEMS, FIELD_RESPONSE and OCCULT_RESPONSE; code effect of the min and preferred counts; and facility-level overrides in facility_capability_staffing_overrides.csv (same count columns plus facility_id).
- Coverage: 37 of 64 once this checkpoint is confirmed.
- Next: Capture and review facilities.csv (6 data rows, 1516 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:facilities-v1 -->
### facilities.csv review

- Evidence: data_authoring/source/facilities.csv (working-copy SHA256 73DDC9AEDE7D8060557F3391384E20DE674A0395FB436E5B12A88E8D3A0605AE; 1516 bytes; 6 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: facility_id, display_name, track_id, hq_zone_id, description, personnel_capacity, initial_tier_id, interaction_asset_id, foims_panel_id, active. There is no source_reference column.
- Rows (all active TRUE): EVIDENCE_LAB (EVIDENCE_HANDLING, HQ_LAB, capacity 2, UNBUILT); FIELD_OPERATIONS_ROOM (FIELD_OPERATIONS, HQ_OPERATIONS, 2, OPERATIONAL); INTELLIGENCE_CELL (INTELLIGENCE, HQ_ANALYSIS, 2, UNBUILT); PUBLIC_LIAISON_OFFICE (PUBLIC_COMMUNICATION, HQ_LIAISON, 2, UNBUILT); OVERSIGHT_WING (INTERNAL_AFFAIRS, HQ_OVERSIGHT, 2, UNBUILT); TECHOPS_HUB (TECHNICAL_INFRASTRUCTURE, HQ_TECHOPS, 3, OPERATIONAL). Each row also names an HQ_ASSET_* interaction asset and a FOIMS_FACILITY_* panel.
- Only FIELD_OPERATIONS_ROOM and TECHOPS_HUB start OPERATIONAL; the other four start UNBUILT. Total personnel capacity is 13 (five facilities with 2, TECHOPS_HUB with 3). Every facility has its own track and its own HQ zone.
- The EVIDENCE_LAB description says it processes physical and digital evidence, but task_template_flows.csv has no PROCESS_EVIDENCE_PHYSICAL template, repeating the previously recorded physical-evidence gap.
- No row names a capability; facility_capabilities.csv (2 rows) holds that mapping, and the four V107 draft capabilities say facility mapping is not yet configured.
- Every field is quoted with CRLF endings and TRUE casing, the same style as capabilities.csv.
- Not checked: files defining track, tier, HQ zone, asset and FOIMS panel IDs (not matched in this review); how building a facility changes the tier; how capacity is enforced.
- Coverage: 38 of 64 once this checkpoint is confirmed.
- Next: Capture and review facility_capabilities.csv (2 data rows, 306 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:facility-capabilities-v1 -->
### facility_capabilities.csv review

- Evidence: data_authoring/source/facility_capabilities.csv (working-copy SHA256 F3D3F1D24C2C8CFC3893C77F13BCACC35D51A628C6EFFDED8CFE301E20B9959F; 306 bytes; 2 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: facility_id, capability_id, display_name_override, max_concurrent_personnel, initial_tier_id, foims_panel_id, sort_order, active. There is no source_reference column.
- Rows (both active TRUE, sort 10): FIELD_OPERATIONS_ROOM hosts OCCULT_RESPONSE (override Occult Task Force, max concurrent 2, UNBUILT, panel FOIMS_FIELD_OCCULT_RESPONSE); TECHOPS_HUB hosts ELECTRONIC_SURVEILLANCE (blank override, max concurrent 2, UNBUILT, panel FOIMS_TECHOPS_SURVEILLANCE).
- Only 2 of the 6 facilities host a capability; the four V107 draft capabilities have no row, consistent with their notes.
- Staffing tension: capability_staffing_rules.csv totals min 2, preferred 3, max 4 per capability, but max_concurrent_personnel is 2 for both; the cap meets the minimum and is below the preferred and maximum totals. Which value governs is unresolved and code was not checked.
- Facility capacity: FIELD_OPERATIONS_ROOM capacity 2 matches its cap; TECHOPS_HUB capacity 3 exceeds its cap of 2.
- Both host facilities start OPERATIONAL but both capabilities start UNBUILT; whether a capability needs its own build is open.
- The Occult Response override (Occult Task Force) and its interaction with capabilities.csv standing-operation labels is unresolved.
- Panel IDs here do not follow the FOIMS_FACILITY_* pattern of facilities.csv; whether intended and whether they match panel definitions was not checked.
- The file is unquoted with LF endings, like capability_staffing_rules.csv and unlike the quoted CRLF facilities.csv.
- Coverage: 39 of 64 once this checkpoint is confirmed.
- Next: Capture and review facility_capability_staffing_overrides.csv in full. Formal exports remain deferred.

<!-- workbench-review:facility-capability-staffing-overrides-v1 -->
### facility_capability_staffing_overrides.csv review

- Evidence: data_authoring/source/facility_capability_staffing_overrides.csv (working-copy SHA256 913DC4545FE704D1546CDD9CE6F4E28BCC2C472682C351AF6DA38374B7851399; 313 bytes; 3 data rows; no BOM; LF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: facility_id, capability_id, qualification_id, min_contributors, preferred_contributors, max_contributors, sort_order, active. There is no source_reference column.
- Rows (all active TRUE): FIELD_OPERATIONS_ROOM/OCCULT_RESPONSE/OCCULT_RESPONSE 1,2,2 sort 1 (base 1,1,2: preferred raised); TECHOPS_HUB/ELECTRONIC_SURVEILLANCE/SIGNALS_ANALYSIS 1,2,2 sort 1 (identical to base 1,2,2); TECHOPS_HUB/ELECTRONIC_SURVEILLANCE/DATA_SYSTEMS 1,1,1 sort 2 (base 1,1,2: max lowered). Both facility and capability pairs exist in facility_capabilities.csv.
- If overrides replace base rows, effective totals are Occult Response min 2, preferred 4, max 4 and Electronic Surveillance min 2, preferred 3, max 3, versus max_concurrent_personnel 2 for both in facility_capabilities.csv. Which value governs is unresolved; code not checked.
- Open: whether FIELD_RESPONSE falls back to its base rule (1,2,2) because the Occult Response override covers only one qualification; whether the redundant SIGNALS_ANALYSIS row is deliberate; Occult Response total of 4 against FIELD_OPERATIONS_ROOM capacity 2; override sort orders 1,1,2 versus base 10,20.
- The file is unquoted with LF endings, matching the other staffing and capability-mapping files.
- Coverage: 40 of 64 once this checkpoint is confirmed.
- Next: Select and capture next unreviewed CSV from the remaining inventory. Formal exports remain deferred.

<!-- workbench-review:care-services-v1 -->
### care_services.csv review

- Evidence: data_authoring/source/care_services.csv (working-copy SHA256 E41724D03DFA0A93AD84DB70710DC2ACF1140A81A5C6DFB3D0D227B217152FB7; 2457 bytes; 8 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: care_service_id, display_name, care_category, recipient_assignment, provider_mode, cost_policy, duration_minutes, follow_up_care_service_id, destination_feature_id, source_reference, description, sort_order, active.
- Rows (all active false, sort 10 to 80, duration_minutes blank on every row): REMED_EMERGENCY_TRANSPORT, REMED_HOSPITALIZATION, REMED_INJURY_STABILIZATION (EMERGENCY_MEDICAL; AUTOMATIC/AUTOMATIC; FREE); REMED_MEDICAL_ATTENTION (MEDICAL; PLAYER_ASSIGNED; AUTOMATIC_OR_AGENT_SKILL; COSTED), REMED_CHECKUP (MEDICAL; PLAYER_ASSIGNED; AUTOMATIC; COSTED), REMED_RECOVERY (MEDICAL; PLAYER_ASSIGNED; NONE; COSTED); REMED_THERAPY_PSYC and REMED_THERAPY_PHYS (THERAPY; PLAYER_ASSIGNED; AUTOMATIC; COSTED).
- Follow-up links: EMERGENCY_TRANSPORT to MEDICAL_ATTENTION; HOSPITALIZATION to RECOVERY; MEDICAL_ATTENTION to RECOVERY; CHECKUP to MEDICAL_ATTENTION. Both targets exist in this file and no cycle was seen. INJURY_STABILIZATION, RECOVERY and both therapies have no follow-up.
- Provenance: each row cites doda_05_remediation_and_care_v107.xlsx RemedyCat cells A3, A6, A7, A5, A15, A8, A9, A10. The workbook was not seen, so whether other cells were omitted deliberately is unknown.
- Only REMED_EMERGENCY_TRANSPORT has a destination_feature_id (CAP_ADVANCED_MEDICAL). That ID is not a capabilities.csv row; whether it belongs to care_location_features.csv is unchecked. Its description mentions hospital-owned transport with finite concurrent units but no capacity value exists in this file; any link to the draft CAP_EMERGENCY_TRANSPORT capability is a guess.
- Five COSTED rows have no amounts here; REMED_RECOVERY cites a workbook paid-leave cost policy. Source of amounts and pay rules is unresolved.
- Deferred per descriptions: exact effects (hospitalization, medical attention), field route (injury stabilization), undercover assessment route (check-up), recovery versus ordinary rest, and the retrieval follow-up outside this catalog. Descriptions cite CARE-03, CARE-04 and CARE-09; those entries were not seen and are not treated as decisions.
- No allowed-value list exists in this file for care_category, recipient_assignment, provider_mode or cost_policy.
- Format: fields quoted only where they contain commas, CRLF endings, lowercase false; differs from the TRUE casing of the staffing files.
- Coverage: 41 of 64 once this checkpoint is confirmed.
- Next: Capture and review care_service_locations.csv (8 data rows, 431 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:care-service-locations-v1 -->
### care_service_locations.csv review

- Evidence: data_authoring/source/care_service_locations.csv (working-copy SHA256 6497BE40B0F10CE5D276EA951ACF989F429DCE5FDDEA4DEF80E8EBF4C32D2C20; 431 bytes; 8 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: care_service_id, feature_id, sort_order, active. There is no source_reference column. All rows are active false.
- Rows: CAP_BASIC_MEDICAL links REMED_MEDICAL_ATTENTION (10), REMED_INJURY_STABILIZATION (20), REMED_CHECKUP (60); CAP_ADVANCED_MEDICAL links REMED_MEDICAL_ATTENTION (30), REMED_RECOVERY (40), REMED_HOSPITALIZATION (50); CAP_THERAPY links REMED_THERAPY_PSYC (70) and REMED_THERAPY_PHYS (80).
- 7 of the 8 services in care_services.csv have rows and every service ID exists there. REMED_EMERGENCY_TRANSPORT has no row; it names CAP_ADVANCED_MEDICAL as destination_feature_id, so it appears to go to a location rather than be delivered at one (inferred from the two files; no document states it).
- REMED_MEDICAL_ATTENTION is offered at both basic and advanced features; how a player chooses or whether sort order sets priority is not shown. Recovery and hospitalization appear only under the advanced feature.
- Three distinct feature IDs appear and care_location_features.csv has 3 rows; whether it defines them is unchecked. The CAP_ prefix matches the draft capability IDs in capabilities.csv, but none of these IDs appears there; the namespace relationship is open.
- sort_order runs 10 to 80 as one global sequence; what it ranks is undefined.
- Format: unquoted, CRLF, lowercase false, matching care_services.csv.
- Coverage: 42 of 64 once this checkpoint is confirmed.
- Next: Capture and review care_location_features.csv (3 data rows, 555 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:care-location-features-v1 -->
### care_location_features.csv review

- Evidence: data_authoring/source/care_location_features.csv (working-copy SHA256 ABAE533E9F234040DBE11DC23D973738EFA06B97A65899C8A6153D22D8EAFB25; 555 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: feature_id, display_name, description, source_reference, sort_order, active. All rows are active false.
- Rows: CAP_BASIC_MEDICAL (Basic Medical Care; FacilityCapsCat!A4; sort 10), CAP_ADVANCED_MEDICAL (Advanced Medical Care; FacilityCapsCat!A5; sort 20), CAP_THERAPY (Therapy Services; FacilityCapsCat!A6; sort 30). All cite doda_01_department_progression_v107.xlsx.
- These three rows define every feature ID used in care_service_locations.csv and the CAP_ADVANCED_MEDICAL destination on REMED_EMERGENCY_TRANSPORT; every feature is used and none is undefined.
- Care services cite doda_05_remediation_and_care_v107.xlsx RemedyCat while these features cite doda_01_department_progression_v107.xlsx FacilityCapsCat. Neither workbook was seen; whether other FacilityCapsCat cells were omitted deliberately is unknown.
- The CAP_ prefix is shared with the draft capability IDs in capabilities.csv, but those are different IDs in a different file; whether the catalogs share a namespace or both draw on FacilityCapsCat is unchecked.
- None of these features appears in facilities.csv or facility_capabilities.csv; where a place offering them lives in the HQ is not yet visible. The personal care files may be the connection (a guess).
- Format: unquoted, CRLF, lowercase false, matching the other care files.
- Coverage: 43 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_features.csv (5 data rows, 1008 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-features-v1 -->
### personal_care_features.csv review

- Evidence: data_authoring/source/personal_care_features.csv (working-copy SHA256 FE4762DA2E5EC1EE7CA39E54A1D42410B310893230DF534C893FE4EE54983CDF; 1008 bytes; 5 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: feature_id, display_name, description, source_reference, sort_order, active. All rows are active false.
- Rows: CAP_FOOD (Food Access; FacilityCapsCat!A2; sort 10), CAP_REST (Rest Facility; FacilityCapsCat!A3; 20), CAP_SAFE_HOUSING (Safe Housing; FacilityCapsCat!A11; 30), CAP_RECREATION (Recreation; RemedyCat!A11, A14 FUN_CAPABLE plus user decision 2026-10-07 PCARE-06; 40), CAP_ALCOHOL (Alcohol Service; user decision 2026-10-08 on alcohol and sobriety, no workbook cell; 50).
- CAP_SAFE_HOUSING is marked deprecated 2026-10-07 (PCARE-04), replaced by place type PLACE_SAFE_HOUSE (Rest and Food); kept for ID history, do not activate. Whether any other file still references it is unchecked.
- Decision-backed rows (CAP_RECREATION PCARE-06; CAP_ALCOHOL) are recorded as source-stated; the decision register was not seen. Both are still inactive, so activation criteria are undefined.
- CAP_ALCOHOL description: agents and analysts can drink only while off duty and not on vacation; relation to the unreviewed sobriety files is unchecked. CAP_RECREATION cites the FUN_CAPABLE workbook flag; relation to recreation_activities.csv (52 rows) is unchecked.
- This file and care_location_features.csv share a schema and the CAP_ prefix; together they hold eight distinct feature IDs with no overlap. Whether they are one namespace in code is open.
- FacilityCapsCat cells cited across both feature files are A2 to A6 and A11; A7 to A10 are not cited in any reviewed file, and whether the four draft capabilities in capabilities.csv come from them is unchecked.
- Format: quoted only where fields contain commas, CRLF, lowercase false, matching the care files.
- Coverage: 44 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_place_types.csv (20 data rows, 3331 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-place-types-v1 -->
### personal_care_place_types.csv review

- Evidence: data_authoring/source/personal_care_place_types.csv (working-copy SHA256 DE8E27E5A6C6D28E935366262717F62EB423FD8DCD6081B0F68C206AB456F2F3; 3331 bytes; 20 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: place_type_id, display_name, serves_as_home, agent_owned, occupancy_rule, source_reference, description, sort_order, active, cafe_possible. All rows are active false; sort_order runs 10 to 200.
- Homes (2, PCARE-03; safe house also PCARE-04): PLACE_AGENT_HOME (serves_as_home true, agent_owned true, UNSPECIFIED) and PLACE_SAFE_HOUSE (FBI Safe House; serves_as_home true, agent_owned false, BEDS; description says agents can rest and eat there, confirmed).
- Rest and food (6, PCARE-03): PLACE_HOTEL (rest and food), PLACE_VEHICLE (rest; workbook MOTOR_VEHICLE accommodation, no cell cited), PLACE_RESTAURANT, PLACE_OFFICE_KITCHEN, PLACE_CULT_MESS_HALL, PLACE_GAS_STATION (food).
- Recreation (12, PCARE-06, cafe_possible true): movie theater, shopping mall, video arcade, amusement park, vacation resort, luxury cruise, national park, video rental store, bookstore, bowling alley, gym, bar or lounge. Descriptions say randomized throughout operational territory; relation to the territory-grant question in congressional_support_levels.csv is unchecked.
- All source_reference cells cite user decisions dated 2026-10-07; the decision register was not seen, so they are recorded as source-stated.
- occupancy_rule is BEDS on one row and UNSPECIFIED on 19; allowed values are not listed here. cafe_possible is true for exactly the 12 recreation places and its meaning is not defined here; personal_care_features.csv has no cafe feature.
- Which features each place offers is not in this file; the links are expected in personal_care_place_type_features.csv (26 rows, unchecked). A bar or lounge link to CAP_ALCOHOL is a guess.
- Format: quoted only where fields contain commas, CRLF, lowercase booleans, matching the other personal care files.
- Coverage: 45 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_place_type_features.csv (26 data rows, 1104 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-place-type-features-v1 -->
### personal_care_place_type_features.csv review

- Evidence: data_authoring/source/personal_care_place_type_features.csv (working-copy SHA256 8A3431BF30A624961E736C335754F3C3E0BBA2F3B2C631D4B5F0ABFBEC33107A; 1104 bytes; 26 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: place_type_id, feature_id, sort_order, active. There is no source_reference column. All rows are active false.
- Links by feature: CAP_FOOD 7 (agent home, safe house, hotel, restaurant, office kitchen, cult mess hall, gas station); CAP_REST 4 (agent home, safe house, hotel, vehicle); CAP_RECREATION 12 (all 12 recreation places); CAP_ALCOHOL 3 (bar or lounge, restaurant, vacation resort).
- Closure: all 20 place types appear and every place_type_id exists in personal_care_place_types.csv; every feature_id exists in personal_care_features.csv. Six place types have two links, 14 have one. No row uses the deprecated CAP_SAFE_HOUSING; the safe house links to Food and Rest.
- Hotel, vehicle and safe house links match their place-type descriptions. The restaurant and vacation resort CAP_ALCOHOL links are not mentioned in their place-type descriptions; the feature cites a 2026-10-08 decision but lists no places, and this file has no source column, so their source is unconfirmed. Why the luxury cruise and hotel have no alcohol link is not shown.
- Sort order: the PLACE_HOTEL / CAP_FOOD row has sort 35 and sits after sort 50 in the file; all other values are multiples of 10 in file order, so it looks like a later insertion. Whether order matters is unchecked.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.
- Not checked: how a place offering a feature is placed in the world, and how UNSPECIFIED occupancy interacts with these links; personal_care_locations.csv (8 rows) may hold concrete places.
- Coverage: 46 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_locations.csv (8 data rows, 337 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-locations-v1 -->
### personal_care_locations.csv review

- Evidence: data_authoring/source/personal_care_locations.csv (working-copy SHA256 894FB628280DE00F97EC7910803EDBD4F03CD13960090F5DC104EE6D4472FC50; 337 bytes; 8 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: action_id, feature_id, sort_order, active. There is no source_reference column. All rows are active false.
- Correction: this file links personal care actions to features (the action-side counterpart of care_service_locations.csv); it does not hold concrete places or link place types. The earlier note that it may hold concrete places was a wrong guess.
- Rows: REMED_OFF_DUTY with CAP_REST (10), CAP_FOOD (20), CAP_RECREATION (90); REMED_EATING with CAP_FOOD (40); REMED_RESTING with CAP_REST (50); REMED_DECOMPRESSION with CAP_REST (70), CAP_FOOD (80), CAP_RECREATION (100).
- All three features used exist in personal_care_features.csv. CAP_ALCOHOL and the deprecated CAP_SAFE_HOUSING are used by no action.
- Four distinct action IDs appear and personal_care_actions.csv has 4 rows; whether it defines them is unchecked. None of the four IDs is in care_services.csv, so the REMED_ prefix is shared across two separate catalogs.
- The CAP_ALCOHOL description limits drinking to off duty, but REMED_OFF_DUTY has no alcohol link here; how the alcohol rule is applied is unresolved and the sobriety files were not read.
- sort_order values 10, 20, 40, 50, 70, 80, 90, 100 leave 30 and 60 unused; whether rows were removed is not shown.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.
- Coverage: 47 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_actions.csv (4 data rows, 1269 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-actions-v1 -->
### personal_care_actions.csv review

- Evidence: data_authoring/source/personal_care_actions.csv (working-copy SHA256 E688FA6BBA951713739719F5AC713C48E80670CD755D1E1B827CCF8CAE22902D; 1269 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: action_id, display_name, initiation, off_duty_required, follow_up_action_id, workbook_status, source_reference, description, sort_order, active. All rows are active false; sort 10 to 40.
- Rows: REMED_OFF_DUTY (Scheduled Off Duty Time; PLAYER_SCHEDULED; follow-up REMED_EATING; NATIVE_PLANNED; RemedyCat!A11), REMED_EATING (AGENT_INITIATED; follow-up REMED_OFF_DUTY; DOCUMENTED; A12), REMED_RESTING (AGENT_INITIATED; follow-up REMED_OFF_DUTY; DOCUMENTED; A13), REMED_DECOMPRESSION (AGENT_INITIATED; follow-up REMED_RESTING; DEFERRED; A14). off_duty_required is true on all four.
- Closure: these four rows define every action_id used in personal_care_locations.csv and each has at least one feature link there. All follow-up targets exist in this file.
- Follow-up loop: REMED_OFF_DUTY leads to REMED_EATING, which leads back to REMED_OFF_DUTY; resting and decompression feed the same loop. The care services had no such cycle. Whether it is a deliberate return to off duty or needs a guard is unresolved; code not checked.
- off_duty_required is true even on REMED_OFF_DUTY itself; it may only mean the action happens off duty.
- Cost is stated only in descriptions (free per PCARE-09; workbook policies COST_PAID_LEAVE and COST_CONTRACTOR_SERVICE not used); there is no cost column. How this relates to COSTED paid-leave recovery in care_services.csv is open.
- The eating description says the workbook duration cell is malformed (2 days 12:00:00) and is not imported; there is no duration column, so action durations are undefined.
- REMED_DECOMPRESSION is DEFERRED (optional later refinement) yet has three feature links in personal_care_locations.csv; intent unclear while both are inactive.
- RemedyCat A11 and A14 match the cells cited for CAP_RECREATION. Across care_services.csv and this file RemedyCat A3 and A5 to A15 are cited; A4 is not cited in any reviewed file.
- No alcohol action exists here; the sobriety files were not read. Decompression may relate to the condition files (a guess). The PCARE-09 entry was not seen.
- Format: quoted only where fields contain commas, CRLF, lowercase booleans, matching the other personal care files.
- Coverage: 48 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_during_care.csv (2 data rows, 122 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-during-care-v1 -->
### personal_care_during_care.csv review

- Evidence: data_authoring/source/personal_care_during_care.csv (working-copy SHA256 D040B56F24E67864EBC01549255D0BD444DC1B6880195AE5DDB7716A2FCAFE37; 122 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: care_service_id, action_id, sort_order, active. There is no description or source_reference column. Both rows are active false.
- Rows: REMED_RECOVERY with REMED_RESTING (sort 10) and REMED_RECOVERY with REMED_EATING (sort 20).
- Bridge between catalogs: REMED_RECOVERY exists in care_services.csv and REMED_RESTING and REMED_EATING exist in personal_care_actions.csv, so every reference resolves. Earlier, none of the action IDs were found in care_services.csv; this file is the link between the two catalogs.
- The meaning of during care is not defined in the file; reading it as actions associated with a service while it runs is an interpretation.
- Only REMED_RECOVERY has rows; the other seven services have none (including hospitalization), and REMED_OFF_DUTY and REMED_DECOMPRESSION are not linked. Whether that is deliberate is not shown.
- The recovery description defers its relationship to ordinary rest; this file ties recovery to resting and eating but does not settle that question. Whether a recovering agent counts as off duty (resting and eating require off duty) is not shown.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.
- Coverage: 49 of 64 once this checkpoint is confirmed.
- Next: Capture and review personal_care_trainings.csv (7 data rows, 341 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personal-care-trainings-v1 -->
### personal_care_trainings.csv review

- Evidence: data_authoring/source/personal_care_trainings.csv (working-copy SHA256 A8061EBA28CA02520ECD4A37E10A682FC4A0AAA8625B5BF286D43AA7B96E7BF6; 341 bytes; 7 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: action_id, training_id, sort_order, active. There is no source_reference column. All rows are active false; sort 10 to 70.
- Rows: REMED_EATING with TRAIN_CULINARY (10), TRAIN_HOSPITALITY (20), TRAIN_SURVIVALIST (30); REMED_RESTING with TRAIN_HOSPITALITY (40), TRAIN_SURVIVALIST (50); REMED_DECOMPRESSION with TRAIN_HOSPITALITY (60), TRAIN_SURVIVALIST (70).
- All three action IDs exist in personal_care_actions.csv; REMED_OFF_DUTY has no training rows.
- Three distinct training IDs appear and none is defined in any file reviewed so far; personnel_traits.csv has 3 rows, which matches the count but is only a guess. The TRAIN_ prefix differs from the qualification IDs in capability_staffing_rules.csv.
- The file does not state the role of a training (who may provide an action, or an effect on the acting agent). Care services have an agent with medical skill provider mode, but no medical training appears here, so whether the two work alike is not shown.
- TRAIN_HOSPITALITY and TRAIN_SURVIVALIST link to all three actions; TRAIN_CULINARY links only to eating.
- Format: unquoted, CRLF, lowercase false, matching the other personal care files.
- Coverage: 50 of 64 once this checkpoint is confirmed.
- Next: Capture and review personnel_traits.csv (3 data rows, 1044 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:personnel-traits-v1 -->
### personnel_traits.csv review

- Evidence: data_authoring/source/personnel_traits.csv (working-copy SHA256 1CE181E76494B0584B36F6A10EE8D795D809C5755A6D4724A73CD7A6497191C1; 1044 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (17): trait_id, display_name, trait_category, minimum_value, maximum_value, default_value, creation_rule, can_change_over_time, contributes_to_health, health_formula, health_reference_id, primary_uses, related_systems, source_reference, description, sort_order, active. All rows are active false.
- Rows: COURAGE (PERSONALITY, 0-100, RANDOM_IN_RANGE, TraitDefsCat!A3), AGILITY (ATTRIBUTE, 0-100, RANDOM_IN_RANGE, TraitDefsCat!A4), PARANORMAL_SENSITIVITY (SPECIAL_APTITUDE, 0-100, RANDOM_IN_RANGE, TraitDefsCat!A5).
- TRAIN_CULINARY, TRAIN_HOSPITALITY and TRAIN_SURVIVALIST are not defined in this file; the earlier guess that personnel_traits.csv defines them was wrong. Their definition remains unlocated.
- All three rows have blank default_value, can_change_over_time false, contributes_to_health false, and blank health_formula and health_reference_id: traits are fixed at creation and none feeds health.
- COURAGE description says it replaces earlier Bravery terminology; whether other files still use a Bravery ID is unchecked. PARANORMAL_SENSITIVITY is noted as possibly having both advantages and risks; no mapping to staffing qualifications is shown.
- related_systems names stress, combat, retrieval, compliance, travel, field events, paranormal cases and research; those mechanics are defined elsewhere. Workbook rows A3 to A5 are cited but the workbook was not checked.
- Format: unquoted, CRLF; has a source_reference column unlike the personal care files.
- Coverage: 51 of 64 once this checkpoint is confirmed.
- Next: Select the next unreviewed CSV from the 64-file inventory (13 remaining) via a read-only listing. Formal exports remain deferred.

<!-- workbench-review:sobriety-settings-v1 -->
### sobriety_settings.csv review

- Evidence: data_authoring/source/sobriety_settings.csv (working-copy SHA256 C3A9E19449BCC6BF8FABD4AA7E6EC4CDEBA205625F910F64B1198AA0E904F415; 491 bytes; 2 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: setting_id, display_name, value, unit, source_reference, description, sort_order, active. Both rows are active false and cite User decision 2026-10-08 (alcohol and sobriety).
- Rows: INTOXICATION_DECAY_PER_STRATEGIC_MINUTE = 0.2 POINTS_PER_STRATEGIC_MINUTE (sort 10); UNCONSCIOUS_WAKE_BELOW = 60 POINTS (sort 20). Both descriptions call the values starting values, so they are tunable.
- 0.2 points per strategic minute is 12 points per strategic hour. The real-time length of a strategic minute is not shown here and may depend on time_settings.csv, which is unreviewed.
- The intoxication scale maximum is not stated here. If the scale tops out at 100 (unconfirmed), waking from 100 would take 200 strategic minutes; to be checked against sobriety_stages.csv.
- No setting here defines the intoxication level that makes an agent unconscious. Whether 60 sits above or below that onset point is not shown, which affects whether an agent could wake and fall unconscious again.
- CAP_ALCOHOL has no personal care action link, so these settings are not tied to any action reviewed so far.
- Format: unquoted, CRLF, lowercase false, with a source_reference column.
- Coverage: 52 of 64 once this checkpoint is confirmed.
- Next: Capture and review sobriety_shift_rules.csv (3 data rows, 479 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:sobriety-shift-rules-v1 -->
### sobriety_shift_rules.csv review

- Evidence: data_authoring/source/sobriety_shift_rules.csv (working-copy SHA256 3A63C11D1E2E9CD78DD108AC6D90A2CCF2EC28BDCD2E96B5EFC315793C8A2FE0; 479 bytes; 3 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns: rule_id, loyalty_min, max_stage_id, source_reference, description, sort_order, active. All rows are active false and cite User decision 2026-10-08 (alcohol and sobriety).
- Rows: SHIFT_LOYALTY_LOW (loyalty_min 0, max stage DRUNK, sort 10), SHIFT_LOYALTY_MID (25, BUZZED, 20), SHIFT_LOYALTY_HIGH (50, SOBER, 30).
- The loyalty_min values form bands with the worst allowed arrival stage improving as Loyalty rises; there is no loyalty_max column, so bands are implied. A Loyalty of exactly 25 or 50 matches two rules; taking the highest matching loyalty_min is the natural reading but is not stated.
- DRUNK, BUZZED and SOBER are referenced here; sobriety_stages.csv (4 rows) should define them, to be checked on review.
- max_stage_id reads as the worst stage an agent may arrive at (descriptions say may arrive). There is no probability field, so how often an agent arrives drunk is not defined.
- Loyalty is not among the three traits in personnel_traits.csv and was not found defined in any file reviewed; its scale (including whether 0 to 100) is unconfirmed.
- The decay and wake settings in sobriety_settings.csv do not reference shift arrival, so how an arrival stage becomes intoxication points is not shown.
- Format: unquoted, CRLF, lowercase false, with a source_reference column.
- Coverage: 53 of 64 once this checkpoint is confirmed.
- Next: Capture and review sobriety_stages.csv (4 data rows, 720 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:sobriety-stages-v1 -->
### sobriety_stages.csv review

- Evidence: data_authoring/source/sobriety_stages.csv (working-copy SHA256 864351B5510CA2ED426879E4DCA58C0693EBFA6AB89B964DF7D9CB0B8008371D; 720 bytes; 4 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (11): stage_id, display_name, min_intoxication, skill_multiplier, can_drive, unconscious, driving_note, source_reference, description, sort_order, active. All rows are active false and cite User decision 2026-10-08 (alcohol and sobriety).
- Rows: SOBER (min 0, multiplier 1, can_drive true, unconscious false); BUZZED (15, 0.5, false, false); DRUNK (45, 0.25, false, false); HEAVILY_INTOXICATED (75, multiplier blank, false, true).
- SOBER, BUZZED and DRUNK referenced by sobriety_shift_rules.csv all exist. No shift rule allows arrival as HEAVILY_INTOXICATED, so on the files read so far no agent arrives unconscious.
- Unconsciousness starts at 75 and the wake threshold in sobriety_settings.csv is 60, so an agent stays unconscious between 60 and 75 until intoxication falls below 60. At 0.2 points per strategic minute that is about 75 strategic minutes (reviewer arithmetic, not a stated rule).
- Stage lookup by highest min_intoxication at or below the value is the natural reading but is not stated. No maximum column exists; the top stage at 75 suggests a 100-point scale but no intoxication cap is shown anywhere.
- skill_multiplier is 1, 0.5, 0.25 and blank for the unconscious stage. Which skills it scales, and its interaction with personal care trainings or staffing qualifications, is not shown.
- BUZZED and DRUNK driving notes say the agent asks a friend to drive; no friend or driver mechanic is defined in any file reviewed.
- Nothing in the sobriety files says what raises intoxication, and CAP_ALCOHOL has no personal care action link. recreation_activities.csv is unreviewed and may be the source (unconfirmed).
- Format: unquoted, CRLF, lowercase booleans, with a source_reference column.
- Coverage: 54 of 64 once this checkpoint is confirmed.
- Next: Capture and review time_settings.csv (7 data rows, 1388 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:time-settings-v1 -->
### time_settings.csv review

- Evidence: data_authoring/source/time_settings.csv (working-copy SHA256 DD1FAC5AEB92F11E333F587968A82B005E369A2E51AD2DD6BEC1D425DFF715A7; 1388 bytes; 7 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (10): setting_id, display_name, category, value, unit, editable, source_reference, description, sort_order, active. All rows are active false.
- Rows: DOOM_TICS_PER_SECOND = 35 (ENGINE, editable false, doomdef.h TICRATE); SIM_TICK_STRATEGIC_MINUTES = 1 (User decision 2026-10-07, PCARE-OPEN-07); DOOM_TICS_PER_SIM_TICK_FOIMSX_1X = 35 (TIME-06); STRATEGIC_SECONDS_PER_REAL_SECOND_OUTSIDE = 1 (TIME-06); FOIMSX_SPEED_1X = 1, FOIMSX_SPEED_2X = 2, FOIMSX_SPEED_3X = 3 (TIME-07). All except the engine constant are editable.
- One sim tick equals 1 strategic minute (editable). Inside FOIMS-X at 1x a sim tick passes every 35 Doom tics (one real second), so one strategic minute passes per real second. Outside FOIMS-X strategic time runs in real time, so the two modes differ by a factor of 60 at 1x.
- Reviewer arithmetic (not a stated rule): the sobriety decay of 0.2 points per strategic minute is 12 points per real minute inside FOIMS-X at 1x; falling from 75 to below 60 takes about 75 real seconds there (about 25 seconds at 3x) and about 75 real minutes outside FOIMS-X.
- The decay is per strategic minute while activity catalogs use per-tick rates; the two match only while SIM_TICK_STRATEGIC_MINUTES is 1.
- Speed multipliers are described as multipliers on the FOIMS-X 1x rate and subject to change; how they alter the 35 Doom tics per sim tick is not stated (dividing by the multiplier is the natural reading). The 35 tics per second engine constant is informational and its doomdef.h TICRATE source was not checked.
- TIME-06 and TIME-07 decision IDs are not resolvable from the files reviewed. PCARE-OPEN-07 is a different item from the unresolved PCARE-09. FOIMS-X is not expanded in the file.
- Format: unquoted, CRLF, lowercase booleans, with a source_reference column.
- Coverage: 55 of 64 once this checkpoint is confirmed.
- Next: Capture and review condition_stats.csv (10 data rows, 3507 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:condition-stats-v1 -->
### condition_stats.csv review

- Evidence: data_authoring/source/condition_stats.csv (working-copy SHA256 AA6A3AC7CE735CA9D50DAEFFF8771E03B22BA389965CD53DF0811B69B62FEBE4; 3507 bytes; 10 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (21): stat_id, display_name, stat_category, minimum_value, maximum_value, default_value, creation_rule, creation_source_stat_id, direction, storage_model, derivation, contributes_to_health, health_formula, health_reference_stat_id, player_visibility, high_value_meaning, low_value_meaning, source_reference, description, sort_order, active. All rows are active false.
- Rows: HEALTH (SUMMARY, 0-100, default 100, derived average); CURRENT_HP (PHYSICAL, 0-120, copy of BASE_HP); BASE_HP (PHYSICAL, 40-120, RANDOM_IN_RANGE); INJURY, FATIGUE, STRESS, WORKLOAD (NEGATIVE, 0-100, default 0); NUTRITION (POSITIVE, 0-100, default 100, hidden with warnings); LOYALTY (RELATIONSHIP, 0-100, default 50); INTOXICATION (CONDITION, 0-100, default 0, NEGATIVE).
- Resolved from earlier questions: Loyalty is defined here (0-100, default 50), so the sobriety shift-rule bands at 0, 25 and 50 sit inside the scale and an agent at the default arrives in the SOBER band. Intoxication runs 0-100 (starts 0, rises when a drink finishes, falls at a fixed rate per strategic minute), so the 75 unconscious threshold sits inside the scale; stages and thresholds are in sobriety_stages.csv per the row description. What triggers a drink is not defined here.
- Health is a derived average (AVERAGE_OF_CONTRIBUTORS, inverting NEGATIVE stats). Contributors (contributes_to_health true): CURRENT_HP (percent of BASE_HP), INJURY, FATIGUE, NUTRITION, STRESS, WORKLOAD. Not contributors: BASE_HP, LOYALTY, INTOXICATION, HEALTH itself, so an unconscious drunk agent is not penalised in Health through this file.
- CURRENT_HP starts as a copy of BASE_HP and is capped by it; BASE_HP is rolled 40-120. Death is at 0 or below but the minimum is 0, so how below arises is not shown.
- Description thresholds: injury 70 or higher incapacitates; fatigue 90 through 100 collapses unconscious and forces off duty; stress 90 or higher forces off duty and raises cult or defection risk. These are in descriptions, not dedicated threshold fields.
- No reviewed personal care file says which stat an action changes (rest, eating, decompression); that effect remains unresolved. Loyalty is described as changing through care neglect, stress and department decisions; no reviewed file defines that mechanic. Nutrition decays at a static per-agent rate not given in this file.
- Health columns mirror personnel_traits.csv but the reference column is named health_reference_stat_id. Rows cite StatsCat!A2 to A10 (INTOXICATION cites the 2026-10-08 user decision); PERS-04, PERS-07 and PERS-10 are not resolvable from the files. TRAIN_ definitions are still unlocated.
- Format: CRLF; quoted where descriptions contain commas, unlike the unquoted personal care files.
- Coverage: 56 of 64 once this checkpoint is confirmed.
- Next: Capture and review condition_bands.csv (35 data rows, 7758 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:condition-bands-v1 -->
### condition_bands.csv review

- Evidence: data_authoring/source/condition_bands.csv (working-copy SHA256 AB5163E258B051AF6319A9A9C7058D4294EC667D2984E2C39642CF641C46741F; 7758 bytes; 35 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (17): band_id, stat_id, band_trigger, minimum_value, maximum_value, display_name, severity, assignment_effect, forced_off_duty, suggested_action, suggested_care_service_id, foims_warning, ui_color, source_reference, description, sort_order, active. All rows are active false.
- Coverage by stat: FATIGUE 5 bands, HEALTH 6 (DEATH_STATE plus five ranges), INJURY 6, NUTRITION 6, STRESS 6, WORKLOAD 6 (35 total). All six stat_id values exist in condition_stats.csv. CURRENT_HP, BASE_HP, LOYALTY and INTOXICATION have no bands (intoxication uses sobriety_stages.csv).
- Ranges: every stat bands cover 0 to 100 contiguously with no gaps or overlaps, assuming whole-number values; rounding of fractional values is not stated.
- Thresholds match condition_stats.csv descriptions: injury 70 (INJURY_CRITICAL), fatigue 90 (FATIGUE_UNCONSCIOUS) and stress 90 (STRESS_BREAKDOWN) are forced_off_duty true. Health bands carry no effect because workbench effects were removed (PERS-04). HEALTH_DEAD shows only at Current HP 0 or below (PERS-12).
- suggested_care_service_id uses REMED_RECOVERY (fatigue 90 and up), REMED_MEDICAL_ATTENTION (injury coma) and REMED_THERAPY_PSYC (stress 61 and up). REMED_RECOVERY was confirmed in an earlier review; REMED_MEDICAL_ATTENTION and REMED_THERAPY_PSYC have NOT been re-checked against care_services.csv - cross-check pending.
- suggested_action values are free-text labels (Resting, Eating, Off Duty, Therapy, Healing, Retrieval, Recovering, Recovery, Medical Attention), not action IDs. A match with REMED_RESTING, REMED_EATING and REMED_OFF_DUTY by name is plausible but unconfirmed; REMED_DECOMPRESSION is never suggested.
- Reviewer inference: fatigue collapse suggests the recovery service, which links to resting and eating in personal_care_during_care.csv; exhaustion (61-89) suggests plain Resting, hinting at the rest versus recovery distinction left open earlier.
- TERMINAL severity is not necessarily permanent: HEALTH_DEAD is remediable later only through magic, INJURY_COMA is not a permanent state, and NUTRITION_CACHEXIA is HARD_BLOCK but not forced off duty.
- Label oddities: FATIGUE_RELAXED (31-60) has MINOR_PENALTY and INJURY_MINOR (31-60) has MAJOR_PENALTY; descriptions say some labels can change.
- assignment_effect values (NONE, MINOR_PENALTY, MAJOR_PENALTY, HARD_BLOCK, HIGH_RISK_TASK_BLOCK, NEW_TASK_BLOCK) have no magnitudes here; effect_levels.csv may define them (unconfirmed). Unconsciousness has several routes (fatigue 90+, injury coma, heavily intoxicated stage); how they combine is not shown.
- WORKLOAD_MAXIMUM_EFFORT is described as sustainable for about one strategic week; with one strategic minute per sim tick that is about 2.8 real hours at FOIMS-X 1x (reviewer arithmetic from time_settings.csv).
- Rows cite CondBandsCat!A2 to A36 in order (workbook not checked). PERS-04 and PERS-12 are not resolvable from the files.
- Format: CRLF; quoted where descriptions contain commas; only HEALTH bands carry hex ui_color values.
- Coverage: 57 of 64 once this checkpoint is confirmed.
- Next: Capture and review effect_levels.csv (49 data rows, 8200 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:effect-levels-v1 -->
### effect_levels.csv review

- Evidence: data_authoring/source/effect_levels.csv (working-copy SHA256 2C0A2F6C19391D38BB3B03FF7EA3C9D04218845BB4171B462A6982CFBF8EF38E; 8200 bytes; 49 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (9): scale_id, level_id, display_name, value, unit, source_reference, description, sort_order, active. All rows are active false.
- Structure: 7 scales of 7 levels (MINIMAL, VERY_LOW, LOW, MODERATE, HIGH, VERY_HIGH, FULL; sort 10 to 70).
- Populated: STRESS_REDUCTION 0.05, 0.1, 0.2, 0.35, 0.5, 0.75, 1 per strategic minute (REC-03, ladder approved); FATIGUE_COST 0.02, 0.05, 0.1, 0.2, 0.35, 0.5, 0.75 per strategic minute (REC-03, ladder approved); HUNGER_RESTORE 5, 10, 20, 35, 50, 80, 100 percent of nutrition range (REC-02); INTOXICATION_GAIN 5, 10, 15, 20, 25, 30, 35 percent of intoxication range (alcohol and sobriety).
- Values blank in 21 of 49 rows: ENERGY_RESTORE and STRESS_GAIN (source says REC-06 value not set) and HUNGER_LOSS (alcohol and sobriety). Only 28 rows are populated.
- This file does NOT define the assignment_effect values used in condition_bands.csv (MINOR_PENALTY, MAJOR_PENALTY, HARD_BLOCK, HIGH_RISK_TASK_BLOCK, NEW_TASK_BLOCK); their magnitudes remain unlocated.
- ENERGY_RESTORE refers to an energy range but condition_stats.csv has no energy stat (it has FATIGUE, a NEGATIVE stat); the connection is not shown. HUNGER scales use PERCENT_OF_NUTRITION_RANGE units, read as the NUTRITION stat. STRESS_GAIN is added once after a random delay following the activity; the delay is not defined here.
- Reviewer arithmetic (not a stated rule): one FULL INTOXICATION_GAIN drink adds 35 points (BUZZED stage), two reach 70 (DRUNK), three pass the 75 unconscious threshold; 35 points takes 175 strategic minutes to decay at 0.2 per minute, about 175 real seconds inside FOIMS-X at 1x.
- FATIGUE_COST values trail STRESS_REDUCTION values by one level apart from an extra 0.02 at MINIMAL; HUNGER_RESTORE jumps from 50 to 80. Rates are per strategic minute; earlier per-tick catalog rates match only while SIM_TICK_STRATEGIC_MINUTES is 1.
- Descriptions say when the meal finishes and when the activity finishes, and the REC decision IDs suggest recreation_activities.csv is the consumer (unconfirmed until that file is reviewed). No scale links to REMED_EATING or REMED_RESTING, so those actions effects remain undefined.
- INTOXICATION_GAIN and HUNGER_LOSS rows have empty descriptions. Only the stress and fatigue rows say ladder approved. REC-02, REC-03 and REC-06 are not resolvable from the files.
- Format: CRLF; quoted where text contains commas or semicolons.
- Coverage: 58 of 64 once this checkpoint is confirmed.
- Next: Capture and review recreation_activities.csv (52 data rows, 11066 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:recreation-activities-v1 -->
### recreation_activities.csv review

- Evidence: data_authoring/source/recreation_activities.csv (working-copy SHA256 43DAB24C27E9BB9D6EBC9829DE7449E5687D332668C78474E86085167256BD46; 11066 bytes; 52 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run. Cell positions were read from the header order.
- Columns (28): activity_id, place_type_id, display_name, description, duration_minutes, duration_label, company_options, stress_reduction_per_tick, fatigue_cost_per_tick, energy_required_to_start, hunger_reduction_per_tick, source_reference, sort_order, active, duration_step_minutes, duration_max_minutes, stress_reduction_level_id, fatigue_cost_level_id, fatigue_cost_level_id_cafe, hunger_restore_level_id, hunger_restore_level_id_cafe, energy_restore_level_id, stress_gain_level_id, stress_gain_delay_min_minutes, stress_gain_delay_max_minutes, intoxication_gain_level_id, off_duty_only, hunger_loss_level_id. All rows are active false.
- Place types (13) and row counts: BOWLING_ALLEY 1, BOOKSTORE 3, GYM 3, NATIONAL_PARK 7, MOVIE_THEATER 3, SHOPPING_MALL 3, VIDEO_ARCADE 3, AMUSEMENT_PARK 3, VACATION_RESORT 8, LUXURY_CRUISE 3, VIDEO_RENTAL_STORE 3, BAR_LOUNGE 9, RESTAURANT 3. PLACE_ type IDs were not verified against any reviewed file.
- Source labels: 26 rows are template placeholders dated 2026-10-08 (REC-TEMPLATE); 11 rows cite PCARE-07 plus placeholder values 2026-10-08; REC_EXERCISE and REC_HIKE cite PCARE-07 alone; REC_READ_BOOKS cites PCARE-07 and REC-01 to REC-08; the 12 alcohol rows cite the 2026-10-08 alcohol and sobriety decision.
- The legacy per-tick columns (stress_reduction_per_tick, fatigue_cost_per_tick, hunger_reduction_per_tick) are blank in every row; effects are given by level IDs. Every level ID used is a valid level in effect_levels.csv.
- Alcohol rows (12; all off_duty_only true, energy_required_to_start 10): Beer (bar, restaurant, resort; 30 min; stress reduction HIGH; fatigue LOW; intoxication gain LOW; hunger loss LOW), Wine (same places; HIGH; LOW; MODERATE; LOW), Cocktail (same places; VERY_HIGH; MODERATE; HIGH; MODERATE), Whiskey (bar and resort; 30 min; VERY_HIGH; MODERATE; VERY_HIGH; LOW), Shots (bar; 10 min; VERY_HIGH; MODERATE; FULL; MODERATE). No other row sets off_duty_only.
- Reviewer arithmetic (not a stated rule): intoxication gains are 15, 20, 25, 30 and 35 points via effect_levels.csv; two shots reach about 70 (DRUNK) and three pass the unconscious threshold of 75 at a decay of 0.2 per strategic minute. A beer gives about 15 stress reduction and 3 fatigue cost over 30 minutes; a whiskey about 22.5 and 6 (assuming the per-minute rate applies for the full duration).
- All 12 alcohol rows use HUNGER_LOSS levels but HUNGER_LOSS values are blank in effect_levels.csv, so alcohol hunger loss is undefined. No row uses ENERGY_RESTORE, STRESS_GAIN or the stress-gain delay columns, so their blank values affect nothing yet.
- energy_required_to_start runs 0 to 96 (0 on resort weekend, resort week and one-week cruise); the energy stat is still undefined because condition_stats.csv has only FATIGUE.
- company_options uses semicolon lists of ALONE, FRIENDS and STRANGERS. This gives the sobriety driving note (asks a friend to drive) a company concept but no driver mechanic is defined.
- Stub and sparse rows: REC_HIKE has no duration, company or levels; REC_EXERCISE has no description or company; camp for three days, camp for a week, resort weekend, resort week and one-week cruise have no stress or fatigue levels (the last three only hunger restore).
- Overlap: generic REC_BAR_DRINK and REC_RESORT_POOL (drinks) add no intoxication alongside the alcohol rows; RESTAURANT has only alcohol rows and no meal activity.
- Two _cafe columns (fatigue_cost_level_id_cafe, hunger_restore_level_id_cafe) are used on many rows and are not defined in the file; by position REC_BUY_BOOKS and several movie rows have a cafe hunger level without a cafe fatigue level.
- Only REC_BOWL (step 20, max 300) and REC_READ_BOOKS (step 20, max 240) set duration step and maximum. Meals (food court, bar food, cruise dinner) restore hunger; nothing links REMED_EATING to any of them, so that action effect remains undefined. Sort values repeat across places and appear distinct within each place (unverified).
- Format: CRLF; semicolon lists unquoted.
- Coverage: 59 of 64 once this checkpoint is confirmed.
- Next: Capture and review book_titles.csv (23 data rows, 1648 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:book-titles-v1 -->
### book_titles.csv review

- Evidence: data_authoring/source/book_titles.csv (working-copy SHA256 56173D3A2C0682710AEFECD6A55E1719173FD654A2F88B321A9D0DF38ABFB772; 1648 bytes; 23 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (6): book_id, title, author, notes, sort_order, active. All rows are active false. There is no source_reference column.
- Rows: BOOK_001 to BOOK_023 with no gaps, sort 10 to 230. 13 authors: Keaton Sting and Tanya Fescano have four titles each (Fescano: the Mike Toughman novels), Lewis White and Dr. Reyna Khan have three each, and nine authors have one each. Only BOOK_023 has a note (a foreword credit to Keaton Sting).
- The file is a name list only: no genre, stat effect, training effect, rarity, price or place columns, so books have no mechanical effect in this file.
- REC_READ_BOOKS (any visit gives the agent a book if they have none) and REC_BUY_BOOKS (pick out books) do not reference a book_id, so how a title is chosen (random or by choice) is not defined. Whether an agent holds a book, how many, and whether one can be read again is not shown in any file reviewed.
- BOOK_019 to BOOK_021 are dream-themed titles; no mapping to the occult or paranormal capabilities is shown. BOOK_010 has profanity in its title; whether that suits the intended rating is a design question.
- Format: CRLF; only the one title containing a comma is quoted; apostrophes inside titles are unquoted.
- Coverage: 60 of 64 once this checkpoint is confirmed.
- Next: Capture and review equipment_families.csv (11 data rows, 2301 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:equipment-families-v1 -->
### equipment_families.csv review

- Evidence: data_authoring/source/equipment_families.csv (working-copy SHA256 25AAF67A737AA64A38A0CEE2F263D7B9E535236FEB48D6CCA112A25D79FB2AB6; 2301 bytes; 11 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (9): family_id, display_name, ownership, per_task_limit, storage_kind, connection_kind, description, sort_order, active. All 11 rows are active true. There is no source_reference column.
- Rows: DESKTOP, LAPTOP, PDA, PHONE (ownership PERSONAL, per_task_limit 2); FAX (LOCATION, no limit); DIGITAL_FORENSICS, PAPER_FORENSICS, PHOTO_FORENSICS, AUDIO_FORENSICS, VIDEO_FORENSICS, CHEMICAL_FORENSICS (LOCATION, no limit, storage NONE, connection NONE). Storage: DESKTOP and LAPTOP HDD (shared), PDA SC, others NONE. Connection: DESKTOP, LAPTOP, PDA NETWORK; PHONE and FAX PHONE_LINE.
- The four personal families at 2 each add up to 8; the fax description says it is outside the eight-device limit (reviewer arithmetic). Whether the limit applies per task or per analyst is not stated.
- How shared HDD capacity or SC storage is held is not defined here; equipment_models.csv may carry it (unconfirmed). Network files (network_tiers.csv, network_hardware_models.csv) are unreviewed and were not confirmed to define NETWORK or PHONE_LINE. Phone numbers and lines are not modelled in this file.
- The six forensics families are location-owned stations; descriptions state that no campaign inventory is created and analyst computer or device access is a separate requirement.
- Possible link (unconfirmed): facilities.csv describes an evidence lab including physical evidence and task_template_flows.csv lacked PROCESS_EVIDENCE_PHYSICAL; paper, photo, audio, video and chemical stations are physical-evidence equipment, but no mapping from stations to facilities or task flows is shown here. CAP_EVIDENCE_STORAGE still has no staffing or facility mapping.
- Unlike the inactive personal care, sobriety and recreation files, every row here is active, so equipment_models.csv (13 rows) should reference these live families.
- Format: CRLF; quoted where descriptions contain commas.
- Coverage: 61 of 64 once this checkpoint is confirmed.
- Next: Capture and review equipment_models.csv (13 data rows, 3000 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:equipment-models-v1 -->
### equipment_models.csv review

- Evidence: data_authoring/source/equipment_models.csv (working-copy SHA256 E5FDB60543E2A78C5EC0178A2551B469FB2B6802B7AE5EC02C73044CC3682AB5; 3000 bytes; 13 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (10): model_id, display_name, family_id, phone_line_kind, network_tier_id, connection_override, generation_order, description, sort_order, active. All 13 rows are active true. There is no source_reference column.
- Rows: PHONE_ROTARY, PHONE_TOUCH_TONE, PHONE_CORDLESS_SYSTEM, PHONE_MULTI_LINE_SYSTEM (LANDLINE, generation 1 to 4); PHONE_MOBILE (MOBILE, generation 1); FAX_MACHINE (FAX); PDA_CELLULAR (PDA, connection_override MOBILE_INTERNET, locked at 14.4KB/s per the description); one baseline model each for DIGITAL, PAPER, PHOTO, AUDIO, VIDEO and CHEMICAL forensics.
- All 13 family_id values exist in equipment_families.csv, covering 8 of 11 families. DESKTOP and LAPTOP are active families with no model rows; whether that is intentional is not shown.
- network_tier_id is blank on every row, so no model references network_tiers.csv (5 rows); the PDA uses a connection override instead. MOBILE_INTERNET is the only override; the full set of connection values and where they are defined is not shown.
- FAX_MACHINE leaves phone_line_kind blank although the fax family connects by phone line. Landline generation runs 1 to 4 and the mobile phone is 1 again within the PHONE family, so ordering looks scoped by line kind (not stated). How a multi-line or cordless system counts toward the per-task limit of 2 is not shown.
- No columns for price, speed, storage or research unlock exist; forensics rows say prices, stats and research unlocks are not set, and none are set in any reviewed file. The 14.4KB/s figure appears only in description text.
- Descriptions begin with Diagram and name a source diagram not found in the repo files seen. The only starting-equipment mark is in the rotary phone description; there is no flag column.
- Format: CRLF; quoted where descriptions contain commas.
- Coverage: 62 of 64 once this checkpoint is confirmed.
- Next: Capture and review network_tiers.csv (5 data rows, 713 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:network-tiers-v1 -->
### network_tiers.csv review

- Evidence: data_authoring/source/network_tiers.csv (working-copy SHA256 AECC3A7DD0A2666ED50AA899D45D738DC04819AB3C59D91F28CF2CE65D99F685; 713 bytes; 5 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (7): tier_id, display_name, network_type, generation, description, sort_order, active. All 5 rows are active true. There is no source_reference column; the only source note is in the description text.
- Rows: NET_DIALUP_G1 (14.4KB/s Dial-up, DIALUP, generation 1), NET_DIALUP_G2 (56K Dial-up, DIALUP, 2), NET_LEASED_G1 (1.5MB/s Leased Line T1, LEASED_LINE, 1), NET_LEASED_G2 (44MB/s Leased Line T3, LEASED_LINE, 2), NET_FIBER_G1 (2GB/s Fiber, FIBER, 1). Descriptions carry a Diagram label and say the type and generation grouping was confirmed 2026-10-07. Sort 10 to 50 is ascending speed.
- Speeds appear only in display names and description text; there is no numeric speed column. Unit labels are inconsistent (KB/s, then 56K with no unit, then MB/s and GB/s); whether they mean bits or bytes is not defined in the file.
- PDA_CELLULAR in equipment_models.csv is described as locked at 14.4KB/s, matching the NET_DIALUP_G1 name by figure only; that model leaves network_tier_id blank and uses the MOBILE_INTERNET override, and no tier here has that name. The definition of MOBILE_INTERNET remains unlocated.
- Every network_tier_id in equipment_models.csv is blank, so no reviewed file references these five tiers. network_hardware_models.csv (10 rows) may reference them; the MODEM wording in the descriptions points that way but this is unconfirmed. DESKTOP and LAPTOP connect by NETWORK but have no model rows, so nothing links them to a tier yet.
- Format: CRLF; unquoted.
- Coverage: 63 of 64 once this checkpoint is confirmed.
- Next: Capture and review network_hardware_models.csv (10 data rows, 1311 bytes) in full. Formal exports remain deferred.

<!-- workbench-review:network-hardware-models-v1 -->
### network_hardware_models.csv review

- Evidence: data_authoring/source/network_hardware_models.csv (working-copy SHA256 8B8A66D3A8C13DEF9AF3EC9517D7E116A83F8AB423A4A9D82E657E349017E256; 1311 bytes; 10 data rows; no BOM; CRLF; matches HEAD); branch feature/workbench-data-bridge; HEAD 11409f9815821851940ea36845e91e2b3a13343f. Source reading only; no validation run.
- Columns (7): model_id, display_name, hardware_kind, tier_id, description, sort_order, active. All 10 rows are active true. There is no source_reference column; source notes are in the description text.
- Rows: five MODEM models (MODEM_DIALUP_G1, MODEM_DIALUP_G2, MODEM_LEASED_G1, MODEM_LEASED_G2, MODEM_FIBER_G1), each with a diagram label such as 14.4KB/s MODEM; five ROUTER models (ROUTER_DIALUP_G1, ROUTER_DIALUP_G2, ROUTER_LEASED_G1, ROUTER_LEASED_G2, ROUTER_FIBER_G1), each marked PLACEHOLDER: diagram shows no routers; one matching router per tier (NET-01).
- All 10 tier_id values exist in network_tiers.csv; each of the five tiers has exactly one modem and one router.
- The routers rest on a one-per-tier rule attributed to NET-01, not on the diagram. What NET-01 refers to was not located in any file reviewed, so its status is unverified. The routers are still active; their real definition is open.
- No reviewed file connects this hardware to a device: equipment_models.csv has no tier references, DESKTOP and LAPTOP have no model rows, and this file has no family or model column. MOBILE_INTERNET (the PDA connection override) is defined in none of the files reviewed; the PDA 14.4KB/s figure matches the first dial-up modem and tier by name only.
- No price, speed, throughput or research columns exist; speed units remain as the diagram labels give them.
- Format: CRLF; unquoted.
- Coverage: 64 of 64 once this checkpoint is confirmed.
- Next: All 64 inventoried files reviewed. Formal Markdown and CSV exports deferred; await user direction.

<!-- workbench-review:findings-export-v1 -->
### Findings export record

- Export performed 2026-11-30 after user approval. Targets verified by the export report: source/workbench-data-review.md, records/workbench-data-review-register.csv, the source/nav.json entry and the generated pages/workbench-data-review.html.
- A follow-up export appended a NET-01 correction and a manual-review record to the page, added register records DR-072 and DR-073 (73 records), and rebuilt the page.
- Hashes after the follow-up: md 03E2E4000C08BDF5F6B7992A54AF2E1A6BE669C83560A1E48AFE524FCF3E19E5; csv 113BA4A1C5DD95B821AB0ED8E88ABD60D232EE7B040193C2D0679D6969588263; html 78896D7381C1A512DAA232CBA76045C06B982211A369A7FE1DF2E370ED9CD849.
- Manual document review: user-reported check on 2026-11-30 that the page looks good; no details given. No further browser or runtime validation was performed.
- Coverage remains 64 of 64.
