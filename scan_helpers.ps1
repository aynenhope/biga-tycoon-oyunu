$root = 'C:\Users\umut1\MiniOyunlar\TycoonApp'
foreach ($rel in @('www\index.html','index.html','oyun.html')) {
  $p = Join-Path $root $rel
  if (Test-Path $p) {
    Write-Host "=== $rel ===" -ForegroundColor Cyan
    $lines = Get-Content $p -Encoding UTF8
    for ($i = 0; $i -lt $lines.Count; $i++) {
      if ($lines[$i] -match 'yardim|helper|assistant|openAd|ADMOB|reward|admob') {
        $start = [Math]::Max(0, $i - 2)
        $end = [Math]::Min($lines.Count - 1, $i + 6)
        for ($j = $start; $j -le $end; $j++) {
          Write-Host ("{0}: {1}" -f ($j + 1), $lines[$j])
        }
        Write-Host "---"
      }
    }
  }
}
