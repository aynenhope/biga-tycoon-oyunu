$ErrorActionPreference = "Stop"

$root    = "C:\Users\umut1\MiniOyunlar\TycoonApp"
$srcHtml = Join-Path $root "index.html"
$dstHtml = Join-Path $root "www\index.html"
$adb     = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
$apk     = Join-Path $root "android\app\build\outputs\apk\debug\app-debug.apk"

Set-Location -Path $root
Copy-Item -Path $srcHtml -Destination "$srcHtml.pro_bak_$(Get-Date -Format 'yyyyMMdd_HHmmss')" -Force

$html = [System.IO.File]::ReadAllText($srcHtml, [System.Text.Encoding]::UTF8)

# 1. Bozuk / eksik Türkçe ifadeleri ve replacement karakterlerini temizle
$replacements = [ordered]@{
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

foreach ($pattern in $replacements.Keys) {
  $html = [regex]::Replace($html, $pattern, $replacements[$pattern])
}

# 2. Önceki stil ve script yamalarını kaldır
$html = [regex]::Replace($html, '(?is)<style[^>]*id=["'']biga-tycoon-[^"''"]+["''][^>]*>.*?</style>\s*', '')
$html = [regex]::Replace($html, '(?is)<script[^>]*id=["'']biga-tycoon-[^"''"]+["''][^>]*>.*?</script>\s*', '')

# 3. Profesyonel web arayüzü, otomatik mobil uyum, BT rozeti ve HOPE Games alt yazısı
$proBlock = @'
<style id="biga-tycoon-pro-css">
  :root {
    --bg-dark: #0b1220;
    --card-dark: #111b2e;
    --gold: #fbbf24;
    --text-main: #f8fafc;
    --text-muted: #94a3b8;
  }

  html, body, #app, #root, .app, .screen, main {
    background-color: var(--bg-dark) !important;
    color: var(--text-main);
    font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
  }

  /* Manuel Mobil / Web geçiş butonlarını gizle */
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

  #biga-pro-badge {
    width: 64px;
    height: 64px;
    margin: 0 auto 12px;
    border-radius: 16px;
    background: linear-gradient(135deg, #fbbf24, #d97706);
    color: #0b1220;
    font-weight: 900;
    font-size: 22px;
    letter-spacing: 1px;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 12px 24px -8px rgba(251, 191, 36, 0.45);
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
<script id="biga-tycoon-pro-js">
(function () {
  var textFixes = [
    [/\bsayp\b/g, "sayıp"],
    [/\bSradaki Durak:/g, "Sıradaki Durak:"],
    [/\bMinibs Bileti\b/g, "Minibüs Bileti"],
    [/\b60sn 2x Hz\b/g, "60sn 2x Hız"],
    [/\bYardmclar\b/g, "Yardımcılar"],
    [/\bLks\b/g, "Lüks"],
    [/[\uFFFD\?]+\s*Bahis & Borsa/g, "Bahis & Borsa"],
    [/\bBiga Peynir Tatlcs\b/g, "Biga Peynir Tatlıcısı"],
    [/[\uFFFD\?]+\s*Kraathane ay Oca/g, "Kıraathane & Çay Ocağı"],
    [/\bTraktr & Pulluk Tamircisi\b/g, "Traktör & Pulluk Tamircisi"],
    [/\uFFFD+/g, ""]
  ];

  function detectAutoMode() {
    var cap = window.Capacitor;
    var isNative = Boolean(
      (cap && typeof cap.isNativePlatform === "function" && cap.isNativePlatform()) ||
      (cap && typeof cap.getPlatform === "function" && cap.getPlatform() !== "web")
    );
    var mode = isNative ? "mobile" : (window.innerWidth <= 900 ? "mobile" : "desktop");
    document.documentElement.setAttribute("data-ui-mode", mode);
    if (document.body) {
      document.body.classList.remove("ui-mobile", "ui-desktop");
      document.body.classList.add(mode === "mobile" ? "ui-mobile" : "ui-desktop");
    }
  }

  function polishUi() {
    if (!document.body) return;
    detectAutoMode();

    // Boş veya bozuk rozet kutusunu BT simgesiyle doldur
    var boxes = document.querySelectorAll("div, span");
    for (var i = 0; i < boxes.length; i++) {
      var el = boxes[i];
      var txt = (el.textContent || "").trim();
      var st = el.getAttribute("style") || "";
      if (el.children.length === 0 && (txt === "??" || (st.indexOf("border-radius:14px") !== -1 && txt === ""))) {
        el.id = "biga-pro-badge";
        el.textContent = "BT";
      }
    }

    // Buton ve sekme etiketleri
    var btns = document.querySelectorAll("button, a, [role='button']");
    for (var b = 0; b < btns.length; b++) {
      var btn = btns[b];
      var raw = (btn.textContent || "").trim();
      if (raw === "Men") {
        btn.textContent = "Menü";
      } else if (raw === "Mobil" || raw === "Web" || raw === "Masaüstü" || raw === "Desktop") {
        btn.style.setProperty("display", "none", "important");
      }
    }

    var tabs = document.querySelectorAll("button, div, span, a");
    for (var t = 0; t < tabs.length; t++) {
      var tab = tabs[t];
      if (tab.children.length === 0 && (tab.textContent || "").trim() === "letme") {
        tab.textContent = "İşletme";
      }
    }

    // Metin düğümlerindeki bozuk/eksik ifadeleri düzelt
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue) continue;
      var updated = node.nodeValue;
      for (var r = 0; r < textFixes.length; r++) {
        updated = updated.replace(textFixes[r][0], textFixes[r][1]);
      }
      if (updated !== node.nodeValue) {
        node.nodeValue = updated;
      }
    }

    // HOPE Games alt yazısı
    if (!document.getElementById("hope-games-footer")) {
      var footer = document.createElement("div");
      footer.id = "hope-games-footer";
      footer.textContent = "HOPE Games";
      document.body.appendChild(footer);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", polishUi);
  } else {
    polishUi();
  }
  window.addEventListener("resize", detectAutoMode);

  if (document.body) {
    new MutationObserver(polishUi).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
})();
</script>
