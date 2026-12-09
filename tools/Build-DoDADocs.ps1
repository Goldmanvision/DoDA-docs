# DoDA-docs asset: Build-DoDADocs 1
param(
    [string]$Root,
    [switch]$AdoptExisting,
    [switch]$NoClipboard
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0

if (-not $Root) { $Root = Split-Path -Parent $PSScriptRoot }
$Root = (Resolve-Path -LiteralPath $Root).Path.TrimEnd('\')
$Utf8 = New-Object System.Text.UTF8Encoding($false)
$Marker = '<meta name="generator" content="Build-DoDADocs 1">'
$JsMarker = '/* DoDA-docs generated: tickets-data.js (Build-DoDADocs 1) */'
$Log = New-Object 'System.Collections.Generic.List[string]'
$Replaced = New-Object 'System.Collections.Generic.List[string]'
$BackupMap = @{}
$BackupDir = $null

function Get-TextHash([string]$Text) {
    $Sha = [Security.Cryptography.SHA256]::Create()
    try { [BitConverter]::ToString($Sha.ComputeHash($Utf8.GetBytes($Text))).Replace('-', '') }
    finally { $Sha.Dispose() }
}

function Read-Utf8([string]$Path) { return [IO.File]::ReadAllText($Path, $Utf8) }

function Get-SafePath([string]$Rel) {
    if ([string]::IsNullOrWhiteSpace($Rel) -or $Rel -match '^[A-Za-z]:' -or $Rel.StartsWith('/') -or
        $Rel.StartsWith('\') -or $Rel -match '(^|[\\/])\.\.([\\/]|$)') {
        throw "Unsafe path: $Rel"
    }
    $full = [IO.Path]::GetFullPath((Join-Path $Root ($Rel -replace '/', '\')))
    if (-not $full.StartsWith($Root + '\', [StringComparison]::OrdinalIgnoreCase)) {
        throw "Path escapes documentation root: $Rel"
    }
    return $full
}

function Get-Broken([string]$FullPath, [string]$Html) {
    $broken = New-Object 'System.Collections.Generic.List[string]'
    foreach ($m in [regex]::Matches($Html, '(?:href|src)="([^"]+)"')) {
        $h = [System.Net.WebUtility]::HtmlDecode($m.Groups[1].Value)
        if ($h -match '^(https?:|mailto:|#|javascript:|data:)') { continue }
        $h = ($h -split '[#?]')[0]
        if (-not $h) { continue }
        try {
            $target = Join-Path (Split-Path -Parent $FullPath) ([Uri]::UnescapeDataString($h) -replace '/', '\')
            if (-not (Test-Path -LiteralPath $target)) { $broken.Add($h) }
        }
        catch { $broken.Add($h) }
    }
    return ,$broken
}

function New-MenuHtml([string]$P) {
    $parts = New-Object 'System.Collections.Generic.List[string]'
    $parts.Add('<nav class="menu" aria-label="Site menu">')
    $parts.Add('<a class="menu-link" href="' + $P + 'index.html">Home</a>')
    $cats = @()
    if ($Nav.PSObject.Properties['categories']) { $cats = @($Nav.categories) }
    foreach ($cat in $cats) {
        $links = New-Object 'System.Collections.Generic.List[string]'
        foreach ($cid in @($cat.pages)) {
            $key = [string]$cid
            if ($key -ne 'index' -and $ById.ContainsKey($key) -and $ById[$key].Available) {
                $pg = $ById[$key]
                $links.Add('<a href="' + $P + $pg.Output + '">' + (Escape-Html $pg.Title) + '</a>')
            }
        }
        if ($links.Count -gt 0) {
            $parts.Add('<div class="dd"><button type="button" class="dd-btn">' + (Escape-Html ([string]$cat.name)) +
                '</button><div class="dd-menu">' + ($links -join '') + '</div></div>')
        }
    }
    $ext = @()
    if ($Nav.PSObject.Properties['external']) { $ext = @($Nav.external) }
    if ($ext.Count -gt 0) {
        $links = New-Object 'System.Collections.Generic.List[string]'
        foreach ($x in $ext) {
            $href = [string]$x.href
            if ($href -notmatch '^(https?:|/)') { $href = $P + $href }
            $links.Add('<a href="' + (Escape-Html $href) + '">' + (Escape-Html ([string]$x.title)) + '</a>')
        }
        $parts.Add('<div class="dd"><button type="button" class="dd-btn">Unity Docs</button><div class="dd-menu">' +
            ($links -join '') + '</div></div>')
    }
    $parts.Add('</nav>')
    return ($parts -join '')
}

function ConvertTo-JsStr([string]$s) {
    $t = $s.Replace('\', '\\').Replace('"', '\"').Replace('<', '\u003c')
    return '"' + $t + '"'
}

function New-PageNodeJson($Entry, [string]$P) {
    $kids = New-Object 'System.Collections.Generic.List[string]'
    foreach ($c in @($Nav.pages)) {
        if ($c.PSObject.Properties['parent'] -and [string]$c.parent -eq [string]$Entry.id) { $kids.Add((New-PageNodeJson $c $P)) }
    }
    $json = '{"title":' + (ConvertTo-JsStr ([string]$Entry.title)) + ',"href":' + (ConvertTo-JsStr ($P + [string]$Entry.output)) + ',"seq":true'
    if ($kids.Count -gt 0) { $json += ',"pages":[' + ($kids.ToArray() -join ',') + ']' }
    return $json + '}'
}

function New-DesignPagesJson([string]$P) {
    $byId = @{}
    foreach ($e in @($Nav.pages)) { $byId[[string]$e.id] = $e }
    $secParts = New-Object 'System.Collections.Generic.List[string]'
    $hp = $byId['index']
    $homePage = '{"title":' + (ConvertTo-JsStr ([string]$hp.title)) + ',"href":' + (ConvertTo-JsStr ($P + [string]$hp.output)) + ',"seq":true}'
    $secParts.Add('{"title":"Home","pages":[' + $homePage + ']}')
    foreach ($c in @($Nav.categories)) {
        $items = New-Object 'System.Collections.Generic.List[string]'
        foreach ($id in @($c.pages)) {
            if ($byId.ContainsKey([string]$id)) {
                $pg2 = $byId[[string]$id]
                $items.Add((New-PageNodeJson $pg2 $P))
            }
        }
        $secParts.Add('{"title":' + (ConvertTo-JsStr ([string]$c.name)) + ',"pages":[' + ($items.ToArray() -join ',') + ']}')
    }
    $extItems = New-Object 'System.Collections.Generic.List[string]'
    foreach ($x in @($Nav.external)) {
        $ref = [string]$x.href
        $isLocal = -not ($ref -match '^[a-z][a-z0-9+.-]*:')
        if ($isLocal) { $ref = $P + $ref }
        $seqText = 'false'
        if ($isLocal) { $seqText = 'true' }
        $extItems.Add('{"title":' + (ConvertTo-JsStr ([string]$x.title)) + ',"href":' + (ConvertTo-JsStr $ref) + ',"seq":' + $seqText + '}')
    }
    $secParts.Add('{"title":"Unity Docs","pages":[' + ($extItems.ToArray() -join ',') + ']}')
    return '<script type="application/json" id="doda-pages">{"sections":[' + ($secParts.ToArray() -join ',') + ']}</script>'
}

function Get-CrumbHtml($Page, [string]$P) {
    $parts = New-Object 'System.Collections.Generic.List[string]'
    $parts.Add('<a href="' + $P + 'index.html">Home</a>')
    $ancestors = New-Object 'System.Collections.Generic.List[object]'
    $cur = $Page
    for ($g = 0; $g -lt 12; $g++) {
        $pv = ''
        if ($cur.PSObject.Properties['Parent']) { $pv = [string]$cur.Parent }
        if (-not $pv -or -not $ById.ContainsKey($pv)) { break }
        $cur = $ById[$pv]
        $ancestors.Insert(0, $cur)
    }
    $topId = [string]$Page.Id
    if ($ancestors.Count -gt 0) { $topId = [string]$ancestors[0].Id }
    foreach ($cat in @($Nav.categories)) {
        if (@($cat.pages | ForEach-Object { [string]$_ }) -contains $topId) { $parts.Add((Escape-Html ([string]$cat.name))); break }
    }
    foreach ($a in $ancestors) { $parts.Add('<a href="' + $P + $a.Output + '">' + (Escape-Html $a.Title) + '</a>') }
    $parts.Add((Escape-Html $Page.Title))
    return ($parts -join ' / ')
}
function New-PageHtml($Page, [string]$Body, [string]$Toc, [string]$Note, [string]$Extra) {
    $P = '../' * ($Page.Output.Split('/').Count - 1)
    $layout = 'layout no-toc'
    $tocBlock = ''
    if ($Toc) {
        $layout = 'layout no-toc'
        $tocInner = $Toc.Replace('<h2>On this page</h2>', '')
        $tocBlock = '<details class="toc-top"><summary>On this page</summary>' + $tocInner + '</details>'
    }
    $crumb = '<a href="' + $P + 'index.html">Home</a> / ' + (Escape-Html $Page.Title)
    if ($Page.PSObject.Properties['Parent'] -and [string]$Page.Parent) { $crumb = Get-CrumbHtml $Page $P }
    if ($Page.Output -eq 'index.html') { $crumb = (Escape-Html $Page.Title) }
    $h = New-Object 'System.Collections.Generic.List[string]'
    $h.Add('<!DOCTYPE html>')
    $h.Add('<html lang="en">')
    $h.Add('<head>')
    $h.Add('<meta charset="utf-8">')
    $h.Add($Marker)
    $h.Add('<meta name="viewport" content="width=device-width, initial-scale=1">')
    $h.Add('<title>' + (Escape-Html $Page.Title) + ' - ' + (Escape-Html $SiteTitle) + '</title>')
    $h.Add('<link rel="stylesheet" href="' + $P + 'assets/site.css">')
    $h.Add('<link rel="stylesheet" href="' + $P + 'assets/theme-dos.css">')
    $h.Add('<link rel="stylesheet" href="' + $P + 'assets/gdd.css">')
    $h.Add('<script src="' + $P + 'assets/site.js"></script>')
    $h.Add('<script src="' + $P + 'assets/imagezoom.js"></script>')
    $h.Add('<script src="' + $P + 'assets/hotkeys.js"></script>')
    $h.Add('</head>')
    $bodyTag = '<body class="doc-page">'
    $h.Add($bodyTag)
    $h.Add('<header class="top"><a class="brand" href="' + $P + 'index.html">' + (Escape-Html $SiteTitle) +
        '</a><button type="button" id="theme-toggle" class="theme-btn">Theme: Dark</button></header>')
    # search-in-nav 1: the title search box sits inside the menu bar
    $menuHtml = New-MenuHtml $P
    if ($Toc -ne '{{TOC}}') { $menuHtml = $menuHtml.Replace('</nav>', '<div class="dd dd-search"><button type="button" class="dd-btn" id="gdd-search-btn" aria-expanded="false">Search</button><div class="dd-menu"><div id="gdd-search" class="gdd-search"></div></div></div></nav>') }
    $h.Add($menuHtml)
    $h.Add('<div class="' + $layout + '">')
    $h.Add($tocBlock)
    $h.Add('<main>')
    $h.Add('<p class="crumb">' + $crumb + '</p>')
    $h.Add($Body)
    $h.Add('<footer>' + $Note + '</footer>')
    $h.Add('</main>')
    $h.Add('</div>')
    if ($Extra) { $h.Add($Extra) }
    if ($Toc -ne '{{TOC}}') {
        $h.Add((New-DesignPagesJson $P))
        $h.Add('<script src="' + $P + 'assets/reader.js"></script>')
    }
    if (($Toc -ne '{{TOC}}') -or ($Extra -like '*assets/reader.js*')) { $h.Add('<script src="' + $P + 'assets/readaloud.js"></script>') }
    if ($Toc -ne '{{TOC}}') {
        $h.Add('<script src="' + $P + 'assets/gdd-search-data.js" charset="utf-8"></script>')
        $h.Add('<script src="' + $P + 'assets/gdd-search.js" charset="utf-8"></script>')
    }
    $h.Add('</body>')
    $h.Add('</html>')
    return (($h -join "`n") + "`n")
}

try {
    . (Join-Path $Root 'tools\DoDA-Markdown.ps1')
    $Nav = Read-Utf8 (Join-Path $Root 'source\nav.json') | ConvertFrom-Json
    $SiteTitle = [string]$Nav.siteTitle

    $Pages = New-Object 'System.Collections.Generic.List[object]'
    $ById = @{}
    $SeenOut = @{}
    foreach ($e in @($Nav.pages)) {
        $id = [string]$e.id
        $outRel = [string]$e.output
        $type = [string]$e.type
        $src = [string]$e.source
        if ($id -notmatch '^[a-z0-9-]+$') { throw "Invalid page id: $id" }
        if ($ById.ContainsKey($id)) { throw "Duplicate page id: $id" }
        if ($outRel -notmatch '^(index\.html|pages/[A-Za-z0-9._-]+\.html)$') { throw "Invalid output path for ${id}: $outRel" }
        if ($SeenOut.ContainsKey($outRel.ToLowerInvariant())) { throw "Duplicate output: $outRel" }
        if ($type -ne 'markdown' -and $type -ne 'tickets' -and $type -ne 'viewer') { throw "Unknown page type for ${id}: $type" }
        $SeenOut[$outRel.ToLowerInvariant()] = $true
        $srcFull = ''
        $avail = $true
        if ($type -eq 'markdown') {
            if ($src -notmatch '\.md$') { throw "Markdown source must end in .md for ${id}" }
            $srcFull = Get-SafePath $src
            $avail = Test-Path -LiteralPath $srcFull -PathType Leaf
        }
        $parentVal = ''
        if ($e.PSObject.Properties['parent']) { $parentVal = [string]$e.parent }
        if ($parentVal -and $parentVal -notmatch '^[a-z0-9-]+$') { throw "Invalid parent id for ${id}: $parentVal" }
        $pg = [pscustomobject]@{ Id = $id; Title = [string]$e.title; Source = $src; SourceFull = $srcFull
                                 Output = $outRel; Type = $type; Available = $avail; Parent = $parentVal }
        $Pages.Add($pg)
        $ById[$id] = $pg
    }

    foreach ($chk in $Pages) { if ($chk.Parent -and -not $ById.ContainsKey([string]$chk.Parent)) { throw "Unknown parent '$($chk.Parent)' for page $($chk.Id)" } }
    $TicketRels = @{}
    $Tickets = New-Object 'System.Collections.Generic.List[object]'
    $SeenNum = @{}
    foreach ($dir in @($Root, (Join-Path $Root 'source\tickets'))) {
        if (-not (Test-Path -LiteralPath $dir -PathType Container)) { continue }
        foreach ($f in Get-ChildItem -LiteralPath $dir -Filter 'Unity-DoDA_Ticket_*.md' -File) {
            if ($f.Name -notmatch '^Unity-DoDA_Ticket_(\d+)\.md$') { continue }
            $num = [int]$Matches[1]
            $rel = $f.FullName.Substring($Root.Length + 1) -replace '\\', '/'
            if ($SeenNum.ContainsKey($num)) { throw "Duplicate ticket number $num : $rel and $($SeenNum[$num])" }
            $SeenNum[$num] = $rel
            $TicketRels[$rel.ToLowerInvariant()] = $true
            $text = Read-Utf8 $f.FullName
            $r = Convert-Markdown $text
            $ttl = $r.Title
            if (-not $ttl) { $ttl = $f.BaseName }
            $Tickets.Add([pscustomobject]@{ Number = $num; File = $rel; Title = $ttl; Html = $r.Html
                                            Toc = (Convert-TocHtml $r.Toc); Md = $text })
        }
    }
    $TicketsSorted = @($Tickets | Sort-Object Number)

function Sort-DatedSections([string]$Text) {
    $months = @('January','February','March','April','May','June','July','August','September','October','November','December')
    $dpat = '(?<mon>January|February|March|April|May|June|July|August|September|October|November|December)\s+(?<day>\d{1,2}),\s+(?<year>\d{4})(?:\s+(?<hh>\d{1,2}):(?<mm>\d{2}))?'
    $nl = "`n"
    if ($Text.Contains("`r`n")) { $nl = "`r`n" }
    $lines = $Text -split "`r?`n"
    $pre = New-Object 'System.Collections.Generic.List[string]'
    $secs = New-Object 'System.Collections.Generic.List[object]'
    $cur = $null
    $fence = $false
    foreach ($ln in $lines) {
        if ($ln -match '^\s*(```|~~~)') { $fence = -not $fence }
        if ((-not $fence) -and ($ln -match '^##\s+(?!#)')) {
            $key = $null
            $m = [regex]::Match($ln, $dpat)
            if ($m.Success) {
                $hh = 0
                $mn = 0
                if ($m.Groups['hh'].Success) { $hh = [int]$m.Groups['hh'].Value; $mn = [int]$m.Groups['mm'].Value }
                try { $key = ([datetime]::new([int]$m.Groups['year'].Value, ([array]::IndexOf($months, $m.Groups['mon'].Value) + 1), [int]$m.Groups['day'].Value, $hh, $mn, 0)).Ticks } catch { $key = $null }
            }
            $cur = [pscustomobject]@{ Index = $secs.Count; Key = $key; Lines = (New-Object 'System.Collections.Generic.List[string]') }
            $cur.Lines.Add($ln)
            $secs.Add($cur)
        }
        elseif ($null -eq $cur) { $pre.Add($ln) }
        else { $cur.Lines.Add($ln) }
    }
    $dated = @($secs | Where-Object { $null -ne $_.Key })
    if ($dated.Count -lt 2) { return $Text }
    $sorted = @($dated | Sort-Object -Property @{Expression='Key';Descending=$true}, @{Expression='Index';Descending=$true})
    $undated = @($secs | Where-Object { $null -eq $_.Key })
    $blocks = New-Object 'System.Collections.Generic.List[object]'
    $blocks.Add($pre)
    foreach ($s in $sorted) { $blocks.Add($s.Lines) }
    foreach ($s in $undated) { $blocks.Add($s.Lines) }
    $out = New-Object 'System.Collections.Generic.List[string]'
    foreach ($blk in $blocks) {
        $end = $blk.Count
        while ($end -gt 0 -and [string]::IsNullOrWhiteSpace($blk.Item($end - 1))) { $end-- }
        for ($i = 0; $i -lt $end; $i++) { $out.Add($blk.Item($i)) }
        $out.Add('')
    }
    return ($out -join $nl)
}

    $Outputs = [ordered]@{}
    foreach ($pg in $Pages) {
        if ($pg.Type -eq 'markdown') {
            if (-not $pg.Available) { $Log.Add("SKIPPED (source missing): $($pg.Id) -> $($pg.Source)"); continue }
            $text = Read-Utf8 $pg.SourceFull
            $view = Sort-DatedSections $text
            $r = Convert-Markdown $view
            $body = $r.Html
            if ($body -notmatch '<h1[ >]') { $body = '<h1>' + (Escape-Html $pg.Title) + '</h1>' + "`n" + $body }
            $note = 'Source: <code>' + (Escape-Html $pg.Source) + '</code> (content SHA256 ' +
                (Get-TextHash $text).Substring(0, 12) + '). Edit the Markdown source and rerun ' +
                '<code>tools\Build-DoDADocs.ps1</code>; do not edit this generated page.'
            $Outputs[$pg.Output] = @{ Kind = 'html'; Text = (New-PageHtml $pg $body (Convert-TocHtml $r.Toc) $note '') }
        }
        else {
            $first = ''
            $listing = 'No ticket files were found.'
            if ($TicketsSorted.Count -gt 0) {
                $first = [string]$TicketsSorted[0].Number
                $listing = 'Embedded tickets: ' + (($TicketsSorted | ForEach-Object {
                    [string]$_.Number + ' (' + (Escape-Html $_.File) + ')' }) -join ', ') + '.'
            }
            $b = New-Object 'System.Collections.Generic.List[string]'
            $b.Add('<h1>' + (Escape-Html $pg.Title) + '</h1>')
            $b.Add('<p class="meta">' + $listing + ' Ticket text is embedded at build time; rerun the build after editing a ticket.</p>')
            $b.Add('<form id="ticket-form" class="ticket-form" autocomplete="off">')
            $b.Add('<label for="ticket-number">Ticket number</label>')
            $b.Add('<input id="ticket-number" type="text" inputmode="numeric" value="' + $first + '" placeholder="1, 01 or 001">')
            $b.Add('<button type="submit">Load</button>')
            $b.Add('<button type="button" id="ticket-mode">Show Markdown</button>')
            $b.Add('</form>')
            $b.Add('<p id="ticket-status" class="meta"></p>')
            $b.Add('<div class="ticket-grid"><div><div id="ticket-view" class="ticket-view"></div><pre id="ticket-md" hidden></pre></div></div>')
            $extra = '<script src="../assets/tickets-data.js"></script>' + "`n" + '<script src="../assets/tickets.js"></script>'
            $note = 'Generated by <code>tools\Build-DoDADocs.ps1</code> from the ticket Markdown files.'
            $Outputs[$pg.Output] = @{ Kind = 'html'; Text = (New-PageHtml $pg ($b -join "`n") '<div id="ticket-toc"></div>' $note $extra) }
        }
    }

    foreach ($pg in $Pages) {
        if ($pg.Type -ne 'viewer') { continue }
        $v = New-Object 'System.Collections.Generic.List[string]'
        $v.Add('<div class="viewer-root">')
        $v.Add('<div class="viewer-bar">')
        $v.Add('<button type="button" id="vw-back" title="Back">&lt; Back</button>')
        $v.Add('<button type="button" id="vw-fwd" title="Forward">Forward &gt;</button>')
        $v.Add('<button type="button" id="vw-star" title="Bookmark this page">[+] Bookmark</button>')
        $v.Add('<button type="button" id="vw-marks" title="Show bookmarks">Bookmarks</button>')
        $v.Add('<button type="button" id="vw-play" title="Start or stop auto-scroll">Auto-scroll: Off</button>')
        $v.Add('<label class="vw-speed">Speed <input type="range" id="vw-speed" min="10" max="400" step="10" value="60"> <span id="vw-speedlabel">60 px/s</span></label>')
        $v.Add('<button type="button" id="vw-popout" title="Open in a separate small window">Open in window</button>')
        $v.Add('<span id="vw-title" class="meta"></span>')
        $v.Add('</div>')
        $v.Add('<div class="viewer-stage"><iframe id="vw-frame" title="Unity documentation" src="about:blank"></iframe><div id="vw-ind" aria-hidden="true"></div><div id="vw-marklist" class="vw-marklist" hidden></div></div>')
        $v.Add('<p id="vw-note" class="meta"></p>')
        $v.Add('</div>')
        $viewerExtra = '<script src="../assets/viewer.js"></script>'
        $viewerNote = 'Generated by <code>tools\Build-DoDADocs.ps1</code>. Unity documentation is shown read-only from the sibling <code>en</code> folder.'
        $Outputs[$pg.Output] = @{ Kind = 'html'; Text = (New-PageHtml $pg ($v -join "`n") '' $viewerNote $viewerExtra) }
    }
    foreach ($pg in $Pages) {
        if ($pg.Id -ne 'unity-shell') { continue }
        $shellPage = [pscustomobject]@{ Id = $pg.Id; Title = '{{TITLE}}'; Source = ''; SourceFull = ''; Output = $pg.Output; Type = 'viewer'; Available = $true }
        $shellNote = 'Unity documentation is shown read-only from the local <code>en</code> folder through the DoDA docs server. Original Unity pages are not modified.'
        $shellExtra = '<script src="../assets/reader.js"></script>'
        $Outputs[$pg.Output] = @{ Kind = 'html'; Text = (New-PageHtml $shellPage '{{BODY}}' '{{TOC}}' $shellNote $shellExtra) }
    }
    $Data = [ordered]@{}
    foreach ($t in $TicketsSorted) {
        $Data[[string]$t.Number] = [ordered]@{ title = $t.Title; file = $t.File; html = $t.Html; toc = $t.Toc; md = $t.Md }
    }
    $json = '{}'
    if ($Data.Count -gt 0) { $json = $Data | ConvertTo-Json -Depth 4 -Compress }
    $Outputs['assets/tickets-data.js'] = @{ Kind = 'js'; Text = ($JsMarker + "`n" + 'window.DODA_TICKETS = ' + $json + ';' + "`n") }

    $SearchItems = New-Object 'System.Collections.Generic.List[string]'
    foreach ($sp in $Pages) {
        if ($sp.Id -eq 'unity-shell') { continue }
        if ($sp.Type -eq 'markdown' -and -not $sp.Available) { continue }
        $topId = [string]$sp.Id
        $walk = $sp
        for ($g = 0; $g -lt 12; $g++) {
            if (-not $walk.Parent -or -not $ById.ContainsKey([string]$walk.Parent)) { break }
            $walk = $ById[[string]$walk.Parent]
            $topId = [string]$walk.Id
        }
        $section = ''
        foreach ($cat in @($Nav.categories)) {
            if (@($cat.pages | ForEach-Object { [string]$_ }) -contains $topId) { $section = [string]$cat.name; break }
        }
        $SearchItems.Add(([ordered]@{ t = $sp.Title; h = $sp.Output; s = $section } | ConvertTo-Json -Compress))
    }
    $ticketPage = @($Pages | Where-Object { $_.Type -eq 'tickets' } | Select-Object -First 1)
    if ($ticketPage.Count -gt 0) {
        foreach ($tk in $TicketsSorted) {
            $SearchItems.Add(([ordered]@{ t = ('Ticket ' + $tk.Number + ': ' + $tk.Title); h = ($ticketPage[0].Output + '#ticket-' + $tk.Number); s = 'Tickets' } | ConvertTo-Json -Compress))
        }
    }
    $Outputs['assets/gdd-search-data.js'] = @{ Kind = 'js'; Text = ('/* DoDA-docs generated: gdd-search-data.js (Build-DoDADocs 1) */' + "`n" + 'window.DODA_SEARCH = [' + ($SearchItems -join ',') + '];' + "`n") }
    $Plan = [ordered]@{}
    $Blocked = New-Object 'System.Collections.Generic.List[string]'
    foreach ($rel in $Outputs.Keys) {
        $o = $Outputs[$rel]
        $full = Get-SafePath $rel
        $newHash = Get-TextHash $o.Text
        $action = 'CREATE'
        if (Test-Path -LiteralPath $full) {
            if ((Get-Item -LiteralPath $full).PSIsContainer) { throw "Target is a folder: $rel" }
            $existing = Read-Utf8 $full
            if ((Get-TextHash $existing) -eq $newHash) { $action = 'UNCHANGED' }
            else {
                if ($o.Kind -eq 'js') { $isGen = $existing.StartsWith('/* DoDA-docs generated:') } else { $isGen = $existing.Contains($Marker) }
                if ($isGen) { $action = 'UPDATE' }
                elseif ($AdoptExisting) { $action = 'ADOPT' }
                else { $Blocked.Add($rel) }
            }
        }
        $Plan[$rel] = @{ Full = $full; Action = $action; Hash = $newHash }
    }
    if ($Blocked.Count -gt 0) {
        throw ('Existing non-generated files would be replaced: ' + ($Blocked -join ', ') +
            '. Review them, then rerun with -AdoptExisting.')
    }

    foreach ($rel in $Plan.Keys) {
        $act = $Plan[$rel].Action
        if ($act -eq 'UPDATE' -or $act -eq 'ADOPT') {
            if (-not $BackupDir) {
                $BackupDir = Join-Path $Root ('_backups\build-' + (Get-Date -Format 'yyyyMMdd_HHmmss'))
                if (Test-Path -LiteralPath $BackupDir) { throw "Backup folder already exists: $BackupDir" }
                [void][IO.Directory]::CreateDirectory($BackupDir)
            }
            $bk = Join-Path $BackupDir ($rel -replace '/', '__')
            [IO.File]::Copy($Plan[$rel].Full, $bk, $false)
            if ((Get-FileHash -LiteralPath $bk -Algorithm SHA256).Hash -ne (Get-FileHash -LiteralPath $Plan[$rel].Full -Algorithm SHA256).Hash) {
                throw "Backup verification failed: $rel"
            }
            $BackupMap[$rel] = $bk
        }
    }

    foreach ($rel in $Plan.Keys) {
        $pl = $Plan[$rel]
        if ($pl.Action -eq 'UNCHANGED') { $Log.Add("UNCHANGED: $rel"); continue }
        [void][IO.Directory]::CreateDirectory((Split-Path -Parent $pl.Full))
        if ($BackupMap.ContainsKey($rel)) { $Replaced.Add($rel) }
        [IO.File]::WriteAllBytes($pl.Full, $Utf8.GetBytes([string]$Outputs[$rel].Text))
        $Log.Add($pl.Action + ': ' + $rel)
    }

    foreach ($rel in $Plan.Keys) {
        $h = (Get-FileHash -LiteralPath $Plan[$rel].Full -Algorithm SHA256).Hash
        if ($h -ne $Plan[$rel].Hash) { throw "Verification failed: $rel" }
    }
    $Log.Add("VERIFIED: $($Plan.Count) generated files match their rendered content")
    $Log.Add("TICKETS EMBEDDED: $($TicketsSorted.Count)")

    $BrokenCount = 0
    foreach ($rel in $Outputs.Keys) {
        if ($Outputs[$rel].Kind -ne 'html') { continue }
        foreach ($b in (Get-Broken $Plan[$rel].Full $Outputs[$rel].Text)) {
            $BrokenCount++
            if ($BrokenCount -le 30) { $Log.Add("BROKEN LINK: $rel -> $b") }
        }
    }
    $Log.Add("LINK CHECK: $BrokenCount unresolved local link(s) (warnings; edit the Markdown or nav.json)")

    $Listed = @{}
    foreach ($pg in $Pages) { if ($pg.Type -eq 'markdown') { $Listed[$pg.Source.ToLowerInvariant()] = $true } }
    foreach ($dir in @($Root, (Join-Path $Root 'source'), (Join-Path $Root 'source\gdd'))) {
        if (-not (Test-Path -LiteralPath $dir -PathType Container)) { continue }
        foreach ($f in Get-ChildItem -LiteralPath $dir -Filter '*.md' -File) {
            $rel = ($f.FullName.Substring($Root.Length + 1) -replace '\\', '/').ToLowerInvariant()
            if (-not $Listed.ContainsKey($rel) -and -not $TicketRels.ContainsKey($rel)) {
                $Log.Add("UNLISTED MARKDOWN (not in nav.json): $rel")
            }
        }
    }

    if ($BackupDir) { $Log.Add("BACKUPS: $BackupDir") }
    $Log.Add('Markdown sources: not modified.')
    $Log.Add('RESULT: BUILD COMPLETE')
}
catch {
    $Log.Add("FAILED: $($_.Exception.Message)")
    foreach ($rel in $Replaced) {
        try {
            [IO.File]::Copy($BackupMap[$rel], (Get-SafePath $rel), $true)
            $Log.Add("RESTORED: $rel")
        }
        catch { $Log.Add("RESTORE FAILED: $rel | $($_.Exception.Message)") }
    }
    if ($BackupDir) { $Log.Add("BACKUPS: $BackupDir") }
    $Log.Add('RESULT: BUILD FAILED')
}
finally {
    $Report = $Log -join "`r`n"
    Write-Output $Report
    if (-not $NoClipboard) {
        try { Set-Clipboard -Value $Report; Write-Host 'Report copied to clipboard.' }
        catch { Write-Warning 'Clipboard copy failed; copy the displayed report manually.' }
    }
}