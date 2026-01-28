$assets = @("avatars_1.png", "avatars_2.png", "avatars_3.png", "map.png")
$base = "C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map\assets"
$dict = @{}

foreach ($a in $assets) {
    $p = Join-Path $base $a
    $bytes = [System.IO.File]::ReadAllBytes($p)
    $b64 = [Convert]::ToBase64String($bytes)
    $dict[$a] = "data:image/png;base64,$b64"
}

$dict | ConvertTo-Json -Depth 2 | Out-File -Encoding utf8 "C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map\assets_b64.json"
