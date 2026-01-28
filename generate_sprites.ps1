$sprites = @()

# Config
$configs = @(
    @{ file = "avatars_1.png"; cols = 4; rows = 3; w = 1024; h = 540 },
    @{ file = "avatars_2.png"; cols = 4; rows = 4; w = 1024; h = 716 },
    @{ file = "avatars_3.png"; cols = 4; rows = 4; w = 1024; h = 687 }
)

foreach ($cfg in $configs) {
    $cellW = $cfg.w / $cfg.cols
    $cellH = $cfg.h / $cfg.rows
    
    for ($r = 0; $r -lt $cfg.rows; $r++) {
        for ($c = 0; $c -lt $cfg.cols; $c++) {
            $id = "{0}_r{1}_c{2}" -f $cfg.file.Split('.')[0], $r, $c
            $x = $c * $cellW
            $y = $r * $cellH
            
            $sprites += @{
                id     = $id
                sheet  = $cfg.file
                x      = $x
                y      = $y
                width  = $cellW
                height = $cellH
            }
        }
    }
}

$json = $sprites | ConvertTo-Json -Depth 5
$json | Out-File -Encoding utf8 "C:\Users\franc\.gemini\antigravity\scratch\marvel_rivals_map\assets\sprites.json"
Write-Host "JSON Generated"
