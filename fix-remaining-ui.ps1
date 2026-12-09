$ErrorActionPreference = "Stop"

$root    = "C:\Users\umut1\MiniOyunlar\TycoonApp"
$srcHtml = Join-Path $root "index.html"
$dstHtml = Join-Path $root "www\index.html"
$adb     = "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe"
$apk     = Join-Path $root "android\app\build\outputs\apk\debug\app-debug.apk"

Set-Location -Path $root
Copy-Item -Path $srcHtml -Destination "$srcHtml.uifix_$(Get-Date -Format 'yyyyMMdd_HHmmss')" -Force

$html = [System.IO.File]::ReadAllText($srcHtml, [System.Text.Encoding]::UTF8)

# Statik HTML icindeki yeni gorunen eksik/bozuk ifadeleri temizle
$fixes = [ordered]@{
  "\?\s*Admin\b"    = "Admin"
  "\?\s*ADMIN:"     = "ADMIN:"
  "\?\s*nceki\b"    = "Önceki"
  "\bSonraki\s*\?"  = "Sonraki"
}

foreach ($k in $fixes.Keys) {
  $html = [regex]::Replace($html, $k, $fixes[$k])
}

# Onceki yamalari kaldir
$html = [regex]::Replace($html, '(?is)<style[^>]*id=["'']biga-tycoon-[^"''"]+["''][^>]*>.*?</style>\s*', '')
$html = [regex]::Replace($html, '(?is)<script[^>]*id=["'']biga-tycoon-[^"''"]+["''][^>]*>.*?</script>\s*', '')

$uiPatch = @'
<style id="biga-tycoon-final-ui-css">
  html, body, #app, #root, .app {
    background-color: #0b1220 !important;
  }
  /* Mobil / Web manuel gecis butonlarini kesin gizle */
  button[data-mode],
  button[onclick*="mode" i],
  button[onclick*="toggle" i],
  button[id*="mode" i],
  button[class*="mode" i],
  .mode-btn,
  .ui-mode-btn,
  .mode-toggle-btn {
    display: none !important;
    visibility: hidden !important;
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
<script id="biga-tycoon-final-ui-js">
(function () {
  var rules = [
    [/\?\s*Admin\b/g, "Admin"],
    [/\?\s*ADMIN:/g, "ADMIN:"],
    [/\?\s*nceki\b/g, "Önceki"],
    [/\bSonraki\s*\?/g, "Sonraki"],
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

  function fixAll() {
    if (!document.body) return;

    // Mobil / Web gecis butonlarini metinden ve ozellikten yakalayip gizle
    var btns = document.querySelectorAll("button, a, [role='button'], div, span");
    for (var i = 0; i < btns.length; i++) {
      var el = btns[i];
      if (el.children.length > 2) continue;
      var raw = (el.textContent || "").trim();
      var meta = ((el.id || "") + " " + (el.className || "")).toLowerCase();
      if (
        raw === "Mobil" ||
        raw === "Web" ||
        raw === "Masaüstü" ||
        raw === "Desktop" ||
        meta.indexOf("mode") !== -1 ||
        meta.indexOf("toggle") !== -1
      ) {
        if (el.tagName.toLowerCase() === "button" || raw === "Mobil" || raw === "Web") {
          el.style.setProperty("display", "none", "important");
        }
      }
      if (el.children.length === 0 && raw === "Men") {
        el.textContent = "Menü";
      }
      if (el.children.length === 0 && raw === "letme") {
        el.textContent = "İşletme";
      }
    }

    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
    var node;
    while ((node = walker.nextNode())) {
      if (!node.nodeValue) continue;
      var updated = node.nodeValue;
      for (var r = 0; r < rules.length; r++) {
        updated = updated.replace(rules[r][0], rules[r][1]);
      }
      if (updated !== node.nodeValue) {
        node.nodeValue = updated;
      }
    }

    if (!document.getElementById("hope-games-footer")) {
      var footer = document.createElement("div");
      footer.id = "hope-games-footer";
      footer.textContent = "HOPE Games";
      document.body.appendChild(footer);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fixAll);
  } else {
    fixAll();
  }

  if (document.body) {
    new MutationObserver(fixAll).observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
})();
</script>
