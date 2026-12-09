$ErrorActionPreference = "Stop"

$root    = "C:\Users\umut1\MiniOyunlar\TycoonApp"
$srcHtml = Join-Path $root "index.html"
$dstHtml = Join-Path $root "www\index.html"
$adb     = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
$apk     = Join-Path $root "android\app\build\outputs\apk\debug\app-debug.apk"
$bad     = [char]0xFFFD

Set-Location -Path $root
Copy-Item -Path $srcHtml -Destination "$srcHtml.bak_$(Get-Date -Format 'yyyyMMdd_HHmmss')" -Force

$text = [System.IO.File]::ReadAllText($srcHtml, [System.Text.Encoding]::UTF8)

# Bilinen bozuk/eksik ifadeleri duzelt
$map = [ordered]@{
  "T\uFFFD+CARET\s*&\s*STRATEJ\uFFFD+\s*S\uFFFD+M\uFFFD+LASYONU" = "TİCARET & STRATEJİ SİMÜLASYONU"
  "S\uFFFD+f\uFFFD+rdan Zirveye:" = "Sıfırdan Zirveye:"
  "Biga meydan\uFFFD+ndan k\uFFFD+resel finans merkezlerine uzanan imparatorlu\uFFFD+unu in\uFFFD+a et\." = "Biga meydanından küresel finans merkezlerine uzanan imparatorluğunu inşa et."
  "Oturum:\s*Misafir\s*\([^\)]*\)" = "Oturum: Misafir (Çıkışta Sıfırlanır)"
  "Misafir Olarak Ba\uFFFD+la" = "Misafir Olarak Başla"
  "\uFFFD+ye Giri\uFFFD+i\s*/\s*Kay\uFFFD+t Ol" = "Üye Girişi / Kayıt Ol"
  "\?*\s*Ses ve Oyun Ayarlar\uFFFD+" = "Ses ve Oyun Ayarları"
  "(?<=>\s*)Men(?=\s*<)" = "Menü"
  "\bsayp\b" = "sayıp"
  "\bSradaki\s+Durak:" = "Sıradaki Durak:"
  "\bMinibs\s+Bileti\b" = "Minibüs Bileti"
  "\b60sn\s+2x\s+Hz\b" = "60sn 2x Hız"
  "(?<=>\s*)letme(?=\s*<)" = "İşletme"
  "\bYardmclar\b" = "Yardımcılar"
  "(?<=>\s*)Lks(?=\s*<)" = "Lüks"
  "\?\s*Bahis\s*&\s*Borsa" = "Bahis & Borsa"
  "\bBiga\s+Peynir\s+Tatlcs\b" = "Biga Peynir Tatlıcısı"
  "\?\s*Kraathane\s+ay\s+Oca" = "Kıraathane & Çay Ocağı"
  "\bTraktr\s*&\s*Pulluk\s*Tamircisi\b" = "Traktör & Pulluk Tamircisi"
  "\uFFFD+" = ""
}

foreach ($k in $map.Keys) {
  $text = [regex]::Replace($text, $k, $map[$k])
}

# Onceki yamalari temizle
$text = [regex]::Replace($text, '(?is)<style[^>]*id=["'']biga-tycoon-[^"''"]+["''][^>]*>.*?</style>\s*', '')
$text = [regex]::Replace($text, '(?is)<script[^>]*id=["'']biga-tycoon-[^"''"]+["''][^>]*>.*?</script>\s*', '')

$cleanBlock = @'
<style id="biga-tycoon-clean-css">
  html, body, #app, #root, .app {
    background-color: #0b1220 !important;
  }
  button[data-mode],
  button[onclick*="mode" i],
  button[onclick*="toggle" i],
  button[id*="mode" i],
  button[class*="mode" i],
  .mode-btn,
  .ui-mode-btn,
  .mode-toggle-btn {
    display: none !important;
  }
  #hope-games-footer {
    position: fixed;
    left: 0;
    right: 0;
    bottom: calc(8px + env(safe-area-inset-bottom));
    text-align: center;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.6px;
    color: rgba(248, 250, 252, 0.72);
    pointer-events: none;
    z-index: 99999;
  }
</style>
<script id="biga-tycoon-clean-js">
(function () {
  var rules = [
    [/\bsayp\b/g, "sayıp"],
    [/\bSradaki Durak:/g, "Sıradaki Durak:"],
    [/\bMinibs Bileti\b/g, "Minibüs Bileti"],
    [/\b60sn 2x Hz\b/g, "60sn 2x Hız"],
    [/\bYardmclar\b/g, "Yardımcılar"],
    [/\bLks\b/g, "Lüks"],
    [/\?\s*Bahis & Borsa/g, "Bahis & Borsa"],
    [/\bBiga Peynir Tatlcs\b/g, "Biga Peynir Tatlıcısı"],
    [/\?\s*Kraathane ay Oca/g, "Kıraathane & Çay Ocağı"],
    [/\bTraktr & Pulluk Tamircisi\b/g, "Traktör & Pulluk Tamircisi"],
    [/\uFFFD+/g, ""]
  ];

  function applyCleanups() {
    if (!document.body) return;

    var btns = document.querySelectorAll("button, a, [role='button']");
    for (var i = 0; i < btns.length; i++) {
      var b = btns[i];
      var t = (b.textContent || "").trim();
      if (t === "Men") {
        b.textContent = "Menü";
      } else if (t === "Mobil" || t === "Web" || t === "Masaüstü" || t === "Desktop") {
        b.style.setProperty("display", "none", "important");
      }
    }

    var els = document.querySelectorAll("button, div, span, a");
    for (var j = 0; j < els.length; j++) {
      var el = els[j];
      if (el.children.length === 0 && (el.textContent || "").trim() === "letme") {
        el.textContent = "İşletme";
      }
    }

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var n;
    while ((n = walker.nextNode())) {
      if (!n.nodeValue) continue;
      var next = n.nodeValue;
      for (var r = 0; r < rules.length; r++) {
        next = next.replace(rules[r][0], rules[r][1]);
      }
      if (next !== n.nodeValue) n.nodeValue = next;
    }

    if (!document.getElementById("hope-games-footer")) {
      var f = document.createElement("div");
      f.id = "hope-games-footer";
      f.textContent = "HOPE Games";
      document.body.appendChild(f);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", applyCleanups);
  } else {
    applyCleanups();
  }

  if (document.body) {
    new MutationObserver(applyCleanups).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
})();
</script>
