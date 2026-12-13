# Ticket 13 - Workbench Command-Line Interface

Date proposed: December 2, 2026
Date approved: December 2, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Implemented in two commits, pushed to feature/workbench-data-bridge on December 2, 2026 (GDD-418); accepted December 13, 2026 (GDD-911)
Acceptance: Accepted December 13, 2026
Depends on: None recorded

## Deliverable

A command-line entry point for the DoDA Content Workbench in doda-core that runs the same validation and export logic as the GUI, so checks and exports can run without clicking buttons.

## Basis

On December 2, 2026 Export All could only be run by clicking it in the Workbench. It regenerated 25 tracked files and the pk3 whose only changes were timestamps, the machine path or hashes of those (GDD-409). The owner agreed to open this ticket in chat on December 2, 2026 (GDD-410). Individual modules such as doda_input_rules.py already have validate and export commands.

## Proposed work and acceptance criteria

1. A validate-all command that runs every validation the GUI Validate All runs and exits 0 on pass and 1 on failure.
2. An export-all command that runs the same export code as the GUI Export All, with a root option and a dry-run option that lists what would change without writing.
3. A check-registry command and a list-pages command.
4. A diff-summary command that classifies changes in generated files as real changes or timestamp and project-path noise.
5. Text output by default and a JSON option for scripts.
6. The GUI and the command line call the same headless functions; the command line does not reimplement them.
7. Tests for each command, and the test command recorded in AGENTS.md.

## Explicit exclusions

- Delivery to Unity, the game or any key configuration, changes to catalog contents or schemas, and continuous integration setup.

## Locked decisions

Approved by the owner on December 2, 2026.

- export-all matches the GUI Export All: it runs the source validation, rebuilds the department content, the manifest and the pk3, then runs the rules and catalog exports in the same order and with the same gates.
- export-all with the dry-run option runs validation and lists the files an export would write. It writes nothing. A full temporary-copy diff is deferred to a later ticket.
- diff-summary is its own command. It classifies changes in generated files as real changes or as noise from generatedAtUtc, projectRoot and the hashes that follow from them. Export output itself is not changed in this ticket.
- Module names: doda_headless.py holds the shared validate and export functions and imports no tkinter. doda_workbench_cli.py holds the commands. Both live in tools/doda_content_workbench.
- The ticket stays in the docs tickets. NA-221 is the proposal record and NA-222 is the approval record.
- Refactor option 1: the GUI method run_network_rules becomes a wrapper around the headless functions and keeps its mode and announce signature, its logging and its dialogs. The five tests that read or execute the GUI run_network_rules source are repointed at the headless module with the same assertions in substance.

Commands: validate-all, export-all, check-registry, list-pages and diff-summary, with a root option, a JSON option and exit code 0 on pass and 1 on failure.

Test plan: the full suite passed at 1456 tests before any change (GDD-415) and must pass again after each commit. New tests cover each command. The test command is recorded in the docs and in a doda-core README. Commit one adds the headless module, the command-line module and their tests. Commit two adds the GUI wrapper and the test repointing.

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Recorded December 2, 2026. Both commits are on feature/workbench-data-bridge in doda-core and are not pushed.

- Commit 316602d8e7933f530cbbd0e706afd2cd3825d70f adds doda_headless.py, doda_workbench_cli.py and tests/test_workbench_cli.py with 24 tests. The full suite after it ran 1,480 tests and passed.
- Commit def64126a0c717ac6e22bcb92eb6a41466067d07 makes the GUI method run_network_rules a wrapper over doda_headless, repoints test_export_freshness_v136, test_task_prerequisite_integration, test_vehicle_integration, test_authored_mission_rules and test_progression_identity_wiring, adds one test that the wrapper only delegates, and documents the command line and the test command in tools/doda_content_workbench/README.md. The full suite after it ran 1,481 tests and passed on Python 3.14.6.
- Commands: validate-all, export-all with a dry-run option, check-registry, list-pages and diff-summary, with root and JSON options. Exit code 0 is pass, 1 is failure, 2 is a root or git problem.
- Real-project checks run after the first commit: check-registry passed, list-pages listed 69 pages, and export-all with dry-run passed and left git status unchanged.
- Rules export keeps the GUI order: nine exports first, then 14 more only if those are valid, then the ZScript catalog only if the equipment, care, condition, agent attribute, personal-care, time and recreation content exports are valid.
- Not done: a real export-all run, validate-all and diff-summary on the real project, launching the GUI, Unity or runtime validation, pushing the commits, and acceptance.

