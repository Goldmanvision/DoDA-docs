# Native Reader and Perplexity Companion

Date: November 24, 2026.

Status: Approved native-application direction and input requirements; technical implementation and feasibility remain pending.

Editable source: `source/native-applications.md`. Generated presentation: `pages/native-applications.html`. Edit this Markdown and rebuild; do not hand-edit generated HTML.

[Structured architecture register](../records/native-application-register.csv)

[Documentation policy](../pages/documentation-policy.html) | [Reader checkpoint](../pages/unity-docs.html) | [Development Plan](../pages/development-plan.html) | [Ticket Hub](../pages/tickets.html)

## Purpose and decision boundaries

Build two separate native Windows applications: the DoDA Document Reader and the Perplexity Companion. Each owns its window and application controls, with web content inside an embedded browser control rather than a separate Chrome window.

The user approved this direction, controller-first operation, the default controller layout, in-application rebinding and saveable JSON profiles. The user approved `native-application-register.csv` on November 24, 2026; subsequent authorization requested this documentation integration.

C# with Microsoft WebView2 is the proposed foundation. WPF is a provisional candidate, not a final framework decision. WinUI 3 remains an alternative. No .NET target, controller backend, runtime deployment model or production migration is approved by this record.

The earlier work order requiring completion of the browser launchers first is superseded by an isolated native-host feasibility evaluation. Preserve the working tools during evaluation.

This record does not establish an installed native application, successful compilation, authentication compatibility or runtime acceptance.

## Existing baseline

The Reader root is `E:\Dev\Unity Hub\documentation\DoDA-docs`. The existing startup scripts are `tools/Start-DoDADocsServer.ps1` and `tools/Start-DoDADocs.cmd`. The reported startup arrangement uses loopback port 8765, app-mode browser launch and a visible server console. No verified native Reader executable exists.

The Companion folder is `E:\Dev\PerplexityReaderCompanion`; its separate backups are under `E:\Dev\PerplexityReaderCompanion-Backups`.

Companion LA-002 records a user-reported current-session launcher smoke pass. It is not full acceptance, independent automation, proof of borderless appearance or a native embedded-browser implementation. Preserve earlier verification entries rather than rewriting them.

The original development plan and Ticket 01 remain historical game-development records. Ticket 01 approval does not approve native-tool implementation or establish gameplay delivery.

## Reader scope and layout

Preserve the topic-based documentation site, editable Markdown, corresponding generated HTML, breadcrumbs, navigation and milestone/ticket links.

Keep Unity's sibling `en` directory unchanged. Verify individual installed Manual and Scripting API paths before adding links. Unity technical references do not establish DoDA design decisions.

Preserve the existing reading controls as applicable: page and topic selection, Previous/Next, bookmarks, auto-scroll and speed, refresh, fullscreen, separate-window viewing and the original Unity page.

Preserve separate hide-toolbar and hide-navigation states with accessible restore controls; top/bottom toolbar docking; and a contents panel initially collapsed.

The native host should make common reading actions available without precise mouse positioning. Avoid redundant bars, inaccessible controls and wasted edge gaps. Exact native/web ownership of each existing control remains a design decision.

Bookmarks currently belong to browser storage. Migration to an application profile is not automatic and remains unresolved.

The existing Reader constructs a replacement document for page navigation. Fullscreen persistence remains an open issue; embedding does not itself establish its resolution.

## Companion scope and layout

Provide a native startup thread-link field with Open Thread and Cancel. Do not read the clipboard automatically.

Provide an application-owned toolbar, the live conversation, the real composer and nearby quick-response controls. Focus View reversibly hides only verified unnecessary website regions and reclaims their space.

Keep authentication, error dialogs, attachments and essential conversation controls accessible. If recognition fails, disable the uncertain enhancement and retain access to the ordinary webpage.

Proposed toolbar actions include Open Thread, Theme, Focus View, Copy Code, Reference Inbox, Captures/Developer Notes and Settings. Final grouping and labels beyond the requested controls remain open.

The six required capabilities are Reader-derived themes, application toolbar/Focus View, startup thread selection, Reader-to-Companion references, completed-response capture and quick-response draft preparation.

## Themes and presentation

Reuse inspected Reader palettes rather than inventing replacements. Known families include Dark, DOS, ASCII and FOIMS variants. Exact installed theme names, fonts and values require reconciliation before implementation.

Maintain separate native UI resources and webpage CSS with consistent palette meanings. Reader CSS is not automatically compatible with Perplexity or native controls.

Preserve visible focus, readable code, adequate contrast and clear warning/error states across layouts. Specific DOS-color, indicator-easing and FOIMS-gap browser checks remain pending in the Reader register.

Independent theme settings are the initial proposal. Shared-theme synchronization and custom borderless windows remain optional, unapproved additions.

## Quick responses and draft protection

Required labels: yes; no; success; failed; what's next?; continue / approved.

Buttons prepare text only. They do not submit a message, approve execution, publish a note or update task status.

For an empty prompt, insert the selected text only through a tested composer adapter. For an existing draft, propose Add Before, explicitly confirmed Replace, or Cancel. Preserve attachments and rich content; block unsupported destructive operations.

Recheck the destination and draft before applying a reviewed change. If direct insertion is unreliable, disclose the limitation and provide an explicit copy/manual-paste fallback.

Copy Code must target the selected block. Do not claim latest-assistant or completion detection until separately verified.

## References, capture and Developer Notes

Send Reference opens a preview with Current Page, Selected Section or Selected Text, plus Reference Only or Reference with Excerpt.

Show the source category, title, boundaries, destination and limitations. Include verified editable-source mapping only when established. A local address is a reopening reference, not cloud access to its contents.

Packages need identities, explicit destinations, delivery states and duplicate protection. Receiving a reference must not automatically alter the prompt. Reviewed insertion and user submission remain separate.

Capture This Message applies to an identifiable completed response. Preview the captured content, editable title, optional commentary, labels, status and provenance before delivery.

Do not promise hidden messages, unloaded material, attachment contents or lossless original Markdown. Preserve actual source links where available and disclose missing provenance.

Developer Notes should provide a newest-first listing, search, filters, pending captures, review and publication. Preserve original capture separately from edited commentary and revisions.

A capture, delivery, publication, approved decision and manuscript integration are distinct states. A published note does not replace required integration into applicable documentation and records.

## Touch, remote display and controller operation

Routine documentation operations must support keyboard, mouse, touch and gamepad through named application actions, not fixed coordinates.

Tablet/phone operation through spacedesk or remote administration is a core ergonomic target. Rendering and approved file operations remain on the workstation.

Do not assume remote gamepad forwarding. Test a workstation-connected controller first, then each intended remote path. Substantial writing and authentication may still require an on-screen or physical keyboard.

Use visible focus, large touch targets, no essential hover-only operations, usable on-screen-keyboard layouts and understandable operation status.

Approved default layout:

- D-pad: directional navigation.
- Bottom face button: select.
- Right face button: back or cancel.
- Left face button: contextual actions.
- Top face button: quick-response palette.
- Shoulder buttons: switch application regions.
- Right stick: scroll.
- Menu button: application menu.

Input must be scoped to the intended active application. Clear held state on focus loss and prevent one held press from accepting a newly opened confirmation.

DSX is optional. Native input plus DSX-generated input must not duplicate an action. Final suppression strategy remains open.

## Rebinding and JSON profiles

Provide in-app action selection, Rebind, input capture, conflict review, Apply and Cancel. Capturing a binding must not invoke the input's old action.

Support profile creation, duplication, renaming, saving, active selection, import/export and restoration of built-in defaults without deleting custom profiles.

Keep a recoverable built-in default. Preserve keyboard/touch access to settings even after a mistaken binding.

Profiles should describe schema version, identity, display name, controller layout, action bindings, contexts and supported sensitivity/repeat settings. Exact properties and storage paths remain undecided.

Validate imports; preserve the last valid profile on failure. Detect conflicts within context, identify unsupported actions and require release of held inputs after profile changes.

Profiles are configuration data, not scripts, credentials or authorization. Rebinding must not bypass submission, publication or execution confirmation.

## Trust, transport and lifecycle

Treat webpages, response text, Markdown, links, profiles and transferred packages as untrusted input.

Native code owns privileged operations. Validate origins, structures, sizes, operations and destinations. Never expose a general shell, arbitrary filesystem access or unrestricted network proxy to the webpage.

Use an application-controlled browser profile. Do not copy Chrome cookies, bypass authentication restrictions or disable browser security controls.

Choose a narrow local transport after feasibility testing. Native interprocess communication or a protected loopback service are candidates, not installed capabilities.

A backend started by the application requires ownership tracking and a shutdown policy. Never terminate an unrelated service merely because it uses the expected port.

One executable to launch does not mean no runtime, supporting files, browser processes or external editable documentation. Runtime packaging and profile retention remain open.

## Optional reviewed CLI execution

Status: investigation proposed; unrestricted implementation is not approved.

The prototype must not execute captured conversation code. If separately approved, start with a task runner, not a full interactive terminal.

Review the exact script, interpreter, arguments and working directory in native UI. Require Run Once approval tied to those contents and configuration. Changes invalidate approval.

Default to disabled execution, normal privileges and a fresh process. No automatic elevation, chaining, retries, dependency installation or result submission.

Capture output, errors and exit status for review without silently replacing the clipboard. Stopping a process does not undo its side effects. Do not describe this as a sandbox.

Quick responses, profile changes and webpage content cannot authorize execution. Fixed future Workbench operations remain distinct from arbitrary script execution.

## Content Workbench boundary

Recommendation only: preserve the Python Workbench, begin with read-only integration, and introduce versioned data and operation contracts before considering a native front end.

Keep domain validation, safe saves and exports under Workbench ownership. Schema compatibility alone does not preserve business rules, draft semantics or export behavior.

A complete Python-to-C# rewrite is not approved. Historical repository snapshots are not current local-state evidence. Legacy ZScript/PK3 exports do not establish a Unity import pipeline.

## Reported environment snapshot

Source: user-returned inspection output on November 24, 2026. These observations are not build or runtime acceptance.

- Windows registry: ProductName Windows 10 Pro; DisplayVersion 25H2; build 26200.10075. Preserve the reported discrepancy rather than infer the marketed OS name.
- Windows PowerShell 5.1.26100.10068; 64-bit process.
- Rider 2026.2.0.2 executable and registration present.
- dotnet host found; no SDK directories reported in inspected locations. SDK availability remains unestablished.
- WebView2 Runtime registered as 157.0.4341.60; embedded use untested.
- Visual Studio Build Tools 2026 and Windows SDK registrations present; workloads unverified.
- DSX and spacedesk registrations present.
- DualSense Wireless Controller and two virtual-controller buses enumerated with status OK; functional input and forwarding untested.
- PowerShell 7 executable not found on PATH; not established as required.

## Isolated feasibility plan

First persist reviewed scope and limitations. Then establish SDK/build readiness without assuming the old launcher compiler is suitable.

Build one isolated native-host prototype before two production applications. Use the existing Reader content/server where practical and an isolated browser profile. Prototype paths require approval.

Demonstrate Reader loading, then Perplexity authentication and the intended conversation. Next test response boundaries, deliberate draft insertion without submission, reversible Focus View and native/web focus transitions.

Evaluate controller input, touch navigation, rebinding and JSON profile save/load. Choose the framework and input backend from bounded evidence.

Only then evaluate validated cross-app transfer and production migration. If Perplexity embedding fails, retain a native Reader plus the existing browser Companion as a documented fallback.

Acceptance gates:

- Reader loads and navigates.
- Perplexity authentication and intended thread work.
- A completed response is identified and captured accurately.
- Draft insertion is recognized without submission.
- Focus View reverses without lost controls or drafts.
- Package validation and duplicate handling work.
- Native/web focus and basic controller navigation work.
- Rebinding and profile save/load preserve safe recovery.

Record source inspection, parsing, compilation, installation, manual review, runtime tests and acceptance separately.

## Deferred enhancements and open decisions

Optional, not committed to the first release: source-editor opening, change notifications and guarded rebuilds, comparison views, health diagnostics, execution journals, window-layout restoration, taskbar shortcuts, command palette, listening mode and recovery center.

Open choices: WPF/WinUI, .NET target, SDK/package versions, WebView2 deployment, controller backend/C# integration, browser profile retention, transport, storage paths, exact themes, authentication compatibility and CLI execution policy.

Study references such as Playnite, QuickLook, Flow Launcher and WebView2 samples are not adopted dependencies or audited code-reuse sources.

## Persistence and verification boundary

This topic and its structured register preserve requirements and planning evidence. Their existence does not establish native application implementation.

Use topic-based storage under the confirmed DoDA root. Do not introduce GZSelaco batch folders.

Preserve the existing Reader and Companion verification records. Do not promote historical results or close unresolved checks without new evidence.

Operational scripts shall copy reports to the clipboard. Bound report batches and require a continuation prompt before copying the next batch. The configured character cap is not a detected platform limit.

Manual document review is user-confirmed PASS; native implementation and runtime validation remain pending.

## Manual documentation review

On November 24, 2026 at 09:41 EST, the user replied `PASS` to the requested manual review of the generated Native Applications page, its navigation and contents, structured-register link, related documentation links, and scope distinctions.

Evidence: user message `PASS`, following documentation integration run `20261124-093815-f6ffe4d7`. Structured record: `NA-029`.

This is a user-reported documentation review result. It is not independent browser automation, native application implementation, authentication compatibility, controller testing or runtime acceptance.

Reviewed baseline identities:

- Editable Markdown SHA256: `3762D823F41A8B90661429136B02FBD7D8951A921A4C19CDE093263E1C6C223E`.
- Generated HTML SHA256: `019C358842F71D964CAC311CCB912E9AFB0C40F9CFE674879FC849E27130DB80`.
- Structured register SHA256: `CB4AF793F6C217218E321D4A13FC3A92C98956163D8CBE68F924B569D1DD280D`.

These hashes identify the reviewed baseline, not the revised files containing this review entry. This appended entry and its regenerated presentation are not claimed to have received a separate manual review.

## SDK readiness inspection - November 24, 2026

Source: all six user-returned batches of inspection run `20261124-100109-9d5b86f6`, captured November 24, 2026 at 10:01 EST. Structured records: `NA-030` through `NA-035`.

Readiness result: no SDK was discoverable through either inspected dotnet host. Modern SDK-based native prototype build readiness is not established. This bounded result is not proof of global SDK absence and does not establish that every possible build route is unavailable.

### Dotnet hosts and installed runtimes

The x64 host at `C:\Program Files\dotnet\dotnet.exe` reported host version 10.0.15 and architecture x64. `--list-sdks` exited 0 with empty output; `--info` explicitly reported no SDKs found.

Its reported runtimes were Microsoft.NETCore.App and Microsoft.WindowsDesktop.App, each at 6.0.11, 9.0.23 and 10.0.15.

The x86 host at `C:\Program Files (x86)\dotnet\dotnet.exe` reported host version 10.0.10 and architecture x86. Its SDK query also exited 0 with empty output, and `--info` explicitly reported no SDKs found.

Its reported runtimes were Microsoft.AspNetCore.App, Microsoft.NETCore.App and Microsoft.WindowsDesktop.App, each at 8.0.29, 9.0.18 and 10.0.10.

Host SHA256 identities:

- x64: `0A1B7CA731245DE1F267A9C3C4D1EF8705E0821923FCDD6E0D61C31132F51240`.
- x86: `6670E43102D64EE62A76D74083F14DCADB7DD21D8CA38390EF5551DF13477072`.

These runtime observations do not establish SDK or compilation availability. The inspected standard roots lacked `sdk`, `packs/Microsoft.NETCore.App.Ref` and `packs/Microsoft.WindowsDesktop.App.Ref` directories. Trailing-slash variants repeated the same roots; they are not additional installations.

No DOTNET_ROOT-family variable was reported in the invoking process. The host information commands ran with the Windows directory as their working directory. Their `global.json: Not found` output is not a search of project directories or the workstation.

### Build Tools and WebView2 cache

vswhere reported Visual Studio Build Tools 2026 at `C:\Program Files (x86)\Microsoft Visual Studio\18\BuildTools`, installation version 18.8.12023.21 and display version 18.8.2.

The installer instance reported complete, launchable, non-prerelease and not requiring reboot. A separate `Microsoft.Component.MSBuild` requirement query returned the same installation path.

This establishes installer-reported MSBuild component presence, not a successful MSBuild invocation, a desktop workload inventory, .NET SDK availability or compatibility with a selected project.

The inspected WebView2 NuGet cache path `C:\Users\nicka\.nuget\packages\microsoft.web.webview2` was absent. This does not rule out other package caches, prove network restore availability or invalidate the earlier WebView2 Runtime registration. Runtime registration and SDK/package availability are separate evidence.

### Limitations and next gate

The inspection reported before/after hash preservation for the architecture Markdown, register, HTML, navigation, builder and Markdown renderer. It intentionally performed no build, restore, installation or inspected-script execution. Query tools may perform their own housekeeping; no system-wide no-write guarantee was asserted.

Rider-managed and other custom SDK locations may remain undiscovered. The vswhere description contained a character-decoding artifact; that prose was not used as readiness evidence.

No .NET target, SDK version, framework or package version is selected by this entry. No native compilation, Reader hosting, Perplexity authentication, controller input or profile tests have passed.

Next: determine whether a suitable custom/Rider SDK exists, or obtain approval for an explicitly selected SDK acquisition plan. Do not install automatically or begin a prototype build on the strength of runtime or Build Tools registration alone.

This entry supplements historical records NA-017 and NA-021 without rewriting their original observations. NA-029 remains a manual PASS for its recorded baseline, not for this newly appended section. Manual review of this section and native runtime acceptance remain pending.

## Rider-bundled SDK candidate - November 24, 2026

Source: complete user-returned inspection run `20261124-103420-fcfafe8d`, November 24, 2026 at 10:34 EST. Structured records: `NA-036` through `NA-038`.

### Discovery and identity

Rider settings file `C:\Users\nicka\AppData\Roaming\JetBrains\Rider2026.2\options\path.macros.xml` contained a reference to:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`

The file was found. Its reported file version was `10,0,526,15411`, with SHA256 `8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`.

An adjacent SDK candidate directory was found:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\sdk\10.0.201`

The following files were reported present relative to that candidate directory:

- `MSBuild.dll`
- `Sdks/Microsoft.NET.Sdk/Sdk/Sdk.props`
- `Sdks/Microsoft.NET.Sdk.WindowsDesktop/Sdk/Sdk.props`

The executable file version and SDK directory name identify different things. Do not substitute either for an executed SDK-version query.

A reference in path.macros.xml does not establish that Rider uses this executable as the selected project build toolset.

### Scope and limitations

The user .dotnet directory at `C:\Users\nicka\.dotnet` was absent.

The bounded search visited 733 directories and considered 75 settings files. It searched the discovered roaming Rider, roaming Rider2026.2, local Rider2026.2 and local JetBrains Shared roots.

The search stopped at depth 5 and excluded directories named logs, log, caches, cache, plugins, jbr, node_modules, .git and _backups. Depth limits were reported in local agent/runtime, browser-cache, project-cache and ReSharper transient branches. Directory names not exactly matching the exclusion list could still be visited.

Settings extraction covered only absolute Windows paths ending in dotnet.exe or MSBuild.exe within the selected settings files. Macro-based, other representations and solution-specific settings may remain undiscovered.

No discovered program was invoked. No Rider process was launched or project opened. No download, restore, build or intentional file write was performed. Before/after hashes of the architecture Markdown, register and HTML were reported preserved.

### Effect on the readiness assessment

A Rider-bundled SDK candidate is now established by file discovery, qualifying the earlier bounded standard-root result. NA-030 through NA-035 remain historical evidence of the standard-host inspection; they must not be read as workstation-wide SDK absence.

SDK functioning, architecture reported by execution, SDK resolution, reference-pack completeness, compiler operation, selected-target compatibility, package restore and suitability for an independent native application remain unverified.

Do not change PATH, Rider settings, SDK files or project configuration on this evidence alone. Do not install another SDK merely because the standard hosts reported none.

After this finding is persisted, the next bounded check is an explicit-path information query against the discovered executable, with its identity rechecked. Such a query is not a build and cannot establish native runtime acceptance.

Manual review of the previously appended SDK findings remains pending. GO was authorization to continue, not a manual PASS. This new section is likewise not manually accepted. Native implementation and runtime gates remain pending.

## Explicit Rider host information - November 24, 2026

Source: complete user-returned run `20261124-105236-bc178653`, captured November 24, 2026 at 10:52 EST. Structured records: `NA-039` through `NA-041`.

### Executed information queries

The explicitly invoked executable was:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`

Its SHA256 matched `8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868` before invocation and was reported preserved afterward.

Queries `--list-sdks`, `--list-runtimes` and `--info` each exited 0 with empty stderr. Working directory: `C:\WINDOWS`.

The host recognized SDK `10.0.201` under its adjacent `sdk` directory. The information report identified:

- SDK version: `10.0.201`; commit `4d3023de60`.
- MSBuild version metadata: `18.3.0-release-26153-122+4d3023de6`.
- Workload version metadata: `10.0.200-manifests.0793c108`.
- Host: `10.0.5`, architecture `x64`, commit `a612c2a105`.
- Runtime identifier: `win-x64`; reported Windows version `10.0.26200`.

SDK base path:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\sdk\10.0.201\`

The reported bundled runtimes were Microsoft.AspNetCore.App, Microsoft.NETCore.App and Microsoft.WindowsDesktop.App, each version `10.0.5`.

This SDK-reported MSBuild metadata is distinct from the separately inspected Visual Studio Build Tools installation version. No MSBuild project was executed.

### Workloads and reference-pack inventory

The host reported no installed workloads and no installed workload sets. Its suggestion to run workload restore is informational output, not an approved action or evidence that a particular prototype requires additional workloads. No workload restore was performed.

Version directory `10.0.5` was found under each adjacent pack root:

- `packs/Microsoft.NETCore.App.Ref`
- `packs/Microsoft.WindowsDesktop.App.Ref`
- `packs/Microsoft.AspNetCore.App.Ref`

Directory presence does not establish complete or valid reference-pack contents.

### Qualification and next gate

This advances NA-036 and NA-038 from file discovery to an SDK recognized through successful explicit-host information queries. Preserve their historical evidence and limitations; do not rewrite them as if execution had already occurred.

The standard-host negative results remain specific to their original locations. The workstation must not be described as having no discoverable SDK.

The inspected DOTNET_ROOT-family, DOTNET_MULTILEVEL_LOOKUP, DOTNET_ROLL_FORWARD, DOTNET_MSBUILD_SDK_RESOLVER_CLI_DIR and MSBuildSDKsPath variables were empty in the invoking process. Telemetry/first-experience/no-logo/workload-notification controls were set only on the query processes.

The reported absence of global.json applies to the query context, not an exhaustive search or an approved future project configuration.

The architecture Markdown, CSV, HTML and invoked executable hashes were reported preserved. No intentional file writes, PATH/settings changes, installation, restore, build or project execution occurred. Tool or OS housekeeping was not ruled out.

SDK information-query operation is established; compilation readiness remains unproved. Compiler operation, project SDK resolution in an actual project, target compatibility, package restore, WebView2 package availability and native runtime behavior remain pending.

Before compilation, define and approve an isolated test directory, project contents, target and exact commands. Any restore, network access or package acquisition must have explicit boundaries. Do not create a production application or modify Rider's installation.

No framework or production .NET target is selected by these observations. Manual review of SDK findings remains pending; prior GO messages are not recorded as manual PASS results.

## HTML static and render verification - November 24, 2026

Source: complete user-returned verification run `20261124-105742-f7cbe38e`, performed November 24, 2026 at 10:57 EST. Structured record: `NA-042`.

Result: the tested Native Applications HTML baseline passed the bounded static/render checks. This is a user-returned execution report, not independent execution by the assistant.

Tested baseline identities:

- Markdown SHA256: `5210286EC39EDB45FE3434704FA1082E6EED663C5D084305C82080F8CE4B22CB`.
- Register SHA256: `C606DF900DD5ECA17487584EDEA0DC80DCC194B62ADFA9635FB30F8E1AFE584D`.
- HTML SHA256: `15268E7E7E8F285F69D4797A3EA86D5D12F170D691750D6C87AFD3277FD8311A`.

A fresh staged documentation build matched the installed page after retaining its UTF-8 BOM and line-ending convention for comparison. The expected title, register link, explicit-host evidence, versions, record range and pending-review boundary were found.

The report counted 31 HTML IDs with no duplicates, 48 checked local file references and 29 checked HTML fragments. Two external/inline references were not fetched. These are reference/check counts, not necessarily counts of distinct destination files.

The builder also reported 11 generated files matching rendered content and zero unresolved local links. The tested register contained 41 records, the exact eleven-column schema and unique ordered identifiers NA-001 through NA-041.

All inventoried live-site file identities remained unchanged. Temporary staging was removed. No SDK invocation, package restore or native build was performed.

Limitations: these were bounded attribute/ID and render-comparison checks, not full HTML conformance validation, HTTP endpoint testing, browser automation, visual review or interactive acceptance. Manual SDK-findings review and native runtime gates remain pending.

Verification credit applies to the hashes above. This appended evidence entry, its added record and its regenerated presentation were not part of that tested baseline. Their subsequent persistence and byte verification do not retroactively give them the preceding static-check counts or manual acceptance.

## Approved isolated WPF compilation plan - November 24, 2026

Structured record: `NA-043`. The user approved the preceding compilation-test plan with "go" on November 24, 2026 at 11:03 EST. Approval concerns this bounded probe, not production architecture selection or runtime acceptance.

Current state: plan approved; test directory creation, SDK execution, restore and compilation have not been performed by this documentation integration. A guarded execution block follows only after paired persistence is verified.

### Scope and location

Proposed exclusive test directory: `E:\Dev\DoDA-Native-Feasibility\wpf-compile-001`. Stop if it already exists; do not reuse or overwrite it. Verify relevant parent paths before creating the directory.

Use only the previously verified Rider-bundled dotnet host. Resolve its exact path and expected identity from existing recorded evidence and recheck them before execution. If those values cannot be established, stop for the smallest bounded inspection; do not guess or use a PATH-resolved host.

Pin SDK `10.0.201` without roll-forward. The `net10.0-windows` target and WPF usage are probe-specific, not a production framework decision.

Compile a library referencing `System.Windows.Window`. Do not launch an output, create a window, run XAML, install a workload or SDK, repair an installation, publish an application, or create a Reader/Companion prototype.

### Exact proposed inputs

The future guarded wrapper creates these four project/configuration inputs. Private cache directories, build outputs and execution logs are additional approved probe artifacts under the test directory.

`global.json`:

```json
{
  "sdk": {
    "version": "10.0.201",
    "rollForward": "disable",
    "allowPrerelease": false
  }
}
```

`NuGet.Config`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
  </packageSources>
  <fallbackPackageFolders>
    <clear />
  </fallbackPackageFolders>
  <auditSources>
    <clear />
  </auditSources>
</configuration>
```

