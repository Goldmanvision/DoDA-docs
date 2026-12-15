# Ticket 19 - Untrack Python Bytecode in doda-core

Date proposed: December 15, 2026
Date approved: December 15, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Not started
Acceptance: Not accepted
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

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed text written December 15, 2026 with records GDD-920 and NA-247. Approved and scope locked December 15, 2026 with records GDD-921 and NA-248. No code or data changed in doda-core.