# Ticket 18 - Workbench CLI Status, Catalog Check, Test and Output Options

Date proposed: December 14, 2026
Date approved: December 14, 2026
Status: ACCEPTED
Implementation: Implemented December 15, 2026
Acceptance: Accepted December 15, 2026
Depends on: Ticket 13 (accepted, GDD-911)

## Deliverable

Workbench command-line additions in doda-core: a read-only status command, a standalone catalog check, a test command, output options that send any command result to a file or the clipboard, and diff-summary classification of non-JSON files.

## Basis

The live run of the Ticket 13 command-line interface on December 13, 2026 (GDD-910) found these gaps: no test command, no status or freshness command, no standalone catalog check, and no output-file or clipboard option; diff-summary left the pk3 unclassified and classed the validation report as content-change with the cause not investigated. A read-only inspection on December 14, 2026 found five existing commands (validate-all, export-all, check-registry, list-pages, diff-summary) in doda_workbench_cli.py, sharing the --root and --json options. Freshness inspection already exists in doda_export_freshness.inspect_freshness and is already used for the warnings in validate-all. The catalog current-or-stale check exists in the ZScript catalog module and its entry point has not yet been read. The owner approved the scope and the defaults below on December 14, 2026.

## Proposed work and acceptance criteria

1. Add a status command that reports the freshness of each export through inspect_freshness, is read-only, and supports --json. It exits 0 by default and prints stale exports as warnings; with --strict it exits 1 when any export is stale.
2. Add a check-catalog command that runs the existing ZScript catalog current-or-stale check on its own, writes nothing into the project, and exits 0 when current and 1 when stale or missing.
3. Add a test command that runs the Workbench tests in-process with a --pattern filter (default test*.py), prints a summary with the number run, failures, errors and skips (JSON with --json), and exits 0 only when every test passes.
4. Add --out FILE and --clipboard to the options common to every command, including the existing five. Each sends the same text as stdout (or the JSON with --json) to a UTF-8 file without a BOM, or to the clipboard through PowerShell Set-Clipboard in a subprocess, and stdout still prints. A failed write or copy exits 2 with a message and does not change the command result otherwise. The clipboard option is Windows-only and does not use tkinter.
5. Make diff-summary classify a changed non-JSON file, such as the pk3, as binary-change when its hash differs, instead of unclassified. Investigate why generated/reports/content_validation_report.json is classed as content-change and record the finding. A noise rule is added only if the changing fields are clearly noise; otherwise no rule is added and the finding is recorded.
6. Add tests for each new command, option and classification, update any existing test that asserts the old unclassified result, keep the CLI and headless modules importable without tkinter, and pass the full suite. Existing commands, exports, validators and data are unchanged.
7. Make three doda-core commits on feature/workbench-data-bridge: the read-only commands (status and check-catalog), then the test command with the output options, then the diff-summary changes. The 17 unrelated working-tree entries stay unstaged.
8. Before commit 1, a read-only inspection of doda_export_freshness and the ZScript catalog check entry points is recorded.

## Explicit exclusions

- The GUI, Unity, the documentation build script and the Workbench exporters.
- Changes to validate-all or export-all behavior beyond the new common options.
- ROSE-01, ROSE-02 and Unity reading the ROSE export.
- Non-Windows clipboard support.

## Decisions (locked December 14, 2026)

- status exits 0 by default, with --strict returning 1 on stale exports (owner reply, December 14, 2026).
- The clipboard option uses PowerShell Set-Clipboard through a subprocess (owner reply, December 14, 2026).
- Non-JSON changed files are classified binary-change by a hash comparison with no content inspection (owner reply, December 14, 2026).
- Three commits as listed in item 7 (owner reply, December 14, 2026).
- The owner approved the ticket and locked its scope on December 14, 2026 (GDD-917).

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Implemented December 15, 2026 in three doda-core commits on feature/workbench-data-bridge, pushed to origin.

- Commit 1, ecd69cb: status (read-only, with --strict) and check-catalog, with 8 new tests.
- Commit 2, c88de9c: the test command with --pattern, and --out and --clipboard on every command, with 14 new tests.
- Commit 3, 4b50367: diff-summary labels a changed non-JSON file binary-change by SHA-256 hash and identical bytes noise-only, with 5 new tests and one updated assertion.

Evidence by ticket item:

- Item 1: a real status run against doda-core reported both stages CURRENT and exited 0; status --strict exited 0; status --json parsed with command status and current true. Tests cover stale, strict, current and JSON, and assert nothing is exported.
- Item 2: a real check-catalog run printed PASS (catalog current) and exited 0. Tests cover current, stale, error and JSON, and assert generate is never called.
- Item 3: a real test run with --pattern test_workbench_cli.py ran 47 tests, all OK, exit 0 (at commit 2); a pattern matching nothing exits 1. Tests cover pass, fail, error, skip, pattern and no match.
- Item 4: a real status --out run wrote a 73-byte UTF-8 file without a BOM that matched stdout. --clipboard is covered by mocked tests (success, failure exit 2, non-Windows exit 2, nothing copied unless requested); no real clipboard write was run.
- Item 5: a real diff-summary against HEAD reported content-change: 1; against d4a07ec it reported binary-change: 1 (build/doda-generated-content.pk3), content-change: 6, new-file: 4, noise-only: 19.
- Item 5 finding: the validation report content-change is genuine. Besides the generatedAtUtc timestamp (already noise), its stats gained vase_types (18) and evidence_vase_rules (0). No noise rule was added.
- Item 6: the CLI test file went from 25 to 52 tests, all OK; the full suite passed after each commit; the CLI and headless modules still import without tkinter (existing test).
- Item 7: three commits as listed; the working tree held the same 17 entries (16 MAPS files and the validation report) after each commit; the branch was pushed.
- Item 8: read-only inspections of the CLI, headless module, doda_export_freshness and doda_zscript_catalog were run before commit 1.

Limitations and unresolved questions:

- A real --clipboard write was not run, so as not to overwrite the owner clipboard.
- test exits 1 when the pattern matches no tests; the ticket text did not specify this case.
- binary-change means only that the bytes differ and contents were not inspected; it also applies to changed text files such as README and csv files.
- Running Python 3.14 during the first test runs wrote 135 .pyc entries into the doda-core working tree (9 tracked .pyc files modified, 126 untracked). They were removed and later runs used -B. Nine .pyc files are tracked in doda-core; whether to untrack them is an open question outside this ticket.
- The GUI was not launched. Ticket 18 is not accepted.

## Acceptance record

Accepted December 15, 2026. The owner replied yes / approved / go to the implementation summary, which listed the three pushed doda-core commits (ecd69cb, c88de9c, 4b50367), the test counts and the real read-only runs.

Accepted scope: all eight numbered items as recorded in the implementation record.

Limitations carried forward:

- A real --clipboard write was not run; it is covered by mocked tests only.
- test exits 1 when the pattern matches no tests; the ticket text did not specify this case.
- binary-change means the bytes differ and contents were not inspected, and it also labels changed text files.
- The GUI was not launched.

Open after acceptance: whether to untrack the nine .pyc files tracked in doda-core (outside this ticket); ROSE-01; ROSE-02.

## Export status

Proposed text written December 14, 2026 with records GDD-916 and NA-243. Approved and scope locked December 14, 2026 with records GDD-917 and NA-244. Implementation recorded December 15, 2026 with records GDD-918 and NA-245; doda-core commits ecd69cb, c88de9c and 4b50367 on feature/workbench-data-bridge. Accepted December 15, 2026 with records GDD-919 and NA-246.