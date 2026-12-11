(function(){
  function makeCoinCircle(){
    const candidates = Array.from(document.querySelectorAll('button, div, a, span')).filter(el => {
      if(el.closest('nav, .nav, .tabs, [class*="tab"], [class*="nav"]')) return false;
      const t = (el.innerText || '').toLowerCase();
      const idc = ((el.id || '') + ' ' + (typeof el.className === 'string' ? el.className : '')).toLowerCase();
      const rect = el.getBoundingClientRect();
      if(rect.width < 60 || rect.height < 60 || rect.width > 340) return false;
      return (t.includes('tıkla') || t.includes('kazan') || t.includes('dokun') || t.includes('tap') || t.includes('coin') || t.includes('₺') || idc.includes('click') || idc.includes('coin') || idc.includes('tap') || idc.includes('earn')) && el.children.length <= 4;
    });
    if(candidates.length > 0){
      const target = candidates[0];
      target.style.setProperty('width', '176px', 'important');
      target.style.setProperty('height', '176px', 'important');
      target.style.setProperty('min-width', '176px', 'important');
      target.style.setProperty('min-height', '176px', 'important');
      target.style.setProperty('max-width', '176px', 'important');
      target.style.setProperty('max-height', '176px', 'important');
      target.style.setProperty('border-radius', '50%', 'important');
      target.style.setProperty('margin', '14px auto', 'important');
      target.style.setProperty('display', 'flex', 'important');
      target.style.setProperty('flex-direction', 'column', 'important');
      target.style.setProperty('align-items', 'center', 'important');
      target.style.setProperty('justify-content', 'center', 'important');
      target.style.setProperty('text-align', 'center', 'important');
      target.style.setProperty('padding', '12px', 'important');
      target.style.setProperty('background', 'radial-gradient(circle at 35% 30%, #fef9c3 0%, #facc15 38%, #ca8a04 82%, #854d0e 100%)', 'important');
      target.style.setProperty('border', '6px solid #fde047', 'important');
      target.style.setProperty('box-shadow', '0 10px 0 #713f12, 0 18px 36px rgba(250,204,21,0.55), inset 0 4px 12px rgba(255,255,255,0.8)', 'important');
      target.style.setProperty('color', '#422006', 'important');
      target.style.setProperty('font-weight', '900', 'important');
    }
  }
  document.addEventListener('DOMContentLoaded', makeCoinCircle);
  setInterval(makeCoinCircle, 800);
})();