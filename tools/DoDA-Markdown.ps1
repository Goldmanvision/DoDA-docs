# DoDA-docs asset: DoDA-Markdown 1
Set-StrictMode -Version 2.0

function Escape-Html([string]$Text) { return [System.Net.WebUtility]::HtmlEncode($Text) }

function New-Placeholder($Store, [string]$Html) {
    [void]$Store.Add($Html)
    return ([string][char]1) + ([string]($Store.Count - 1)) + ([string][char]2)
}

function Protect-Matches([string]$Text, [string]$Pattern, $Store, [scriptblock]$Builder) {
    $t = $Text
    $m = [regex]::Match($t, $Pattern)
    while ($m.Success) {
        $html = & $Builder $m $Store
        $t = $t.Substring(0, $m.Index) + (New-Placeholder $Store $html) + $t.Substring($m.Index + $m.Length)
        $m = [regex]::Match($t, $Pattern)
    }
    return $t
}

function Convert-InlineCore([string]$Text, $Store) {
    $t = Protect-Matches $Text '`([^`]+)`' $Store {
        param($m, $s)
        '<code>' + (Escape-Html $m.Groups[1].Value) + '</code>'
    }
    $t = Protect-Matches $t '!\[([^\]]*)\]\(([^)\s]+)\)' $Store {
        param($m, $s)
        $raw = $m.Groups[1].Value
        $kind = ''
        if ($raw -match '^(thumb|ref):') { $kind = $Matches[1]; $raw = $raw.Substring($kind.Length + 1).Trim() }
        $alt = Escape-Html $raw
        $src = $m.Groups[2].Value
        if ($src -match '^\s*(javascript|data|vbscript):') { $alt }
        else {
            $cls = 'doc-img'
            if ($kind -ne '') { $cls = 'doc-img doc-' + $kind }
            $tag = '<img class="' + $cls + '" src="' + (Escape-Html $src) + '" alt="' + $alt + '">'
            if ($kind -ne '') { '<a class="doc-' + $kind + '-link" href="' + (Escape-Html $src) + '">' + $tag + '</a>' } else { $tag }
        }
    }
    $t = Protect-Matches $t '\[([^\]]+)\]\(([^)\s]+)\)' $Store {
        param($m, $s)
        $label = Convert-InlineCore $m.Groups[1].Value $s
        $href = $m.Groups[2].Value
        if ($href -match '^\s*(javascript|data|vbscript):') { $label }
        else { '<a href="' + (Escape-Html $href) + '">' + $label + '</a>' }
    }
    $t = Escape-Html $t
    $t = $t -replace '\*\*(.+?)\*\*', '<strong>$1</strong>'
    $t = $t -replace '(?<![\*\w])\*(?![\s\*])(.+?)(?<![\s\*])\*(?![\*\w])', '<em>$1</em>'
    $t = $t -replace '(?<!\w)_(?![\s_])(.+?)(?<![\s_])_(?!\w)', '<em>$1</em>'
    return $t
}

function Convert-Inline([string]$Text) {
    $store = New-Object 'System.Collections.Generic.List[string]'
    $t = Convert-InlineCore $Text $store
    $pattern = ([string][char]1) + '(\d+)' + ([string][char]2)
    $guard = 0
    $m = [regex]::Match($t, $pattern)
    while ($m.Success -and $guard -lt 10000) {
        $t = $t.Substring(0, $m.Index) + $store[[int]$m.Groups[1].Value] + $t.Substring($m.Index + $m.Length)
        $m = [regex]::Match($t, $pattern)
        $guard++
    }
    return $t
}

