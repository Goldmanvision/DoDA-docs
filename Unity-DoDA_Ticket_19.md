# Ticket 19 - Untrack Python Bytecode in doda-core

Date proposed: December 15, 2026
Date approved: December 15, 2026
Status: ACCEPTED
Implementation: Implemented December 15, 2026
Acceptance: Accepted December 15, 2026
Depends on: Ticket 18 (accepted, GDD-919)

## Deliverable

A doda-core change that stops tracking Python bytecode: ignore rules for it in the root .gitignore, and removal of every tracked .pyc file from the git index while the files stay on disk.

## Basis

Ticket 18 (GDD-918) found that running the Workbench tests with Python 3.14 wrote 135 bytecode entries into the doda-core working tree, 9 of them modifying tracked .pyc files. A read-only inspection on December 15, 2026 found 115 tracked .pyc files in doda-core: 101 under tools/doda_content_workbench/ (including its backups folder and tests/__pycache__) and 14 under backups/content_workbench_pre_v11_20261001_120128/. The 12 files checked for history were all added in commit 196546c on October 7, 2026. The root .gitignore has 2 lines and no Python entries; git check-ignore reports a __pycache__ path as not ignored, so every test run dirties the working tree. Two text files in the repository mention pycache or .pyc (docs/workbench/history/WorkbenchUpdate_thread.md and a script under generated/_tests_tmp); their contents have not been read. The owner approved starting this ticket on December 15, 2026.

## Proposed work and acceptance criteria

1. Before any change, read the 2 existing .gitignore lines and the 2 text files that mention pycache or .pyc, and record whether either depends on tracked bytecode.
2. Add `__pycache__/` and `*.py[cod]` to the root .gitignore, keeping the existing 2 lines unchanged.
3. Remove all 115 tracked .pyc files from the git index with git rm --cached, so the files stay on disk. No other tracked file changes.
4. Verify: git ls-files finds no .pyc or .pyo file; git check-ignore matches a __pycache__ path; the full test suite passes when run without -B and the working tree still holds exactly the 17 baseline entries (16 MAPS files and the validation report); the Workbench CLI commands still run.
5. Make one doda-core commit on feature/workbench-data-bridge and push it. The 17 baseline entries stay unstaged.
6. Record the implementation in this ticket, the GDD register and the native application register.

## Explicit exclusions

- Rewriting git history or deleting files from disk.
- Any change to source files, tests, the GUI, Unity, the docs build script or the Workbench exporters.
- Ignore rules for MAPS autosave and backup files or for the generated/_tests_tmp folder.
- Untracking any non-bytecode file under backups/.

## Decisions (locked December 15, 2026)

- Ignore rules are `__pycache__/` and `*.py[cod]` in the root .gitignore only.
- The 14 .pyc files under backups/ are untracked together with the other 101.
- Files stay on disk (git rm --cached); history is not rewritten.
- One commit, pushed after verification.
- The owner approved the ticket and locked its scope on December 15, 2026 (GDD-921).

## Evidence checklist

- [x] Each numbered item above has recorded evidence.
- [x] Limitations and unresolved questions are recorded.

## Implementation record

Implemented December 15, 2026 in one doda-core commit, d6e35ef, on feature/workbench-data-bridge, pushed to origin.

Evidence by ticket item:

- Item 1: before the change, the root .gitignore had 2 lines (/generated/_tests_tmp and /data_authoring/backups; LF endings, final newline, no BOM) and .idea/.gitignore held Rider defaults. The two text files that mention pycache or .pyc (WorkbenchUpdate_thread.md lines 99 and 7835-7836, and a generated/_tests_tmp script at line 18) only exclude those folders from uploads or scans and do not depend on tracked bytecode.
- Item 2: __pycache__/ and *.py[cod] were appended to the root .gitignore; the existing 2 lines are unchanged.
- Item 3: git rm --cached removed 115 tracked .pyc files (101 under tools/doda_content_workbench and 14 under backups/content_workbench_pre_v11_20261001_120128); all 115 stay on disk, and git ls-files now finds no .pyc or .pyo file. The commit changes only those 115 index entries and .gitignore.
- Item 4: git check-ignore matched a __pycache__ path to the new rule. The full suite ran without -B (1622 tests, OK) and a real Workbench CLI status run exited 0, and the working tree then held exactly the same 17 baseline entries (16 MAPS files and the validation report) beyond the staged change.
- Item 5: one commit, pushed; origin matches HEAD.
- Item 6: this record, GDD-922 and NA-249.

Limitations and unresolved questions:

- Git history still contains the bytecode; it was not rewritten, so repository size is unchanged.
- The ignore rules are in the root .gitignore only.
- The 16 MAPS autosave and backup files remain untracked and are not ignored; that was excluded from this ticket.
- Ticket 19 is not accepted.

## Acceptance record

Accepted December 15, 2026. The owner replied yes / approved / go to the implementation summary, which listed doda-core commit d6e35ef (pushed to feature/workbench-data-bridge), the 115 untracked .pyc files, the passing full suite run without -B and the unchanged 17-entry working tree.

Accepted scope: all six numbered items as recorded in the implementation record.

Limitations carried forward:

- Git history still contains the bytecode; it was not rewritten, so repository size is unchanged.
- The ignore rules are in the root .gitignore only.
- The 16 MAPS autosave and backup files remain untracked and are not ignored; that was excluded from this ticket.

Open after acceptance: whether to ignore the MAPS autosave and backup files (a possible separate ticket); ROSE-01; ROSE-02.

## Export status

Proposed text written December 15, 2026 with records GDD-920 and NA-247. Approved and scope locked December 15, 2026 with records GDD-921 and NA-248. Implementation recorded December 15, 2026 with records GDD-922 and NA-249; doda-core commit d6e35ef on feature/workbench-data-bridge. Accepted December 15, 2026 with records GDD-923 and NA-250.