`WpfCompileProbe.csproj`:

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0-windows</TargetFramework>
    <OutputType>Library</OutputType>
    <UseWPF>true</UseWPF>
    <EnableDefaultCompileItems>false</EnableDefaultCompileItems>
    <ImplicitUsings>disable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <NuGetAudit>false</NuGetAudit>
  </PropertyGroup>
  <ItemGroup>
    <Compile Include="Probe.cs" />
  </ItemGroup>
</Project>
```

`Probe.cs`:

```csharp
namespace DoDA.NativeFeasibility;

public static class Probe
{
    public static System.Type WindowType =>
        typeof(System.Windows.Window);
}
```

### Restore and execution boundaries

Use process-local CLI-home, package-cache, HTTP-cache and temporary paths within the probe directory. Do not change persistent user or machine settings. Capture the resulting process environment restrictions and restore the caller environment if it is temporarily changed.

Run from the probe directory. Disable ancestor Directory.Build.props, Directory.Build.targets and central package-property imports for both project commands. Pin SDK selection using the local global.json. Capture command lines, bounded logs, exit codes, input identities and output identities.

Principal commands, with the host placeholder resolved and verified before execution:

```text
"<verified Rider dotnet.exe>" --version

"<verified Rider dotnet.exe>" restore WpfCompileProbe.csproj --configfile NuGet.Config --packages .packages -p:NuGetAudit=false -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false

"<verified Rider dotnet.exe>" build WpfCompileProbe.csproj --no-restore --configuration Debug -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false
```

Use no PackageReference, WebView2 package, controller library or third-party dependency. Restore uses the explicit empty-source configuration and disables NuGet auditing for this probe only. No remote source, fallback SDK, installation or repair may be added in response to failure.

These are configuration-level restrictions, not a network sandbox or proof of zero network activity. Do not claim physical network isolation without separate enforcement and evidence. If a hard no-network guarantee is required, stop before execution for an approved enforcement method.

Use an explicit timeout and stop on SDK mismatch, timeout, restore failure, build failure or unexpected writes. Do not run the build unless restore succeeds. Do not run the resulting library. Preserve failed-test evidence; do not automatically retry with changed settings.

### Interpretation and persistence gates

A successful build would establish only that the exact recorded SDK compiled the exact recorded WPF-referencing library under the observed conditions. It would not establish XAML compilation, application startup, WebView2 availability, authentication, controller support, UI behavior, publishing, production compatibility or runtime acceptance.

Failure is evidence to inspect, not authorization to install or download missing components. The currently recognized SDK and reported reference-pack directories do not prove this probe can compile.

Before execution, verify this plan's Markdown/register integration and generated presentation. After execution, persist the observed result and limitations in the same documentation/register workflow. Keep prior HTML verification credit tied to the baseline in NA-042. Manual SDK-findings review and native runtime gates remain pending.

### Public documentation basis

These sources explain tool behavior; they are not evidence that the DoDA probe has run or passed.

- [Microsoft Desktop SDK properties](https://learn.microsoft.com/en-us/dotnet/core/project-sdk/msbuild-props-desktop): Windows-specific target and UseWPF configuration.
- [global.json SDK selection](https://learn.microsoft.com/en-us/dotnet/core/tools/global-json): exact SDK pinning with disabled roll-forward.
- [dotnet restore](https://learn.microsoft.com/en-us/dotnet/core/tools/dotnet-restore): explicit configuration and restore behavior.
- [NuGet configuration reference](https://learn.microsoft.com/en-us/nuget/reference/nuget-config-file): clear semantics and configured sources.
- [NuGet auditing](https://learn.microsoft.com/en-us/nuget/concepts/auditing-packages): audit configuration and NuGetAudit property.

## Isolated WPF-reference compilation result - November 24, 2026

Structured records: `NA-044` (compilation result) and `NA-045` (restore diagnostic). This records execution of the approved NA-043 plan; it does not rewrite that historical plan record.

Source: complete user-returned execution report `20261124-110849-36d30603`, November 24, 2026, 11:08:49 through 11:08:55 EST. The assistant did not independently execute the probe. The integration wrapper rechecks retained input, log, output and assets hashes against that report before writing.

Probe directory: `E:\Dev\DoDA-Native-Feasibility\wpf-compile-001`.

### Observed result

The explicitly invoked Rider host was `C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`, with reported SHA256 `8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`.

From the pinned probe directory, `--version` returned `10.0.201`, exit 0. Explicit restore using the probe NuGet.Config and private package path exited 0. The subsequent Debug build with `--no-restore` exited 0 and reported 0 warnings and 0 errors.

The project targeted `net10.0-windows`, enabled WPF, produced a library, and referenced `System.Windows.Window` through the approved Probe.cs. The resulting `bin\Debug\net10.0-windows\WpfCompileProbe.dll` was 4096 bytes.

The report recorded zero package-type libraries in project.assets.json. This does not prove zero network traffic or absence of all SDK-provided dependencies. Package-source restrictions were configuration-level controls, not a network sandbox.

Child-process overrides used private CLI/cache/temp paths, telemetry opt-out, disabled workload resolution/update notification, disabled ancestor project imports, single-node execution, no node reuse and no shared compiler. These describe configured controls, not exhaustive observation of every SDK side effect.

### Restore diagnostic retained separately

Restore stderr was not empty. It included first-use welcome text and:

```text
An issue was encountered verifying workloads. For more information, run "dotnet workload update".
```

Restore still exited 0, and the following build succeeded. The build's 0-warning count must not be represented as absence of all diagnostics across the session.

The cause of the workload-verification diagnostic remains unresolved. This result does not prove workloads are healthy, missing, necessary for the probe, or in need of repair. Do not run the suggested update or install/repair anything without a separately reviewed and approved action. No such action is required to record this observed probe pass.

### Coverage and unresolved gates

This advances readiness from SDK recognition alone to an observed successful compilation of this exact WPF-referencing library under the recorded conditions.

It does not establish XAML compilation, application startup, window creation, WebView2 availability, authentication, controller support, UI behavior, publishing, production framework adoption or native runtime acceptance. No output was launched by the probe wrapper.

The execution report states that tracked documentation, host and probe-input identities remained unchanged. Those checks were not exhaustive filesystem-write or network monitoring. Probe files and logs were retained.

Manual SDK-findings review and native runtime gates remain pending. Prior HTML static verification credit remains tied to the baseline in NA-042; regeneration of this evidence section does not extend that credit recursively.

### Retained evidence identities

Paths below are relative to the probe directory. The hashes identify retained artifacts; they are not claims of reproducible binary output on other machines.

| Artifact | SHA256 |
| --- | --- |
| `global.json` | `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03` |
| `NuGet.Config` | `B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E` |
| `WpfCompileProbe.csproj` | `898590AC7CCF4D228D795C6A981BAAB44A521195BB811690E7523FE633270639` |
| `Probe.cs` | `CE7DD4CE55CF8E803BCBA0469DBEFFEB586FD3B53D90F27C18D3B5B5065917C0` |
| `01-version.stdout.log` | `47DFED4674E75692B32E63AB0C41341F610AA307494CFAE8DEE6FF6872C9E3D5` |
| `01-version.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `02-restore.stdout.log` | `BC51313A9C04060509F819ACAB19FA49018AB84A4016BA95FA01E0E37920E6E3` |
| `02-restore.stderr.log` | `B297CF6EDDA59B6B981978A338C6EEE1B074146F89A5C1A5280DE405EF815F2A` |
| `03-build.stdout.log` | `4AD3F4F7FE48193541F41E0A2D1FC535A422E21C5D5EB716F5AD3F1023612C72` |
| `03-build.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `bin\Debug\net10.0-windows\WpfCompileProbe.dll` | `32B94477F9725741F01354898B29FAFF3711FB44F8A46A7889A0BA7A7BAE394E` |
| `obj\project.assets.json` | `E56223D1B49461C4652D6E08D64DF0CEA6A678E6AD9434A469249510B9DD0A19` |
| `probe-report-20261124-110849-36d30603.txt` | `7020DB5B067A8B1E1A61E2A315B179698BC88BDE8D44C535983508C51F26EC90` |

## Approved isolated XAML compilation plan - November 24, 2026

Structured record: `NA-046`. The user approved the XAML-only gate with "go / approved" on November 24, 2026 at 11:15 EST. Exact minimal inputs and command boundaries are specified below for the execution wrapper.

Current state: plan approved; paired persistence must be verified before the execution block is supplied. This documentation integration does not create the probe directory or invoke the SDK.

### Scope

Exclusive probe directory: `E:\Dev\DoDA-Native-Feasibility\wpf-xaml-compile-001`. Stop if it already exists. Verify parent paths and refuse reparse paths before creation. Leave the earlier `wpf-compile-001` probe unchanged.

Use the same explicit Rider host:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`

Expected host SHA256:

`8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`

Recheck the host identity before execution. Pin SDK 10.0.201 with roll-forward disabled. Use net10.0-windows and WPF only for this isolated probe; no production-framework adoption is implied.

Build a library containing a minimal XAML UserControl and code-behind that calls InitializeComponent. Do not load the compiled library, instantiate the control, create a window, launch an application or run output code.

### Exact five project/configuration inputs

`global.json`:

```json
{
  "sdk": {
    "version": "10.0.201",
    "rollForward": "disable",
    "allowPrerelease": false
  }
}
```

`NuGet.Config`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
  </packageSources>
  <fallbackPackageFolders>
    <clear />
  </fallbackPackageFolders>
  <auditSources>
    <clear />
  </auditSources>
</configuration>
```

`WpfXamlCompileProbe.csproj`:

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0-windows</TargetFramework>
    <OutputType>Library</OutputType>
    <UseWPF>true</UseWPF>
    <EnableDefaultCompileItems>false</EnableDefaultCompileItems>
    <EnableDefaultPageItems>false</EnableDefaultPageItems>
    <ImplicitUsings>disable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <NuGetAudit>false</NuGetAudit>
  </PropertyGroup>
  <ItemGroup>
    <Compile Include="ProbeControl.xaml.cs" />
    <Page Include="ProbeControl.xaml" />
  </ItemGroup>
</Project>
```

`ProbeControl.xaml`:

```xml
<UserControl x:Class="DoDA.NativeFeasibility.Xaml.ProbeControl"
             xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
             xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
  <Grid>
    <TextBlock Text="DoDA XAML compilation probe" />
  </Grid>
</UserControl>
```

`ProbeControl.xaml.cs`:

```csharp
namespace DoDA.NativeFeasibility.Xaml;

public partial class ProbeControl : System.Windows.Controls.UserControl
{
    public ProbeControl()
    {
        InitializeComponent();
    }
}
```

The constructor is compiled, not called by this test. Private cache directories, intermediate files, output files and execution logs are additional probe artifacts confined by the wrapper's configured paths to the new probe directory.

### Execution and restore controls

Run from the new probe directory in a normal non-administrator session. Verify the current documentation baseline and exact host identity first. Capture hashes of all five inputs before and after execution.

Use child-process-only environment overrides with private CLI-home, package-cache, HTTP-cache, plugin-cache and temporary paths. Apply the same telemetry opt-out, disabled workload resolver/update notification, single-node execution, no node reuse and no shared compiler controls as the preceding probe.

Disable ancestor Directory.Build.props, Directory.Build.targets and central package-property imports for both project commands. Do not change persistent user settings, PATH, Rider settings, SDK files or Unity documentation.

Principal commands:

```text
"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" --version

"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" restore WpfXamlCompileProbe.csproj --configfile NuGet.Config --packages .packages -p:NuGetAudit=false -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" build WpfXamlCompileProbe.csproj --no-restore --configuration Debug -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false
```

Allow 30 seconds for SDK selection and 120 seconds each for restore and build. Capture separate stdout/stderr logs with the preceding probe's size bound of 2 MB per stream; stop if a bound is exceeded. Do not build after failed restore. Preserve all diagnostics, including nonempty stderr on a successful command.

Use no PackageReference, WebView2 or third-party library. Restore uses only the explicit empty-source configuration; no fallback source or acquisition is authorized. These are configuration restrictions, not a network sandbox or proof of zero network traffic.

Stop on SDK mismatch, changed inputs, timeout, restore/build failure, unexpected package-library entries or failed preservation checks. Do not retry with changed settings, install components, update workloads, repair the SDK or publish anything.

### Evidence required and interpretation

Capture the selected SDK, full commands, working directory, exit codes, logs and hashes. Verify a nonempty WpfXamlCompileProbe.dll under the expected Debug/net10.0-windows output directory.

Also inspect the generated intermediate evidence for ProbeControl: generated source containing InitializeComponent and compiled BAML. Record exact observed paths and hashes. Expected candidate paths under obj/Debug/net10.0-windows are ProbeControl.g.cs and ProbeControl.baml; these are prospective expectations, not claims that files already exist.

If the build succeeds but those artifacts cannot be established, report the build result separately and leave the stronger XAML-evidence gate unresolved. Do not launch the library to fill an evidence gap.

Check restore assets for unexpected package-type libraries. Recheck input identities, tracked documentation/host identities and the earlier probe's tracked evidence without modifying the earlier probe. Such checks are bounded preservation evidence, not exhaustive monitoring of all filesystem writes.

A successful result would establish only the observed XAML/code-behind compilation for this exact probe. It would not establish XAML loading, constructor execution, visual correctness, application startup, WebView2, authentication, controller support, publishing or native runtime acceptance.

Retain the workload-verification diagnostic already recorded in NA-045. It is not an instruction to update workloads. Manual SDK-findings review remains pending. The prior result NA-044 and historical HTML-verification baseline NA-042 retain their original scope.

After execution, persist the observed result, diagnostics, artifact evidence, limitations and unresolved questions in the existing Markdown/register/HTML workflow before another research capture or test.

## Isolated XAML compilation result - November 24, 2026

Structured records: `NA-047` (XAML compilation result) and `NA-048` (restore diagnostic recurrence). This records execution of the approved NA-046 plan without rewriting its historical plan status.

Source: complete user-returned execution report `20261124-111942-4ab72a54`, November 24, 2026, 11:19:42 through 11:19:47 EST. The assistant did not independently execute the probe. The integration wrapper rechecks retained input/log/artifact identities, reported artifact sizes and the retained report before writing.

Probe directory: `E:\Dev\DoDA-Native-Feasibility\wpf-xaml-compile-001`.

### Observed compilation and artifact result

The explicit Rider host was `C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`, with reported SHA256 `8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`.

The pinned probe selected SDK 10.0.201. Version query, explicit restore and subsequent Debug build with --no-restore each exited 0. The build reported 0 warnings and 0 errors; this count applies to the build, not all session diagnostics.

The project targeted net10.0-windows and compiled a WPF library with ProbeControl.xaml as an explicit Page item and ProbeControl.xaml.cs as explicit code-behind. The code-behind constructor calls InitializeComponent, but the wrapper did not instantiate the control.

Observed artifacts:

- `bin\Debug\net10.0-windows\WpfXamlCompileProbe.dll`: 6144 bytes.
- `obj\project.assets.json`: 21985 bytes; zero package-type libraries reported and rechecked.
- `obj\Debug\net10.0-windows\ProbeControl.g.cs`: 3062 bytes; expected partial ProbeControl class and InitializeComponent method found and rechecked.
- `obj\Debug\net10.0-windows\ProbeControl.baml`: 814 bytes; nonempty expected compiled-markup artifact, not loaded or rendered.

The successful build and generated artifacts establish the bounded compilation gate for this exact XAML/code-behind probe. They do not establish runtime XAML loading, resource resolution during control creation or visual correctness.

### Restore diagnostic recurrence

Restore stderr again included first-use welcome text and:

```text
An issue was encountered verifying workloads. For more information, run "dotnet workload update".
```

The retained stderr SHA256 matches the earlier restore stderr recorded in NA-045. This establishes identical retained stderr bytes for these two runs, not a proven common cause or workload-health assessment.

Restore exited 0 and the following build succeeded. The diagnostic therefore did not block these observed builds. Its cause remains unresolved; no workload update, installation or repair is authorized by the diagnostic or by this result.

### Controls, preservation and limitations

The report records private child-process CLI/cache/temp paths, telemetry opt-out, disabled workload resolution/update notification, disabled ancestor imports, single-node execution, no node reuse and no shared compiler. Commands, working directory, timeouts and full captured stdout/stderr are retained in the probe report and logs.

The explicit empty-source restore configuration is not a network sandbox or traffic-monitoring result. Zero package-type libraries in assets does not prove zero network traffic or absence of SDK-provided dependencies.

Tracked documentation, host, thirteen earlier-probe evidence identities and five new probe inputs were reported unchanged. These are bounded checks, not exhaustive filesystem-write monitoring. This integration verifies retained XAML-probe artifacts without rerunning the SDK, loading output code or modifying either probe.

Library loading, control instantiation and output launch were not performed. Application startup, runtime XAML loading, visual review, WebView2, authentication, controller support, publishing and native runtime acceptance remain untested. Manual SDK-findings review remains pending.

NA-044 and NA-047 retain distinct reference-library and XAML-compilation scopes. No production framework or deployment decision follows automatically. Historical HTML verification remains tied to the baseline in NA-042.

### Retained evidence identities

Paths below are relative to the XAML probe directory. Hashes identify these artifacts; they do not claim reproducible output on other machines.

| Artifact | SHA256 |
| --- | --- |
| `global.json` | `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03` |
| `NuGet.Config` | `B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E` |
| `WpfXamlCompileProbe.csproj` | `DB5F27781148D6B3EABA1B50D9EB22351BA54396AC7CDB049D5A0B37617993DB` |
| `ProbeControl.xaml` | `5AB76C4B58698AA5E1FDCACD07253B43409DBF03DA66E2EA30175CF573E7028E` |
| `ProbeControl.xaml.cs` | `9F89A3425694CD686E3DB262C4CD138596E50C0D911EDB16ADB40D257D835654` |
| `01-version.stdout.log` | `47DFED4674E75692B32E63AB0C41341F610AA307494CFAE8DEE6FF6872C9E3D5` |
| `01-version.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `02-restore.stdout.log` | `9A376B1C3AD2F667DD281F69F29EAA958E04AE600CCFF00E2067E4FF1CEF52A3` |
| `02-restore.stderr.log` | `B297CF6EDDA59B6B981978A338C6EEE1B074146F89A5C1A5280DE405EF815F2A` |
| `03-build.stdout.log` | `F5064578F954BEAA1054E5D24D56DD9446E622148FC4470EB08F3DA98B47923E` |
| `03-build.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `bin\Debug\net10.0-windows\WpfXamlCompileProbe.dll` | `B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63` |
| `obj\project.assets.json` | `AE9A608B478426851E7EC5C13392D9DF184863E1016418B9CB7B7C0584673BDE` |
| `obj\Debug\net10.0-windows\ProbeControl.g.cs` | `B6B71301A1F540949B13F5AD0C284B9868A05693FE686FF380AE06DAACD10A89` |
| `obj\Debug\net10.0-windows\ProbeControl.baml` | `D65DB2D04F883E0512B72862310F9FE202766EBC51E5DD831DD4F4D42062112F` |
| `probe-report-20261124-111942-4ab72a54.txt` | `025FEE3EE3C1C33AE8321A8F15B4091ED5920AC743918FE0CC63D5D71C54902B` |

## Approved no-visible-window XAML runtime plan - November 24, 2026

Structured record: `NA-049`. The user approved the preceding no-visible-window runtime gate with "go" on November 24, 2026 at 15:23 EST. This section specifies the minimal harness and execution boundaries for that gate.

Current state: plan approved; paired documentation persistence must be verified before the execution block is supplied. This integration does not create the runtime-probe directory, copy a library, build or execute application code.

### Scope, directories and toolchain

Exclusive runtime-probe directory: `E:\Dev\DoDA-Native-Feasibility\wpf-xaml-runtime-001`. Stop if it already exists. Verify parent paths and refuse reparse paths.

Preserve both earlier probes unchanged. The source library is:

`E:\Dev\DoDA-Native-Feasibility\wpf-xaml-compile-001\bin\Debug\net10.0-windows\WpfXamlCompileProbe.dll`

Expected source-library SHA256:

`B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63`

Copy it exclusively to `lib\WpfXamlCompileProbe.dll` inside the new directory. Verify the source, copied input and build-output copy against this hash before runtime execution. Do not rebuild the earlier probe or load the library into PowerShell ISE.

Use the explicit Rider host:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`

Expected host SHA256:

`8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`

Pin SDK 10.0.201. The target and WPF settings below are probe-specific, not a production-framework decision.

### Exact authored inputs

There are four authored files plus the hash-verified copied library input.

`global.json`:

```json
{
  "sdk": {
    "version": "10.0.201",
    "rollForward": "disable",
    "allowPrerelease": false
  }
}
```

`NuGet.Config`:

```xml
<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <packageSources>
    <clear />
  </packageSources>
  <fallbackPackageFolders>
    <clear />
  </fallbackPackageFolders>
  <auditSources>
    <clear />
  </auditSources>
</configuration>
```

`WpfXamlRuntimeProbe.csproj`:

```xml
<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <TargetFramework>net10.0-windows</TargetFramework>
    <OutputType>Exe</OutputType>
    <UseAppHost>false</UseAppHost>
    <UseWPF>true</UseWPF>
    <EnableDefaultCompileItems>false</EnableDefaultCompileItems>
    <EnableDefaultPageItems>false</EnableDefaultPageItems>
    <ImplicitUsings>disable</ImplicitUsings>
    <Nullable>enable</Nullable>
    <NuGetAudit>false</NuGetAudit>
  </PropertyGroup>
  <ItemGroup>
    <Compile Include="Program.cs" />
    <Reference Include="WpfXamlCompileProbe">
      <HintPath>lib\WpfXamlCompileProbe.dll</HintPath>
      <Private>true</Private>
    </Reference>
  </ItemGroup>
</Project>
```

`Program.cs`:

```csharp
using System;
using System.Threading;
using System.Windows.Controls;
using DoDA.NativeFeasibility.Xaml;

namespace DoDA.NativeFeasibility.Runtime;