## Acceptance record

Accepted by the owner on December 13, 2026 (GDD-911). The owner decided that, because the command-line interface was committed on feature/workbench-data-bridge and the live run found no errors, Ticket 13 can be accepted and closed. Evidence: the CLI module and headless module are tracked and clean in doda-core at 0b02f24 (CLI commit 316602d); the live run recorded in GDD-910 had list-pages valid with 75 pages, check-registry valid, export-all --dry-run valid with 0 errors and 42 warnings and 32 planned outputs including rose_vase_rules.json, and diff-summary valid; test_workbench_cli.py ran 25 tests, OK. Limitations accepted with the ticket: the GUI was not launched; test bodies were not read; validate-all and the full export-all were not run in the live check; the pk3 is unclassified by diff-summary. The gaps listed in GDD-910 (test, status or freshness, catalog check, output-file commands) are not part of Ticket 13 and are left for a later ticket. Unity or runtime behavior is not claimed.

## Export status

Proposed ticket text exported December 2, 2026 with records GDD-409 and GDD-410. Scope remains a proposal until the owner approves it. Paired entry NA-221 in native-application-register.csv recorded December 2, 2026.

## Push record

Recorded December 2, 2026. Commits 316602d8e7933f530cbbd0e706afd2cd3825d70f and def64126a0c717ac6e22bcb92eb6a41466067d07 were pushed to feature/workbench-data-bridge at about 3:00 PM EST (fast-forward, no force; remote tip before 36e4a4d, after def6412). Draft PR 1 into master now has head def6412 and covers the whole feature branch (35 commits, 8,893 changed files), not only the Workbench commits. Its title and description were updated to say so. This supersedes the not-pushed wording in the implementation record above. Not accepted. See GDD-418 and NA-224.

## Real-project run record

- 2026-12-02, about 3:15 PM EST, doda-core def6412: validate-all exit 0, zero errors, 25 draft-content warnings. export-all exit 0, RESULT: PASS, network rules 0 errors and 17 warnings. diff-summary: 26 generated JSON files noise-only, pk3 unclassified; only generatedAtUtc, projectRoot and one manifest hash differed. The 27 regenerated files were restored to HEAD.
- Owner decision: data_authoring/backups is not needed. Commit 3fae86d untracks its 112 files (files kept on disk) and was pushed at about 3:20 PM EST. PR 1 head is 3fae86d.
- Records: GDD-419 and NA-225. Detail is in source/gdd/InputBindings.md.
- Status is unchanged: approved, scope locked, not accepted.
- Not claimed: GUI launch, Unity or runtime validation, manual document review, acceptance.

## Criteria evidence map

Recorded December 2, 2026 after the real-project runs. This is evidence only: the evidence checklist boxes and the acceptance record are unchanged.

1. validate-all: met. The real run exited 0 with zero errors and 25 warnings. Tests test_validate_all_stops_when_source_is_invalid, test_validate_all_passes_and_fails_with_rules and test_validators_run_in_gui_order cover the failure path and the GUI order.
2. export-all with a root option and a dry-run option: met. The real run exited 0 with PASS. Tests cover the dry run writing nothing, the full export order, the failure gates and the pk3 rebuild.
3. check-registry and list-pages: met. Both passed on the real project (69 pages). test_check_registry_exit_codes and test_list_pages_json_matches_registry cover them.
4. diff-summary: met. Tests cover timestamp and path noise, a row change as a content change, new and deleted files, and manifest hash follow-through. On the real project it classified 26 files as noise-only and the pk3 as unclassified.
5. Text by default and a JSON option: met. check-registry --json and list-pages --json exited 0 and parsed as JSON. test_json_mode_keeps_stdout_machine_readable covers JSON mode. JSON output of the other three commands was not run on the real project.
6. Shared headless functions: met in code. test_run_network_rules_only_delegates_to_headless and test_headless_and_cli_import_without_tkinter cover it. The GUI was not launched.
7. Tests for each command and the test command recorded in AGENTS.md: met as worded after commit 4dd6367. tests/test_workbench_cli.py has 25 tests (1456 before, 1481 after). Before 4dd6367 the test command was only in tools/doda_content_workbench/README.md, which the locked decisions name.

