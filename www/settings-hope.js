(function(){
  function addHopeSettingsSignature(){
    const modals = document.querySelectorAll('[class*="modal"], [class*="popup"], [class*="dialog"], [id*="setting"], [class*="setting"], [id*="ayar"], [class*="ayar"], .card, section, div');
    modals.forEach(box => {
      if(box.closest('#hope-splash') || box.querySelector('.hope-studio-footer')) return;
      const txt = (box.innerText || '').toLowerCase();
      const isSettingsPanel = (txt.includes('ayarlar') || txt.includes('ses efektleri')) && (txt.includes('müzik') || txt.includes('sıfırla') || txt.includes('kaydet') || txt.includes('kapat') || txt.includes('bildirim'));
      if(isSettingsPanel && box.offsetHeight > 140 && box.offsetHeight < 850 && box.children.length >= 2 && box.children.length <= 16){
        const div = document.createElement('div');
        div.className = 'hope-studio-footer';
        div.style.cssText = 'margin-top:16px;padding:12px;border-radius:14px;background:rgba(2,6,23,0.85);border:1px solid rgba(250,204,21,0.4);text-align:center;';
        div.innerHTML = '<div style="font-size:11px;color:#94a3b8;letter-spacing:1px;text-transform:uppercase;">Geliştirici Stüdyo</div><div style="font-size:15px;font-weight:900;color:#fde047;letter-spacing:1.5px;margin-top:2px;">👑 HOPE Games</div>';
        box.appendChild(div);
      }
    });
  }
  document.addEventListener('DOMContentLoaded', addHopeSettingsSignature);
  document.addEventListener('click', () => { addHopeSettingsSignature(); setTimeout(addHopeSettingsSignature, 80); }, true);
  setInterval(addHopeSettingsSignature, 400);
})();