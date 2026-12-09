(function () {
  var S = window.BIGA_STRINGS;
  var state = { started: false, cash: 1, tapPower: 1, baseIncome: 0, mult: 1.0, boostEnd: 0, activeTab: "business", counts: {}, adminOpen: false };
  var $ = function (id) { return document.getElementById(id); };
  var fmt = function (n) {
    if (n >= 1e9) return (n / 1e9).toFixed(2) + "B";
    if (n >= 1e6) return (n / 1e6).toFixed(2) + "M";
    if (n >= 1e3) return (n / 1e3).toFixed(2) + "K";
    return Math.floor(n).toString();
  };
  var getMult = function () { return Number((state.mult * (Date.now() < state.boostEnd ? 2 : 1)).toFixed(1)); };
  var getInc = function () { return Number((state.baseIncome * getMult()).toFixed(1)); };
  var getTap = function () { return Math.max(1, Math.round(state.tapPower * getMult())); };
  var getCost = function (item) { return Math.round(item.cost * Math.pow(1.15, state.counts[item.id] || 0)); };

  function applyStrings() {
    $("brandBadge").textContent = S.badge;
    $("tagLine").textContent = S.tagLine;
    $("heroTitle").innerHTML = S.heroTitleLine1 + "<span>" + S.heroTitleLine2 + "</span>";
    $("heroDesc").textContent = S.heroDesc;
    $("sessionBadge").textContent = S.guestStatus;
    $("btnStartGuest").textContent = S.startGuest;
    $("btnAuth").textContent = S.authBtn;
    $("btnSettings").textContent = S.settingsBtn;
    $("cityPill").textContent = S.cityLabel;
    $("btnMenu").textContent = S.menuBtn;
    $("btnAdminToggle").textContent = S.adminBtn;
    $("adminTitle").textContent = S.adminBarTitle;
    $("btnPrev").textContent = S.prevBtn;
    $("btnNext").textContent = S.nextBtn;
    $("btnPlus100m").textContent = S.plus100m;
    $("btnMaxMoney").textContent = S.maxMoney;
    $("walletLabel").textContent = S.walletLabel;
    $("incomeLabel").textContent = S.incomeLabel;
    $("powerLabel").textContent = S.powerLabel;
    $("tickerText").textContent = S.tickerText;
    $("nextStopLabel").textContent = S.nextStopLabel;
    $("nextStopCity").textContent = S.nextStopCity;
    $("nextStopPass").textContent = S.nextStopPass;
    $("nextStopCost").textContent = S.nextStopCost;
    $("btnAdSpeed").textContent = S.adSpeed;
    $("btnAdCash").textContent = S.adCash;
    $("tabBusiness").textContent = S.tabs.business;
    $("tabHelpers").textContent = S.tabs.helpers;
    $("tabLuxury").textContent = S.tabs.luxury;
    $("tabMarket").textContent = S.tabs.market;
    $("brandFooter").textContent = S.brand;
  }

  function renderStats() {
    var m = getMult();
    $("walletVal").textContent = fmt(state.cash);
    $("incomeVal").textContent = fmt(getInc()) + "/s";
    $("powerVal").textContent = "%" + Math.round((m - 1) * 100) + " (" + m.toFixed(1) + "x)";
    $("tapHint").textContent = S.tapPrefix + getTap();
  }

  function buyItem(item) {
    var c = getCost(item);
    if (state.cash < c) return;
    state.cash -= c;
    state.counts[item.id] = (state.counts[item.id] || 0) + 1;
    if (item.tapBonus) state.tapPower += item.tapBonus;
    if (item.incomePerSec) state.baseIncome += item.incomePerSec;
    if (item.multBonus) state.mult = Number((state.mult + item.multBonus).toFixed(1));
    if (item.payout) state.cash += item.payout;
    renderAll();
  }

  function renderList() {
    var el = $("itemList");
    el.innerHTML = "";
    var list = state.activeTab === "helpers" ? S.helpers : state.activeTab === "luxury" ? S.luxury : state.activeTab === "market" ? S.markets : S.businesses;
    list.forEach(function (item) {
      var card = document.createElement("div");
      card.className = "item-card";
      card.innerHTML = '<div><div class="item-title">' + item.name + ' (' + (state.counts[item.id] || 0) + ')</div><div class="item-sub">' + item.sub + '</div></div>';
      var btn = document.createElement("button");
      btn.className = "buy-btn";
      btn.textContent = fmt(getCost(item));
      btn.onclick = function () { buyItem(item); };
      card.appendChild(btn);
      el.appendChild(card);
    });
  }

  function renderAll() {
    renderStats();
    ["business", "helpers", "luxury", "market"].forEach(function (k) {
      var id = "tab" + k.charAt(0).toUpperCase() + k.slice(1);
      $(id).classList.toggle("active", k === state.activeTab);
    });
    renderList();
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.documentElement.setAttribute("data-ui-mode", "mobile");
    applyStrings();
    $("btnStartGuest").onclick = function () { $("startScreen").classList.add("hidden"); $("gameScreen").classList.remove("hidden"); state.started = true; renderAll(); };
    $("btnMenu").onclick = function () { $("gameScreen").classList.add("hidden"); $("startScreen").classList.remove("hidden"); state.started = false; };
    $("btnAdminToggle").onclick = function () { state.adminOpen = !state.adminOpen; $("adminBar").classList.toggle("hidden", !state.adminOpen); };
    $("btnPlus100m").onclick = function () { state.cash += 1e8; renderStats(); };
    $("btnMaxMoney").onclick = function () { state.cash += 1e9; renderStats(); };
    $("tapOrb").onclick = function () { state.cash += getTap(); renderStats(); };
    $("btnAdSpeed").onclick = function () { state.boostEnd = Date.now() + 60000; renderStats(); };
    $("btnAdCash").onclick = function () { state.cash += 100; renderStats(); };
    $("tabBusiness").onclick = function () { state.activeTab = "business"; renderAll(); };
    $("tabHelpers").onclick = function () { state.activeTab = "helpers"; renderAll(); };
    $("tabLuxury").onclick = function () { state.activeTab = "luxury"; renderAll(); };
    $("tabMarket").onclick = function () { state.activeTab = "market"; renderAll(); };
    renderAll();
    setInterval(function () { var inc = getInc(); if (inc > 0 && state.started) { state.cash += inc; renderStats(); } }, 1000);
  });
})();