Limitations: test names were read, not test bodies. The GUI was not launched. The pk3 is unclassified by the current diff-summary rule. Not claimed: Unity or runtime validation, manual document review, acceptance.

Records: GDD-420 and NA-226.

## GUI launch and network rules check

Recorded December 2, 2026. The Workbench GUI launched on the real project at 4dd6367 and closed with exit code 0, no console output and no tracked changes. The owner pasted a Validate All Activity Log showing the network rules validate verdict PASS with 0 errors and 17 warnings. The GUI run changed two tracked files (the validation report and one .pyc); both were restored. The delegation test is a source check only, the dialog wording was not captured, and the failure paths were not exercised. The 17 network warnings include one repeated warning (the capstone mission has no map), caused by two calls to the mission validator in one validate_rules pass; whether it predates this ticket was not verified. Status is unchanged: approved, scope locked, not accepted. The checklist boxes and the acceptance record are unchanged.

Records: GDD-421 and NA-227.

## GUI dialog wording supplement

Recorded December 2, 2026. An owner-supplied screenshot of the Workbench after Validate All shows an information dialog reading "Validate All passed. See the Activity Log for warnings." with an OK button. The earlier paraphrase that the dialog said there were no errors or warnings was not the dialog text. The accompanying Activity Log again showed network rules validate PASS with 0 errors and 17 warnings, including the repeated capstone mission warning. This is the Validate All dialog only; the dialog from the Rules Only network path that the wrapper changed was not captured, and the failure and exception paths were not exercised. Status is unchanged: approved, scope locked, not accepted. The checklist boxes and the acceptance record are unchanged.

Records: GDD-422 and NA-228, supplementing GDD-421 and NA-227.

## Rules Only dialog wording supplement

Recorded December 3, 2026. An owner-supplied screenshot of the Workbench Rules Only network validation shows an information dialog reading "Network rules validate passed (17 warnings)." with an OK button. The accompanying Activity Log shows two network rules runs, each PASS with 0 errors and 17 warnings, including the capstone mission warning printed twice, so the dialog count includes the duplicate. The menu item used is not named in the log, which run the screenshot belongs to is not established, and the failure and exception paths were not exercised. Status is unchanged: approved, scope locked, not accepted. The checklist boxes and the acceptance record are unchanged.

Records: GDD-423 and NA-229, supplementing GDD-422 and NA-228.

## Live CLI evidence

Recorded December 13, 2026 (GDD-910). The Workbench command-line interface was run against doda-core at 0b02f24, using the Workbench venv with --root and --json. list-pages: valid, 75 pages. check-registry: valid, 0 errors and 0 warnings. export-all --dry-run: valid, 0 errors, 42 warnings (the same 25 source and 17 network warnings the GUI shows), 32 planned outputs including department_content.json, the pk3, rose_vase_rules.json and WorkbenchCatalog.zs; it wrote nothing. diff-summary: valid, one change classified content-change (generated/reports/content_validation_report.json). test_workbench_cli.py: 25 tests, OK, 0.187 s. The working-tree entry count was 17 before and after and the validation report hash did not change. Gaps seen: no test command, no status or freshness command, no standalone catalog check, and no output-file or clipboard option; diff-summary leaves the pk3 unclassified and classes the validation report as content-change (cause not investigated). Not run: validate-all and the full export-all, because they could rewrite tracked files. Not done: the GUI was not launched and the test bodies were not read. Acceptance of Ticket 13 remains Not accepted.