internal static class Program
{
    [STAThread]
    private static int Main()
    {
        try
        {
            Console.WriteLine("CHECKPOINT: MAIN_ENTERED");
            Console.WriteLine("RUNTIME_VERSION: " + Environment.Version);
            Console.WriteLine("PROCESS_64BIT: " + Environment.Is64BitProcess);
            Console.WriteLine("APARTMENT: " +
                Thread.CurrentThread.GetApartmentState());

            if (Thread.CurrentThread.GetApartmentState() !=
                ApartmentState.STA)
            {
                throw new InvalidOperationException("STA required.");
            }

            Console.WriteLine("CHECKPOINT: STA_CONFIRMED");
            Console.WriteLine("PROBE_ASSEMBLY: " +
                typeof(ProbeControl).Assembly.Location);

            var control = new ProbeControl();
            Console.WriteLine("CHECKPOINT: CONTROL_CONSTRUCTED");

            if (control.Content is not Grid grid)
            {
                throw new InvalidOperationException(
                    "Expected Grid content.");
            }
            if (grid.Children.Count != 1 ||
                grid.Children is not TextBlock text)
            {
                throw new InvalidOperationException(
                    "Expected exactly one TextBlock.");
            }
            if (!string.Equals(
                text.Text,
                "DoDA XAML compilation probe",
                StringComparison.Ordinal))
            {
                throw new InvalidOperationException(
                    "Unexpected TextBlock text.");
            }

            Console.WriteLine("CHECKPOINT: CONTENT_VERIFIED");
            Console.WriteLine("RESULT: XAML_RUNTIME_CONTENT_PASS");
            return 0;
        }
        catch (Exception exception)
        {
            Console.Error.WriteLine("RESULT: XAML_RUNTIME_CONTENT_FAIL");
            Console.Error.WriteLine(exception.ToString());
            return 1;
        }
    }
}
```

The runtime harness deliberately executes the approved control constructor and its InitializeComponent path in a separate child process. It does not call Show, ShowDialog or Application.Run, create an application window, or start an application message loop. This is a no-visible-window test, not a guarantee that framework internals create no native resources.

### Commands and process controls

Run in a normal non-administrator session from the new directory. Verify the current documentation baseline, host identity and tracked evidence in both earlier probes before and after the test.

Use the preceding probes' child-process-only CLI/cache/temp isolation, telemetry opt-out, disabled workload resolver/update notification, disabled ancestor imports, single-node execution, no node reuse and no shared compiler controls. Do not modify caller environment or persistent user/machine settings.

Principal commands:

```text
"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" --version

"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" restore WpfXamlRuntimeProbe.csproj --configfile NuGet.Config --packages .packages -p:NuGetAudit=false -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" build WpfXamlRuntimeProbe.csproj --no-restore --configuration Debug -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe" exec bin\Debug\net10.0-windows\WpfXamlRuntimeProbe.dll
```

Allow 30 seconds for SDK selection, 120 seconds each for restore/build, and 30 seconds for runtime execution. Capture separate stdout/stderr logs, command lines, exit codes, timestamps and hashes; retain the preceding 2 MB-per-stream polling/post-exit log bound.

Run the runtime command only after successful restore/build, unchanged input checks, expected nonempty harness DLL/deps/runtimeconfig outputs, zero package-type libraries in assets, and verification of the copied probe library in the build output.

Use no dotnet run command, since execution must not trigger an implicit build or restore. Do not load assemblies in PowerShell ISE. Start only the explicit child host with redirected output and no new console window.

The runtimeconfig/deps files are generated outputs: capture their actual contents or relevant framework/dependency fields and hashes before execution. Record observed runtime version and loaded probe path. Do not infer actual runtime selection solely from the SDK version.

### Acceptance, failure and unresolved limits

Require runtime exit code 0 and the expected checkpoint sequence: MAIN_ENTERED, STA_CONFIRMED, CONTROL_CONSTRUCTED, CONTENT_VERIFIED, then XAML_RUNTIME_CONTENT_PASS.

Check that the reported probe assembly path resolves to the verified build-output copy. Record runtime stderr even when the exit code is 0. Missing checkpoints, unexpected paths, exceptions, timeout, changed inputs or preservation failures leave the gate failed or unresolved.

A pass establishes only the observed library loading, STA control construction, compiled-XAML initialization and in-memory Grid/TextBlock/text checks for this exact harness and copied library.

It does not establish layout/rendering, visibility, user input, application message-loop behavior, full application startup, WebView2, authentication, controller support, production deployment or native application acceptance.

No package source, third-party dependency, SDK/workload installation, update, repair, runtime download or automatic fallback is authorized. Empty sources and private caches are configuration restrictions, not a network sandbox or exhaustive filesystem monitoring.

If runtime dependencies are unavailable, stop and preserve the error rather than installing or changing the target. NA-045 and NA-048 workload diagnostics remain recorded and unresolved.

Preserve both prior probes, new inputs, copied library, outputs, logs and report. After execution, persist observed results, exceptions, limitations and unresolved questions through the existing Markdown/register/HTML workflow before advancing. Manual SDK-findings review remains a separate pending gate.

## XAML runtime harness build failure - November 24, 2026

Structured records: `NA-050` (failed runtime-probe attempt) and `NA-051` (retained harness-source finding). The historical NA-049 plan is preserved, not silently repaired or promoted.

Source: complete user-returned report `20261124-160359-d0631782`, November 24, 2026, 16:03:59 through 16:04:05 EST. The assistant supplied the harness. The assistant did not independently run the local probe. Integration rechecks retained input/log hashes and report identity before writing.

Probe directory: `E:\Dev\DoDA-Native-Feasibility\wpf-xaml-runtime-001`.

### Observed outcome

The pinned SDK query returned 10.0.201, exit 0. Explicit empty-source restore exited 0. The harness build exited 1 and reported 0 warnings and 1 error.

The compiler reported CS8121 at Program.cs(40,38): an expression of type UIElementCollection could not be handled by a TextBlock pattern. The same error appears twice in build stdout because the build output repeats it in the summary; this is not evidence of two distinct errors.

The runtime command was not reached. No harness runtime checkpoints, loaded-assembly path, observed application runtime version or control-construction result were established by this attempt.

The report's generic scope footer describes the intended test scope, not evidence that library loading, STA control construction or content checks actually occurred.

### Retained harness-source finding

The reported Program.cs SHA256 is `707983FEBD557306E9581AE5A0262401F60018DDE13111002B4BD9087F7761A5`.

That hash matches the assistant's CRLF/no-BOM reconstruction containing the unindexed collection pattern. The integration wrapper also confirms the pattern directly in the hash-verified retained source:

```csharp
grid.Children is not TextBlock text
```

The intended check was against an individual child, not the Children collection itself. The observed collection-pattern expression agrees with the compiler's UIElementCollection diagnostic.

Do not blame the SDK, workload installation or WPF runtime loading for this harness-source failure. The point at which the intended child selection was lost is not established by this finding. The following bounded comparison records whether the persisted plan code already contains the same text; it does not establish the earlier authoring/transport cause.

Normalized persisted Program.cs hash: 707983FEBD557306E9581AE5A0262401F60018DDE13111002B4BD9087F7761A5. Matches retained Program.cs: True. Persisted code contains unindexed collection pattern: True.

### Diagnostics, preservation and unresolved gates

Restore stderr again included first-use text and the workload-verification issue suggesting dotnet workload update. Its hash matches the earlier diagnostic records NA-045 and NA-048. Restore nevertheless succeeded. The CS8121 source error is the reported build blocker; the workload diagnostic's cause remains unresolved and no update or repair is authorized.

The report states that tracked documentation, host and 29 earlier-probe evidence identities remained unchanged. The four authored inputs and copied library remained unchanged. These are bounded preservation checks, not exhaustive filesystem or network monitoring.

The harness build did not pass. Runtime library loading, compiled-XAML initialization, control instantiation, in-memory content checks, rendering, visible UI, application startup, WebView2 and native application acceptance remain unestablished by this attempt. Earlier successful compile-only records NA-044 and NA-047 retain their original scope.

Preserve this failed probe and its logs. Do not overwrite its Program.cs, rebuild it, install anything or rerun automatically. Any corrected attempt requires a separately specified input change and an approved execution boundary, followed by paired result persistence. Manual SDK-findings review remains separate and pending.

### Retained evidence identities

Paths below are relative to the failed runtime-probe directory. No successful output-library manifest is claimed for this failed build.

| Artifact | SHA256 |
| --- | --- |
| `global.json` | `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03` |
| `NuGet.Config` | `B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E` |
| `WpfXamlRuntimeProbe.csproj` | `6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F` |
| `Program.cs` | `707983FEBD557306E9581AE5A0262401F60018DDE13111002B4BD9087F7761A5` |
| `lib\WpfXamlCompileProbe.dll` | `B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63` |
| `01-version.stdout.log` | `47DFED4674E75692B32E63AB0C41341F610AA307494CFAE8DEE6FF6872C9E3D5` |
| `01-version.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `02-restore.stdout.log` | `06407632E60215CD90D38085400307845E702A06B656EC227B6672FECA658B9A` |
| `02-restore.stderr.log` | `B297CF6EDDA59B6B981978A338C6EEE1B074146F89A5C1A5280DE405EF815F2A` |
| `03-build.stdout.log` | `CD07ACF54D6664A9554E635DB431E06D39789C7A49C74E58DC6AE0E4888F6264` |
| `03-build.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `probe-report-20261124-160359-d0631782.txt` | `4FFF5E239918AEECD697AB789EBCA250F847C23842DB9CBB458D748F626CDF08` |

## Approved corrected XAML runtime attempt - November 24, 2026

Structured record: `NA-052`. The user approved the proposed enumeration-based correction and new runtime-002 directory with "go / approved" on November 24, 2026 at 16:09 EST.

Current state: corrected plan approved; paired persistence must be verified before executing it. This documentation integration neither modifies the failed probe nor creates the new probe.

### Delta from NA-049

Use a new exclusive directory:

`E:\Dev\DoDA-Native-Feasibility\wpf-xaml-runtime-002`

Stop if it already exists. Preserve runtime-001, both earlier compilation probes, their reports and logs unchanged.

Keep the NA-049 global.json, NuGet.Config and WpfXamlRuntimeProbe.csproj inputs byte-identical. Their expected SHA256 values are:

| Input | SHA256 |
| --- | --- |
| global.json | 4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03 |
| NuGet.Config | B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E |
| WpfXamlRuntimeProbe.csproj | 6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F |

These three exact inputs are already defined in NA-049 and retained in the failed probe. Verify their recorded identities before copying them exclusively into the new directory; do not reconstruct them from generated HTML.

Use the same copied-library input at lib\WpfXamlCompileProbe.dll, SHA256 B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63. Verify the source copy and the eventual build-output copy. Do not rebuild the earlier XAML probe.

Replace exactly the one defective collection-pattern block in the retained Program.cs. Use explicit foreach enumeration followed by the one-child and nonnull TextBlock checks. The existing exact-text comparison, STA check, checkpoints, exception logging and exit codes remain unchanged.

The integration wrapper verifies that reversing this single replacement reproduces the original failed source exactly. It records the full corrected source below. The correction avoids reliance on an indexed expression; it does not establish how the earlier intended child selection was lost.

### Exact corrected Program.cs

The fenced source below is the complete new Program.cs. Encode as UTF-8 without BOM, with CRLF and one final newline.

```csharp
using System;
using System.Threading;
using System.Windows.Controls;
using DoDA.NativeFeasibility.Xaml;

namespace DoDA.NativeFeasibility.Runtime;

internal static class Program
{
    [STAThread]
    private static int Main()
    {
        try
        {
            Console.WriteLine("CHECKPOINT: MAIN_ENTERED");
            Console.WriteLine("RUNTIME_VERSION: " + Environment.Version);
            Console.WriteLine("PROCESS_64BIT: " + Environment.Is64BitProcess);
            Console.WriteLine("APARTMENT: " +
                Thread.CurrentThread.GetApartmentState());

            if (Thread.CurrentThread.GetApartmentState() !=
                ApartmentState.STA)
            {
                throw new InvalidOperationException("STA required.");
            }

            Console.WriteLine("CHECKPOINT: STA_CONFIRMED");
            Console.WriteLine("PROBE_ASSEMBLY: " +
                typeof(ProbeControl).Assembly.Location);

            var control = new ProbeControl();
            Console.WriteLine("CHECKPOINT: CONTROL_CONSTRUCTED");

            if (control.Content is not Grid grid)
            {
                throw new InvalidOperationException(
                    "Expected Grid content.");
            }
            TextBlock? text = null;
            foreach (System.Windows.UIElement child in grid.Children)
            {
                if (child is TextBlock candidate)
                {
                    text = candidate;
                }
            }
            if (grid.Children.Count != 1 || text is null)
            {
                throw new InvalidOperationException(
                    "Expected exactly one TextBlock.");
            }
            if (!string.Equals(
                text.Text,
                "DoDA XAML compilation probe",
                StringComparison.Ordinal))
            {
                throw new InvalidOperationException(
                    "Unexpected TextBlock text.");
            }

            Console.WriteLine("CHECKPOINT: CONTENT_VERIFIED");
            Console.WriteLine("RESULT: XAML_RUNTIME_CONTENT_PASS");
            return 0;
        }
        catch (Exception exception)
        {
            Console.Error.WriteLine("RESULT: XAML_RUNTIME_CONTENT_FAIL");
            Console.Error.WriteLine(exception.ToString());
            return 1;
        }
    }
}
```

Expected corrected Program.cs SHA256: `F37127F8692A035C5C31BE7B5B4869508B089D5668C723592CBD1F103D568954`.

### Commands and execution controls

Use the previously verified explicit host:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`

Expected host SHA256:

`8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`

Pin SDK 10.0.201. Keep the same net10.0-windows WPF executable-library harness, UseAppHost=false, explicit reference, empty-source restore configuration and no third-party packages.

Run from runtime-002 in a normal non-administrator session. Use the same child-process-only private CLI/cache/temp paths, telemetry opt-out, disabled workload resolver/update notification, ancestor-import suppression, single-node execution, no node reuse and no shared compiler.

Principal commands:

```text
"<verified explicit Rider host above>" --version

"<verified explicit Rider host above>" restore WpfXamlRuntimeProbe.csproj --configfile NuGet.Config --packages .packages -p:NuGetAudit=false -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"<verified explicit Rider host above>" build WpfXamlRuntimeProbe.csproj --no-restore --configuration Debug -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"<verified explicit Rider host above>" exec bin\Debug\net10.0-windows\WpfXamlRuntimeProbe.dll
```

The wrapper resolves that placeholder only to the explicit path stated above, rechecking its hash. No PATH lookup or alternative host is authorized.

Keep the NA-049 time limits: 30 seconds for version selection, 120 seconds each for restore/build and 30 seconds for runtime. Capture separate stdout/stderr logs with the same 2 MB-per-stream polling/post-exit bound.

Before compilation, verify all input hashes, the exact approved foreach block and absence of the defective collection-pattern expression. Do not rely on successful extraction from Markdown alone.

Before runtime execution, require successful restore/build, zero package-type libraries in assets, nonempty harness DLL/deps/runtimeconfig files, verified build-output dependency hash and unchanged inputs. Record generated runtime configuration/dependency evidence. Runtime execution must not trigger another build or restore.

### Acceptance and preservation

Require runtime exit 0 and the exact ordered checkpoint sequence from NA-049: MAIN_ENTERED, STA_CONFIRMED, CONTROL_CONSTRUCTED, CONTENT_VERIFIED and XAML_RUNTIME_CONTENT_PASS.

Record the actual runtime version and reported loaded-probe path. Verify that path identifies the hash-verified build-output copy. Preserve stderr even on success. Do not infer runtime selection from SDK version alone.

Do not display a window, call Show/ShowDialog/Application.Run, add a message loop, load the probe in ISE, install components, update workloads, repair anything, publish or change targets in response to failure.

Preserve all earlier tracked evidence, including failed runtime-001 inputs and logs. Stop on identity mismatch, timeout, unexpected source, failed build/runtime, missing checkpoints or failed preservation. No automatic retry or fallback.

A pass would cover only this corrected harness's observed library loading, STA control construction, compiled-XAML initialization and in-memory content checks. Rendering, input, full application startup, WebView2, authentication, controller support and production acceptance remain outside scope.

Configuration restrictions and tracked-file checks are not network sandboxing or exhaustive filesystem monitoring. NA-045/NA-048 workload diagnostics remain unresolved. Manual SDK-findings review remains separate.

Persist the corrected attempt's observed outcome and limitations in the existing Markdown/register/HTML workflow before advancing.

## Corrected XAML runtime content result - November 24, 2026

Structured records: `NA-053` (bounded runtime-content pass) and `NA-054` (requested frameworks and observed runtime evidence). This records execution of approved plan NA-052. The earlier failed attempt NA-050 and source finding NA-051 remain preserved as historical evidence.

Source: complete user-returned execution report `20261124-161459-a49cb97f`, November 24, 2026, 16:14:59 through 16:15:07 EST. The assistant did not independently execute the local probe. Integration rechecks retained hashes, artifact sizes, runtime log fields and generated configuration without loading or rerunning the harness.

Probe directory: `E:\Dev\DoDA-Native-Feasibility\wpf-xaml-runtime-002`.

### Observed result

The corrected Program.cs matched its approved SHA256 `F37127F8692A035C5C31BE7B5B4869508B089D5668C723592CBD1F103D568954`. The wrapper verified the enumeration-based content check and absence of the defective collection-pattern expression before compilation.

The explicit Rider host was `C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`, SHA256 `8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`.

The pinned SDK query returned 10.0.201. Restore, subsequent Debug build with --no-restore, and the explicit exec command each exited 0. The build reported 0 warnings and 0 errors.

The separate child process emitted the expected ordered checkpoints:

```text
CHECKPOINT: MAIN_ENTERED
CHECKPOINT: STA_CONFIRMED
CHECKPOINT: CONTROL_CONSTRUCTED
CHECKPOINT: CONTENT_VERIFIED
RESULT: XAML_RUNTIME_CONTENT_PASS
```

The runtime log reported STA and a 64-bit process. It reported the probe assembly path under runtime-002/bin/Debug/net10.0-windows. The wrapper verified that path and the copied-library hash.

The harness constructed ProbeControl, thereby executing its InitializeComponent path, then checked Grid content, exactly one TextBlock child and the exact expected text. These are in-memory content checks, not rendering or interaction checks.

Runtime execution exited 0 in a reported 0.61 seconds. Runtime stderr was empty. The output harness library was 7168 bytes, and its copied XAML-probe dependency was 6144 bytes. Restore assets contained zero package-type libraries.

### Requested configuration versus observed runtime

SDK selection, requested framework versions and observed runtime information are separate evidence:

- Selected SDK: 10.0.201.
- Generated runtime configuration TFM: net10.0.
- Requested Microsoft.NETCore.App framework: 10.0.0.
- Requested Microsoft.WindowsDesktop.App framework: 10.0.0.
- Harness Environment.Version: 10.0.5.
- Generated deps runtime target: .NETCoreApp,Version=v10.0.
- Generated deps libraries reported: WpfXamlRuntimeProbe/1.0.0 and WpfXamlCompileProbe/1.0.0.0.

The requested 10.0.0 values are not claims that exact 10.0.0 runtimes were loaded. Environment.Version is the harness's observed runtime value; it does not independently identify every loaded WindowsDesktop assembly or establish a complete runtime-resolution trace.

No production runtime-pinning, framework-adoption or deployment decision is made by this result.

### Diagnostics and preservation

Restore stderr again contained first-use welcome text and the workload-verification issue suggesting dotnet workload update. Its retained hash matches NA-045/NA-048. Restore and the following build/runtime commands nevertheless succeeded.

The build's zero-warning count and empty runtime stderr do not erase that restore diagnostic. Its cause remains unresolved. No workload update, installation or repair was performed by the wrapper.

The execution report states that current documentation, host and 41 prior-probe evidence identities remained unchanged, including the failed runtime-001 evidence. Corrected-probe inputs and recorded outputs also remained unchanged. This integration does not modify any probe.

These are bounded configuration and tracked-file checks, not a network sandbox, exhaustive filesystem monitoring or proof of zero network traffic.

### Scope and remaining gates

NA-053 establishes only the observed no-visible-window library loading, STA control construction, compiled-XAML initialization and exact in-memory content checks for this corrected harness and copied library.

No visible application window, application message loop, layout/rendering check, user interaction or full application startup was tested. WebView2, authentication, controller support, publishing, production deployment and full native application acceptance remain untested.

Manual SDK-findings review remains separate and pending. Prior compile-only passes NA-044/NA-047 and historical HTML-verification baseline NA-042 retain their original scope. Do not overwrite the failed attempt or reinterpret it as a pass.

### Retained evidence identities

Paths below are relative to runtime-002. Hashes identify this execution's artifacts, not reproducible-build guarantees.

| Artifact | SHA256 |
| --- | --- |
| `Program.cs` | `F37127F8692A035C5C31BE7B5B4869508B089D5668C723592CBD1F103D568954` |
| `global.json` | `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03` |
| `WpfXamlRuntimeProbe.csproj` | `6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F` |
| `NuGet.Config` | `B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E` |
| `lib\WpfXamlCompileProbe.dll` | `B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63` |
| `01-version.stdout.log` | `47DFED4674E75692B32E63AB0C41341F610AA307494CFAE8DEE6FF6872C9E3D5` |
| `01-version.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `02-restore.stdout.log` | `E24020675D535EDF1B5303F7635C37427D2C7577C866556E175D016B05885C36` |
| `02-restore.stderr.log` | `B297CF6EDDA59B6B981978A338C6EEE1B074146F89A5C1A5280DE405EF815F2A` |
| `03-build.stdout.log` | `4596177D0F6DE7089302CE0F122570717F93549770455E2057EC7497C7533B19` |
| `03-build.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `04-runtime.stdout.log` | `9202325640F99DC5FEA024F681F0435A7596C0662DA7E09621C0EDF51D0AC152` |
| `04-runtime.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `bin\Debug\net10.0-windows\WpfXamlRuntimeProbe.dll` | `C1DB0B85D4F6466EAE65C089FC4D9EF4617537C9E1BD3C22166491B7B201EC78` |
| `bin\Debug\net10.0-windows\WpfXamlRuntimeProbe.deps.json` | `6EF22C706DFBFC1230C17C847432AAD8516E75F7815EA462B58DC3DD5C757B9C` |
| `bin\Debug\net10.0-windows\WpfXamlRuntimeProbe.runtimeconfig.json` | `039A0DEFB81019310FA2E8A17EF8D2AD086B1A37656149AA598F1F75893F2A22` |
| `bin\Debug\net10.0-windows\WpfXamlCompileProbe.dll` | `B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63` |
| `obj\project.assets.json` | `5EBF07CA68735ECF47D5FA1B84DFA2B356ACAD378D46594BBD43A4054E03C7A9` |
| `probe-report-20261124-161459-a49cb97f.txt` | `80C15A22C537C1FFED84824151E9F3AE81B08929BBE018D758B21FBA0F7A6E93` |

## Approved visible-window lifecycle plan - November 24, 2026

Structured record: `NA-055`. The user approved one visible window, automatic close requested five seconds after ContentRendered and a 30-second process limit with "go / approved" on November 24, 2026 at 16:19 EST.

Current state: plan approved; paired persistence must be verified before execution. This documentation integration does not create, build or launch the probe.

### Scope and exact inputs

Exclusive directory:

`E:\Dev\DoDA-Native-Feasibility\wpf-window-lifecycle-001`

Stop if it already exists. Refuse reparse paths. Preserve all successful and failed earlier probes unchanged.

Use four authored/configuration files plus a hash-verified copied library:

| New input | Exact content source | Expected SHA256 |
| --- | --- | --- |
| global.json | runtime-002/global.json, unchanged | 4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03 |
| NuGet.Config | runtime-002/NuGet.Config, unchanged | B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E |
| WpfWindowLifecycleProbe.csproj | runtime-002/WpfXamlRuntimeProbe.csproj content, unchanged under new filename | 6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F |
| lib/WpfXamlCompileProbe.dll | verified compiled library retained in earlier probes | B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63 |

Here runtime-002 means `E:\Dev\DoDA-Native-Feasibility\wpf-xaml-runtime-002`. The unchanged project content keeps the existing explicit Program.cs compile item and lib/WpfXamlCompileProbe.dll reference. The new project filename distinguishes the harness output. Verify source hashes before copying exclusively; do not copy previous bin/obj directories.

The full new Program.cs follows. Use UTF-8 without BOM, CRLF and one final newline.

```csharp
using System;
using System.Diagnostics;
using System.Globalization;
using System.Threading;
using System.Windows;
using System.Windows.Controls;
using System.Windows.Threading;
using DoDA.NativeFeasibility.Xaml;

namespace DoDA.NativeFeasibility.WindowLifecycle;

