# GDD Conventions

Status: WIP. These conventions apply to GDD pages from this page onward. They record the approved storage and naming layout and what was verified in the build tooling. Browser acceptance of the search box and navigation is pending.

## Storage and generation

- Editable Markdown sources for GDD pages live in `source\gdd`. File names match the page title without spaces, for example `GddConventions.md`.
- Generated HTML pages are written flat into `pages` by `tools\Build-DoDADocs.ps1`. Do not edit generated HTML. Edit the Markdown source and rerun the build.
- Storage is topic-based under the DoDA-docs root. Batch-numbered folders are not used. See [Documentation Policy](documentation-policy.html).
- Structured records live in `records`. The GDD register is `records\gdd-register.csv` and uses the same 11 columns as the other registers.

## Page titles and file names

Titles are the main search surface, so a title names the subject, class or member that the page describes.

| Page kind | Title pattern | Example |
| --- | --- | --- |
| Design topic | Plain subject name | Evidence Tiers |
| System rule | System name | Task Staffing Rules |
| Data reference | Catalog or table name | Territories Catalog |
| Unity type | C# class name | EvidenceLedger |
| Unity member | Class.Member | EvidenceLedger.AddEvidence |
| Legacy translation | Legacy item | ZScript Weapon Aim Box |
| Project control | Subject plus kind | Weapon Handling Decisions |

The examples are illustrations of the pattern. They are not decisions about systems or classes. C# class and member titles are planned names until Unity code exists, so those pages must carry a Proposed or WIP status.

Output file names may contain letters, digits, dots, underscores and hyphens. Page ids in `nav.json` use lowercase letters, digits and hyphens.

## Navigation and search

- Each page is registered in `source\nav.json`. A category lists only top-level pages.
- A child page declares `parent` with the id of its parent page and is not listed in a category. Breadcrumbs then show the category and the ancestors, and the page dropdown indents children under the parent.
- Previous and Next follow the navigation order, with children after their parent.
- Search matches page titles only. Its data is generated at build time and includes pages and ticket titles. It is not full-text search.
- This page is the first child page, so it is the first real use of nested navigation. Its browser behavior has not yet been checked.

## Writing rules for Markdown

| Feature | Behavior of the converter |
| --- | --- |
| Headings | Supported, with anchors. The on-page list uses levels 2 to 4. |
| Tables | Supported. Cells are single-line and must not contain a pipe character. |
| Code fences | Supported. The language tag is dropped and there is no syntax highlighting. |
| Lists | One level only. Nested lists are not supported. |
| Images and HTML | Not supported. HTML in a source file is escaped. |

- Do not put dates in second-level headings. When a page has two or more dated second-level sections, the build reorders them newest first.
- Link to other pages by their generated file name, for example `GddOverview.html`. The build link check reports links that do not resolve.

## Evidence and status

- Start each page with a Status line that states the label and its basis.
- Keep legacy intended design, legacy implementation evidence, approved Unity design and Unity delivery status separate, as described in [GDD Contents and Coverage](contents.html).
- Link to installed Unity Manual or Scripting API pages only after the path is verified. Unity documentation supports technical behavior and is not evidence of a DoDA design decision.
- A successful build and a zero-broken-link check do not establish browser acceptance or feature completion.

## Open items

- Browser confirmation of the search box, ticket results, theme legibility and nested navigation.
- Nested dropdown indentation is expected from the reader code but has not been observed on this site.
