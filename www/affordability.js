(function(){
  function parseVal(txt){
    if(!txt) return NaN;
    const clean = txt.replace(/\s+/g,' ').trim();
    const matches = [...clean.matchAll(/(\d[\d.,]*)\s*(bin|mn|mr|tr|qa|qi|k|m|b|t)?/gi)];
    if(!matches.length) return NaN;
    const m = matches[matches.length - 1];
    let numStr = m[1];
    const unit = (m[2] || '').toLowerCase();
    if(unit){
      numStr = numStr.replace(/\./g,'').replace(',','.');
    } else if(/\.\d{3}(?:\D|$)/.test(numStr)){
      numStr = numStr.replace(/\./g,'').replace(',','.');
    } else {
      numStr = numStr.replace(',','.');
    }
    let val = parseFloat(numStr);
    if(isNaN(val)) return NaN;
    const mult = {bin:1e3, k:1e3, mn:1e6, m:1e6, mr:1e9, b:1e9, tr:1e12, t:1e12, qa:1e15, qi:1e18};
    if(unit && mult[unit]) val *= mult[unit];
    return val;
  }

  function findBalance(){
    const direct = document.querySelectorAll('#money, #balance, #cash, #coins, #coin-count, .money, .balance, .cash, .coins, [id*="money"], [id*="balance"], [id*="coin"], [class*="money"], [class*="balance"]');
    for(const el of direct){
      if(el.closest('#hope-splash, button, .card, [class*="card"], [class*="item"], [class*="upgrade"]')) continue;
      if(el.children.length > 2) continue;
      const v = parseVal(el.innerText);
      if(!isNaN(v)) return v;
    }
    const topNodes = document.querySelectorAll('header *, .header *, [class*="top"] *, [class*="stat"] *');
    for(const el of topNodes){
      if(el.children.length > 1 || el.closest('button')) continue;
      const t = (el.innerText || '').trim();
      if((/[₺$€]/.test(t) || /coin|para|bakiye/i.test(t)) && /\d/.test(t)){
        const v = parseVal(t);
        if(!isNaN(v)) return v;
      }
    }
    return NaN;
  }

  function syncUI(){
    const bal = findBalance();
    const cards = document.querySelectorAll('.card, .upgrade-card, .shop-item, [class*="card"], [class*="item"], [class*="upgrade"], [class*="helper"], [class*="luxury"], [class*="business"]');
    cards.forEach(card => {
      if(card.closest('#hope-splash, nav') || /iddaa|bahis|maçları başlat|berabere|borsa|hisse/i.test(card.innerText || '')) return;
      const btn = card.querySelector('button, .btn, [class*="btn"]');
      if(!btn) return;
      const priceEl = card.querySelector('[class*="price"], [class*="cost"], [class*="fiyat"], [class*="ucret"]') || btn;
      const cost = parseVal(priceEl.innerText);
      const isDisabled = btn.disabled || btn.classList.contains('disabled') || card.classList.contains('disabled') || card.classList.contains('locked');
      let canBuy = !isDisabled;
      if(!isNaN(bal) && !isNaN(cost) && cost > 0){
        canBuy = (bal >= cost) && !isDisabled;
      }
      if(canBuy){
        card.classList.add('hope-can-afford');
        card.classList.remove('hope-cant-afford');
      } else {
        card.classList.add('hope-cant-afford');
        card.classList.remove('hope-can-afford');
      }
    });

    // Ayarlar bolumune HOPE Games imzasi ekle
    document.querySelectorAll('#settings, .settings, [id*="setting"], [class*="setting"], [id*="ayar"], [class*="ayar"]').forEach(sec => {
      if(sec.querySelector('.hope-studio-badge')) return;
      const badge = document.createElement('div');
      badge.className = 'hope-studio-badge';
      badge.style.cssText = 'margin-top:18px;padding:12px;text-align:center;border-top:1px solid rgba(250,204,21,0.28);color:#fde047;font-weight:900;font-size:13px;letter-spacing:1.4px;text-shadow:0 2px 6px rgba(0,0,0,0.85);';
      badge.innerHTML = '👑 HOPE Games &bull; Biga Tycoon';
      sec.appendChild(badge);
    });
  }

  document.addEventListener('DOMContentLoaded', syncUI);
  document.addEventListener('click', () => { syncUI(); setTimeout(syncUI, 40); setTimeout(syncUI, 150); });
  setInterval(syncUI, 180);
})();