internal static class Program
{
    [STAThread]
    private static int Main()
    {
        try
        {
            Console.WriteLine("CHECKPOINT: MAIN_ENTERED");
            Console.WriteLine("RUNTIME_VERSION: " + Environment.Version);
            Console.WriteLine("PROCESS_64BIT: " + Environment.Is64BitProcess);
            Console.WriteLine("APARTMENT: " +
                Thread.CurrentThread.GetApartmentState());

            if (Thread.CurrentThread.GetApartmentState() !=
                ApartmentState.STA)
            {
                throw new InvalidOperationException("STA required.");
            }
            Console.WriteLine("CHECKPOINT: STA_CONFIRMED");

            var app = new Application
            {
                ShutdownMode = ShutdownMode.OnMainWindowClose
            };
            Console.WriteLine("PROBE_ASSEMBLY: " +
                typeof(ProbeControl).Assembly.Location);

            var control = new ProbeControl();
            Console.WriteLine("CHECKPOINT: CONTROL_CONSTRUCTED");

            if (control.Content is not Grid grid)
            {
                throw new InvalidOperationException(
                    "Expected Grid content.");
            }
            TextBlock? text = null;
            foreach (UIElement child in grid.Children)
            {
                if (child is TextBlock candidate)
                {
                    text = candidate;
                }
            }
            if (grid.Children.Count != 1 || text is null ||
                !string.Equals(
                    text.Text,
                    "DoDA XAML compilation probe",
                    StringComparison.Ordinal))
            {
                throw new InvalidOperationException(
                    "Unexpected probe content.");
            }
            Console.WriteLine("CHECKPOINT: CONTENT_VERIFIED");

            var window = new Window
            {
                Title = "DoDA Feasibility - Window Lifecycle",
                Width = 640,
                Height = 240,
                ResizeMode = ResizeMode.NoResize,
                WindowStartupLocation = WindowStartupLocation.CenterScreen,
                ShowActivated = false,
                Content = control
            };
            Console.WriteLine("CHECKPOINT: WINDOW_CREATED");

            bool loaded = false;
            bool rendered = false;
            bool automaticClose = false;
            bool closed = false;
            Exception? dispatcherFailure = null;
            var displayWatch = new Stopwatch();
            var timer = new DispatcherTimer
            {
                Interval = TimeSpan.FromSeconds(5)
            };

            window.Loaded += (_, _) =>
            {
                if (loaded) return;
                loaded = true;
                Console.WriteLine("CHECKPOINT: WINDOW_LOADED");
            };
            window.ContentRendered += (_, _) =>
            {
                if (rendered) return;
                rendered = true;
                Console.WriteLine("CHECKPOINT: CONTENT_RENDERED");
                displayWatch.Start();
                timer.Start();
            };
            timer.Tick += (_, _) =>
            {
                timer.Stop();
                automaticClose = true;
                Console.WriteLine("DISPLAY_ELAPSED_MS: " +
                    displayWatch.Elapsed.TotalMilliseconds.ToString(
                        "F0", CultureInfo.InvariantCulture));
                Console.WriteLine("CHECKPOINT: AUTO_CLOSE_REQUESTED");
                window.Close();
            };
            window.Closed += (_, _) =>
            {
                timer.Stop();
                displayWatch.Stop();
                closed = true;
                Console.WriteLine("CHECKPOINT: WINDOW_CLOSED");
            };
            app.DispatcherUnhandledException += (_, args) =>
            {
                dispatcherFailure = args.Exception;
                args.Handled = true;
                Console.Error.WriteLine(
                    "DISPATCHER_EXCEPTION: " + args.Exception);
                timer.Stop();
                app.Shutdown(2);
            };

            Console.WriteLine("CHECKPOINT: RUN_REQUESTED");
            int runExitCode = app.Run(window);
            timer.Stop();
            Console.WriteLine("APPLICATION_RUN_EXIT: " + runExitCode);
            Console.WriteLine("CHECKPOINT: RUN_RETURNED");

            if (dispatcherFailure is not null)
            {
                throw new InvalidOperationException(
                    "Dispatcher failure.", dispatcherFailure);
            }
            if (runExitCode != 0 || !loaded || !rendered ||
                !automaticClose || !closed)
            {
                throw new InvalidOperationException(
                    "Required lifecycle was not completed.");
            }

            Console.WriteLine("RESULT: WINDOW_LIFECYCLE_PASS");
            return 0;
        }
        catch (Exception exception)
        {
            Console.Error.WriteLine("RESULT: WINDOW_LIFECYCLE_FAIL");
            Console.Error.WriteLine(exception.ToString());
            return 1;
        }
    }
}
```

Expected Program.cs SHA256: `58A87ED29B99F9E9D9BE6FFA6B7B7BA88BB24B17D2BA9CA3FB7D8C2590B06444`.

### Runtime behavior

The harness creates one Application, one ProbeControl and one 640-by-240 test Window titled DoDA Feasibility - Window Lifecycle. It does not request foreground activation. It checks the same exact in-memory content before attaching the control to the window.

Application.Run(window) supplies the test message loop. The harness records first Loaded and first ContentRendered events, then starts a DispatcherTimer with a five-second interval. Its tick requests window.Close; Closed and normal return from Application.Run are recorded.

Record DISPLAY_ELAPSED_MS as observed timing. Five seconds is the requested timer interval, not a hard real-time display-duration guarantee. If rendering never completes or the dispatcher stalls, the separate wrapper's 30-second runtime timeout terminates the test process.

No clicks or keyboard input are required. Closing the window manually before automatic close prevents the required automatic-close lifecycle from passing.

Dispatcher exceptions are logged and force a failed result. Do not silently treat a handled dispatcher exception as success.

### Toolchain, commands and controls

Explicit host:

`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\dotnet.exe`

Expected host SHA256:

`8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`

Keep SDK 10.0.201 pinned, net10.0-windows, UseWPF=true, UseAppHost=false, no third-party packages, and the approved empty-source NuGet.Config.

Principal commands, all from the new probe directory:

```text
"<verified explicit Rider host above>" --version

"<verified explicit Rider host above>" restore WpfWindowLifecycleProbe.csproj --configfile NuGet.Config --packages .packages -p:NuGetAudit=false -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"<verified explicit Rider host above>" build WpfWindowLifecycleProbe.csproj --no-restore --configuration Debug -p:ImportDirectoryBuildProps=false -p:ImportDirectoryBuildTargets=false -p:ImportDirectoryPackagesProps=false -p:UseSharedCompilation=false -m:1 -nr:false

"<verified explicit Rider host above>" exec bin\Debug\net10.0-windows\WpfWindowLifecycleProbe.dll
```

Resolve the host placeholder only to the explicit verified path above. No PATH lookup, alternative host or implicit dotnet run build/restore is authorized.

Allow 30 seconds for SDK selection, 120 seconds each for restore/build and 30 seconds for runtime. Use normal non-administrator PowerShell ISE and a separate child process. Do not load assemblies into ISE.

Retain child-process-only private CLI/cache/temp paths, telemetry opt-out, disabled workload resolver/update notification, disabled ancestor imports, single-node execution, no shared compiler and no node reuse. Do not modify persistent environment, Rider settings or SDK files.

Capture full separate stdout/stderr logs with the preceding 2 MB-per-stream polling/post-exit bound. Verify the exact Program.cs hash and content assertions before compilation. Verify output DLL/deps/runtimeconfig hashes, copied-library identity, unchanged inputs and zero package-type libraries in assets before runtime execution.

Record the generated configuration, observed runtime value and loaded probe path rather than inferring runtime selection from SDK version. Recheck prior evidence manifests and tracked documentation/host identities before and after execution.

### Programmatic acceptance

Require process exit 0, APPLICATION_RUN_EXIT 0, absence of dispatcher failure and this ordered checkpoint/result sequence:

```text
CHECKPOINT: MAIN_ENTERED
CHECKPOINT: STA_CONFIRMED
CHECKPOINT: CONTROL_CONSTRUCTED
CHECKPOINT: CONTENT_VERIFIED
CHECKPOINT: WINDOW_CREATED
CHECKPOINT: RUN_REQUESTED
CHECKPOINT: WINDOW_LOADED
CHECKPOINT: CONTENT_RENDERED
CHECKPOINT: AUTO_CLOSE_REQUESTED
CHECKPOINT: WINDOW_CLOSED
CHECKPOINT: RUN_RETURNED
RESULT: WINDOW_LIFECYCLE_PASS
```

Record observed elapsed timing and verify the loaded-probe path/hash. A timeout, missing event, manual early close, exception, nonzero exit or preservation failure leaves the corresponding gate failed or unresolved. Do not repeat automatically.

### Manual observation and limitations

Programmatic lifecycle events do not prove that the user saw a correct-looking window. Keep manual observation explicitly pending until the user separately reports whether the titled window appeared, displayed the expected text and closed automatically. Do not capture screenshots or request input automatically.

This isolated lifecycle test is not acceptance of a production Reader/Companion application. It does not test document editing, navigation, WebView2, authentication, controller support, publishing, sustained responsiveness, production deployment or full application behavior.

No package acquisition, runtime download, SDK/workload installation, update, repair or target change is authorized. Existing workload-verification diagnostics remain unresolved. Configuration restrictions and tracked-file checks are not network sandboxing or exhaustive filesystem monitoring.

Preserve new inputs, outputs, logs and report. Persist observed programmatic results, diagnostics, manual-observation status and limitations through the existing Markdown/register/HTML workflow before advancing. Manual SDK-findings review remains separate.

## Visible-window lifecycle result - November 24, 2026

Structured records: `NA-056` and `NA-057`. This result follows the approved `NA-055` plan without replacing that historical plan.

### Evidence and bounded result

The complete two-segment user-returned report for run `20261124-162627-4bb2f50f` reports a programmatic lifecycle pass in:

`E:\Dev\DoDA-Native-Feasibility\wpf-window-lifecycle-001`

The documentation integration independently checks the retained report, all 18 reported file hashes, five artifact sizes and ordered runtime checkpoint sequence. These checks verify retained execution evidence; they do not rerun the probe.

SDK selection reported 10.0.201. Restore, Debug build with --no-restore and explicit host execution each exited 0. The build reported zero warnings and zero errors. Restore assets contained zero package-type libraries.

The child process reported x64 and STA, constructed the approved control, verified exact in-memory content and created the test window. Application.Run was requested; Loaded and ContentRendered were recorded, followed by automatic-close request, Closed, return from Application.Run with code 0, and RESULT: WINDOW_LIFECYCLE_PASS. The process exited 0 and runtime stderr was empty.

The timer observation was DISPLAY_ELAPSED_MS 5006. The requested interval was five seconds after the first ContentRendered event; this is not a hard real-time measurement of screen-visible duration. The wrapper reported 5.68 seconds for the runtime command, within its 30-second limit.

The reported loaded-probe path was the new probe's bin/Debug/net10.0-windows/WpfXamlCompileProbe.dll, whose hash matched the approved compiled library. Exact Program.cs content matched the previously persisted NA-055 hash.

### Version distinctions and unresolved diagnostic

Keep these observations distinct:

| Category | Evidence |
| --- | --- |
| Selected SDK | 10.0.201 |
| Requested Microsoft.NETCore.App | 10.0.0 |
| Requested Microsoft.WindowsDesktop.App | 10.0.0 |
| Observed Environment.Version | 10.0.5 |
| Generated deps runtime target | .NETCoreApp,Version=v10.0 |

These observations do not establish exact loaded framework/assembly resolution or production runtime pinning.

Restore stderr again reported an issue verifying workloads and suggested dotnet workload update. Restore still exited 0. The diagnostic's cause remains unresolved; no workload update, installation or repair was performed or authorized by this test.

### Preservation and acceptance limits

The wrapper reports unchanged documentation/host identities and 60 prior-probe evidence identities, as well as unchanged new-probe inputs and recorded outputs. The result integration verifies the retained new-probe evidence again. Tracked-file checks and configuration restrictions are not exhaustive filesystem or network monitoring.

The bounded programmatic lifecycle/message-loop gate passed on the supplied execution evidence. The logged ContentRendered event is not manual proof that the user saw a correctly displayed window.

Manual visual observation remains pending: the user has not separately confirmed seeing the titled window, reading DoDA XAML compilation probe and seeing automatic closure. Do not record manual visual PASS or FAIL without that report.

Manual SDK-findings review remains separate and pending. This isolated test does not establish production Reader/Companion startup or acceptance. Document navigation/editing, WebView2, authentication, controller support, publishing and sustained responsiveness were not tested. Existing unsuccessful probes remain historical evidence.

Do not start another research capture or broaden testing before this result's paired documentation integration verifies.

### Retained evidence identities

Paths below are relative to the probe directory. The report identity is computed from the retained report during integration; the other 18 identities were supplied in the execution report and verified against retained files.

| Relative path | SHA256 |
| --- | --- |
| `01-version.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `01-version.stdout.log` | `47DFED4674E75692B32E63AB0C41341F610AA307494CFAE8DEE6FF6872C9E3D5` |
| `02-restore.stderr.log` | `B297CF6EDDA59B6B981978A338C6EEE1B074146F89A5C1A5280DE405EF815F2A` |
| `02-restore.stdout.log` | `4EF8178A2CA4E226171AA9B8C05656B91D89E6ACDDA91F3B996F011A9047CED4` |
| `03-build.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `03-build.stdout.log` | `2ADAA2E72AF74D690B67BF1F2B501C9CA226494957D7708F17315C1932BFBC58` |
| `04-runtime.stderr.log` | `E3B0C44298FC1C149AFBF4C8996FB92427AE41E4649B934CA495991B7852B855` |
| `04-runtime.stdout.log` | `548300E7425469FDE4DA4D4D22159DED08E5175D187E05D2C5495DE86BDD1499` |
| `bin\Debug\net10.0-windows\WpfWindowLifecycleProbe.deps.json` | `4CB772F0A6A5438920D0997BE614E740F58330F8EA854885A5BAC2B9146FE597` |
| `bin\Debug\net10.0-windows\WpfWindowLifecycleProbe.dll` | `8C3A9A31E440F03BA82BAA0F1EA66B56FED454EBF70EEA74BE94252A2DBD7AB7` |
| `bin\Debug\net10.0-windows\WpfWindowLifecycleProbe.runtimeconfig.json` | `039A0DEFB81019310FA2E8A17EF8D2AD086B1A37656149AA598F1F75893F2A22` |
| `bin\Debug\net10.0-windows\WpfXamlCompileProbe.dll` | `B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63` |
| `global.json` | `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03` |
| `lib\WpfXamlCompileProbe.dll` | `B1420943AF38D146DFF28A4EC35847567B1DBE22270EA4C84702A0E65ACE2A63` |
| `NuGet.Config` | `B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E` |
| `obj\project.assets.json` | `9387F07F2A5CB2E1FA486D4766CE748E8483BABB941291310E695414B1045111` |
| `probe-report-20261124-162627-4bb2f50f.txt` | `BA3E316025BC09EA6508325011BD5839F068C45073909F7AA86A2A180DB27C68` |
| `Program.cs` | `58A87ED29B99F9E9D9BE6FFA6B7B7BA88BB24B17D2BA9CA3FB7D8C2590B06444` |
| `WpfWindowLifecycleProbe.csproj` | `6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F` |

## Manual window observation - November 24, 2026

Structured record: `NA-058`.

### User testimony

At 16:31 EST on November 24, 2026, in response to the request for separate visual observation of lifecycle run `20261124-162627-4bb2f50f`, the user stated:

> I saw the titled window, could read DoDA XAML compilation probe, and saw it close automatically.

This supplies manual confirmation of the requested observations: seeing the test window titled DoDA Feasibility - Window Lifecycle, reading the expected probe text and observing automatic closure.

### Relationship to the recorded result

The bounded manual observation check is passed on explicit user testimony. This is separate from the programmatic lifecycle pass recorded in `NA-056`; it is not a screenshot, screen recording or machine-generated visual verification.

The manual-observation-pending statements in the earlier result section and `NA-057` accurately describe the evidence available at that earlier point. This later record resolves only that pending observation. Preserve the original records and their evidence distinctions.

The combined evidence supports the isolated test window's recorded lifecycle and the three user-observed visual behaviors. It does not establish an independently measured five-second on-screen duration, comprehensive rendering correctness, interaction testing or production Reader/Companion acceptance.

### Remaining limitations

Manual SDK-findings review remains pending. The workload-verification diagnostic remains unresolved; no installation, workload update or repair is authorized by this observation.

Document navigation/editing, WebView2, authentication, controller support, publishing, sustained responsiveness and production application acceptance remain outside this completed test. No new test, application launch or source-code change is authorized or performed by this documentation integration.

The editable source is source/native-applications.md; pages/native-applications.html is generated output. This observation must remain paired with its structured register record.

## Automated SDK evidence review - November 25, 2026

Structured records: `NA-059` through `NA-065`.

### Review method and provenance

The user requested CLI assistance with the six review items and authorized the read-only check with "go" on November 25, 2026 at 12:19 EST.

Complete user-returned report: `20261125-122110-5c436a88`, batches 1 through 4. The check started at 12:21:10.6347169 EST and finished at 12:21:10.9257137 EST.

The report records 104 matched objective assertions and zero mismatches, with baseline preparation complete and 22 tracked file identities unchanged: three documentation files and nineteen retained lifecycle evidence files. Five lifecycle artifact sizes were also checked.

The assistant subsequently reviewed the supplied exact SDK sections, structured-record findings/limitations and later-result context. On the bounded points reviewed, no material inconsistency was identified. Literal matches alone are not treated as semantic proof.

This is an automated objective check plus assistant evidence review. It is not a claim that the user personally performed the previously proposed manual reading checklist.

The source report was returned through four conversation segments; the read-only check did not save a separate raw report file. This integration persists its identified outcomes, provenance, method and limitations in the existing Markdown/register/HTML targets. No hash or local filename is invented for that conversation-only report.

### Six reviewed items

| Item | Matched assertions | Mismatches | Structured record |
| --- | --- | --- | --- |
| Original SDK readiness inspection | 8 | 0 | NA-059 |
| Rider-bundled candidate discovery | 9 | 0 | NA-060 |
| Explicit Rider-host information | 13 | 0 | NA-061 |
| Records NA-030 through NA-041 | 33 | 0 | NA-062 |
| Historical chronology | 29 | 0 | NA-063 |
| Remaining limitations | 12 | 0 | NA-064 |

### Evidence-review findings

1. Standard-host results are specific to the inspected hosts, paths and capture time. They do not establish global SDK absence. Runtime inventory, installer-reported Build Tools presence and the inspected WebView2 package-cache absence are not interchangeable readiness evidence.

2. Rider candidate discovery is explicitly file/settings inspection. The discovered SDK directory, executable file version and settings reference do not by themselves prove executed SDK selection or Rider's selected project toolset. Search depth and settings-extraction limits remain visible.

3. Explicit-host information queries establish SDK recognition at that stage. SDK 10.0.201, host/runtime 10.0.5 and SDK-reported MSBuild metadata are distinct from the separately inspected Build Tools installation version. Query-context global.json observations are not exhaustive workstation searches. Pack-directory presence is not a complete pack validation.

4. The selected structured records and their corresponding prose agree on the reviewed source runs, findings, evidence categories and limitations. Automated validation covered the exact eleven-column schema, 58 ordered unique baseline IDs and populated review fields. It did not establish exhaustive semantic equivalence of every field in every record.

5. The record is chronological. Later compilation, XAML-content, lifecycle and user-observation evidence advances the assessment without changing what earlier inspections had proved at their capture times. Statements such as compilation readiness remaining unproved in earlier dated sections are historical, not the latest overall feasibility conclusion. Programmatic results and user visual testimony remain separate.

6. The workload-verification diagnostic remains unresolved. Exact loaded framework/assembly resolution and production runtime pinning remain unproved. The isolated window results and user testimony do not establish independent on-screen duration measurement, comprehensive rendering correctness, interaction testing or production Reader/Companion acceptance.

### Effect on the pending review

The user's requested alternative six-item documentation/evidence review is completed on the bounded basis above and recorded by `NA-065`. The earlier personal manual SDK-findings review was not performed and must not be recorded as manual PASS.

Earlier pending-review statements and records remain historical evidence. This entry records the alternative review method and its outcome rather than changing their original statuses. Any future requirement for actual human sign-off remains a separate requirement; this entry cannot satisfy it by relabeling assistant review.

No broader test, production implementation, package acquisition, PATH/settings change, SDK/workload update, installation or repair is authorized by this review.

### Coverage limits and unresolved questions

The earlier SDK inspections were reviewed through persisted Markdown/CSV and the supplied captures. Their original raw inspection outputs were not independently revalidated by the six-item check. Nineteen retained lifecycle files were rehashed, not rerun; the later integration rechecks those identities and five artifact sizes again.

Schema checks, literal matches, references, hashes, dates and section ordering do not prove exhaustive absence of contradictions or current live toolchain readiness. Tracked-file checks are not exhaustive filesystem or network monitoring.

Open matters remain the cause of the workload diagnostic, exact production runtime/toolset selection, target-specific dependency requirements and all untested application features. WebView2 hosting/authentication, controller support, document navigation/editing, publishing and sustained production behavior remain outside the reviewed test acceptance.

No new application launch, SDK command or probe execution occurs during this documentation integration.

Editable source: source/native-applications.md. Generated output: pages/native-applications.html. Structured evidence and limitations: records/native-application-register.csv.

## Reader-host preparation findings - November 25, 2026

Structured records: `NA-066`, `NA-067`, `NA-068`, and `NA-069`.

### Source capture and scope

Source: complete user-returned run `20261125-150544-c2787151`, batches 1 through 3. The approved read-only capture ran on November 25, 2026 from 15:05:44.1268819 to 15:05:44.3798748 EST.

The capture inventoried 33 documentation files and reported their identities unchanged. It read the documented baseline/scope, complete index.html, complete pages/unity-shell.html, complete launcher CMD and complete source/nav.json, but only bounded line excerpts of tools/Start-DoDADocsServer.ps1.

The specifically inspected WebView2 package-cache path remained absent before and after capture. No URL requests, port probes, server starts, builds, restores, package acquisition, application launches or inspected-script execution occurred.

The source capture is conversation-supplied; it did not create a separate raw report file. This integration retains the findings, source identities, coverage limits and open questions in the existing documentation/register targets.

### Reader page candidates and template boundary

The complete index.html is the generated documentation home page. It references assets/site.js and contains links to the loopback Unity Manual and Scripting API routes. This establishes source references, not successful loading or navigation.

The complete pages/unity-shell.html contains TITLE, TOC and BODY placeholders and references assets/reader.js. It is a shell/template source for transformed content, not evidence of a fully substituted standalone Reader document.

The JavaScript implementation was outside this capture's script-extension filter. In particular, assets/reader.js was referenced but not inspected. Reading controls, replacement-document navigation, bookmark behavior, native/web focus and lifecycle implications are not verified by this capture.

### Launcher and partial server observations

The complete tools/Start-DoDADocs.cmd invokes powershell.exe with -NoProfile, -ExecutionPolicy Bypass, the adjacent Start-DoDADocsServer.ps1 and -OpenApp. This is observed launcher source, not a recommendation to execute that command or change execution policy.

The inspected server excerpts declare Port 8765, Path /DoDA-docs/index.html, and OpenApp, OpenBrowser and SelfTest switches.

The source computes DocsRoot from two parents above PSScriptRoot. With the captured installed script location, that expression resolves to the documentation parent directory, E:\Dev\Unity Hub\documentation, rather than the DoDA-docs site directory itself. It then refers to sibling en and DoDA-docs/pages/unity-shell.html paths. This is a source-derived path interpretation; sibling Unity contents were not inspected or modified.

The excerpts construct an HttpListener prefix http://127.0.0.1:$Port/ and print these default-port route candidates:

- Site: http://127.0.0.1:8765/DoDA-docs/index.html
- Transformed Reader: http://127.0.0.1:8765/unity/Manual/index.html
- Raw Unity Manual: http://127.0.0.1:8765/en/Manual/index.html

The navigation source also contains http://127.0.0.1:8765/en/ScriptReference/index.html.

These are source route candidates only. No request was made, port availability was not checked, and no response, transformed-page correctness or Reader operation was verified.

The server was not inspected in full. Request dispatch, path containment, method handling, actual file serving, browser launch, startup side effects, error handling and shutdown behavior remain unreviewed or only partially visible. A loopback listener declaration is not a completed security or lifecycle review.

### WebView2 dependency boundary

The directory C:\Users\nicka\.nuget\packages\microsoft.web.webview2 was absent at the specifically inspected location. Other caches were not searched.

This does not prove workstation-wide package absence and does not negate the previously reported WebView2 Runtime registration. Runtime registration was not re-queried or tested in this capture.

No development-package version, package source, acquisition command, native-host dependency set or deployment choice is established. No package acquisition or restore is authorized by this result.

### Verified captured source identities

Paths below are relative to the DoDA-docs root. Integration rechecks these identities and the reported sizes before writing.

| Relative path | SHA256 | Bytes |
| --- | --- | --- |
| index.html | 902A54ED5A6A9D53591C0E7BD68E962F915CBCC188FE5820F4570BB57381E6BB | 4215 |
| pages/unity-shell.html | C3FCE5CA57FF1A027C3CACAD40343C0CEBC937E0EEEAA426ED4CF45A6AF468B3 | 2104 |
| tools/Start-DoDADocs.cmd | E92721135D29955B265A729E98DF60E5765736E0DF04259155D94A7E6983F1EE | 209 |
| tools/Start-DoDADocsServer.ps1 | C60A18BA584C82FFB808E2C065997B245EA9B734D0DF6997B8FF128C9C7FA2F8 | 14025 |
| source/nav.json | 36FE83D4D7A11DDFB786770C3F96A6AAFBF2D2A8958EFD8760366718851DB5C6 | 2127 |

### Coverage limits and next gate

The capture used a depth-eight, 4096-file/64-MB documentation inventory bound and a 512-file/64-MB package-cache bound. It reported the _backups directory excluded and the server source partial. Snapshot comparisons cover included files, not exhaustive system-wide activity.

No source-referenced paths outside the approved documentation root were followed. Browser profiles, credentials, registry entries and other package caches were not inspected. No current live WebView2 runtime or server readiness claim follows.

After this paired integration verifies, the next bounded source inspection should read the complete identified server and the referenced Reader JavaScript, plus specifically necessary local dependencies discovered in those sources. Inspect source only; do not dot-source or execute it. Preserve evidence distinctions and obtain approval before expanding inspection outside the documentation root.

A native-host prototype directory, exact dependency version, profile location, startup commands, server ownership/shutdown policy and acceptance procedure remain unselected. Do not create or run the prototype, install packages, launch a server, terminate an existing listener or alter production/Companion code on this evidence.

The intended next runtime milestone remains isolated Reader loading/navigation. WPF/WebView2 is only a candidate feasibility route; framework/deployment choices and production acceptance remain open.

### Integration verification correction

The first integration attempt, 20261125-150915-db5d1c08, completed its staged documentation build but stopped before live replacements because the content assertion required the intermediate literal ID NA-067 while the prose expressed NA-066 through NA-069 as a range.

This was an integration-verification defect, not a demonstrated rendering failure. Recovery preserves that failed staging directory, spells out all four record references, rebuilds in fresh staging using the verified live builder, and retains the full per-record HTML assertions. No research, server launch or runtime test is repeated.

## Reader source inspection findings - November 25, 2026

Structured records: `NA-070`, `NA-071`, `NA-072`, and `NA-073`.

### Source capture and scope

Source: complete user-returned run `20261125-151313-275945da`, batches 1 through 7. The approved read-only capture ran on November 25, 2026 from 15:13:13.6816530 to 15:13:13.9048077 EST.

It read three files completely, with line numbers: `tools/Start-DoDADocsServer.ps1` (251 lines), `assets/reader.js` (646 lines) and `assets/site.js` (197 lines). It reported 33 inventoried documentation files unchanged and the specific WebView2 package-cache path still absent.

Nothing was executed. No server was started, no URL or port was contacted, and no build, restore, package acquisition, application launch or file write occurred. The Unity `en` directory, the stylesheets, `toc.json`, the build tools and the Companion files were not inspected.

This is source-text evidence only. It does not show how the code behaves at runtime.

### Verified source identities

| Relative path | SHA256 | Bytes |
| --- | --- | --- |
| tools/Start-DoDADocsServer.ps1 | C60A18BA584C82FFB808E2C065997B245EA9B734D0DF6997B8FF128C9C7FA2F8 | 14025 |
| assets/reader.js | E68D27E09BAB05302A9077D9E25CEA4F0E3283D0BB9B4BC913066582E4561E5E | 26140 |
| assets/site.js | B7B8B72995E063573B1F6F5FEF4D9C99286A909662D379384FE8DABEDED210FF | 7744 |

### Server source observations

- The listener prefix is `http://127.0.0.1:$Port/` with default port 8765, so the source binds loopback only. If binding fails, the script throws and does not stop or replace any existing listener.
- Only GET and HEAD are accepted; other methods return 405. Request segments equal to `..`, starting with a dot, containing a backslash or colon, or named `_backups` or `tools` return 403.
- DocsRoot is the parent of the parent of the script directory. At the captured location this is `E:\Dev\Unity Hub\documentation`, so any file under that root that passes the segment and containment checks can be served. This is wider than the `DoDA-docs` and `en` folders alone. Whether other content exists there was not inspected, and this is not a security acceptance.
- Unknown file extensions are served as application/octet-stream. Markdown source and the register are therefore reachable under the served root by the source logic, subject to the checks above.
- Routes beginning with `unity/` require a simple html path under `en`, check containment, redirect raw requests and non-Manual pages to `/en/`, and otherwise transform Manual pages into the `unity-shell.html` template. A missing shell returns 503, and a page without the expected section markers redirects to the raw page.
- The transformation strips scripts, comments and feedback markup, builds a table of contents from h2 through h4 headings, rewrites links so Manual pages stay under `/unity/`, inserts a base tag for `/DoDA-docs/pages/`, and creates previous/next links.
- Raw `en` HTML pages have the cookie-consent script and footer links removed and a style block injected.
- Responses carry no-cache and nosniff headers when a body is present. The loop is single-threaded, and per-request errors become 500 responses or are swallowed.
- `-OpenApp` looks for Edge, then Chrome, and starts it with app-mode and a 1280 by 900 window size, falling back to the default browser. `-OpenBrowser` opens the default browser. Omitting both switches launches no browser.
- The server runs in its console until Ctrl+C or the console closes, then stops the listener. It does not track any browser or child process, and the source provides no external stop signal.
- `-SelfTest` runs transformation checks and returns before creating a listener. It was not executed.

