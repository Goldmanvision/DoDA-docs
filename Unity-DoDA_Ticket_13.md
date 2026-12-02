# Ticket 13 - Workbench Command-Line Interface

Date proposed: December 2, 2026
Date approved: December 2, 2026
Status: APPROVED / SCOPE LOCKED
Implementation: Not started
Acceptance: Not accepted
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

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed ticket text exported December 2, 2026 with records GDD-409 and GDD-410. Scope remains a proposal until the owner approves it. Paired entry NA-221 in native-application-register.csv recorded December 2, 2026.
