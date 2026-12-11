(function(){
  function fixPopups(){
    document.querySelectorAll('div, section, dialog, aside').forEach(el => {
      if(el.id === 'hope-splash' || el.closest('#hope-splash')) return;
      const t = (el.innerText || '').trim();
      if(!t || t.length > 260) return;
      if(/yetersiz|en az \d+|cüzdanında|yeterli.*yok|para.*yetm|coin.*olmalı/i.test(t)){
        const box = el.closest('[class*="modal"], [class*="popup"], [class*="dialog"], [class*="alert"], [class*="toast"], [role="dialog"]') || el;
        box.style.setProperty('background', 'linear-gradient(160deg, #0f172a 0%, #064e3b 100%)', 'important');
        box.style.setProperty('background-image', 'linear-gradient(160deg, #0f172a 0%, #064e3b 100%)', 'important');
        box.style.setProperty('border', '2px solid #facc15', 'important');
        box.style.setProperty('border-radius', '20px', 'important');
        box.style.setProperty('color', '#fef08a', 'important');
        box.style.setProperty('box-shadow', '0 20px 50px rgba(0,0,0,0.95), 0 0 25px rgba(250,204,21,0.35)', 'important');
      }
    });
  }
  document.addEventListener('DOMContentLoaded', fixPopups);
  document.addEventListener('click', () => { fixPopups(); setTimeout(fixPopups, 40); setTimeout(fixPopups, 150); }, true);
  setInterval(fixPopups, 200);
})();