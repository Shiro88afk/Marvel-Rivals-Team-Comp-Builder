Add-Type -AssemblyName System.Drawing
$assets = @("avatars_1.png", "avatars_2.png", "avatars_3.png", "map.png")
$basePath = "C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map\assets"

foreach ($file in $assets) {
    $path = Join-Path $basePath $file
    if (Test-Path $path) {
        $img = [System.Drawing.Image]::FromFile($path)
        Write-Host "$file : $($img.Width) x $($img.Height)"
        $img.Dispose()
    } else {
        Write-Host "$file : NOT FOUND"
    }
}
