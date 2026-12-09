$ErrorActionPreference = "Stop"

$root    = "C:\Users\umut1\MiniOyunlar\TycoonApp"
$srcHtml = Join-Path $root "index.html"
$dstHtml = Join-Path $root "www\index.html"
$bad     = [char]0xFFFD

Set-Location -Path $root

# En son alinan yedek dosyasini bul
$latestBak = Get-ChildItem -Path $root -Filter "index.html*bak*" -ErrorAction SilentlyContinue |
  Sort-Object LastWriteTime -Descending |
  Select-Object -First 1

if (-not $latestBak) {
  throw "Yedek dosya (index.html*bak*) bulunamadi."
}

Write-Host "Kullanilan yedek: $($latestBak.FullName)"
$raw = [System.IO.File]::ReadAllText($latestBak.FullName, [System.Text.Encoding]::UTF8)

# Bozuk replacement karakterlerini temizle
$cleaned = [regex]::Replace($raw, ([regex]::Escape($bad) + "+"), "")

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($srcHtml, $cleaned, $utf8NoBom)

if (-not (Test-Path (Split-Path $dstHtml -Parent))) {
  New-Item -ItemType Directory -Path (Split-Path $dstHtml -Parent) -Force | Out-Null
}
[System.IO.File]::WriteAllText($dstHtml, $cleaned, $utf8NoBom)

Write-Host "Web surumu geri yuklendi: $srcHtml ve $dstHtml"
Start-Process $srcHtml
