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

$global:DodaImgRoot = Split-Path -Parent $PSScriptRoot

function Get-ImageRegistry {
    $g = Get-Variable -Name DodaImgReg -Scope Global -ErrorAction SilentlyContinue
    if ($g) { return $g.Value }
    $reg = @{ img = @{}; role = @{} }
    $p1 = Join-Path $global:DodaImgRoot 'records\image-registry.csv'
    if (Test-Path -LiteralPath $p1) { foreach ($r in @(Import-Csv -LiteralPath $p1 -Encoding UTF8)) { $reg.img[([string]$r.Key).Trim()] = $r } }
    $p2 = Join-Path $global:DodaImgRoot 'records\vial-roles.csv'
    if (Test-Path -LiteralPath $p2) { foreach ($r in @(Import-Csv -LiteralPath $p2 -Encoding UTF8)) { $reg.role[([string]$r.Role).Trim()] = $r } }
    $global:DodaImgReg = $reg
    return $reg
}

function Resolve-ImageTag([string]$Type, [string]$Key) {
    $reg = Get-ImageRegistry
    $Key = $Key.Trim()
    if ($Type -eq 'vial') {
        if (-not $reg.role.ContainsKey($Key)) { return @{ Ok = $false; Caption = ('Unknown vial role: ' + $Key) } }
        $role = $reg.role[$Key]
        $label = ([string]$role.Label).Trim()
        $color = ([string]$role.Color).Trim().ToLowerInvariant()
        if ($color -eq '') { return @{ Ok = $false; Caption = ($label + ' vial: color not assigned') } }
        $ik = 'vial-' + $color
        if (-not $reg.img.ContainsKey($ik)) { return @{ Ok = $false; Caption = ($label + ' vial: no image for color ' + $color) } }
        return @{ Ok = $true; File = ([string]$reg.img[$ik].File).Trim(); Caption = ($label + ' vial (' + $color + ')') }
    }
    if (-not $reg.img.ContainsKey($Key)) { return @{ Ok = $false; Caption = ('Unknown image key: ' + $Key) } }
    return @{ Ok = $true; File = ([string]$reg.img[$Key].File).Trim(); Caption = ([string]$reg.img[$Key].Caption).Trim() }
}

function New-TierVialsHtml([int]$Tier) {
    $g = Get-Variable -Name DodaTierVials -Scope Global -ErrorAction SilentlyContinue
    if ($g) { $rows = $g.Value } else {
        $rows = @()
        $p = Join-Path $global:DodaImgRoot 'records\tier-vials.csv'
        if (Test-Path -LiteralPath $p) { $rows = @(Import-Csv -LiteralPath $p -Encoding UTF8) }
        $global:DodaTierVials = $rows
    }
    $mine = @($rows | Where-Object { [int]$_.Tier -eq $Tier })
    $box = '<span class="doc-ref-item doc-ref-missing"><span class="doc-ref-cap">'
    if ($mine.Count -eq 0) { return $box + 'Tier ' + $Tier + ': vials not recorded</span></span>' }
    $parts = New-Object 'System.Collections.Generic.List[string]'
    foreach ($r in $mine) {
        $role = ([string]$r.Role).Trim()
        if ($role -eq 'none') { $nt = 'Tier ' + $Tier + ' carries no vials'; if (([string]$r.Amount).Trim() -ne '') { $nt = ([string]$r.Amount).Trim() }; $parts.Add($box + (Escape-Html $nt) + '</span></span>'); continue }
        $res = Resolve-ImageTag 'vial' $role
        if (-not $res.Ok) { $parts.Add($box + (Escape-Html $res.Caption) + '</span></span>'); continue }
        $cap = $res.Caption
        $amt = ([string]$r.Amount).Trim()
        if ($amt -ne '') { $cap = $cap + ' - ' + $amt }
        $src = '../assets/images/' + $res.File
        $parts.Add('<span class="doc-ref-item"><a class="doc-ref-link" href="' + (Escape-Html $src) + '"><img class="doc-img doc-ref" src="' + (Escape-Html $src) + '" alt="' + (Escape-Html $res.Caption) + '"></a><span class="doc-ref-cap">' + (Escape-Html $cap) + '</span></span>')
    }
    return ($parts -join '')
}

