# Documentation Policy

Status: active workflow baseline for this documentation scaffold.

## Editable sources and generated output

Edit source/index.md, source/contents.md, and source/documentation-policy.md for the foundation pages.

The two existing root Markdown files remain the source documents for their reference presentations. Preserve their historical text until a separate reviewed update is prepared.

index.html and pages/*.html are generated presentation files. Do not treat edits made only to generated HTML as source integration.

The installation copyblock renders the source snapshot used during that run. Editing Markdown later does not automatically rebuild HTML. Subsequent guarded updates must regenerate the affected output from the current source.

## Navigation and references

Maintain consistent navigation, breadcrumbs, source links, and milestone/ticket cross-links.

Unity documentation is installed under the sibling en directory. Do not modify it or reuse its scripts. Verify individual technical page paths before adding links.

Manual and Scripting API references support Unity technical behavior, not DoDA design decisions.

## Evidence and status

Keep legacy intended design, legacy implementation/validation, approved Unity design, and Unity implementation/acceptance distinct.

Keep source capture, review, Markdown integration, structured-record integration, manual page review, and runtime validation distinct.

A successful HTML generation or link check does not establish manual browser acceptance or game-feature completion.

## Guarded updates

Before changing existing files, verify their current identities, preserve backups, and stop on unexpected content. Preserve unrelated files, encoding, and line endings.

For first creation, use create-only writes and accept an existing target only when its exact expected bytes match.

Report each target separately. Copy operational verification reports to the clipboard.

## Structured records

Create a register only for a defined purpose. Propose and approve its filename and schema before creation. No CSV register is created for this foundation-only installation.

## Existing-document context

The original development plan and Ticket 01 include an earlier Unity-DoDA export-folder proposal and batch-related pending wording. Those passages are historical and are not the current storage policy.

The current root is E:\Dev\Unity Hub\documentation\DoDA-docs. Storage is topic-based, not batch-based.

The development plan is an initial prototype roadmap. Ticket 01 remains approved; its Slice 1 is installed and committed locally, and its items 4-5 and acceptance are pending (NA-212).