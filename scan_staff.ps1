$p = 'C:\Users\umut1\MiniOyunlar\TycoonApp\www\index.html'
$lines = Get-Content $p -Encoding UTF8
for ($i = 0; $i -lt $lines.Count; $i++) {
  if ($lines[$i] -match '\bs:\s*\[|window\.S\.sl|function buy|bShop\(') {
    $s = [Math]::Max(0, $i - 2); $e = [Math]::Min($lines.Count - 1, $i + 8)
    for ($j = $s; $j -le $e; $j++) { Write-Host ("{0}: {1}" -f ($j+1), $lines[$j]) }
    Write-Host "=== AYIRAC ==="
  }
}