### Reader and site script observations

- `reader.js` returns immediately unless the path begins with `/unity/`. The reader toolbar, bookmarks, auto-scroll, text scale and pop-out are therefore active only on Unity reader routes. `site.js` provides themes, copy buttons, scroll indicator, reload and fullscreen buttons for the site pages as well.
- Bookmarks are stored in browser `localStorage` under `doda-unity-bookmarks` as path, title and added time. Other keys include `doda-autoscroll-speed`, `doda-reader-scale`, `doda-reader-hidden`, `doda-reader-dock`, `doda-reader-nav-hidden` and `doda-theme`. A `sessionStorage` key `doda-unity-toc-v1` caches the contents data.
- Web storage is scoped to the origin and the profile. The bookmark path values are origin-relative, so a different host profile or port would not automatically see existing bookmarks. Bookmark migration remains unresolved.
- The speed read at startup is not wrapped in an exception guard, so blocked storage could break that initialization. This is a source observation, not a tested failure.
- The contents selectors fetch `/en/Manual/docdata/toc.json` from the server. Whether that file exists was not inspected.
- The pop-out button calls `window.open` with the window name `dodaReader`, and the popup variant hides some chrome. A native host would have to decide how to handle new-window requests.
- `site.js` calls the standard fullscreen API on the document element and keeps no fullscreen state. The source contains no fullscreen persistence, and a native host would need its own handling of fullscreen requests.
- No WebView2 message API or other host-bridge call appears in either script.
- Auto-scroll uses animation frames with a default of 60 px/s and a range of 10 to 400. Text scale ranges from 70 to 220 percent. Escape stops scrolling.

### Host-preparation considerations

These are source-derived considerations, not design decisions or an implementation plan.

- A native host that reuses this reader would depend on the loopback server being up and on its origin staying stable.
- Starting the server without `-OpenApp` and `-OpenBrowser` would avoid launching a separate browser. The cmd launcher uses `-OpenApp`.
- Server ownership, a hidden or visible console, shutdown on host exit and detection of an already-running listener are unselected.
- New-window handling, fullscreen requests, storage location and bookmark migration are unselected.
- Whether the server should serve only `DoDA-docs` and `en`, rather than the whole documentation parent, is an open design question. This capture proposes no server change.

### Remaining gaps and next gate

Not inspected: stylesheets, `toc.json`, the Unity `en` contents and its page markers, build tools, and any runtime behavior. The WebView2 package cache remains absent at the inspected path, and no package version, prototype path, startup command or acceptance procedure is selected.

The next step is a proposed isolated Reader loading/navigation milestone for review, with no execution until separately approved. Keep the Companion files, application code, executables, the Unity `en` directory and existing probes unchanged.

## Reader isolated-milestone plan and Stage 0 findings - November 25, 2026

Structured records: `NA-074`, `NA-075`, `NA-076`, and `NA-077`.

### Source capture and scope

Source: complete user-returned run `20261125-151814-368d80b6`, one batch. The approved read-only capture ran on November 25, 2026 from 15:18:14.4771464 to 15:18:15.7180522 EST.

It read registry values, directory and file names, the WebView2 executable file version, and local TCP listener state. It executed no program, ran no dotnet or workload command, contacted no URL or port, and wrote nothing. It reported 33 inventoried documentation identities unchanged.

Presence of a runtime, folder or registry value is not a compatibility, loading or navigation test.

### WebView2 Runtime findings

- The registration key under HKLM WOW6432Node for the WebView2 Runtime client is present with version `158.0.4370.33`. The same client key was not found under the native HKLM view or HKCU.
- Runtime directories exist under `C:\Program Files (x86)\Microsoft\EdgeWebView\Application` for `157.0.4341.60` and `158.0.4370.33`, each with `msedgewebview2.exe` at the matching file version, plus a `SetupMetrics` directory without that executable. The 64-bit Program Files location is absent.
- No runtime load, window creation or navigation was tested.

### .NET and package findings

- `C:\Program Files\dotnet\sdk`, `sdk-manifests` and `metadata\workloads` are absent at those default locations. Only Windows Desktop runtimes `6.0.11`, `9.0.23` and `10.0.15` were listed under `shared\Microsoft.WindowsDesktop.App`.
- The earlier WPF test therefore did not use an SDK at the default install location, or used one not found by this check. The location and version of the SDK used earlier are not established by this capture.
- `C:\Users\nicka\.nuget\packages` is absent and the `NUGET_PACKAGES` environment value is empty, so the earlier specific WebView2 package-cache finding is consistent with an absent default package root. This does not prove absence elsewhere.
- The workload-verification diagnostics from earlier work remain unresolved. No workload command was executed here.

### Port state

No listener on local port 8765 was reported. The capture could not distinguish "no listener" from an unavailable query. No connection was attempted.

### Proposed isolated Reader loading/navigation plan

Status: proposed for review. It is not approved for execution.

Decisions recorded from the user on November 25, 2026 at 3:17 PM EST:

- Option B for the first test: the user starts the unchanged server manually. Host-owned server lifecycle stays unresolved.
- Stage 0 begins with a read-only check of the runtime and .NET state, which this capture performed.
- The proposed scope exclusions are accepted: no Perplexity, Companion or transfer behavior, no editing or publishing, no native bridge messaging, and no change to the server script.

Stage 0 prerequisites, each needing separate approval: an exact WebView2 package version and acquisition method, resolution or acceptance of the workload diagnostics, an isolated prototype directory outside the documentation root, and a located and approved SDK.

Stage 2 behaviors to observe if later approved: loading the reader route, previous/next and contents navigation, whether `toc.json` loads, auto-scroll, text scale, bookmark persistence across a host restart, the pop-out window request, fullscreen requests, and the user data folder location.

