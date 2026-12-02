# Ticket 13 - Workbench Command-Line Interface

Date proposed: December 2, 2026
Status: PROPOSED / NOT APPROVED / SCOPE NOT LOCKED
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

## Decisions needed before locking

- Module name and location in doda-core.
- Whether export-all should rebuild the pk3 and whether timestamps and the project path should be normalized at the source.
- Whether the noise-ignoring check is its own command or an option.
- Whether this ticket belongs in the docs tickets or the doda-core tracker.

## Evidence checklist

- [ ] Each numbered item above has recorded evidence.
- [ ] Limitations and unresolved questions are recorded.

## Implementation record

Not started.

## Acceptance record

Not accepted.

## Export status

Proposed ticket text exported December 2, 2026 with records GDD-409 and GDD-410. Scope remains a proposal until the owner approves it. Paired entry NA-221 in native-application-register.csv recorded December 2, 2026.