function Get-Slug([string]$Text, $Used) {
    $s = ($Text.ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
    if (-not $s) { $s = 'section' }
    $base = $s
    $n = 2
    while ($Used.ContainsKey($s)) { $s = $base + '-' + $n; $n++ }
    $Used[$s] = $true
    return $s
}

function Convert-Markdown([string]$Markdown) {
    $lines = $Markdown -split '\r?\n'
    $out = New-Object 'System.Collections.Generic.List[string]'
    $toc = New-Object 'System.Collections.Generic.List[object]'
    $used = @{}
    $para = New-Object 'System.Collections.Generic.List[string]'
    $items = New-Object 'System.Collections.Generic.List[string]'
    $listTag = @('')
    $title = ''

    $flush = {
        if ($para.Count -gt 0) {
            $out.Add('<p>' + (Convert-Inline ($para -join ' ')) + '</p>')
            $para.Clear()
        }
        if ($items.Count -gt 0) {
            $tag = $listTag[0]
            $lis = ($items | ForEach-Object { '<li>' + (Convert-Inline $_) + '</li>' }) -join ''
            $out.Add('<' + $tag + '>' + $lis + '</' + $tag + '>')
            $items.Clear()
            $listTag[0] = ''
        }
    }

    $i = 0
    while ($i -lt $lines.Count) {
        $line = $lines[$i]

        if ($line -match '^\s*```') {
            & $flush
            $code = New-Object 'System.Collections.Generic.List[string]'
            $i++
            while ($i -lt $lines.Count -and $lines[$i] -notmatch '^\s*```') {
                $code.Add($lines[$i])
                $i++
            }
            $i++
            $out.Add('<pre><code>' + (Escape-Html ($code -join "`n")) + '</code></pre>')
            continue
        }

        if ($line -match '^\s*$') { & $flush; $i++; continue }

        if ($line -match '^(#{1,6})\s+(.+?)(\s+#+)?\s*$') {
            & $flush
            $level = $Matches[1].Length
            $raw = $Matches[2]
            $plain = ($raw -replace '!?\[([^\]]*)\]\([^)]*\)', '$1') -replace '[`*]', ''
            $id = Get-Slug $plain $used
            $out.Add('<h' + $level + ' id="' + $id + '">' + (Convert-Inline $raw) + '</h' + $level + '>')
            if ($level -eq 1 -and -not $title) { $title = $plain }
            if ($level -ge 2 -and $level -le 4) {
                $toc.Add([pscustomobject]@{ Level = $level; Id = $id; Text = $plain })
            }
            $i++
            continue
        }

        if ($line -match '^\s*([-*_])\1{2,}\s*$') {
            & $flush
            $out.Add('<hr>')
            $i++
            continue
        }

        if ($line -match '^\s*\|' -and ($i + 1) -lt $lines.Count -and
            $lines[$i + 1] -match '^\s*\|?\s*:?-+:?\s*(\|\s*:?-+:?\s*)*\|?\s*$') {
            & $flush
            $head = @(($line.Trim().Trim('|') -split '\|') | ForEach-Object { $_.Trim() })
            $i += 2
            $rows = New-Object 'System.Collections.Generic.List[string]'
            while ($i -lt $lines.Count -and $lines[$i] -match '^\s*\|') {
                $cells = @(($lines[$i].Trim().Trim('|') -split '\|') | ForEach-Object { $_.Trim() })
                $tds = ($cells | ForEach-Object { '<td>' + (Convert-Inline $_) + '</td>' }) -join ''
                $rows.Add('<tr>' + $tds + '</tr>')
                $i++
            }
            $ths = ($head | ForEach-Object { '<th>' + (Convert-Inline $_) + '</th>' }) -join ''
            $out.Add('<table><thead><tr>' + $ths + '</tr></thead><tbody>' + ($rows -join '') + '</tbody></table>')
            continue
        }

        if ($line -match '^\s*>') {
            & $flush
            $paras = New-Object 'System.Collections.Generic.List[string]'
            $cur = New-Object 'System.Collections.Generic.List[string]'
            while ($i -lt $lines.Count -and $lines[$i] -match '^\s*>') {
                $text = ($lines[$i] -replace '^\s*>\s?', '').Trim()
                if ($text -eq '') {
                    if ($cur.Count -gt 0) { $paras.Add(($cur -join ' ')); $cur.Clear() }
                }
                else { $cur.Add($text) }
                $i++
            }
            if ($cur.Count -gt 0) { $paras.Add(($cur -join ' ')) }
            $body = ($paras | ForEach-Object { '<p>' + (Convert-Inline $_) + '</p>' }) -join ''
            $out.Add('<blockquote>' + $body + '</blockquote>')
            continue
        }

        $kind = ''
        $itemText = ''
        if ($line -match '^\s*[-*+]\s+(.*)$') { $kind = 'ul'; $itemText = $Matches[1] }
        elseif ($line -match '^\s*\d+[.)]\s+(.*)$') { $kind = 'ol'; $itemText = $Matches[1] }

        if ($kind) {
            if ($para.Count -gt 0 -or ($items.Count -gt 0 -and $listTag[0] -ne $kind)) { & $flush }
            $listTag[0] = $kind
            $items.Add($itemText)
            $i++
            continue
        }

        if ($items.Count -gt 0 -and $line -match '^\s+\S') {
            $items[$items.Count - 1] = $items[$items.Count - 1] + ' ' + $line.Trim()
            $i++
            continue
        }

        if ($items.Count -gt 0) { & $flush }
        $para.Add($line.Trim())
        $i++
    }
    & $flush

    return [pscustomobject]@{
        Html  = ($out -join "`n")
        Toc   = $toc.ToArray()
        Title = $title
    }
}

function Convert-TocHtml($Toc) {
    if ($null -eq $Toc -or @($Toc).Count -eq 0) { return '' }
    $lis = foreach ($e in $Toc) {
        '<li class="l' + $e.Level + '"><a href="#' + $e.Id + '">' + (Escape-Html $e.Text) + '</a></li>'
    }
    return '<nav class="toc"><h2>On this page</h2><ul>' + ($lis -join '') + '</ul></nav>'
}