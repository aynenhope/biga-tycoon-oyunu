document.addEventListener("DOMContentLoaded",()=>{
  const map={
    "çay":"https://flaticon.com",
    "fırın":"https://flaticon.com",
    "market":"https://flaticon.com",
    "kafe":"https://flaticon.com",
    "restoran":"https://flaticon.com",
    "otel":"https://flaticon.com",
    "fabrika":"https://flaticon.com",
    "banka":"https://flaticon.com",
    "holding":"https://flaticon.com",
    "yat":"https://flaticon.com",
    "araba":"https://flaticon.com",
    "altın":"https://flaticon.com",
    "elmas":"https://flaticon.com"
  };
  const upgradeIcons=()=>{
    document.querySelectorAll(".card,.upgrade-card,.shop-item,[class*='card'],[class*='item']").forEach(el=>{
      if(el.dataset.proIcon) return;
      const txt=el.innerText.toLowerCase();
      for(const [k,url] of Object.entries(map)){
        if(txt.includes(k)){
          el.dataset.proIcon="1";
          const img=el.querySelector("img");
          if(img){img.src=url;img.style.filter="drop-shadow(0 6px 12px rgba(250,204,21,0.45))";img.style.borderRadius="14px";}
          break;
        }
      }
    });
  };
  upgradeIcons();
  setInterval(upgradeIcons,1200);
});
