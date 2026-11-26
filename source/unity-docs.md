# Unity Docs

Local Unity 6.3 LTS (6000.3) documentation, read through the DoDA docs server. The original files in `en` are never modified.

## Open

- [Unity Manual (reader)](http://127.0.0.1:8765/unity/Manual/index.html) - rendered with this site's themes, bookmarks and auto-scroll.
- [Unity Manual (original page, cleaned)](http://127.0.0.1:8765/en/Manual/index.html) - Unity's own layout without the cookie banner or footer links.
- [Scripting API (reader)](http://127.0.0.1:8765/unity/ScriptReference/index.html) - rendered with the DoDA theme and toolbar; links to Manual and Scripting API pages stay in the reader.
- [Scripting API (original pages)](http://127.0.0.1:8765/en/ScriptReference/index.html) - Unity's own layout with the floating Copy for Perplexity button.

## Before you click

These links need the local server. Start it by double-clicking `tools\Start-DoDADocs.cmd`, and leave its console window open while you read.

## Reader features

- Bookmark button and a bookmarks list, stored in the browser for this server address.
- Auto-scroll with a speed slider. It stops on touch, scroll, key press or click, and at the end of the page.
- Open in window, for a separate popup with the DoDA header and menu hidden.
- Original, a link to the unmodified Unity page.

## Status

- Manual and Scripting API pages render through the reader. Original Unity pages remain under /en/, and Scripting API pages there carry the floating Copy for Perplexity button.
- Browser evidence is qualified by feature; see the reader checkpoint below.
- Unity documentation is reference material and is not evidence of a DoDA design decision.

<!-- reader-checkpoint-2026-11-23 -->

## Reader checkpoint - November 23, 2026

Editable source: `source/unity-docs.md`. Generated presentation:
`pages/unity-docs.html`. Edit this Markdown and rebuild; do not hand-edit
the generated HTML.

[Structured reader evidence register](../records/unity-reader-register.csv)

### Controls and presentation

The installed reader includes bookmarks, auto-scroll, page/topic selectors,
Previous/Next controls, top/bottom toolbar docking, a hide-toolbar control,
and a separate hide-navigation control. The navigation toggle hides the
site header and menu, leaving a restore tab. Its saved state is independent
of toolbar visibility.

The contents panel is collapsed initially and toggled from its header.
Refresh, fullscreen and separate-window controls are available. Themes
include Dark, DOS, ASCII variants and FOIMS variants.

The latest DOS patch specifies a green header title and cyan heading/accent
variables. The installed indicator patch eases indicator movement rather
than page scrolling. Native reader scrollbars are hidden by the installed
CSS patch. These descriptions identify installed behavior, not blanket
browser acceptance.

### Evidence and verification boundaries

- Hide-navigation installation: verified by the user-supplied execution
  report, including JavaScript syntax checking and post-write byte checking.
- Hide-navigation browser review: the user reported "SUCCESS" at
  22:50 EST on November 23, 2026, following the requested navigation,
  persistence, restore-control and docking checks. This is user-reported
  acceptance, not independent browser automation.
- DOS color patch: installation verified by the execution report.
  Explicit browser confirmation for these colors remains pending.
- Eased indicator and FOIMS top-gap patch: installation and syntax checking
  were reported successful. Their specific visual results remain pending.
- Earlier general reader feedback was positive. It does not establish
  acceptance of every subsequent patch or a cross-browser test.
- No gameplay implementation, Ticket 01 acceptance, accessibility audit
  or comprehensive browser compatibility result is established here.

### Document structure and fullscreen limitation

The local server constructs a complete reader document for each requested
Unity Manual page using the generated reader shell. Content is inserted
into that document; the current reader is not a persistent outer application
that swaps only its central content.

Reader page changes therefore replace the document. Fullscreen persistence
across those changes remains unresolved. A persistent-shell redesign is a
separate proposal and has not been approved or implemented by this checkpoint.

### Outstanding checks

Verify DOS colors, eased indicator movement and the FOIMS top-gap result
explicitly. Preserve any remaining layout limitations in the structured
register. Scripting API pages remain outside this Manual-reader acceptance.

This checkpoint concerns the documentation reader only. Unity reference
material does not establish approval of a DoDA game-design decision.

<!-- NA-156..NA-161 -->
## Scripting API: Copy for Perplexity

Scripting API pages are served unchanged from /en/ScriptReference/ and are not rendered in the themed reader. The server adds a floating "Copy for Perplexity" button (assets/scriptapi-copy.js) to these pages only. It copies a pointer block: the Unity 6000.3 version line, page title, visible section, online 6000.3 URL, a note that the page is not in the project files, and an empty request line. No page text is copied.

- Server injection: NA-156. Script and heading fix: NA-157, NA-158. Restart: NA-159.
- Browser check: NA-160 (user-reported, two pages).
- Open: NA-161 (cookielaw markup), launcher retest (TB-045).

Unity documentation is a reference only and is not evidence of a DoDA design decision.

## Scripting API reader navigation

Scripting API pages in the reader do not carry Unity's sidebar tree. Use the contents menu in the reader toolbar: the section selector lists namespaces and the page selector lists the classes in the chosen namespace. A member page selects its class. Use the search bar at the top of the page to find classes and members; results open in the reader. The Original button opens the unchanged Unity page with its own sidebar. Manual pages keep the On this page bar.

Limits: the search bar reads the Unity page list on first use, and the reader view has no version switcher. See NA-169 to NA-172 in the Native Applications register.
