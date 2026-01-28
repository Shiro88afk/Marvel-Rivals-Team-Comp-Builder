$baseDir = "C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map"
$jsonPath = Join-Path $baseDir "assets_b64.json"
$htmlPath = Join-Path $baseDir "index.html"
$jsPath = Join-Path $baseDir "script.js"

Write-Host "Reading JSON..."
$jsonContent = Get-Content $jsonPath -Raw -Encoding utf8
$assets = $jsonContent | ConvertFrom-Json

# 1. Update HTML
Write-Host "Updating index.html..."
$html = Get-Content $htmlPath -Raw -Encoding utf8
if ($assets."map.png") {
    $mapB64 = $assets."map.png"
    # Replace src="assets/map.png" with src="data:..."
    if ($html.Contains('src="assets/map.png"')) {
        $html = $html.Replace('src="assets/map.png"', "src=""$mapB64""")
        $html | Set-Content -Path $htmlPath -Encoding utf8
        Write-Host "Replaced map source."
    }
    else {
        Write-Host "Map tag not found in HTML."
    }
}

# 2. Update JS
Write-Host "Updating script.js..."
$js = Get-Content $jsPath -Raw -Encoding utf8

# Check if already injected
if ($js.Contains("const ASSET_DATA = {")) {
    Write-Host "ASSET_DATA already exists."
}
else {
    $jsObj = "const ASSET_DATA = {"
    # Enumerate properties. PSObject.Properties gives us the keys.
    foreach ($prop in $assets.PSObject.Properties) {
        if ($prop.Name -ne "map.png") {
            $name = $prop.Name
            $val = $prop.Value
            $jsObj += "`n    ""$name"": ""$val"","
        }
    }
    $jsObj += "`n};`n`n"
    
    $js = $jsObj + $js
    Write-Host "Injected ASSET_DATA."
}

# Replace URL logic
# Single quotes for literal strings
$target = 'url("assets/${hero.sheet}")'
$replacement = 'url("${ASSET_DATA[hero.sheet]}")'

if ($js.Contains($target)) {
    $js = $js.Replace($target, $replacement)
    $js | Set-Content -Path $jsPath -Encoding utf8
    Write-Host "Replaced JS URL logic."
}
else {
    Write-Host "Warning: JS target string not found."
    # Debug info
    $idx = $js.IndexOf("backgroundImage")
    if ($idx -ne -1) {
        Write-Host "Found 'backgroundImage' at $idx"
        $sub = $js.Substring($idx, 100)
        Write-Host "Content: $sub"
    }
}

Write-Host "Done."
