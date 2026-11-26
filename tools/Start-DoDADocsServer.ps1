# DoDA-docs asset: Start-DoDADocsServer 2
param(
    [int]$Port = 8765,
    [string]$Path = '/DoDA-docs/index.html',
    [switch]$OpenApp,
    [switch]$OpenBrowser,
    [switch]$SelfTest
)
$ErrorActionPreference = 'Stop'
Set-StrictMode -Version 2.0

$DocsRoot = Split-Path -Parent (Split-Path -Parent $PSScriptRoot)
$EnRoot = Join-Path $DocsRoot 'en'
$ShellPath = Join-Path $DocsRoot 'DoDA-docs\pages\unity-shell.html'
$Utf8 = New-Object System.Text.UTF8Encoding($false)
if (-not (Test-Path -LiteralPath (Join-Path $DocsRoot 'DoDA-docs') -PathType Container) -or
    -not (Test-Path -LiteralPath $EnRoot -PathType Container)) {
    throw "Expected DoDA-docs and en folders under: $DocsRoot"
}

$Mime = @{
    '.html' = 'text/html; charset=utf-8'; '.htm' = 'text/html; charset=utf-8'
    '.css' = 'text/css; charset=utf-8'; '.js' = 'application/javascript; charset=utf-8'
    '.json' = 'application/json; charset=utf-8'; '.txt' = 'text/plain; charset=utf-8'
    '.md' = 'text/plain; charset=utf-8'; '.svg' = 'image/svg+xml'; '.png' = 'image/png'
    '.jpg' = 'image/jpeg'; '.jpeg' = 'image/jpeg'; '.gif' = 'image/gif'; '.ico' = 'image/x-icon'
    '.woff' = 'font/woff'; '.woff2' = 'font/woff2'; '.ttf' = 'font/ttf'
    '.mp4' = 'video/mp4'; '.webm' = 'video/webm'; '.pdf' = 'application/pdf'; '.xml' = 'application/xml'
}
$Denied = @('_backups', 'tools')

