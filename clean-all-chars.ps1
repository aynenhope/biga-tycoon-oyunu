$ErrorActionPreference = "Stop"

$root    = "C:\Users\umut1\MiniOyunlar\TycoonApp"
$srcHtml = Join-Path $root "index.html"
$dstHtml = Join-Path $root "www\index.html"
$bad     = [char]0xFFFD

Set-Location -Path $root
Copy-Item -Path $srcHtml -Destination "$srcHtml.charfix_$(Get-Date -Format 'yyyyMMdd_HHmmss')" -Force

$text = [System.IO.File]::ReadAllText($srcHtml, [System.Text.Encoding]::UTF8)

# Bilinen bozuk/eksik ifadeleri duzelt
$fixes = [ordered]@{
  "T[\uFFFD\?]+CARET\s*&\s*STRATEJ[\uFFFD\?]+\s*S[\uFFFD\?]+M[\uFFFD\?]+LASYONU" = "TİCARET & STRATEJİ SİMÜLASYONU"
  "S[\uFFFD\?]+f[\uFFFD\?]+rdan Zirveye:" = "Sıfırdan Zirveye:"
  "Biga meydan[\uFFFD\?]+ndan k[\uFFFD\?]+resel finans merkezlerine uzanan imparatorlu[\uFFFD\?]+unu in[\uFFFD\?]+a et\." = "Biga meydanından küresel finans merkezlerine uzanan imparatorluğunu inşa et."
  "Oturum:\s*Misafir\s*\([^\)]*\)" = "Oturum: Misafir (Çıkışta Sıfırlanır)"
  "Misafir Olarak Ba[\uFFFD\?]+la" = "Misafir Olarak Başla"
  "[\uFFFD\?]+ye Giri[\uFFFD\?]+i\s*/\s*Kay[\uFFFD\?]+t Ol" = "Üye Girişi / Kayıt Ol"
  "[\uFFFD\?]+\s*Ses ve Oyun Ayarlar[\uFFFD\?]*" = "Ses ve Oyun Ayarları"
  "(?<=>\s*)Men(?=\s*<)" = "Menü"
  "\bsayp\b" = "sayıp"
  "\bSradaki\s+Durak:" = "Sıradaki Durak:"
  "\bMinibs\s+Bileti\b" = "Minibüs Bileti"
  "\b60sn\s+2x\s+Hz\b" = "60sn 2x Hız"
  "(?<=>\s*)letme(?=\s*<)" = "İşletme"
  "\bYardmclar\b" = "Yardımcılar"
  "(?<=>\s*)Lks(?=\s*<)" = "Lüks"
  "[\uFFFD\?]+\s*Bahis\s*&\s*Borsa" = "Bahis & Borsa"
  "\bBiga\s+Peynir\s+Tatlcs\b" = "Biga Peynir Tatlıcısı"
  "[\uFFFD\?]+\s*Kraathane\s+ay\s+Oca" = "Kıraathane & Çay Ocağı"
  "\bTraktr\s*&\s*Pulluk\s*Tamircisi\b" = "Traktör & Pulluk Tamircisi"
  "\uFFFD+" = ""
}

foreach ($k in $fixes.Keys) {
  $text = [regex]::Replace($text, $k, $fixes[$k])
}

$utf8NoBom = New-Object System.Text.UTF8Encoding($false)
[System.IO.File]::WriteAllText($srcHtml, $text, $utf8NoBom)

if (-not (Test-Path (Split-Path $dstHtml -Parent))) {
  New-Item -ItemType Directory -Path (Split-Path $dstHtml -Parent) -Force | Out-Null
}
[System.IO.File]::WriteAllText($dstHtml, $text, $utf8NoBom)

$remBad = Select-String -Path $srcHtml -Pattern ([regex]::Escape($bad)) -ErrorAction SilentlyContinue
$remQq  = Select-String -Path $srcHtml -Pattern "\?\?" -ErrorAction SilentlyContinue

Write-Host "Kalan 0xFFFD satir: $(@($remBad).Count)"
$remBad | Select-Object -First 15 LineNumber, Line

Write-Host "Kalan ?? satir: $(@($remQq).Count)"
$remQq | Select-Object -First 15 LineNumber, Line