Reference documentation, not DoDA design evidence: Microsoft describes the [NewWindowRequested event arguments](https://learn.microsoft.com/en-us/microsoft-edge/webview2/reference/winrt/microsoft_web_webview2_core/corewebview2newwindowrequestedeventargs?view=webview2-winrt-1.0.4258.31), the [ContainsFullScreenElementChanged event](https://learn.microsoft.com/en-us/dotnet/api/microsoft.web.webview2.core.corewebview2.containsfullscreenelementchanged?view=webview2-dotnet-1.0.4314.35) and [user data folders](https://learn.microsoft.com/en-us/microsoft-edge/webview2/concepts/user-data-folder).

### Gate and next step

Stage 0 is blocked. No SDK is established, no package root or version is selected, and the earlier diagnostics are unresolved. Do not build, restore, acquire packages, create the prototype or run any server on this evidence.

The next bounded step is a read-only locate of the SDK used for the earlier WPF test, covering PATH and `DOTNET_ROOT` resolution, registry install records, and the previously documented probe locations. It needs approval before any package acquisition proposal.

## Reader SDK locate findings - November 25, 2026

Structured records: `NA-078`, `NA-079`, `NA-080`, and `NA-081`.

### Source capture and scope

Source: complete user-returned run `20261125-153936-f8dc89ea`, one batch. The approved read-only capture ran on November 25, 2026 from 15:39:36.7663474 to 15:39:36.9203057 EST.

It resolved the command path without executing it, read environment values and registry install records, listed directory names under candidate dotnet roots, read the file version of each `dotnet.exe` found, and scanned names under `E:\Dev` to depth 3 (256 entries of a 3000 cap). It executed no program, ran no workload command, contacted nothing and wrote nothing. It reported 33 inventoried documentation identities unchanged.

### Host and SDK findings

- `dotnet` resolves on PATH to `C:\Program Files\dotnet\dotnet.exe` (file version 10.0.1526). A 32-bit host also exists at `C:\Program Files (x86)\dotnet` (file version 10.0.1026).
- Neither root has an `sdk`, `packs`, `sdk-manifests` or `metadata\workloads` directory. Both appear to be runtime-only installations as far as these names show.
- The registry records Windows Desktop runtimes: x64 `6.0.11`, `9.0.23`, `10.0.15`; x86 `8.0.29`, `9.0.18`, `10.0.10`. The native HKLM x64 key exists with an empty install location; the WOW6432Node keys give `C:\Program Files\dotnet\` (x64) and `C:\Program Files (x86)\dotnet\` (x86).
- The environment values `DOTNET_ROOT`, `DOTNET_ROOT(x86)`, `DOTNET_CLI_HOME`, `DOTNET_MULTILEVEL_LOOKUP`, `NUGET_PACKAGES` and `NUGET_HTTP_CACHE_PATH` are all empty.
- The per-user locations `.dotnet`, `AppData\Local\Microsoft\dotnet` and `AppData\Local\dotnet` are absent.

### Earlier probe directories

Under `E:\Dev\DoDA-Native-Feasibility` the scan found five directories: `wpf-compile-001`, `wpf-window-lifecycle-001`, `wpf-xaml-compile-001`, `wpf-xaml-runtime-001` and `wpf-xaml-runtime-002`. Each contains `.cli-home`, `.packages`, `global.json`, `NuGet.Config` and a `.csproj` file (`WpfCompileProbe`, `WpfWindowLifecycleProbe`, `WpfXamlCompileProbe`, `WpfXamlRuntimeProbe` twice).

The scan listed names only and did not descend into `.cli-home` or `.packages`. The contents of `global.json`, `NuGet.Config` and the project files were not read.

The directory `wpf-window-lifecycle-001` exists with `.packages` and `.cli-home` beside it. That does not by itself show that a restore or build occurred, and this capture did not read it. The earlier documented status for the visible-window lifecycle plan (`NA-055`) is unchanged by this capture, and the relationship between that status and this directory is an unresolved question.

### Open question and next gate

The SDK used by the earlier probes remains unlocated. A local SDK may sit under a probe `.cli-home` or `.packages` directory, or be referenced by a `global.json` or `NuGet.Config`, but this capture did not read them.

The next bounded step is a read-only inspection of those five probe directories: the text of `global.json`, `NuGet.Config` and the `.csproj` files, plus names two levels inside `.cli-home` and `.packages`. It needs approval, runs no executable, and does not change the probes. The probe files stay unchanged unless separately approved.

No build, restore, package acquisition, server start or prototype creation is authorized by this finding.

## Reader probe configuration findings - November 25, 2026

Structured records: `NA-082`, `NA-083`, `NA-084`, and `NA-085`.

### Source capture and scope

Source: complete user-returned run `20261125-154627-c0408c25`, three batches. The approved read-only capture ran on November 25, 2026 from 15:46:27.3421499 to 15:46:27.5821924 EST.

It read the text of `global.json`, `NuGet.Config` and the project file in each of five probe directories under `E:\Dev\DoDA-Native-Feasibility`, listed entry names, sizes and last-write times, and listed names two levels inside `.cli-home` and `.packages`. It executed no program and wrote nothing. The 33 inventoried documentation identities were unchanged.

File listings give the workstation's local times. File text and names are not proof of what ran or what its outcome was.

### Configuration findings

All five probes carry an identical `global.json` (SHA256 `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03`) that pins SDK version `10.0.201`, with `rollForward` set to `disable` and prerelease disallowed.

All five carry an identical `NuGet.Config` (SHA256 `B4C6A4DFA2B4EC6353B91D57478A2CBBBF775858410AD0D7D6733BAE5A919E9E`) that clears package sources, fallback package folders and audit sources. Every `.packages` directory is empty. The probes therefore used no NuGet package.

All project files target `net10.0-windows` with WPF enabled, with default compile items disabled and NuGet audit off.

| Probe | Project output | Project SHA256 |
| --- | --- | --- |
| wpf-compile-001 | Library | 898590AC7CCF4D228D795C6A981BAAB44A521195BB811690E7523FE633270639 |
| wpf-xaml-compile-001 | Library with one XAML page | DB5F27781148D6B3EABA1B50D9EB22351BA54396AC7CDB049D5A0B37617993DB |
| wpf-xaml-runtime-001 | Exe referencing lib\WpfXamlCompileProbe.dll | 6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F |
| wpf-xaml-runtime-002 | Exe referencing lib\WpfXamlCompileProbe.dll | 6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F |
| wpf-window-lifecycle-001 | Exe referencing lib\WpfXamlCompileProbe.dll | 6BD93983A5DCDDEAB50159B2C7300AE4886195DA4F09F786DF7F070B066ADB3F |

Adding WebView2 would need a package source. These configurations clear every source, so a local offline feed or an approved acquisition would be required, and neither is selected.

### SDK 10.0.201 evidence and open location

Each probe's `.cli-home\.dotnet` contains `10.0.201.dotnetFirstUseSentinel`, which implies the dotnet CLI ran with SDK `10.0.201` during that probe on November 24, 2026. Each `01-version.stdout.log` is 10 bytes, consistent with that version string and a line break. The log text was not read, so that match is an inference.

SDK `10.0.201` is absent from both candidate dotnet roots now (see `NA-079`). It was removed, moved or run from a location not yet found. The SDK location and its current availability remain unresolved.

### Probe execution artifacts

Every probe holds numbered logs for version, restore and build, plus a probe report. The files `wpf-xaml-runtime-002` and `wpf-window-lifecycle-001` also hold runtime logs. In `wpf-window-lifecycle-001` the logs and report carry last-write times from 16:26:28 to 16:26:41 on November 24, 2026, after the 16:19 approval of `NA-055`.

Those artifacts show that a lifecycle probe run was attempted. Their contents were not read, and no outcome for that run is recorded in the documentation. Its result, and its relationship to the plan status, remain unresolved. The probe directories were left unchanged.

### Snapshot anomaly

The capture compared a size and last-write snapshot of the probe trees before and after listing. It reported nine directory entries with a changed last-write value within about a quarter second: the `.cli-home` directory of each probe, `.tmp\NuGetScratch` in `wpf-xaml-compile-001` and `wpf-xaml-runtime-002`, `bin\Debug` in `wpf-window-lifecycle-001`, and `obj\Debug` in `wpf-xaml-runtime-001`.

The capture itself wrote nothing, and the cause is unknown. Another process or scanner could account for it, but that was not established. Treat the probe trees as not strictly stable until a repeat comparison explains it.

### Gate and next step

The next bounded step is a read-only reading of the probe reports and the small version, restore, build and runtime logs. They are likely to show the dotnet path and SDK used and the recorded outcomes, and it needs approval. A repeat of the tree snapshot comparison should accompany it.

No build, restore, package acquisition, server start or prototype creation is authorized by this finding. Probe directories stay unchanged unless separately approved.

## Probe report and log review - November 25, 2026

Structured records: `NA-086` through `NA-092`. This records a read-only capture (run `20261125-155243-d143e2bc`, finished 2026-11-25T15:52:46-05:00) that read the logs and reports written by five earlier probes. A probe report or log is that probe's own record, not independent verification. The findings below corroborate the results already recorded in `NA-044`, `NA-047`, `NA-050`, `NA-053`, `NA-056` and `NA-058`; they do not replace those records.

### Source capture and scope

The capture was delivered in seven batches and covered the five probe directories under `E:\Dev\DoDA-Native-Feasibility`: `wpf-compile-001`, `wpf-xaml-compile-001`, `wpf-xaml-runtime-001`, `wpf-xaml-runtime-002` and `wpf-window-lifecycle-001`. It read the named version, restore, build and runtime logs and the probe-report text files up to 16 KB each. Source files, `bin` and `obj` contents and package contents were not read. The capture ran no executable, dotnet or workload command, started no server, built or restored nothing, acquired no package, launched no application and wrote nothing. 33 inventoried documentation identities were unchanged. Batch 1 detail for `wpf-compile-001` rests on the batch summary.

### Probe report findings

The `wpf-compile-001` report recorded SDK `10.0.201` through the Rider bundled `dotnet.exe` and a passing isolated WPF-reference library compilation with 0 warnings and 0 errors. The `wpf-xaml-compile-001` report (run `20261124-111942-4ab72a54`, plan `NA-046`) recorded exit 0 for restore and build, 0 warnings and 0 errors, a 6144-byte DLL, a generated `ProbeControl.g.cs` with `InitializeComponent`, and a non-empty `ProbeControl.baml`. The BAML was neither loaded nor rendered. These match `NA-044` and `NA-047`. See `NA-087`.

The `wpf-xaml-runtime-001` report (run `20261124-160359-d0631782`, plan `NA-049`) recorded a build failure: error CS8121 at `Program.cs(40,38)`, 0 warnings and 1 error. No runtime logs exist, and the report records FAILED/BLOCKED with no retry, fallback, installation, workload update or repair. The report names the hash-verified `NA-049` plan as its input source; it does not settle the provenance question left open in `NA-051`. See `NA-088`.

The `wpf-xaml-runtime-002` report (run `20261124-161459-a49cb97f`, plan `NA-052`) recorded exit 0 for restore, build and runtime, with the ordered checkpoints and the result `XAML_RUNTIME_CONTENT_PASS`. The runtime was 10.0.5, 64-bit and STA, and runtime stderr was empty. The generated runtime configuration requests 10.0.0 for both frameworks, while the observed runtime was 10.0.5. This matches `NA-053` and `NA-054`. See `NA-089`.

The `wpf-window-lifecycle-001` report (run `20261124-162627-4bb2f50f`, plan `NA-055`) recorded exit 0 for restore, build and runtime, the full lifecycle checkpoint sequence through `RUN_RETURNED`, the result `WINDOW_LIFECYCLE_PASS`, `Application.Run` exit 0, a display timer of 5006 ms and empty runtime stderr. This reads the outcome that `NA-084` left unread, and it matches `NA-056`. The report says manual visual observation was pending; it was finished before the user testimony recorded in `NA-058`, and lifecycle events do not establish visual observation. See `NA-090`.

### Workload diagnostic

Restore stderr in four of the probes carries the first-use welcome text and the workload-verification message suggesting `dotnet workload update`. The four retained stderr logs share one SHA256 and are 596 bytes each. The `wpf-compile-001` restore output also included the diagnostic. Every restore exited 0, and every report states that no update or repair was performed. The cause is unresolved, identical bytes do not prove a common cause, and no workload command is authorized. See `NA-091`, which extends `NA-045` and `NA-048`.

### Snapshot comparison and earlier anomaly

The earlier capture recorded nine probe-tree directory entries whose last-write value changed within about a quarter second (`NA-085`). This capture compared probe snapshots after reading files and after a 2-second wait, and both comparisons reported 0 differing entries. That does not explain the earlier change, so `NA-085` stays open. See `NA-092`.

### Limitations and unresolved questions

The SDK `10.0.201` location is still unresolved (`NA-079`, `NA-083`). The manual SDK-findings review remains separate. Document features, WebView2, authentication, controller support, publishing and production acceptance were not tested by any of these probes. Nothing here establishes production acceptance of WPF as the Reader host.

### Gate and next step

No build, restore, package acquisition, workload command, server start or prototype creation is authorized by this finding. The next bounded step needs a separate selection, for example an SDK location search or a repeat snapshot comparison.

## Reader SDK location search findings - November 25, 2026

Structured records: `NA-093` through `NA-096`. This records a read-only capture that started at 2026-11-25T16:09:55-05:00 and finished 1.8 seconds later. It read directory names, file metadata, environment variables and registry keys. It ran no executable, dotnet or workload command, built and restored nothing, acquired no package, launched no application and wrote nothing.

### Source capture and scope

The capture walked named roots to bounded depths: the JetBrains folders, both `Program Files` dotnet roots, the x86 Visual Studio tree, the local JetBrains and Programs folders and `E:\Dev`. None timed out. Other drives, installer caches and deleted locations were not searched. Its host-path check used a mistyped path that left out the `JetBrains ` prefix of the Rider install folder, so its two reports that the Rider dotnet directory and host `dotnet.exe` did not exist are a capture defect and not findings. The host hash was therefore not read.

### SDK 10.0.201 location

A directory named `10.0.201` exists under `C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet\sdk`, in the same `dotnet` folder as the `dotnet.exe` that every probe report recorded as its host. A second `10.0.201` directory and a second `dotnet.exe` exist under `C:\Program Files\JetBrains\Rider\r2r\2026.2.0R\1826731A0E7D70A570A34260D4A9DDA\windows-x64\dotnet`. Each probe directory holds a `10.0.201` first-use sentinel dated 2026-11-24, at times consistent with the recorded runs. See `NA-094`.

This answers the location question left open in `NA-079` and `NA-083` by name only. Those records stay as written: the SDK was absent from the two Program Files dotnet roots they listed, and it sits with the Rider-bundled host instead.

### Other locations, environment and registry

`C:\Program Files\dotnet`, `C:\Program Files (x86)\dotnet` and the Unity editor `NetCoreRuntime` folder each hold a `dotnet.exe` and no `10.0.201` directory. The `DOTNET_*`, `NUGET_PACKAGES` and `MSBuild*` variables the capture checked are all unset. The x64 `InstalledVersions` registry key exists with no values listed, and the `sdk` subkey is absent. See `NA-095`.

### Limitations and unresolved questions

The directory contents, the completeness of the SDK, the hash of the host `dotnet.exe` against the recorded value and which of the two copies any probe used were not established. The recorded host path is the only evidence for the host. Nothing here shows the SDK is suitable for production pinning. `NA-085`, the workload-verification diagnostics (`NA-045`, `NA-048`, `NA-091`) and the manual SDK-findings review remain open. See `NA-096`.

### Gate and next step

No build, restore, package acquisition, workload command, server start or prototype creation is authorized by this finding. The next bounded step is a corrected read-only check that hashes the recorded host `dotnet.exe` and lists the file names in its `sdk\10.0.201` directory.

## Reader SDK host verification findings - November 25, 2026

Structured records: `NA-097` through `NA-101`. This records a read-only capture that started at 2026-11-25T16:13:33-05:00 and finished 2.2 seconds later. It read names, sizes and times, the SHA256 of two `dotnet.exe` files and the small `.version` text file in each SDK directory. It ran no executable, dotnet or workload command, built and restored nothing, acquired no package, launched no application and wrote nothing. It corrects the mistyped host path of the earlier location search (`NA-093`).

### Recorded host identity

The `dotnet.exe` in the recorded Rider host directory (`C:\Program Files\JetBrains\JetBrains Rider 2026.2.0.2\lib\ReSharperHost\windows-x64\dotnet`) is 178296 bytes, last written 2026-08-02 14:11:30, with SHA256 `8645B49C48718AD95852EC96695796E49F91B432BA22B7A84A1CC93F910A7868`. That matches the host hash recorded in every probe report. The `dotnet.exe` in the second Rider copy under `C:\Program Files\JetBrains\Rider\r2r\…` has the same size, time and hash, so the two files are byte-identical. See `NA-098`.

### SDK 10.0.201 inventory

The `sdk\10.0.201` directory of the recorded host holds 3918 files in 667 directories totalling 425306735 bytes. Its top level holds `dotnet.dll`, `MSBuild.dll`, `Microsoft.Build.dll`, `NuGet.CommandLine.XPlat.dll`, `.version` and `.toolsetversion`, and its `Sdks` directory holds `Microsoft.NET.Sdk` and `Microsoft.NET.Sdk.WindowsDesktop` with their `Sdk.props`. The `.version` text lists commit `4d3023de605a78ba3e59e50c657eed70f125c68a`, `10.0.201`, `win-x64`, `10.0.201-servicing.26153.122` and `10.0.200`. The second copy reports identical totals, top-level names, sizes and times for the first 120 top-level files, and identical `.version` text. The capture's check list also tested a top-level `Microsoft.NET.Sdk.targets`, which is absent at that level and present under `Sdks\Microsoft.NET.Sdk\targets`; that was a check-list placement error and not a missing file. See `NA-099`.

### Runtimes, packs and workload manifests

The recorded host holds shared runtimes `Microsoft.NETCore.App`, `Microsoft.AspNetCore.App` and `Microsoft.WindowsDesktop.App`, each at `10.0.5` only, with reference packs, the `win-x64` app host pack, `host\fxr` and templates at `10.0.5`. The runtime configuration recorded in `NA-054` requested `10.0.0` and the observed runtime was `10.0.5`, which is consistent with `10.0.5` being the only runtime version in this host. The `sdk-manifests\10.0.100` directory holds sixteen workload manifest directories, and the `metadata` directory is absent. That is consistent with `NA-040` reporting no installed workloads, and it does not explain the workload-verification diagnostic. See `NA-100`.

### Limitations and unresolved questions

The hash covers `dotnet.exe` only. File integrity beyond that hash, SDK function, version command output, workload health and suitability for production pinning are not established, because nothing was executed. The SDK sits inside a Rider IDE installation and not an independently managed one; Rider updates or reinstallation were not examined. `NA-085`, the workload-verification diagnostics (`NA-045`, `NA-048`, `NA-091`) and the manual SDK-findings review remain open. `NA-079`, `NA-083`, `NA-094` and `NA-096` stay as historical records; this finding resolves the host-hash follow-up they left pending. See `NA-101`.

### Gate and next step

No build, restore, package acquisition, workload command, server start or prototype creation is authorized by this finding. The next step needs a separate selection.

## SDK function probe result - November 25, 2026

Structured records: `NA-102` through `NA-105`. This records the first execution of the recorded Rider host since the November 24 probes. The user approved the plan stated in chat for `sdk-function-001` ("go / approved", then "please continue"): three informational commands only, from the recorded host, in a private child environment with a 30-second timeout each, and no restore, build, workload, new, publish, `--info` or run. The run started at 2026-11-25T16:20:01.5213704-05:00 and finished 0.44 seconds later.

### Plan and controls

The first script attempt failed before any guard, directory creation or process launch because its logging helper was named `R`, which PowerShell resolves to the `Invoke-History` alias; nothing ran. The corrected script verified the host `dotnet.exe` hash, the source `global.json` hash and the three documentation hashes before running. It copied the source `global.json` (SHA256 `4C0B68D0D6C03582DB7D53A68310746A0D6282A64382EF4E289F49829304FE03`, the pin file shared by the earlier probes per `NA-082`) into the new directory `E:\Dev\DoDA-Native-Feasibility\sdk-function-001`, and used private CLI home, package, temp and tmp folders inside it. The approval is the user's chat wording against the plan stated in chat; it was not separately recorded as an approved plan record before execution. See `NA-102`.

### Command results

`dotnet --version` exited 0 in 0.21 s and printed `10.0.201`; its stdout log hash `47DFED46…` is identical to the `01-version` logs of the earlier probes. `dotnet --list-sdks` exited 0 and printed `10.0.201` with the `sdk` directory of the recorded Rider host. `dotnet --list-runtimes` exited 0 and printed `Microsoft.AspNetCore.App`, `Microsoft.NETCore.App` and `Microsoft.WindowsDesktop.App`, each `10.0.5` under the same host's `shared` directory. All three stderr logs were empty. See `NA-103`.

### Preservation and environment effects

The host `dotnet.exe` hash and the three documentation hashes were unchanged after the run. A depth-3 size and last-write snapshot of the five earlier probe trees (256 entries) showed 0 differing entries. The new directory held seven files (six logs and `global.json`), and the private `.cli-home`, `.packages` and `.tmp` folders held no files in the listing. `C:\Users\nicka\.dotnet` and `C:\Users\nicka\.nuget` were absent before and after; the `AppData` Roaming and Local `NuGet` directories existed before and after (existence only). The listing was taken before the script wrote its own report file, whose name and hash are not shown in the returned output. See `NA-104`.

### Limitations and unresolved questions

Only three informational commands ran. They do not test restore, build, WPF, workload health or production pinning, and they do not explain the workload-verification diagnostic (`NA-045`, `NA-048`, `NA-091`). The clean snapshot comparison adds one data point for `NA-085` without explaining the earlier anomaly. Configuration restrictions and snapshot checks are not network sandboxing or exhaustive filesystem monitoring. The manual SDK-findings review remains separate. See `NA-105`.

### Gate and next step

No build, restore, package acquisition, workload command, server start or prototype creation is authorized by this finding. The next step needs a separate selection.

## Snapshot repeat comparison - November 25, 2026

Structured records: `NA-106` through `NA-108`. This records a read-only capture that started at 2026-11-25T16:23:50-05:00 and finished 12.5 seconds later. It repeated the snapshot comparison left open in `NA-085`. It ran no executable beyond PowerShell, no dotnet, build, restore, workload command, package acquisition, server, URL or port connection, and no file or registry write; only the clipboard was written.

### Capture and results

The capture took five size and last-write snapshots of the five earlier probe trees and `sdk-function-001` at depth 3 (273 entries each), at 16:23:50.438, 16:23:50.465, 16:23:50.753, 16:23:52.795 and 16:24:02.831. Consecutive comparisons (about 0.03 s, 0.29 s, 2.04 s and 10.04 s apart) and the end-to-end comparison all reported 0 differing entries. The register, manuscript, page and build script hashes matched before and after. See `NA-106`.

### Last-write times and processes

The last-write times of the nine entry types that differed in the earlier capture (the `.cli-home` directory of each probe, `.tmp\NuGetScratch`, `wpf-window-lifecycle-001\bin\Debug` and `wpf-xaml-runtime-001\obj\Debug`) all fall on 2026-11-24 within seconds of the recorded probe runs; none carries a 2026-11-25 time. A write on 2026-11-25 would normally have left a 2026-11-25 last-write time, so these times show no sign of the changes reported earlier. They do not show how the earlier comparison produced them, and the earlier capture method is not reproduced here. Processes running at the time that matched a short context list were `JetBrains.Etw.Collector.Host`, `MsMpEng`, `SearchHost` and `SearchIndexer`; names and IDs show what was running, not what modified anything. See `NA-107`.

### Effect on NA-085

The anomaly did not recur in any comparison since: two in the probe log review capture (`NA-086`), one in `sdk-function-001` (`NA-104`) and five here. The cause of the earlier report is still not identified, so `NA-085` stays recorded as unexplained and not reproduced, and is preserved unchanged as a historical record. Whether to treat it as closed is a user decision. See `NA-108`.

### Limitations and unresolved questions

Depth 3, size and last-write only; no process activity was examined, and a zero result does not explain the earlier changes. The manual SDK-findings review, the workload diagnostics (`NA-045`, `NA-048`, `NA-091`), manual document review and the browser check remain open.

### Gate and next step

No build, restore, package acquisition, workload command, server start or prototype creation is authorized by this finding. The next step needs a separate selection.

## Design page layout and toolbar changes - November 25, 2026

Structured records: `NA-109` through `NA-113`. These changes follow the user's review of the generated Native Applications page on 2026-11-25. They apply to the shared generator, stylesheet and reader script, so they affect every page the generator builds from page content.

### Manual review

The user reported a full read of `pages\native-applications.html` with the result PASS (`NA-113`). The page reviewed predates the layout and toolbar changes below, which need their own browser check.

### Requirements and decisions

- The On this page list is collapsible, collapsed on page load, and placed directly below the navigation and above the breadcrumbs and page title.
- Body text uses the available width, with no extra empty space on the right.
- The Unity Docs Reader toolbar appears on all design documentation pages, including `index.html` and `pages\ticket-01.html`.
- `pages\ticket-01.html` is edited by hand because the generator does not build it.
- The Section and Page selectors list the site pages from `source\nav.json`, embedded at build time. No Original link is shown. Pages are served by the local docs server.

### Applied layout change

`tools\Build-DoDADocs.ps1` now emits a `details` element (class `toc-top`, closed by default, no script) inside the layout before `main`. The sidebar column is no longer emitted for pages built from page content, and the body carries the class `doc-page`. A `site.css` patch (`toc-top 1`) removes the width cap and sidebar column for those pages and styles the summary. `pages\unity-shell.html` is unchanged.

### Applied toolbar change

The generator embeds the site page list as JSON (id `doda-pages`) and the `reader.js` script tag on every page it builds except the shell page. `assets\reader.js` now also runs on pages whose body has the class `doc-page`. On those pages the Section and Page selectors and the Previous and Next controls use the embedded list instead of the Unity table of contents. Behavior on `/unity/` pages is unchanged because each change is conditional on a design-page flag.

### Limitations and unresolved questions

JavaScript was not executed or syntax-checked by the export. Browser rendering, wide and narrow windows and all themes are not yet reviewed. The toolbar sits below the On this page bar and above the breadcrumb. Bookmarks share one list keyed by path across design and Unity pages. `ticket-01.html` has no `site.js` or theme, so its theme, fullscreen and refresh buttons are absent. The cause of the earlier right-hand gap was not isolated. A first combined export failed in the generator build and was rolled back; this version tests the generator in a sandbox copy first.

## Unity reader contents bar - November 25, 2026

Structured records: `NA-114` and `NA-115`.

### Browser review result

The user reviewed the rebuilt pages and reported that all pages appear correctly except Unity Docs, where On this page appears on the left as a separate column (`NA-114`). The generated `pages\unity-docs.html` already carries the closed top bar, so the report is read as concerning the Unity reader pages under `/unity/`. That reading was inferred. The report did not cover the toolbar, `ticket-01.html` or the themes.

### Cause and change

`pages\unity-shell.html` is a template that the docs server fills with `{{TITLE}}`, `{{TOC}}` and `{{BODY}}` on each request. The earlier export left it unchanged, so it kept its sidebar. The generator now wraps `{{TOC}}` in the same closed `details` bar used on other pages, emits the `doc-page` body class and no sidebar, and `site.css` hides the duplicate heading the server inserts. `reader.js` skips its own contents-collapse code when the block is inside the bar. The server script is unchanged and reads the template on every request, so a reload shows the change (`NA-115`).

### Limitations and unresolved questions

The export checks files and a simulated placeholder fill. It does not run the server or the JavaScript. A Unity page with no headings shows a single Manual home link under the same On this page label.

## Ticket Hub contents bar and Read Aloud button - November 25, 2026

Structured records: `NA-116` through `NA-119`.

### Browser review

The user reported that the Unity Manual reader page looks good with the closed On this page bar (`NA-116`). A screenshot of Ticket Hub showed On this page as a left-hand column inside the ticket area.

### Requirements

- On Ticket Hub, On this page moves to the top, below the navigation bar.
- A dedicated Read Aloud button is wanted. The user chose option A, a Web Speech button, enabled by default (`NA-117`). That is read as present and active in the toolbar on every page with no setting to switch on; reading does not start by itself.

### Findings

Read Aloud is an Edge browser feature started with Ctrl+Shift+U or the right-click menu. No documented web API for starting it from a page was found. Microsoft's WebView2 feature table lists Read Aloud as off, so the planned native WebView2 application would not have it. The current launcher starts Edge with `--app`, which is why Read Aloud works there (`NA-118`). The web findings come from search excerpts only.

### Applied change

The generator now passes a `ticket-toc` placeholder to the closed On this page bar on Ticket Hub, below the navigation and above the breadcrumb, and the ticket grid is a single column. A new `assets\readaloud.js`, loaded after `reader.js` on every page with the toolbar, adds a read-aloud button and a speed button using the browser speech engine. It reads the selection or the page, outlines the current block, and pauses or resumes on click. Shift+click or Esc stops it. `reader.js` is unchanged (`NA-119`).

### Limitations and unresolved questions

The export does not run or syntax-check JavaScript. Speech output, voices, pause and resume, highlighting and the speed button need the browser check. This is not the Edge Read Aloud bar and has no word-level highlighting. Use in the native application is untested. The meaning of enabled by default was inferred.

## Read aloud panel - November 25, 2026

Structured records: `NA-120` through `NA-122`.

### Browser review

The user passed the Ticket Hub contents bar and the first read aloud button, and asked for more (`NA-120`). Item 4 (other pages, `ticket-01.html`, themes) was not reported.

### Requirements

The read aloud button opens a second toolbar with reader settings, most importantly skip passage. Clicking a word or selecting text starts reading from that word and continues until stopped (`NA-121`).

### Applied change

`assets\readaloud.js` was replaced (`NA-122`). The note button opens and closes a panel row in the reader bar and no longer starts reading itself. The panel has passage skip back and forward, play, pause or resume, stop, a speed slider, a voice list, a Follow toggle and a Click to start toggle. With the panel open, a click on a word or a finished selection starts reading at that word and continues through the following passages until stopped. Play starts from the selection or the top. Escape stops reading. The current passage is outlined, and the current word is highlighted where the browser and voice support it.

### Limitations and unresolved questions

The code was checked for syntax and logic outside a browser only. Word highlighting depends on the voice reporting word positions. A passage is a paragraph-level block; sentence-level skipping is not provided. Native application use is untested.

## Read aloud controls layout - November 25, 2026

Structured records: `NA-123` through `NA-125`.

### Browser review

The user reviewed the read aloud panel and did not like its layout or position (`NA-123`). It should sit on top of the bottom toolbar without changing the toolbar buttons, with icons instead of words.

### Requirements

The controls appear on top of the bottom toolbar without resizing its buttons; icon buttons replace the word labels; the Click to start and Follow buttons and the voice list are removed with those behaviors on by default; speed becomes a button (`NA-124`).

### Applied change

`assets\readaloud.js` was replaced and `site.css` patched (`NA-125`). The controls float as an overlay above the toolbar when it is docked at the bottom, and below it when docked at the top, with buttons the same size as the toolbar buttons. The five icon buttons are skip back a passage, play or pause, stop, skip forward a passage, and speed. Following the reading and starting from a clicked word or a selection are always on, and click and selection start apply only while the controls are open. The voice is chosen automatically. The icons are standard Unicode symbols, not Webdings itself.

### Limitations and unresolved questions

The code was checked for syntax and logic outside a browser only. Overlay placement, glyph appearance in each theme and dock position, speech, voices and word highlighting are not verified. Whether true Webdings glyphs are wanted is open.

## Read aloud controls browser review - November 25, 2026

Structured record: `NA-126`.

### Browser review

The user reported PASS on all checks of the read aloud controls applied in `NA-125` (`NA-126`). The checks covered the overlay position and size, the five icon buttons, starting from a clicked word or a selection, passage skip, pause and resume, the speed button and following the reading. No notes were given beyond the result.

### Limitations and unresolved questions

The report did not say whether the current-word highlight appeared or which themes and dock positions were used. Whether true Webdings glyphs are wanted remains open (`NA-124`). The result is user-reported; no script executed the page.

## Review results and NA-085 closure - November 25, 2026

Structured records: `NA-127` through `NA-130`.

### Review results

The user reported that the Native Applications page passed (`NA-127`), that `ticket-01.html` passes (`NA-128`) and that the current read aloud symbols pass (`NA-129`). The `ticket-01.html` result covers the documentation page, not the Ticket 01 implementation in Unity. Accepting the current symbols answers the Webdings question left open in `NA-124`: true Webdings glyphs are not requested.

### Decision on NA-085

The user closed the `NA-085` gate (`NA-130`). The anomaly was nine probe-tree directory entries whose last-write values changed within about a quarter second. It did not recur in any later comparison, but its cause was never identified, so the closure is a decision and not an explanation. `NA-085`, `NA-106`, `NA-107` and `NA-108` are preserved unchanged. The closure does not approve any build, restore, package acquisition or application launch, and it does not change other recorded gates.

### Limitations and unresolved questions

All results are user-reported without reviewer notes. The Native Applications result does not say whether it covers the full read, the browser check or both. The cause of the earlier snapshot anomaly remains unknown.

## Companion URL prompt requirement

### Requirement

On 2026-11-25 the user required that the Companion App request a URL first, because the navigation buttons for project threads will be removed. The Companion App launches a borderless Chrome browser with the Perplexity Companion Chrome Extension. Recorded as NA-131.

### Limitations and unresolved questions

- Not implemented; the launcher source has not been inspected.
- Undecided: domain restriction, remembering the last URL, prompt placement, and handling of empty or invalid input.
- Relationship to the startup thread item in NA-004 is to be settled when the launcher is inspected.

## Companion Edge launcher and quick replies - November 25, 2026

### Requirements and decisions

- User requirement: the Companion runs in Edge instead of Chrome, like the Doc Reader, so Edge Read Aloud can be used.
- User requirement: the Companion asks for a URL first, because project-thread navigation buttons are being removed (NA-131).
- User decision: quick-reply toolbar buttons insert and send text. A check symbol sends "yes / approved / go" and a skip-next symbol sends "next".

### Recorded results (NA-132 to NA-134)

- The Edge launcher with a URL prompt was built (LA-003). The user reports it opened the correct page and, after the extension was loaded in Edge, that all toolbar buttons work (LA-004).
- The user reports Read Aloud works in the Doc Reader app. It was not stated whether that is the page controls or Edge native Read Aloud.
- Quick-reply buttons were added to the Companion toolbar and are pending a browser test (TB-008).
- Companion-side evidence lives in E:\Dev\PerplexityReaderCompanion (README.md and verification.csv).

### Limitations and unresolved questions

- Edge native Read Aloud in the Companion app window is untested.
- Quick-reply buttons have not been run; behavior while a response streams is unknown and sending is irreversible.
- Whether to hide the Perplexity top and side tabs is unresolved.
- The Chrome launcher records LA-001 and LA-002 and the Chrome wording in NA-004 are preserved as history.

## Companion toolbar results - November 25, 2026

### Corrections

- NA-135: Edge Read Aloud works in the Companion app window through Ctrl+Shift+U (user-reported). This supersedes the untested limitation recorded in the earlier November 25 section; the earlier records are preserved.

### User-reported results (NA-136)

- Companion toolbar features reported working: check-button quick reply, Hide / Show site UI, Read Aloud with a voice dropdown, passage buttons, settings group, jump to bottom, bottom dock, and hiding the suggested follow-up box.
- Decision: the jump-to-top and focus-prompt buttons are not wanted and were never applied.
- Evidence lives in E:\Dev\PerplexityReaderCompanion (README.md and verification.csv, rows LA-006 and TB-009 to TB-033).

### Limitations and unresolved questions

- No user report yet for the skip-next quick reply, draft protection, streaming behavior, Read Aloud word highlighting with Natural voices, or the stretched button spacing.
- Which Read Aloud was confirmed in the Doc Reader is unspecified.
- Open from earlier work: NA-126 export state unverified, URL scope unresolved, engine decision not started.
- Results are browser behavior and are not Unity implementation acceptance or DoDA design decisions.

## Engine decision, results and record corrections - November 25, 2026

### Engine decision (NA-138)

- User decision: the project uses the Unity Engine. This supersedes the earlier open item that the engine decision was not started.
- The statement above that a complete Python-to-C# rewrite is not approved is preserved. How the engine decision relates to it, and its effect on the doda-core ZScript work and the legacy ZScript and PK3 exports, are not stated and are unresolved.
- This is a user decision. It is not evidence from Unity documentation and not an implementation or milestone approval.

### User-reported results (NA-137)

- The Companion toolbar button spacing is good.
- Read Aloud works great in both the Companion and the DoDA-Unity Doc Reader. Which control was used was not itemized, and it is assumed that the DoDA-Unity Doc Reader is the Doc Reader app from NA-133.

### Record corrections (NA-139)

- NA-126 exists as the user browser review pass of the read aloud controls overlay. The earlier statement that its export state is unverified was a mistaken carry-over and is superseded.
- The URL scope question (docs URL or project-thread URL) remains unanswered; the Companion URL prompt itself was reported working.

### Limitations and unresolved questions

- Rationale and scope of the Unity Engine decision are not recorded.
- Whether the DoDA-Unity Doc Reader and the NA-133 Doc Reader are the same app is unconfirmed.
- Results are browser behavior and are not Unity implementation acceptance.

## Engine decision details and clarifications - November 25, 2026

### Unity rationale and doda-core role (NA-140)

- User statement: the project is switching to Unity for 3D features and more robust native engine functionality.
- The doda-core ZScript work stops and acts as a prototype reference for game mechanics, game objects and props, weapons, health systems and similar.
- Not stated: effect on the Python workbench and the legacy ZScript and PK3 exports; relation to the statement that a complete Python-to-C# rewrite is not approved; which prototype items are to be ported; any schedule.
- This is a user statement and not evidence from Unity documentation, a design specification or a milestone approval.

### Clarification (NA-141)

- The DoDA-Unity Doc Reader is the Doc Reader app recorded in NA-133 (user confirmed).

### Unresolved questions

- Whether the Companion needs to open any URL besides a Perplexity thread URL remains unanswered.
- Whether the Python-to-C# not-approved statement and the legacy ZScript wording need revising.

## Companion URL scope - November 25, 2026

- User answer (NA-142): the Companion only opens the Perplexity thread URL. No DoDA docs URL is needed.
- Usual workflow: the user copies the thread URL from the address bar in another browser and pastes it into the Companion URL prompt.
- This answers the URL scope question left open in NA-136 and NA-139.
- Not verified: whether the URL prompt validates or rejects other URLs, and whether the pasted thread is always a project thread.

## Doc Reader launcher build 1 - November 25, 2026

- Editable source: `tools\DoDADocReaderLauncher.cs`. Generated output: `tools\DoDADocReader.exe` (NA-143).
- Behavior: opens the Doc Reader in an Edge app window using the existing Default profile; starts the local read-only docs server hidden when it is not already answering on 127.0.0.1:8765.
- The existing Start-DoDADocs.cmd and Start-DoDADocsServer.ps1 are unchanged.

### Limitations and unresolved questions

- Build verified only: the executable was not run by the build script, so startup, server reuse, the port-in-use error, taskbar pinning and separate grouping next to the Companion are untested.
- The hidden server stays running after the window is closed; no stop control exists.
- Unsigned local prototype; keep it beside Start-DoDADocsServer.ps1 in the tools folder.

## Doc Reader launcher build 2 - November 25, 2026

- Defect (NA-144): the build 1 launcher showed a port-in-use error and did not start the docs server when none was running, because a timed-out connection to port 8765 was treated as another program using the port.
- Diagnostic of 2026-11-25 20:27: no listener, no leftover server process, plain TCP connect to 127.0.0.1:8765 timed out instead of being refused. The cause of the dropped connection is unknown.
- Build 2 (version 0.1.1.0) decides by enumerating active TCP listeners instead of connecting. Editable source: `tools\DoDADocReaderLauncher.cs`. Generated output: `tools\DoDADocReader.exe`.

### Limitations and unresolved questions

- Build verified only; the executable was not run by the build script, so the hidden server start, server reuse, the new error message and taskbar behavior are untested.
- The cause of the dropped loopback connection is not identified.
- The hidden server stays running after the window is closed; no stop control exists.

## Doc Reader launcher user result - November 25, 2026

- User result (NA-145): the Doc Reader works without running Start-DoDADocs.cmd first and runs from the standalone exe (build 2, `tools\DoDADocReader.exe`). This resolves the NA-144 defect for a first launch with no server running.

### Limitations and unresolved questions

- User-reported and not itemized.
- Not reported: second launch with the server running, window size, taskbar pinning and grouping next to the Companion, Read Aloud through the launcher.
- The hidden server stays running after the window is closed; no stop control exists.

## Newest-first ordering and dated entries - November 25, 2026 20:44

- User review (NA-146): the user reported running the DoDA Doc Reader Launcher and viewing the Native Applications page, and asked for newest-first ordering. Which parts were checked and any acceptance decision were not stated.
- Requirements (NA-147): any page with dated entries lists them newest to oldest; undated entries go below the dated entries; Ticket Hub stays the same. From now on every entry heading carries a date and a timestamp, for example `## Title - November 25, 2026 20:42`.
- Implementation: `tools\Build-DoDADocs.ps1` reorders level-2 sections in memory before conversion when a page has two or more dated level-2 sections. This Markdown source is not reordered, and new entries are still appended at the bottom. Ticket pages are not reordered.

### Limitations and unresolved questions

- Applied and checked by script only; the reordered page has not been reviewed in a browser.
- The generated page order differs from the source order, so line numbers in earlier records refer to the Markdown source.
- Sections without a date, including the foundation sections, now render below the dated entries as specified.
- Sorting uses the date, then an optional HH:mm time, then source position.

## Newest-first order review - November 25, 2026 20:46

- User result (NA-148): the user reported that the newest-first order of the rebuilt Native Applications page is correct. This closes the pending browser review of the ordering in NA-147.

### Limitations and unresolved questions

- User-reported and not itemized; it covers the ordering only and is not an acceptance decision for the rest of the page.

## Manual check of the rebuilt page - November 25, 2026 21:34

- User result (NA-149): the user reported at about 21:33 on November 25, 2026 that a manual check of the Native Applications page, as rebuilt after NA-148, passed. NA-148 is preserved unchanged.
- Script evidence, recorded separately from the user result: at 21:32 NA-148 appeared once in the Markdown source, once in the register and once in the built HTML; the HTML was written 2 seconds after the Markdown; the first headings were in newest-first order; the register had no duplicate IDs.

### Limitations and unresolved questions

- User-reported and not itemized; the user did not state which parts of the page the check covered.
- This is not an acceptance decision for the rest of the page, for other pages, or for Unity implementation.

## Copy for Perplexity button in the Unity reader - November 25, 2026 21:45

- Requirement (NA-150): at about 21:39 on November 25, 2026 the user asked for a send-to-Perplexity button, or at least a copy-section-and-page-URL button, in the DoDA Doc Reader, so that Unity documentation can be sent to Perplexity for review, explanation or implementation help with enough information for Perplexity to retrieve it.
- Implementation: assets/reader.js adds a Copy for Perplexity button (arrow glyph U+2197) to the reader toolbar on Unity Manual pages only (paths starting /unity/), not on DoDA design pages. It copies a text block with the Unity version (6000.3), the page title, the nearest section heading, the online URL (https://docs.unity3d.com/6000.3/Documentation/Manual/<page>.html plus the heading anchor when the heading has an id), the installed local path (en/Manual/<page>.html), the selected text or else the current section text capped at 4000 characters, and an empty My request line. The button briefly shows a check mark on success or an exclamation mark if the clipboard write failed. The page name is taken from the reader path, and the online path mirrors it.
- Defaults applied: the excerpt rule (selection, else current section, 4000-character cap) and the fixed 6000.3 online version were proposed by the assistant and had not been confirmed or changed by the user when this entry was written.
- Not implemented: automatic insertion into the Perplexity Reader Companion prompt box. Options considered: a paste button in the Companion extension that reads the clipboard on a user click; or a perplexity.ai search URL with a q parameter, which is documented only by third-party sources found so far and has an unknown length limit and opens a new thread. PowerShell ISE is not part of this path.

### Limitations and unresolved questions

- Applied and checked by script only (JavaScript syntax); the button has not been used in a browser.
- The online URL pattern for 6000.3 and the match between each local page name and its online page have not been verified; the pattern is taken from the Unity 6000.0 manual URL form.
- Section text is taken from the page DOM and may include navigation text such as previous and next links; Scripting API pages are not rendered by this reader and are not covered.
- The page may need a hard refresh (Ctrl+F5) to load the changed reader.js.
- Unresolved: excerpt cap, version handling, and whether to build the Companion paste button.

## Copy for Perplexity block reduced to a pointer - November 25, 2026 21:49

- Requirement (NA-151): at about 21:48 on November 25, 2026 the user said the copied block only needs enough information for Perplexity to perform its own query against the same documentation source.
- User-supplied evidence: at about 21:46 and 21:47 the user pasted the output of the NA-150 button for the Unity Manual index page and for the Assign tags to GameObjects page (Tags). Each paste contained the version, page title, section, online URL, local path and excerpt as designed. The Manual index URL was fetched and exists; the Tags URL was not fetched. Both pastes showed (top of page) as the section, so heading detection and anchors were not exercised. The Tags excerpt contained Unity glossary tooltip text and a Code Copy label.
- Change: assets/reader.js no longer copies the section excerpt or the local file line. The block now has the version, page title, section, online URL with anchor when the heading has an id, and an empty My request line. Selected text, capped at 4000 characters, is still included under Selected text when the user selects text before clicking. The section-text function remains in the file but is no longer used.
- Limitations: applied and syntax-checked by script only; the reduced block has not been used in a browser. Section heading and anchor are untested. The online page for each local page name is verified only for the Manual index page.
- Unresolved: a Companion paste button for automatic prompt insertion is not built.

## Copy for Perplexity block accepted by the user - November 25, 2026 21:56

- Record (NA-152), user-reported browser results, November 25, 2026: at about 21:46 the Manual index page produced a block with version, title, section, online URL and excerpt (NA-150 format); at about 21:47 the Tags page did the same; at about 21:49 the Tags page produced the reduced block of NA-151 (version, page title, section, online URL, request line); at about 21:51 the OnCollision events page, scrolled below its first heading, produced the section heading and an anchored URL ending in detect-colliders-that-are-destroyed-or-disabled-during-contact.
- Console heading list for the OnCollision events page (user-supplied, about 21:51): H1 at top -851 with no id; H2 detect-colliders-that-are-destroyed-or-disabled-during-contact at top 177; H2 additional-resources at top 746. A paste made while the first H2 was at 177 pixels reported (top of page), consistent with the 140-pixel cutoff in reader.js; the section was reported correctly after scrolling further.
- Online verification by the assistant: the Manual index URL and the OnCollision events URL with its anchor were fetched and exist at the 6000.3 path; the Tags URL was not fetched.
- Acceptance: at about 21:54 the user stated the block is good enough because it gives enough information to match against the Unity documentation in the project space files. This is an acceptance of the reduced block, not a design decision about DoDA. A project file lookup showed Unity 6.3 LTS Manual pages stored as Documentation/en/<page>.html with a 6000.3 canonical link; the OnCollision events file was not returned by that single lookup, so presence of every page is not verified.
- Not tested or not changed: selected-text mode was not tested; the 140-pixel heading cutoff was left unchanged by the user; automatic insertion into the Perplexity Companion prompt box is not built; Scripting API pages are not covered by the reader.

## Copy for Perplexity block without selected text - November 25, 2026 22:21

- Requirement (NA-153): at about 22:15 the user said no excerpt is needed because the full documents are in the project files, and chose the fixed online link at Unity 6000.3.
- Finding: the button already existed (NA-150 to NA-152) with the fixed 6000.3 version; the earlier note that it was unimplemented was out of date.
- Change (NA-153): assets/reader.js no longer reads the selection or copies selected text. The block has the version line, page title, section, online URL with anchor when the heading has an id, and an empty My request line. PX_CAP and the section-text function remain unused. Backup: E:\Dev\DoDA-docs-backups\reader-px-20261125-221825. New reader.js sha256 4D134CE0A6935ADCC5C392597347AF5325802655AA96FDB45C3459C5EB41A24E.
- User-reported result (NA-154): at about 22:18 the user pasted the block for the Apply interpolation to a Rigidbody page: section Interpolate and URL ending in rigidbody-interpolation.html#interpolate, with no page text. The assistant fetched the page URL and it exists at the 6000.3 path.

### Limitations and unresolved questions

- User-reported and not itemized; selection state at click time and the copy confirmation were not reported, so the removal of selected text is not demonstrated in a browser.
- The anchor was not independently fetched; only the page title was confirmed.
- The backup folder is outside the _backups folder used by earlier records.
- Scripting API pages are not covered by the reader. A Companion paste button is not built.

## Copy for Perplexity selected-text check - November 25, 2026 22:23

- User-reported result (NA-155): at about 22:22 the user pasted the block for the Generators page, section Configuring a generator, and at about 22:23 confirmed it passed with text highlighted at click time. The block had no page text. This shows the removal of selected-text copying (NA-153).
- Online verification by the assistant: the page URL was fetched and returned the Unity 6000.3 Manual page titled Generators; the content was truncated, so the section anchor was not independently confirmed.
- User statement: the user said at about 22:23 that this completes both companion applications. This is recorded as a user statement only.

### Limitations and unresolved questions

- User-reported and not itemized; the highlighted text and the copy confirmation were not described.
- The statement is not an acceptance decision for Scripting API coverage, the Companion extension tests that remain open (TB-045 launcher and icon test, TB-048 draft case, TB-049 timeout and large-output cases) or the rest of the pages.
- PX_CAP and the section-text function remain unused in reader.js.

## Scripting API Copy for Perplexity button - November 25, 2026 22:44

Records NA-156 to NA-161 in [the structured register](../records/native-application-register.csv). This extends the Copy for Perplexity work (NA-150 to NA-155) to Unity Scripting API pages, which are served unchanged from /en/ScriptReference/ and are not rendered by the themed reader.

Implementation (NA-156, NA-158): tools/Start-DoDADocsServer.ps1 now adds a script tag for assets/scriptapi-copy.js to Scripting API HTML responses only. The script adds a floating button that copies a pointer block: the Unity 6000.3 version line, page title, visible section, online 6000.3 URL, a note that the page is not in the project files, and an empty My request line. No page text is copied. Backups: _backups/scriptapi-20261125-222841 (server patch) and _backups/scriptapi-heading-20261125-223428 (heading fix). Current assets/scriptapi-copy.js: 3,431 bytes, SHA-256 F21A5B34AC4596344ECEEBC27E07E6040394AA8DBF81BDF01CB67FBF050C20A0. Server script SHA-256 61D20B1AAF639BB1973B1DBF35DEF25640FBCF6592AA098DF04A1CE0D12FBF14.

Server restart (NA-159): the old hidden server (process 28384, started before the patch) was stopped and a new one (process 17392) started on port 8765; the check at 22:32 showed the tag present on a Scripting API page and absent on the script file and both Manual routes.

Defect found and fixed (NA-157, NA-158): the first version reported the section as Submission failed. A heading listing showed that the feedback-form headings Success! and Submission failed come before the page content inside hidden containers (suggest-success hide, suggest-failed hide), and a hidden element reports a top of 0. The heading search now skips headings with no layout and headings inside the feedback, sidebar and contents containers.

User-reported result (NA-160): at about 22:38 the user pasted four blocks (MonoBehaviour at top of page, Description and Messages; MonoBehaviour.OnMouseUp() at top of page). Each had the version, title, section, online URL, not-in-project-files note and an empty request line, and Submission failed no longer appeared. The button appears at the bottom right on the original Unity styling.

### Limitations and unresolved questions

- Browser result is user-reported on two pages in one window; online URLs were not fetched for each page, and the paste into a Perplexity prompt was not separately checked.
- Scripting API headings have no id attributes, so the block has no section anchor.
- The launcher was not retested with the patched server, and process 17392 was started by the restart script, not the launcher; TB-045 remains pending and a second-server check is still needed.
- Scripting API HTML still contains the string cookielaw (NA-161); whether a banner is visible was not checked.
- Earlier entries that say Scripting API pages are not covered were accurate when written and are not edited; this section supersedes that limitation for the pointer block only.
- Unity documentation is a reference and is not evidence of a DoDA design decision. This is not an acceptance decision for the open Companion tests (TB-045, TB-048, TB-049).

## User results for the Scripting API button - November 25, 2026 22:45

Records NA-162 to NA-164 in [the structured register](../records/native-application-register.csv). These are user-reported results received at about 22:44 after the rebuild that added the Scripting API section above.

- Rebuilt page (NA-162): the user reported the native-applications page checked in the browser and good.
- Launcher retest (NA-163): the user reported that the launcher retest works.
- Scripting API page (NA-164): the user reported that the page keeps the original Unity style with no toolbars or custom styling, and that the Copy for Perplexity button appears at the bottom left of the window.

### Limitations and unresolved questions

- All three results are user-reported and not itemized. NA-163 does not say whether the patched server started from the launcher, whether a second server appeared, or whether the icon was checked, so TB-045 remains open.
- The button corner differs from the earlier bottom-right description; the user's latest description is recorded as given.
- No cookie banner was mentioned; that is not a check of NA-161, which stays unresolved.
- TB-048 and TB-049 remain open: draft-present insertion without send, no-clipboard timeout, near-200,000-character output, and Submit-not-found and text-mismatch paths.

## Scripting API reader route and header link - November 25, 2026 22:59

Records NA-165 to NA-168 in [the structured register](../records/native-application-register.csv).

Reader route (NA-165): the server now renders Scripting API pages at /unity/ScriptReference/ through the same reader shell as Manual pages, with the DoDA themes and the toolbar. Hidden feedback headings are removed and the feedback form is hidden. The Copy for Perplexity button in the reader builds ScriptReference URLs without an anchor. Backup: _backups/reader-shell-scriptapi-20261125-225220. Server script SHA-256 B7BB9ED2DC7728EEE3453860222AB7F3424D1D82CDD6835142646EF727C4014C; reader.js SHA-256 E0A8DAD7D10DEFC7F5C6EFCDA29D7B76CDB265F9D1FE5814EFBD30D756262C51. The raw /en/ScriptReference pages and their floating button remain.

User results (NA-166, NA-167): at about 22:54 the user pasted the reader block for MonoBehaviour.OnMouseUp() (section Description, ScriptReference URL, no anchor). At about 22:56 the user reported that the theme and toolbar appeared only when the /unity/ScriptReference address was opened directly, and that the header navigation still opened the original page.

Header link fix (NA-167): source/nav.json pointed the Scripting API entry at /en/ScriptReference/index.html. It now points at /unity/ScriptReference/index.html and the pages were rebuilt. source/unity-docs.md was updated to state that Scripting API pages render through the reader and to keep the raw link as a second entry. This supersedes the earlier statement that Scripting API pages are not rendered by the reader.

### Limitations and unresolved questions

- The header-link fix is not yet confirmed in a browser. The Original button, the contents selectors (which read the Manual contents) and prev/next were not checked on Scripting API pages.
- The reader view omits Unity's sidebar tree, search box and version switcher.
- The reader block has no not-in-project-files note.
- pages/ticket-01.html has an older header with raw links and is not generated from nav.json (NA-168); its source is unidentified.
- The running server (process 3388) was started by a script, not the launcher; TB-045 remains pending.

## Scripting API contents menu and search bar - November 25, 2026 23:12

Records NA-169 to NA-172 in [the structured register](../records/native-application-register.csv).

Contents menu (NA-169): the reader contents menu on /unity/ScriptReference/ pages now reads en/ScriptReference/docdata/toc.json. The section selector lists namespaces, the page selector lists the classes in the chosen namespace, and member pages preselect their class. The user reported that this works; the report was not itemized.

Search bar (NA-170): on Scripting API pages the server replaces the On this page block with a search input. The reader loads the pages list from docdata/index.js on first use and shows matching classes and members, which open in the reader. Manual and DoDA pages keep On this page. The user approved the result with a general statement; individual behaviors were not itemized.

Server restart (NA-171): the old server process (PID 24544) was stopped and a new hidden process (PID 20996) was started with the same arguments. The new process was started by a script and may not be tracked by the launcher.

### Limitations and unresolved questions

- Keyboard use, result opening, dropdown colors in each theme and the unchanged Manual page were not individually reported (NA-170).
- The reader reads the whole index.js file (about 9.5 MB) on first search, and Unity's own search results page is not routed through the reader.
- The reader view still has no version switcher; the Original button, prev/next buttons and the header link have no recorded browser result (NA-172, NA-165, NA-167).
- The not-in-project-files note (NA-166) and the pages/ticket-01.html header (NA-168) are unchanged.
- The launcher was not tested; TB-045 remains pending. The earlier process numbers in this document are superseded by NA-171.

## Reader browser confirmations and launcher test - November 25, 2026 23:21

Records NA-173 and NA-174 in [the structured register](../records/native-application-register.csv).

Browser confirmation (NA-173): the user reported that the themed header appears (the header link of NA-167) and that search and menu detail works as intended (NA-169, NA-170). Both statements are recorded as user-confirmed passes; they were not itemized.

Launcher test (NA-174): after the script-started server was stopped, the user started DoDADocReader.exe. A new server process appeared with the capital-D Documentation path and served the current pages, with no second server. Its parent process had already exited, and no launcher process was visible in the process list. The user then stated that the window check and the close test were both successful; no process listing after the close was supplied.

### Limitations and unresolved questions

- The confirmations are general statements. Dropdown colors in each theme, keyboard use, member-page preselection and the Manual page were not individually reported.
- The Original button and the prev/next buttons on Scripting API pages still have no recorded result (NA-172).
- Server shutdown after closing the launcher is user-reported only, and the way the launcher tracks the server was not verified. TB-045 is not marked closed by this record.
- The not-in-project-files note (NA-166) and the pages/ticket-01.html header (NA-168) are unchanged.

## Reader prev/next, Original button and ticket-01 archive - November 25, 2026 23:39

Records NA-175 to NA-178 in [the structured register](../records/native-application-register.csv).

Prev/next (NA-175, NA-176): the Scripting API pages carry no next or previous links, so the reader buttons had no target and were disabled. reader.js was patched at 23:36 to build the targets from the Scripting API contents order; a member page uses the neighbors of its class. The user reported that all tests succeeded at about 23:38.

Original button (NA-178): the user stated that it is not needed. The reader no longer adds it to the toolbar; the unused creation code remains in reader.js.

ticket-01.html (NA-177): the user stated that it is obsolete. A scan found only prose references to it, in this page, the register and this source. The file was moved at 23:32:58 to _backups/obsolete-ticket-01-20261125-233258/ticket-01.html; its URL now returns 404 and the Ticket Hub page still opens.

### Limitations and unresolved questions

- The browser results are user-reported and not itemized per page.
- The producer of ticket-01.html was not identified.
- TB-045 remains open: no process listing was taken after the launcher was closed, and the 23:31 listing does not say whether the launcher was open.
- Still open from NA-172: the Unity version switcher, the reader own search results page, the not-in-project-files note in the Copy for Perplexity block and the cookielaw reference.

## Launcher leaves the server running: TB-045 closed - November 25, 2026 23:44

Record NA-179 in [the structured register](../records/native-application-register.csv).

With the reader window closed, the server process from 23:19 was still running and answering at 23:41. The launcher source starts the server and the window and releases both without waiting; it has no code that stops the server. The server therefore stays up after the window closes by design, and the user accepted that on 23:44. TB-045 is closed on this basis.

Proposal: a button in the header navigation that shuts down the server. It is not designed or implemented.

### Limitations and unresolved questions

- Only the matching lines of the launcher source were seen, not the whole file.
- The process listing was taken once, with the window closed.
- The stop button needs a design that rejects requests from other websites.

## Stop server button in the header - November 25, 2026 23:50

Records NA-180 and NA-181 in [the structured register](../records/native-application-register.csv).

The launcher leaves the server running by design (NA-179), so the design pages now have a button in the header tools that stops it. The server accepts a stop request only as a POST with a custom header from its own address, which keeps other websites from stopping it. The button asks for confirmation first. The user reported at about 23:50 that all five checks passed.

### Limitations and unresolved questions

- The refusal checks and the post-stop process listing were not supplied, so those results are user-reported only.
- The button is on the design pages, not on the Unity reader pages.
- After a stop, the server is started again by running the launcher.

## Manual search and API member navigation - November 26, 2026 00:04

Records NA-182, NA-183 and NA-184 in [the structured register](../records/native-application-register.csv).

Unity Manual pages now have a search box above the On this page block. It searches page titles only, using the title list in the Manual index, and the same code now serves the Scripting API search. On Scripting API pages the previous and next buttons used to follow the alphabetical contents list. They now step through the class page, then its members in the order the class page shows them (properties, methods, messages, then inherited members), and then continue to the next class. The user reported at 00:02 that the member navigation worked.

### Limitations and unresolved questions

- The Manual search has not been reported as tested in a browser.
- Manual search covers titles only, not full text.
- The member navigation result is user-reported and not itemized per step.
- A search-opened inherited page keeps the earlier class list while the session key still contains that page.
- Previous from a class page goes to the previous class, not to its last member.
- Still open from NA-172: the Unity version switcher, the reader own search results page, the not-in-project-files note in the Copy for Perplexity block and the cookielaw reference.

## Browser results and ticket-01 decision - November 26, 2026 00:08

Records NA-185 and NA-186 in [the structured register](../records/native-application-register.csv).

The user reported at 00:07 that the Manual title search and the Scripting API member navigation both worked in the browser. The user also said ticket-01.html can be ignored and will delete it, so no archive action is pending.

### Limitations and unresolved questions

- Both browser results are user-reported and not itemized per step.
- Manual search covers titles only, not full text.
- Deleting ticket-01.html leaves 28 prose references to a missing file; no live links were found.
- Still open from NA-172: the Unity version switcher, the reader own search results page, the not-in-project-files note in the Copy for Perplexity block and the cookielaw reference.

## Unity 6.3 scope and Scripting API source - November 26, 2026 00:11

Records NA-187 and NA-188 in [the structured register](../records/native-application-register.csv).

The user decided at 00:10 that only the Unity 6.3 documentation is needed, so the version switcher listed in NA-172 will not be built. The Scripting API files are not in the Perplexity Project Files; API questions will use the online Scripting API or a page the user pastes, usually reached by a search term. The online 6000.3 MonoBehaviour page groups its methods differently from the local copy.

### Limitations and unresolved questions

- The version of the local en documentation folder has not been confirmed.
- Only one online page was compared with the local copy.
- Still open from NA-172: the reader own search results page, the not-in-project-files note in the Copy for Perplexity block and the cookielaw reference.

## ISE button tab reuse and reader results - November 26, 2026 00:18

Records NA-189, NA-190 and NA-191 in [the structured register](../records/native-application-register.csv).

The user reported at 00:13 that the reader own search results work and that the records page has been rebuilt, and said the local Unity version question can wait. The Run in ISE button belongs to the Perplexity Reader Companion extension, not to the docs site. Its native host pressed Ctrl+N before every paste, which opened a new ISE tab each time. The host now selects all and pastes into the current tab. Two test runs at 00:18 both reported one open tab, Untitled132.ps1.

### Limitations and unresolved questions

- The button overwrites whichever ISE tab is selected, including a real file open there, until it is saved.
- The tooltip and confirmation text in the extension still say new tab.
- The Companion README.md and verification.csv were not updated.
- Only a one-tab case and a one-window case were tested.
- The version of the local Unity en folder is still unconfirmed and deferred by the user.
- Still open from NA-172: the not-in-project-files note in the Copy for Perplexity block and the cookielaw reference.

## Reader copy block note and Switch to Manual fix - November 26, 2026 00:34

Records NA-192, NA-193 and NA-194 in [the structured register](../records/native-application-register.csv).

The reader copy button now adds the not-in-project-files note to the block on Scripting API pages, matching the raw-page button; the user pasted one API block with the note and one Manual block without it. The Switch to Manual 404 came from a single-quoted href that the server link rewrite skipped, so the reader base path sent it to /DoDA-docs/Manual/. The server now rewrites single-quoted href and src values, and the user reported at 00:34 that Switch to Manual works.

### Limitations and unresolved questions

- Both browser results are user-reported; the pasted blocks were not captured by a script.
- Whether the Unity Manual pages are in the Perplexity Project Files is unconfirmed, so the Manual block carries no note.
- The server SelfTest has no single-quoted-link case, and other single-quoted attributes were not surveyed.
- Still open from NA-172: the cookielaw reference.
- The Companion README.md and verification.csv, the stale new-tab wording in inspect.js, and the local Unity version remain open from earlier records.

## Run in ISE wording and Companion records - November 26, 2026 00:40

Record NA-195 in [the structured register](../records/native-application-register.csv).

The Run in ISE tooltip and both confirmation dialogs in the Perplexity Reader Companion now say the script replaces the contents of the selected ISE tab instead of opening a new one. The Companion README.md and verification.csv now record the host change (TB-050) and the wording change (TB-051).

### Limitations and unresolved questions

- The browser result for the new wording is not yet reported.
- The button still overwrites a real file open in the selected tab until it is saved.
- Multi-tab and multi-window cases are untested.
- The Unity Manual pages in the Perplexity Project Files, the cookielaw reference from NA-172, and the local Unity version remain open.

## User confirmations and NA-172 closures - November 26, 2026 00:43

Records NA-196 and NA-197 in [the structured register](../records/native-application-register.csv).

The user reported at 00:43 that the Run in ISE tooltip is corrected, that the Manual pages are uploaded to the Perplexity Project Files while the Scripting API pages are not, that the cookie banner does not appear, and that everything in the reader appears Unity 6.3 focused. The Manual copy block therefore keeps no note, and the Scripting API block keeps it. The not-in-project-files note item and the cookielaw item from NA-172 are closed on these reports. Multi-tab guards for Run in ISE are deferred because the user does not use several ISE tabs.

### Limitations and unresolved questions

- All of these results are user-reported and were not itemized per page or per step.
- The confirmation dialog text was not reported separately.
- The version of the local en folder is still not confirmed by file inspection and remains deferred.
- The server SelfTest still has no single-quoted-link case.

## Companion backups moved out of the extension folder - November 26, 2026 00:47

Record NA-198 in [the structured register](../records/native-application-register.csv).

The user stated that folders with an underscore in the name cannot sit in the browser extension folder. Four _backup folders created there were moved to E:\Dev\PerplexityReaderCompanion-backups with the leading underscore removed, each checked by SHA-256 before the original was deleted. Earlier records NA-190, NA-195, TB-050 and TB-051 keep the old paths as written; the new names drop the underscore. Future Companion backups go to the sibling backups folder.

### Limitations and unresolved questions

- The extension has not been reloaded after the move, so loading is unconfirmed.
- The wording-patch backup _backup-inspect-wording-20261126-003621 was not found by name under the extension folder or the backups folder; its location is unconfirmed.
- Whether Chrome checks below the extension root was not tested.

## Extension load, Unity version and self-test decisions - November 26, 2026 00:50

Record NA-199 in [the structured register](../records/native-application-register.csv).

The user reported at 00:49 that the browser extension loaded successfully after the backup folders were moved out of its folder. The user stated that the local Unity documentation is 6.3 (6000.3), and deferred the file-level version check. The user decided against adding a server SelfTest case for single-quoted links, since the server can be restarted with the launcher and stop button.

### Limitations and unresolved questions

- All three items are user statements and were not checked by script.
- The local en folder version was not verified by inspection.
- No automated test would catch a regression of single-quoted link rewriting; the browser behavior is the only check.

## Unity-DoDA Ticket 01 slice 1 record - November 26, 2026 01:15

Records NA-200 and NA-201 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_01.md.

Slice 1 (test room, aiming, input ownership) was installed in the Unity-DoDA project under Assets/DoDA/TestRoom and a separate TestRoom scene was generated. The user reported that all Editor checks passed after patch 3. The tested behavior (RMB-held aim box, edge-zone turning, mouselook when the aim box is off) differs from the locked fixed-camera design of item 2.

### Limitations and unresolved questions

- Results are user-reported; no per-check notes or screenshots.
- The scope variance is not yet formally reviewed; edge-driven camera turning is a listed exclusion.
- Sprite import, the Windows x64 Mono build and standalone checks are not started.
- The Standalone Mono backend setting was not explicitly confirmed.
- The earlier blank-scene cause was not established.
- Changes are uncommitted; 15 pre-existing uncommitted entries were preserved.

## Unity-DoDA Ticket 02 approval record - November 26, 2026 01:27

Record NA-202 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_02.md.

The user approved Ticket 02, FOIMS-X Overlay and Personnel Directory: Tab opens a full-screen UI Toolkit overlay with a Personnel directory, status badge and Workload and Skill bars, fed by invented sample Personnel V1 snapshots through an adapter. Behavior follows the existing DoDA Personnel V1 reference (selection keyed by PersonIdText, stale retention, no automatic fallback selection). Extended condition bars are deferred.

### Limitations and unresolved questions

- The reference was read from the GitHub branch, not the local working tree.
- The Skill range 0-100 is assumed.
- UI Toolkit was chosen from documentation pages for other Unity versions; the installed 6.3 manual was not read.
- Tab handling under UI Toolkit focus navigation is untested.
- No Ticket 02 implementation exists.
- Statements elsewhere that Ticket 01 implementation is paused or not started were reviewed and corrected on November 26, 2026 (NA-212); Ticket 01 acceptance remains pending.

## Unity-DoDA Ticket 02 implementation record - November 26, 2026 01:55

Record NA-203 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_02.md.

Ticket 02 (FOIMS-X Overlay and Personnel Directory) was installed in the Unity-DoDA project and the user reported success on all Editor criteria: Tab opens a full-screen UI Toolkit overlay with a Personnel directory, status badge, Workload and Skill bars, stable-ID selection, keyboard and mouse navigation, and the view states. Sample personnel data is invented.

### Limitations and unresolved questions

- Results are user-reported; no per-check notes or screenshots.
- The Tab-focus behavior, the project-wide-actions diagnostic and the Console state were not individually reported.
- API version 1 only, negative-Status-only rejection and the Skill range 0-100 are assumptions.
- The Windows x64 Mono build, standalone checks and acceptance review are not done.
- Changes are uncommitted.

## Companion toolbar quick-reply buttons - November 26, 2026 02:10

Record NA-204 in [the structured register](../records/native-application-register.csv).

The Companion toolbar in inspect.js was changed (TB-055 to TB-059). The Copy last loaded block button was removed. The yes / approved / go quick-reply button now shows a thumbs-up glyph, and a new all-tests-successful button sits next to it. The user confirmed the thumbs-up message came from the button and reported the toolbar checks as passed.

### Limitations and unresolved questions

- The report has no per-check detail and was sent through the button under test.
- Glyph rendering, toolbar order, copy-button removal and draft refusal were not individually stated.
- The Companion README toolbar description still lists the removed copy button; TB-002 is kept as history.
- The per-block Copy this block buttons and the inspector Copy report button are unchanged.

## Unity-DoDA Ticket 02 standalone build and results - November 26, 2026 02:30

Record NA-205 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_02.md.

A Windows x64 Mono player of TestRoom.unity was built for Ticket 02. The build summary file shows a Succeeded result with the Mono2x scripting backend. The user reported All tests successful for the standalone checks, with no per-check detail.

### Limitations and unresolved questions

- Window size, scaling, row clicks, the project-wide-actions diagnostic and Editor-versus-standalone differences were not reported.
- The Console build lines were not supplied; the evidence is the summary file and exe on disk.
- The export did not run the player.
- Ticket acceptance is not reviewed, and changes are uncommitted.
## Unity-DoDA Ticket 02 acceptance and follow-up queue - November 26, 2026 02:52

Record NA-206 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_02.md.

The user accepted Ticket 02 in chat on November 26, 2026 (02:50 EST).

### Accepted with named gaps

- Editor and standalone results were user-reported without per-check detail.
- Resolution and scaling and Editor-versus-standalone differences were not reported.
- Tab handling by UI focus navigation was not individually reported.
- The Skill range 0-100 remains an assumption pending a source.
- Changes are uncommitted; the commit decision is separate.

### Observations and requested follow-ups

- The FOIMS-X selection highlight is slightly too tall; deferred as placeholder UI.
- Requested Ticket 01 follow-up: aim-box turning only while the mouse keeps moving against a box edge, stopping when the mouse stops. Not yet scoped or approved.
- Read-only inspection of ReticleAim.cs matching lines shows EdgeTurn is computed from reticle position in a 0.15 edge zone, not from mouse movement; this likely explains turning while the mouse is stationary.
- Proposed next work, not approved: expanded CSV schema imports, then Unity FOIMS-X catalog navigation, then a tick-based game clock with a debug rate of 1 real second = 1 game minute.

### Limitations and unresolved questions

- The aim-box cause is inferred from matching lines; the full file and the consumer of EdgeTurn were not read at record time.
- The clock rate is a debug-only setting, not a design decision.
- Commit scope and the deleted HubForceResolve.cs files are unresolved.

## Unity-DoDA Ticket 03 scope lock - November 26, 2026 02:56

Record NA-207 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_03.md.

The user approved Ticket 03, Aim Box Edge-Turn Rework, as drafted (02:55 EST). The scope is locked; implementation has not started.

### Findings behind the scope

- ReticleAim.cs computes EdgeTurn from reticle position inside a 0.15 edge zone, not from mouse movement.
- TestRoomPlayerMover.cs line 48 is the only consumer and applies it as degrees per second times deltaTime, so a resting reticle keeps turning the player.
- Aim-off mouselook uses raw mouse delta times 0.1 and already stops with the mouse.

### Limitations and unresolved questions

- The cause is established from code inspection only, not measured in play.
- The scope text was drafted by the assistant and approved by the user; gains are untuned test values.
- Removing unused fields will change the untracked serialized TestRoom.unity.
- Not done: implementation, verification, acceptance review and commit decision.

## Unity-DoDA Ticket 03 install and Editor results - November 26, 2026 13:51

Record NA-208 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_03.md.

The Ticket 03 code was installed and hash-verified in Unity-DoDA on main, uncommitted: ReticleAim.cs and TestRoomPlayerMover.cs. The turn now comes from mouse movement absorbed by the aim-box clamp, applied per mouse count with no deltaTime. The user reported All tests successful for the five Editor checks, with no per-check detail.

### Limitations and unresolved questions

- Editor results are user-reported with no per-check detail; Console compile output was not supplied.
- Whether the gains were changed in the Inspector was not reported.
- No standalone build or checks yet.
- TestRoom.unity holds stale serialized values for removed fields until the scene is next saved.
- Not done: standalone verification, acceptance review and commit decision.

## Unity-DoDA Ticket 03 standalone build and results - November 26, 2026 14:03

Record NA-209 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_03.md.

A Windows x64 Mono player of TestRoom.unity was built for Ticket 03. The build summary shows a Succeeded result with the Mono2x scripting backend, 0 errors and 0 warnings in 3.5 seconds. The player assembly contains the new gain fields and none of the removed fields. The user reported All tests successful for the standalone checks, with no per-check detail.

### Limitations and unresolved questions

- Window size, scaling and Editor-versus-standalone differences were not reported.
- The assembly check is by field-name strings only; behavior evidence is the user report.
- The Console build lines were not supplied; the evidence is the summary file and exe on disk.
- The export did not run the player.
- Ticket acceptance is not reviewed, and changes are uncommitted.

## Unity-DoDA Ticket 03 acceptance and commit scope findings - November 26, 2026 14:47

Record NA-210 in [the structured register](../records/native-application-register.csv). Ticket page: Unity-DoDA_Ticket_03.md.

The user accepted Ticket 03 in chat on November 26, 2026 (14:41 EST) and stated that all tests passed.

### Accepted with named gaps

- Results are user-reported without per-check detail.
- Window size, scaling and Editor-versus-standalone differences were not reported.
- The edge-turn gains of 0.1 are untuned test values.

### Commit scope findings (read-only diff stat, 14:12)

- Ticket-related: Assets/DoDA (50 files), Assets/Scenes/TestRoom.unity and its meta, and the untracked Assets/UI Toolkit theme folder. FoimsXPanelSettings references the theme guid, which matches UnityDefaultRuntimeTheme.tss.meta, so the folder is a dependency.
- Unrelated Unity or package changes: packages-lock.json (Unity AI assistant and inference packages), ProjectSettings and EditorBuildSettings (AI and App UI defines, batching, cloud project and organization IDs), URP and volume settings, Build Profiles, ProjectSettings/Packages, SceneTemplateSettings.json.
- The deleted Assets/Editor/HubForceResolve.cs is a Unity Hub script that resolves packages when the Editor is idle; its path constants suggest it deletes itself.

### Limitations and unresolved questions

- The commit scope is a proposal: include the ticket-related paths only. The HubForceResolve deletion, Build Profiles and single-versus-per-ticket commits are undecided.
- The HubForceResolve inference rests on 25 lines; the URP and volume settings edits were not examined.
- Nothing is staged or committed.
- Roadmap items (CSV schema imports, catalog navigation, tick-based clock) are proposals only; the CSV import source and target are undefined.

## Unity-DoDA Tickets 01-03 local commit - November 26, 2026 14:52

Record NA-211 in [the structured register](../records/native-application-register.csv). Ticket pages: Unity-DoDA_Ticket_02.md and Unity-DoDA_Ticket_03.md.

A local commit was created in Unity-DoDA on main after the user approved the scope: 9f118ad1cf3b (parent 9dd64352349c), one commit covering Tickets 01-03, with 57 added files: Assets/DoDA, TestRoom.unity and its meta, and the Assets/UI Toolkit theme folder that the overlay panel settings reference.

### Left uncommitted by decision

- The deleted Assets/Editor/HubForceResolve.cs and its metas.
- Modified URP and project settings, ProjectSettings and EditorBuildSettings, and packages-lock.json.
- Untracked Build Profiles, ProjectSettings/Packages and SceneTemplateSettings.json.

### Limitations and unresolved questions

- The commit is local only; no push is authorized.
- Ticket 01 acceptance and its documentation statements were never formally reviewed, although its files are in the commit.
- The disposition of the 17 excluded entries is undecided.
- The commit was not tested from a clean checkout, and the saved state of TestRoom.unity was not checked for stale serialized values.
- Roadmap items (CSV schema imports, catalog navigation, tick-based clock) remain proposals only.

## Ticket 01 documentation status correction - November 26, 2026 14:56

Record NA-212 in [the structured register](../records/native-application-register.csv).

Statements that Ticket 01 was paused, not implemented or uncommitted were corrected on the Ticket 01 page, contents, documentation policy, index and scaffold acceptance pages. Ticket 01 Slice 1 is committed locally (NA-211).

### Limitations and unresolved questions

- Ticket 01 acceptance, the sprite import recipe (item 4) and the standalone verification (item 5) remain open.
- The index sentence about building the GDD baseline before gameplay implementation was not changed and may need a planning decision.
- Historical lines were left as dated records: the Ticket 01 Not done list, scaffold-acceptance.md line 29, unity-docs.md line 71 and the Ticket 03 limitation note.

## Repository landscape and documentation repo - November 26, 2026 15:38

Record NA-213 in [the structured register](../records/native-application-register.csv).

The user directed that the Unity project, the companion apps and the documentation should all have repos.

### Current state

- Unity-DoDA: local repo on main at 9f118ad, origin set, no upstream. The GitHub repo is public and its remote is empty. Nothing has been pushed.
- doda-core: repo on feature/workbench-data-bridge, in sync with origin, 30 uncommitted entries, and it holds the Content Workbench material.
- Documentation: DoDA-docs is now a local repo, first commit 1f4be8fc9a96 (40 files), with _backups ignored and no remote. The repo covers DoDA-docs only, not the sibling Unity en documentation.
- PerplexityReaderCompanion and DoDA-Native-Feasibility are not repos, and no GitHub repos exist for them or for the documentation.

### Limitations and unresolved questions

- The sensitive-file check matched file names only; contents were not scanned.
- Unity-DoDA visibility and the first push are undecided and unauthorized.
- Repo names, visibility and .gitignore rules for the documentation, Reader companion and feasibility repos are undecided.
- The first docs commit does not include this record, so the docs repo has uncommitted changes.
- doda-core uncommitted entries and tracked temp_push and backups folders are unreviewed.

## Repository project and hash corrections - November 27, 2026 15:09

Record NA-214 in [the structured register](../records/native-application-register.csv).

All four repos are on GitHub and public, by the user's decision, and each remote main was verified against the local HEAD.

| Repo | Remote main |
|---|---|
| Unity-DoDA | d889ef4aad22 |
| DoDA-docs | 86780d17000d (NA-213 record) |
| PerplexityReaderCompanion | f2b3ccf25ff2 |
| DoDA-Native-Feasibility | 53d33c897989 |

### Unity-DoDA hash correction

The first push failed because GitHub rejected an LFS upload (account LFS budget exceeded). The only LFS file was Assets/TutorialInfo/Icons/URP.png. LFS was removed from the repo before the first push, which replaced root 9dd64352349c with 2c2487c95ac2 and 9f118ad1cf3b with d889ef4aad22. Only .gitattributes and URP.png differ. The NA-211 record and the Ticket 01, 02 and 03 pages were corrected; NA-211 stays as the original record. The Ticket 03 page previously listed the wrong companion tickets and was fixed.

### Limitations and unresolved questions

- Public histories cannot be withdrawn by a later commit; the local user name appears in tracked paths in two repos.
- Secret scans were pattern based. The LFS budget cause was not established.
- The 17 excluded Unity entries, doda-core uncommitted files and Ticket 01 acceptance remain open decisions.
- This record is not yet committed or pushed to the DoDA-docs repo.

## Ticket proposals and design decisions - November 29, 2026 16:36

Records NA-215 to NA-220. Everything below is a proposal or a user statement; no ticket is approved and no scope is locked.

### Proposed ticket order

Tickets 04 to 12 are numbered by proposed completion order: 04 GDD framework and page template, 05 GDD one-page design, 06 built prototype as design, 07 repository housekeeping, 08 Ticket 01 closeout, 09 simulation and FOIMS-X design, 10 CSV schema import definition, 11 tick-based game clock, 12 FOIMS-X catalog navigation. Tickets 09 to 12 are provisional.

### Recorded user decisions

The player assigns recruited field agents and analysts. A dead player reloads a save or checkpoint, while a dead agent or analyst stays inactive unless resurrected through magic. Attire is not built: undercover blends in, assault always makes enemies hostile on-site, and official attire is mixed. Evidence collection is not relevant to the first mission. The strategic clock runs at normal speed in the field and FOIMS-X is accelerated, with colony-sim style multiplier controls. A mission resolves when its primary objectives are fulfilled. Enemies are not designed. The base rate of one real second per game minute is a provisional default and must be adjustable at runtime.

### Limitations and unresolved questions

The user answer numbered 6 is not recorded because its question is not visible. Speed values, restore and alert behavior, secondary objectives, failure conditions, assignment flow, save design and the Development Plan numbering mismatch remain open. The Development Plan and GDD pages were not edited.

## Workbench separation decision and doda-core inventory

Status: owner decision and read-only inventory of the legacy game repository, December 2, 2026. Nothing has been created, moved or archived.

### Owner decision

- The Content Workbench and its prerequisites will be separated from the legacy game repository into a new repository at E:\Dev\DoDA-Workbench. The folder has not been created.
- After the information, documentation, data and notes have been extracted and verified, the legacy repository will be retired to D:\_devArchive. The original stays in place until the owner confirms, and nothing is deleted.
- The separation comes after the input binding catalog work. The owner has not yet approved the build for that work.
- Open: what happens to the legacy game files such as the key configuration and the zscript files, whether extracted for reference or archived as they are.

### Inventory of the legacy repository

- Branch feature/workbench-data-bridge at commit 7769b49, with origin on GitHub and a tracked master branch. No stashes. No commits exist only locally.
- 16 uncommitted entries exist and have not been reviewed. They must be reviewed and saved before any archive move.
- 12,256 files and 85.44 MB, excluding the .git folder and the virtual environments.
- Largest folders by file count: generated 8,124, SPRITES 1,885, tools 1,286, data_authoring 196, backups 163, docs 103, GRAPHICS 88, ZDoom_Documentation 88, DoDA 86, temp_push 81, wiki 51.
- The Workbench has its own virtual environment under its tools folder. It was excluded from the count and should be recreated in the new repository, not copied.
- 361 files in the legacy repository mention its path or a hardcoded drive path, many inside the backups folder. The launcher has 4 such files. This documentation repository has 28, mostly registers and source pages that hold historical references.

### Limits and next steps

- The file manifest with hashes was written to the Workbench logs folder and has not been reviewed here. Files have not been classified.
- The 16 uncommitted entries, the temp_push folder and the generated folder have not been inspected.
- The native application register and the Workbench data review register were not updated because their schemas have not been inspected.
- Next: classify the files, review the uncommitted entries, then extract in stages with verification.

## Legacy repository open-item findings

Status: findings from a second read-only inspection of the legacy game repository, December 2, 2026 at 11:00 AM EST. Nothing has been created, moved or archived.

### Uncommitted entries

- All 16 uncommitted entries are untracked map editor autosave and backup files for MAP01 and MAP05 under the MAPS folder, from 41 KB to 676 KB each. None is Workbench material.
- Because they are not in git, only a full-folder copy preserves them. An archive of the git history alone would lose them.

### Tracked content and ignore rules

- The generated folder has 7,409 tracked files. A scratch folder named _tests_tmp holds 8,071 files on disk and looks like test output. The real generated output is about 52 files across the backups, data, language, manifest and reports folders.
- The temp_push folder has 81 tracked files, 80 text and 1 Markdown, dated October 13, 2026 and named like verification, checkpoint and inspection captures.
- Only the Workbench virtual environment is covered by an ignore rule. The generated, temp_push and backups folders are not ignored.
- Tracked counts differ from on-disk counts for generated (7,409 and 8,124), tools (1,387 and 1,286), backups (177 and 163) and data_authoring (193 and 196). The cause is not yet known.

### Registers

- The native application register (220 rows) and the Workbench data review register (73 rows) use the same 11 columns as the main register, so they can be written to by the same method. Which register holds each finding has not been decided.

### Open

- Whether the scratch output and the temp_push captures move to the new repository or only to the archive.
- How the map editor files are treated. They are game content and belong with the archive, not the Workbench.
- Which register holds the separation records.

## Archive-only decisions

Status: owner decisions, December 2, 2026. Nothing has been created, moved or archived.

### Decisions

- The map editor autosave and backup files in the legacy game repository are archive-only. They are not extracted to the new Workbench repository.
- Temp and tmp files and folders are archive-only. This includes the _tests_tmp scratch folder under generated and the temp_push folder.
- The archive is a full-folder copy, so untracked files such as the map editor files are preserved.

### Definition of a temp file

A file or folder counts as temp only if its name contains temp or tmp as a separate word, for example temp_push, _tests_tmp or a file ending in .tmp. Names such as template, attempt and tempo do not count. This matters because the Workbench has task template editors and catalogs that must be extracted. Each match is reviewed against the file manifest before it is excluded from extraction.

### Limits and open items

- The contents of temp_push and the map editor files have not been inspected.
- This resolves part of the open issue on scratch output, temp_push captures and map editor files. Still open: which register holds the separation records, and the differences between tracked and on-disk file counts.