function Get-Slug([string]$Text, $Used) {
    $s = ($Text.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
    if (-not $s) { $s = 'section' }
    $base = $s
    $n = 2
    while ($Used.ContainsKey($s)) { $s = $base + '-' + $n; $n++ }
    $Used[$s] = $true
    return $s
}

function Replace-Regex([string]$Text, [string]$Pattern, [scriptblock]$Fn, [Text.RegularExpressions.RegexOptions]$Options = 'None') {
    $sb = New-Object System.Text.StringBuilder
    $pos = 0
    foreach ($m in [regex]::Matches($Text, $Pattern, $Options)) {
        [void]$sb.Append($Text.Substring($pos, $m.Index - $pos))
        [void]$sb.Append([string](& $Fn $m))
        $pos = $m.Index + $m.Length
    }
    [void]$sb.Append($Text.Substring($pos))
    return $sb.ToString()
}

function Convert-UnityLink([string]$Value, [Uri]$Base) {
    $v = [System.Net.WebUtility]::HtmlDecode($Value).Trim()
    if ($v -eq '' -or $v -match '^(https?:|mailto:|javascript:|data:|tel:)') { return $Value }
    try { $abs = New-Object System.Uri($Base, $v) } catch { return $Value }
    $p = $abs.AbsolutePath
    $tail = $abs.Query + $abs.Fragment
    if ($p -match '^/en/(Manual|ScriptReference)/.+\.html$') { $out = '/unity/' + $p.Substring(4) + $tail }
    else { $out = $p + $tail }
    return [System.Net.WebUtility]::HtmlEncode($out)
}

function Convert-UnityPage([string]$Rel, [string]$Html, [string]$Shell) {
    $opt = [Text.RegularExpressions.RegexOptions]::Singleline
    $s = $Html.IndexOf('<div class="section">', [StringComparison]::Ordinal)
    $e = $Html.IndexOf('<div class="footer-wrapper">', [StringComparison]::Ordinal)
    if ($s -lt 0 -or $e -le $s) { return $null }
    $body = $Html.Substring($s, $e - $s)
    if ($Rel -match '^ScriptReference/') {
        $body = [regex]::Replace($body, '<h2>(Success!|Submission failed)</h2>', '')
        $body = '<style>.hide,.suggest,.scrollToFeedback{display:none!important}</style>' + $body
    }
    $title = ''
    $tm = [regex]::Match($Html, '<title>(.*?)</title>', $opt)
    if ($tm.Success) { $title = [System.Net.WebUtility]::HtmlDecode($tm.Groups[1].Value) -replace '^Unity - [^:]*: ', '' }
    if (-not $title) { $title = 'Unity documentation' }
    $base = New-Object System.Uri('http://unity.local/en/' + $Rel)

    $body = $body.Replace('<div id="_leavefeedback"></div>', '')
    $body = [regex]::Replace($body, '<!--.*?-->', '', $opt)
    $body = [regex]::Replace($body, '<script\b.*?</script>', '', ($opt -bor [Text.RegularExpressions.RegexOptions]::IgnoreCase))
    $body = [regex]::Replace($body, '<span class="prev"><a [^>]*href="([^"]*)"></a></span><div class="tip">(.*?)</div>', '<a class="pn-link pn-prev" href="$1">&lt; $2</a>', $opt)
    $body = [regex]::Replace($body, '<span class="next"><a [^>]*href="([^"]*)"></a></span><div class="tip">(.*?)</div>', '<a class="pn-link pn-next" href="$1">$2 &gt;</a>', $opt)

    $used = @{}
    $toc = New-Object 'System.Collections.Generic.List[string]'
    $body = Replace-Regex $body '<h([234])>(.*?)</h\1>' {
        param($m)
        $lvl = $m.Groups[1].Value
        $inner = $m.Groups[2].Value
        $plain = [System.Net.WebUtility]::HtmlDecode([regex]::Replace($inner, '<[^>]+>', '')).Trim()
        $id = Get-Slug $plain $used
        $toc.Add('<li class="l' + $lvl + '"><a href="/unity/' + $Rel + '#' + $id + '">' + [System.Net.WebUtility]::HtmlEncode($plain) + '</a></li>')
        '<h' + $lvl + ' id="' + $id + '">' + $inner + '</h' + $lvl + '>'
    } $opt

    $body = Replace-Regex $body "(?<attr>href|src)='(?<val>[^']*)'" {
        param($m)
        $m.Groups['attr'].Value + '="' + (Convert-UnityLink $m.Groups['val'].Value $base) + '"'
    }
    $body = Replace-Regex $body '(?<attr>href|src)="(?<val>[^"]*)"' {
        param($m)
        $m.Groups['attr'].Value + '="' + (Convert-UnityLink $m.Groups['val'].Value $base) + '"'
    }

    if ($toc.Count -gt 0) {
        $tocHtml = '<nav class="toc"><h2>On this page</h2><ul>' + ($toc -join '') + '</ul></nav>'
    }
    else {
        $tocHtml = '<nav class="toc"><h2>Unity Manual</h2><ul><li class="l2"><a href="/unity/Manual/index.html">Manual home</a></li></ul></nav>'
    }
    $page = $Shell.Replace('<head>', '<head><base href="/DoDA-docs/pages/">')
    $page = $page.Replace('{{TITLE}}', [System.Net.WebUtility]::HtmlEncode($title))
    if ($Rel -match '^ScriptReference/') {
        $searchBlock = '<div class="api-search"><input type="search" id="api-search-input" placeholder="Search Scripting API (classes and members)" autocomplete="off" aria-label="Search Scripting API"><div id="api-search-results" class="api-results" hidden></div></div>'
        $page = $page.Replace('<details class="toc-top"><summary>On this page</summary>{{TOC}}</details>', $searchBlock)
    }
    if ($Rel -match '^Manual/') {
        $manualSearch = '<div class="api-search"><input type="search" id="api-search-input" placeholder="Search the Manual (page titles)" autocomplete="off" aria-label="Search the Manual"><div id="api-search-results" class="api-results" hidden></div></div>'
        $page = $page.Replace('<details class="toc-top">', $manualSearch + '<details class="toc-top">')
    }
    $page = $page.Replace('{{TOC}}', $tocHtml)
    $page = $page.Replace('{{BODY}}', $body)
    return $page
}

function Convert-UnityRaw([string]$Html) {
    $opt = [Text.RegularExpressions.RegexOptions]::Singleline
    $h = [regex]::Replace($Html, '<script[^>]*cookielaw[^>]*></script>', '', $opt)
    $h = [regex]::Replace($h, '<div class="menu">\s*<a href="https://learn\.unity\.com/".*?<div id="ot-sdk-btn-container">.*?</div>\s*</div>', '', $opt)
    $css = '<style>#onetrust-consent-sdk,#onetrust-banner-sdk,#ot-sdk-btn-container,.ot-sdk-show-settings,.footer .menu{display:none!important}</style>'
    $i = $h.LastIndexOf('</head>', [StringComparison]::OrdinalIgnoreCase)
    if ($i -ge 0) { $h = $h.Insert($i, $css) }
    return $h
}

function Add-ScriptApiCopy([string]$Html) {
    $tag = '<script src="/DoDA-docs/assets/scriptapi-copy.js"></script>'
    $i = $Html.LastIndexOf('</body>', [StringComparison]::OrdinalIgnoreCase)
    if ($i -ge 0) { return $Html.Insert($i, $tag) }
    return ($Html + $tag)
}
if ($SelfTest) {
    $sample = '<html><head><title>Unity - Manual: Test Page</title></head><body><div class="section"><div class="breadcrumbs clear"><ul><li><a href="../index.html">Home</a></li></ul></div>' +
        '<div id="_leavefeedback"></div><h1>Test Page</h1><h2>Alpha<a name="x"></a></h2><p><a href="other.html#z">link</a> <img src="../../uploads/a.png"></p>' +
        '<script>alert(1)</script><div class="nextprev clear"><div class="icon tt left mr1"><span class="prev"><a aria-label="p" href="../prev.html"></a></span><div class="tip">Prev Title</div></div></div></div>' +
        '<div class="footer-wrapper">JUNKFOOTER</div></body></html>'
    $shell = '<html><head></head><body><title>{{TITLE}}</title>{{TOC}}{{BODY}}</body></html>'
    $out = Convert-UnityPage 'Manual/lod/test.html' $sample $shell
    $checks = [ordered]@{
        'heading id'        = '<h2 id="alpha">'
        'toc link'          = 'href="/unity/Manual/lod/test.html#alpha"'
        'page link'         = 'href="/unity/Manual/lod/other.html#z"'
        'image link'        = 'src="/en/uploads/a.png"'
        'prev link'         = 'class="pn-link pn-prev" href="/unity/Manual/prev.html">&lt; Prev Title</a>'
        'base tag'          = '<base href="/DoDA-docs/pages/">'
        'title'             = '<title>Test Page</title>'
    }
    foreach ($k in $checks.Keys) {
        if (-not $out.Contains($checks[$k])) { throw "SELFTEST FAIL: $k" }
        Write-Output "SELFTEST PASS: $k"
    }
    foreach ($bad in @('JUNKFOOTER', 'alert(1)', '_leavefeedback')) {
        if ($out.Contains($bad)) { throw "SELFTEST FAIL: still contains $bad" }
    }
    $rawSample = '<html><head><script type="text/javascript" src="https://cdn.cookielaw.org/scripttemplates/otSDKStub.js" charset="UTF-8"></script></head><body><div class="footer clear"><div class="copy">Copyright X</div><div class="menu">' + "`n" +
        '<a href="https://learn.unity.com/">Tutorials</a><a href="https://unity.com/legal">Legal</a><div id="ot-sdk-btn-container"><a id="ot-sdk-btn" href="javascript:void(0);">Cookie Settings</a></div>' + "`n" + '</div></div></body></html>'
    $rawOut = Convert-UnityRaw $rawSample
    foreach ($bad in @('cookielaw', 'Tutorials', 'Legal</a>', 'Cookie Settings</a>')) {
        if ($rawOut.Contains($bad)) { throw "SELFTEST FAIL: raw page still contains $bad" }
    }
    foreach ($good in @('Copyright X', '#onetrust-consent-sdk', '</style></head>')) {
        if (-not $rawOut.Contains($good)) { throw "SELFTEST FAIL: raw page lost $good" }
    }
    Write-Output 'SELFTEST PASS: raw page cookie script and footer links removed, copyright kept'
    Write-Output 'SELFTEST PASS: footer, script and feedback markers removed'
    return
}

function Get-UnityResponse([string]$Sub, [Uri]$Url, $R) {
    if ($Sub -notmatch '^[A-Za-z0-9_./-]+\.html$') { $R.Code = 404; return $R }
    $full = [IO.Path]::GetFullPath((Join-Path $EnRoot ($Sub -replace '/', '\')))
    if (-not $full.StartsWith($EnRoot + '\', [StringComparison]::OrdinalIgnoreCase)) { $R.Code = 403; return $R }
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) { $R.Code = 404; return $R }
    if ($Url.Query -match 'raw=1' -or $Sub -notmatch '^(Manual|ScriptReference)/') { $R.Code = 302; $R.Location = '/en/' + $Sub; return $R }
    if (-not (Test-Path -LiteralPath $ShellPath -PathType Leaf)) {
        $R.Code = 503
        $R.Type = 'text/plain; charset=utf-8'
        $R.Bytes = $Utf8.GetBytes('The reader shell (DoDA-docs/pages/unity-shell.html) has not been built yet. Run the docs build first.')
        return $R
    }
    $page = Convert-UnityPage $Sub ([IO.File]::ReadAllText($full, $Utf8)) ([IO.File]::ReadAllText($ShellPath, $Utf8))
    if ($null -eq $page) { $R.Code = 302; $R.Location = '/en/' + $Sub; return $R }
    $R.Bytes = $Utf8.GetBytes($page)
    $R.Type = 'text/html; charset=utf-8'
    return $R
}

function Get-Response([string]$Method, [Uri]$Url) {
    $R = @{ Code = 200; Bytes = $null; Type = 'application/octet-stream'; Location = $null }
    if ($Method -ne 'GET' -and $Method -ne 'HEAD') { $R.Code = 405; return $R }
    $rel = [Uri]::UnescapeDataString($Url.AbsolutePath).TrimStart('/')
    if ($rel -eq '') { $rel = 'DoDA-docs/index.html' }
    foreach ($seg in ($rel -split '/')) {
        if ($seg -eq '..' -or $seg.StartsWith('.') -or $seg.Contains('\') -or $seg.Contains(':') -or
            ($Denied -contains $seg.ToLowerInvariant())) { $R.Code = 403; return $R }
    }
    if ($rel.StartsWith('unity/')) { return (Get-UnityResponse $rel.Substring(6) $Url $R) }
    $full = [IO.Path]::GetFullPath((Join-Path $DocsRoot ($rel -replace '/', '\')))
    if (-not $full.StartsWith($DocsRoot + '\', [StringComparison]::OrdinalIgnoreCase)) { $R.Code = 403; return $R }
    if (Test-Path -LiteralPath $full -PathType Container) { $full = Join-Path $full 'index.html' }
    if (-not (Test-Path -LiteralPath $full -PathType Leaf)) { $R.Code = 404; return $R }
    $R.Bytes = [IO.File]::ReadAllBytes($full)
    if ($rel.StartsWith('en/') -and $full.EndsWith('.html', [StringComparison]::OrdinalIgnoreCase)) {
        $rawHtml = Convert-UnityRaw ([IO.File]::ReadAllText($full, $Utf8))
        if ($rel.StartsWith('en/ScriptReference/', [StringComparison]::OrdinalIgnoreCase)) { $rawHtml = Add-ScriptApiCopy $rawHtml }
        $R.Bytes = $Utf8.GetBytes($rawHtml)
    }
    $ext = [IO.Path]::GetExtension($full).ToLowerInvariant()
    if ($Mime.ContainsKey($ext)) { $R.Type = $Mime[$ext] }
    return $R
}

$Listener = New-Object System.Net.HttpListener
$Listener.Prefixes.Add("http://127.0.0.1:$Port/")
try { $Listener.Start() }
catch { throw "Could not listen on 127.0.0.1:$Port. Is the server already running? $($_.Exception.Message)" }

$Base = "http://127.0.0.1:$Port"
Write-Host "DoDA docs server running (read-only except the shutdown request, 127.0.0.1 only). Serving: $DocsRoot"
Write-Host "Site:   $Base/DoDA-docs/index.html"
Write-Host "Reader: $Base/unity/Manual/index.html"
Write-Host "Raw:    $Base/en/Manual/index.html"
Write-Host 'Press Ctrl+C or close this window to stop.'

if ($OpenApp) {
    $Candidates = @(
        (Join-Path ${env:ProgramFiles(x86)} 'Microsoft\Edge\Application\msedge.exe'),
        (Join-Path $env:ProgramFiles 'Microsoft\Edge\Application\msedge.exe'),
        (Join-Path $env:ProgramFiles 'Google\Chrome\Application\chrome.exe'),
        (Join-Path ${env:ProgramFiles(x86)} 'Google\Chrome\Application\chrome.exe')
    )
    $Exe = $Candidates | Where-Object { $_ -and (Test-Path -LiteralPath $_) } | Select-Object -First 1
    if ($Exe) { Start-Process -FilePath $Exe -ArgumentList @(('--app=' + $Base + $Path), '--window-size=1280,900') }
    else { Write-Warning 'Edge or Chrome not found; opening the default browser instead.'; Start-Process ($Base + $Path) }
}
elseif ($OpenBrowser) { Start-Process ($Base + $Path) }

try {
    while ($Listener.IsListening) {
        $StopNow = $false
        $Ctx = $Listener.GetContext()
        $Res = $Ctx.Response
        try {
            try {
                if ($Ctx.Request.HttpMethod -eq 'POST' -and $Ctx.Request.Url.AbsolutePath -eq '/__doda/shutdown') {
                    $hdrOk = ($Ctx.Request.Headers['X-DoDA-Shutdown'] -eq '1')
                    $org = [string]$Ctx.Request.Headers['Origin']
                    $orgOk = ($org -eq '' -or $org -eq $Base -or $org -eq ('http://localhost:' + $Port))
                    $hostHdr = [string]$Ctx.Request.Headers['Host']
                    $hostOk = ($hostHdr -eq ('127.0.0.1:' + $Port) -or $hostHdr -eq ('localhost:' + $Port))
                    if ($hdrOk -and $orgOk -and $hostOk) {
                        $R = @{ Code = 200; Bytes = $null; Type = 'text/plain'; Location = $null }
                        $StopNow = $true
                    }
                    else {
                        $R = @{ Code = 403; Bytes = $null; Type = 'text/plain'; Location = $null }
                        Write-Host 'Shutdown request refused (missing header, wrong origin or wrong host).'
                    }
                }
                else { $R = Get-Response $Ctx.Request.HttpMethod $Ctx.Request.Url }
            }
            catch {
                $R = @{ Code = 500; Bytes = $null; Type = 'text/plain'; Location = $null }
                Write-Host ('500 ' + $Ctx.Request.Url.AbsolutePath + ' ' + $_.Exception.Message)
            }
            $Res.StatusCode = [int]$R.Code
            if ($R.Location) { $Res.RedirectLocation = $R.Location }
            if ($null -ne $R.Bytes) {
                $Res.ContentType = $R.Type
                $Res.Headers.Add('Cache-Control', 'no-cache')
                $Res.Headers.Add('X-Content-Type-Options', 'nosniff')
                $Res.ContentLength64 = $R.Bytes.Length
                if ($Ctx.Request.HttpMethod -eq 'GET') { $Res.OutputStream.Write($R.Bytes, 0, $R.Bytes.Length) }
            }
            if ($R.Code -ge 400) { Write-Host ("{0} {1}" -f $R.Code, $Ctx.Request.Url.AbsolutePath) }
        }
        catch { }
        finally { try { $Res.Close() } catch { } }
        if ($StopNow) { Write-Host 'Shutdown requested from the page. Stopping.'; $Listener.Stop() }
    }
}
finally { $Listener.Stop(); $Listener.Close() }