# DoDA patch: tierspells 1
function Get-SpellRegisters {
    $g = Get-Variable -Name DodaSpellReg -Scope Global -ErrorAction SilentlyContinue
    if ($g) { return $g.Value }
    $reg = @{ spell = @{}; tier = @() }
    $p1 = Join-Path $global:DodaImgRoot 'records\spells.csv'
    if (Test-Path -LiteralPath $p1) { foreach ($r in @(Import-Csv -LiteralPath $p1 -Encoding UTF8)) { $reg.spell[([string]$r.Spell).Trim()] = $r } }
    $p2 = Join-Path $global:DodaImgRoot 'records\tier-spells.csv'
    if (Test-Path -LiteralPath $p2) { $reg.tier = @(Import-Csv -LiteralPath $p2 -Encoding UTF8) }
    $global:DodaSpellReg = $reg
    return $reg
}

function New-TierSpellsHtml([string]$Tier) {
    $reg = Get-SpellRegisters
    $box = '<span class="doc-ref-item doc-ref-missing"><span class="doc-ref-cap">'
    $mine = @($reg.tier | Where-Object { ([string]$_.Tier).Trim() -eq $Tier })
    if ($mine.Count -eq 0) { return $box + 'Tier ' + (Escape-Html $Tier) + ': spells not recorded</span></span>' }
    $parts = New-Object 'System.Collections.Generic.List[string]'
    foreach ($r in $mine) {
        $key = ([string]$r.Spell).Trim()
        if (-not $reg.spell.ContainsKey($key)) { $parts.Add($box + (Escape-Html ('Unknown spell: ' + $key)) + '</span></span>'); continue }
        $sp = $reg.spell[$key]
        $cap = ([string]$sp.Label).Trim()
        $extra = ([string]$r.Caption).Trim()
        if ($extra -ne '') { $cap = $cap + ' ' + $extra }
        $icon = ([string]$sp.Icon).Trim()
        if ($icon -eq '') { $parts.Add($box + (Escape-Html ($cap + ': no icon yet')) + '</span></span>'); continue }
        $img = '../assets/images/' + $icon
        $parts.Add('<span class="doc-ref-item"><a class="doc-ref-link" href="' + (Escape-Html $img) + '"><img class="doc-img doc-ref" src="' + (Escape-Html $img) + '" alt="' + (Escape-Html $cap) + '"></a><span class="doc-ref-cap">' + (Escape-Html $cap) + '</span></span>')
    }
    return ($parts -join '')
}

function New-TierSpellTableHtml([string]$Tier) {
    # DoDA patch: spelltable 2 (GDD-741)
    $reg = Get-SpellRegisters
    $mine = @($reg.tier | Where-Object { ([string]$_.Tier).Trim() -eq $Tier })
    if ($mine.Count -eq 0) { return '<p>Tier ' + (Escape-Html $Tier) + ': spell properties not recorded.</p>' }
    $defs = @(
        @{ H = 'Spell'; F = ''; O = $false },
        @{ H = 'Delivery'; F = 'Delivery'; O = $false },
        @{ H = 'Effect'; F = 'Effect'; O = $false },
        @{ H = 'Damage type'; F = 'DamageType'; O = $false },
        @{ H = 'Damage'; F = 'Damage'; O = $false },
        @{ H = 'Range'; F = 'Range'; O = $false },
        @{ H = 'Projectile drop'; F = 'DropOff'; O = $false },
        @{ H = 'Projectile speed'; F = 'ProjectileSpeed'; O = $true },
        @{ H = 'Area radius'; F = 'AreaRadius'; O = $true },
        @{ H = 'Effect duration'; F = 'EffectDuration'; O = $true },
        @{ H = 'Explosive impulse'; F = 'ExplosiveImpulse'; O = $true },
        @{ H = 'Animation time'; F = 'AnimationTime'; O = $true },
        @{ H = 'Mana per cast'; F = 'ManaPerCast'; O = $true },
        @{ H = 'Mana per second'; F = 'ManaPerSecond'; O = $true },
        @{ H = 'Mana cost (player)'; F = 'ManaCost'; O = $false },
        @{ H = 'Record'; F = 'Record'; O = $false }
    )
    $sps = New-Object 'System.Collections.Generic.List[object]'
    foreach ($r in $mine) {
        $k = ([string]$r.Spell).Trim()
        if ($reg.spell.ContainsKey($k)) { $sps.Add($reg.spell[$k]) }
    }
    $use = New-Object 'System.Collections.Generic.List[object]'
    foreach ($d in $defs) {
        if (-not $d.O) { $use.Add($d); continue }
        $has = $false
        foreach ($s in $sps) { if (([string]$s.($d.F)).Trim() -ne '') { $has = $true } }
        if ($has) { $use.Add($d) }
    }
    $ths = ($use | ForEach-Object { '<th>' + (Escape-Html $_.H) + '</th>' }) -join ''
    $rows = New-Object 'System.Collections.Generic.List[string]'
    foreach ($r in $mine) {
        $key = ([string]$r.Spell).Trim()
        if (-not $reg.spell.ContainsKey($key)) { $rows.Add('<tr><td colspan="' + $use.Count + '">' + (Escape-Html ('Unknown spell: ' + $key)) + '</td></tr>'); continue }
        $sp = $reg.spell[$key]
        $name = ([string]$sp.Label).Trim()
        $extra = ([string]$r.Caption).Trim()
        if ($extra -ne '') { $name = $name + ' ' + $extra }
        $cells = New-Object 'System.Collections.Generic.List[string]'
        foreach ($d in $use) {
            if ($d.F -eq '') { $cells.Add($name) } else { $cells.Add(([string]$sp.($d.F)).Trim()) }
        }
        $rows.Add('<tr>' + (($cells | ForEach-Object { '<td>' + (Escape-Html $_) + '</td>' }) -join '') + '</tr>')
    }
    return '<table><thead><tr>' + $ths + '</tr></thead><tbody>' + ($rows -join '') + '</tbody></table>'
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
        $src = $m.Groups[2].Value
        if ($src -match '^@tiervials:(\d+)$') { New-TierVialsHtml ([int]$Matches[1]) }
        elseif ($src -match '^@tierspells:([A-Za-z0-9]+)$') { New-TierSpellsHtml ([string]$Matches[1]) }
        else {
            $missing = ''
            if ($src -match '^@(vial|img):(.+)$') {
                $res = Resolve-ImageTag $Matches[1] $Matches[2]
                if ($res.Ok) { $src = '../assets/images/' + $res.File; if ($raw -eq '') { $raw = $res.Caption } }
                else { $missing = $res.Caption }
            }
            $alt = Escape-Html $raw
            if ($missing -ne '') { '<span class="doc-ref-item doc-ref-missing"><span class="doc-ref-cap">' + (Escape-Html $missing) + '</span></span>' }
            elseif ($src -match '^\s*(javascript|data|vbscript):') { $alt }
            else {
                $cls = 'doc-img'
                if ($kind -ne '') { $cls = 'doc-img doc-' + $kind }
                $tag = '<img class="' + $cls + '" src="' + (Escape-Html $src) + '" alt="' + $alt + '">'
                if ($kind -eq 'ref') { '<span class="doc-ref-item"><a class="doc-ref-link" href="' + (Escape-Html $src) + '">' + $tag + '</a><span class="doc-ref-cap">' + $alt + '</span></span>' }
                elseif ($kind -ne '') { '<a class="doc-' + $kind + '-link" href="' + (Escape-Html $src) + '">' + $tag + '</a>' }
                else { $tag }
            }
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
    $divDepth = @(0)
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

        # DoDA patch: tierspells 1
        if ($line -match '^@spelltable:([A-Za-z0-9]+)\s*$') {
            & $flush
            $out.Add((New-TierSpellTableHtml ([string]$Matches[1])))
            $i++
            continue
        }
        # DoDA patch: containers 1
        if ($line -match '^:::\s*([A-Za-z][A-Za-z0-9-]*)\s*$') {
            & $flush
            $out.Add('<div class="doc-' + $Matches[1] + '">')
            $divDepth[0]++
            $i++
            continue
        }
        if ($line -match '^:::\s*$') {
            & $flush
            if ($divDepth[0] -gt 0) { $out.Add('</div>'); $divDepth[0]-- }
            $i++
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
    while ($divDepth[0] -gt 0) { $out.Add('</div>'); $divDepth[0]-- }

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