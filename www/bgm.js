(function(){
  let bgmOn = (localStorage.getItem('hope_bgm_on') ?? '1') === '1';
  let sfxOn = (localStorage.getItem('hope_sfx_on') ?? '1') === '1';
  let bgmVol = parseFloat(localStorage.getItem('hope_bgm_vol') ?? '0.35');
  let sfxVol = parseFloat(localStorage.getItem('hope_sfx_vol') ?? '0.70');

  let wCtx = null, gainNode = null, srcNode = null, audioBuf = null, isBufLoading = false;

  async function loadAndStartBuffer(){
    if(isBufLoading || srcNode) return;
    isBufLoading = true;
    try{
      if(!wCtx) wCtx = new (window.AudioContext || window.webkitAudioContext)();
      if(wCtx.state === 'suspended') await wCtx.resume();
      if(!audioBuf){
        let resp = await fetch('sounds/lofi.mp3').catch(()=>null);
        if(!resp || !resp.ok) resp = await fetch('lofi.mp3');
        const arr = await resp.arrayBuffer();
        audioBuf = await wCtx.decodeAudioData(arr);
      }
      if(!bgmOn || bgmVol <= 0 || document.getElementById('hope-splash')){ isBufLoading = false; return; }
      const filter = wCtx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 3200;

      gainNode = wCtx.createGain();
      gainNode.gain.value = Math.max(0.0001, Math.min(0.06, bgmVol * 0.06));

      srcNode = wCtx.createBufferSource();
      srcNode.buffer = audioBuf;
      srcNode.loop = true;
      srcNode.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(wCtx.destination);
      srcNode.start(0);
    }catch(e){}
    isBufLoading = false;
  }

  function stopBuffer(){
    if(srcNode){ try{ srcNode.stop(); srcNode.disconnect(); }catch(e){} srcNode = null; }
  }

  function applyAudio(){
    localStorage.setItem('hope_bgm_on', bgmOn ? '1' : '0');
    localStorage.setItem('hope_sfx_on', sfxOn ? '1' : '0');
    localStorage.setItem('hope_bgm_vol', String(bgmVol));
    localStorage.setItem('hope_sfx_vol', String(sfxVol));
    window.snd = sfxOn && sfxVol > 0;
    window.masterVol = window.snd ? (sfxVol * 0.22) : 0;

    if(bgmOn && bgmVol > 0 && !document.getElementById('hope-splash')){
      if(gainNode && wCtx){
        if(wCtx.state === 'suspended') wCtx.resume().catch(()=>{});
        gainNode.gain.setTargetAtTime(Math.max(0.0001, Math.min(0.06, bgmVol * 0.06)), wCtx.currentTime, 0.05);
      }
      if(!srcNode) loadAndStartBuffer();
    } else {
      stopBuffer();
    }
  }

  const spCheck = setInterval(function(){
    if(!document.getElementById('hope-splash')){ clearInterval(spCheck); applyAudio(); }
  }, 150);

  ['pointerdown','touchstart','click'].forEach(ev => {
    document.addEventListener(ev, function(){
      if(wCtx && wCtx.state === 'suspended') wCtx.resume().catch(()=>{});
      if(bgmOn && bgmVol > 0 && !srcNode && !document.getElementById('hope-splash')) loadAndStartBuffer();
    }, { passive: true });
  });

  document.addEventListener('visibilitychange', function(){
    if(document.hidden){ if(wCtx) wCtx.suspend().catch(()=>{}); }
    else if(bgmOn && bgmVol > 0){ if(wCtx) wCtx.resume().catch(()=>{}); }
  });

  window.connectGoogleAccount = async function(onSuccess){
    try{
      const P = window.Capacitor && window.Capacitor.Plugins;
      if(P && P.FirebaseAuthentication && P.FirebaseAuthentication.signInWithGoogle){
        const r = await P.FirebaseAuthentication.signInWithGoogle();
        const em = r?.user?.email;
        if(em){ localStorage.setItem('hope_user_name', em); if(onSuccess) onSuccess(em); return true; }
      }
      if(P && P.GoogleAuth && P.GoogleAuth.signIn){
        const r = await P.GoogleAuth.signIn();
        const em = r?.email;
        if(em){ localStorage.setItem('hope_user_name', em); if(onSuccess) onSuccess(em); return true; }
      }
    }catch(e){}
    window.open('https://google.com', '_blank');
    return false;
  };

  window.connectAppleAccount = async function(onSuccess){
    try{
      const P = window.Capacitor && window.Capacitor.Plugins;
      if(P && P.SignInWithApple && P.SignInWithApple.authorize){
        const r = await P.SignInWithApple.authorize({ clientId:'com.aynenhope.bigatycoon', redirectURI:'https://bigatycoon.app', scopes:'email name' });
        const em = r?.response?.email;
        if(em){ localStorage.setItem('hope_user_name', em); if(onSuccess) onSuccess(em); return true; }
      }
    }catch(e){}
    window.open('https://apple.com', '_blank');
    return false;
  };

  window.openSettingsPage = function(){
    let page = document.getElementById('hope-settings-page');
    if(!page){
      page = document.createElement('div');
      page.id = 'hope-settings-page';
      page.style.cssText = 'position:fixed;inset:0;z-index:99995;background:radial-gradient(circle at 50% 0%,#064e3b 0%,#0f172a 55%,#020617 100%);color:#f8fafc;display:flex;flex-direction:column;padding:16px;overflow-y:auto;';
      document.body.appendChild(page);
    }
    const curUser = localStorage.getItem('hope_user_name') || 'Misafir Oyuncu';
    page.innerHTML = '<div style="display:flex;align-items:center;justify-content:space-between;padding-bottom:12px;border-bottom:1px solid rgba(250,204,21,0.35);margin-bottom:14px;"><button id="hopeSettingsBack" type="button" style="padding:9px 16px;border-radius:12px;background:linear-gradient(145deg,#fef08a,#eab308);color:#0f172a;font-size:14px;border:none;">← Geri</button><div style="font-size:18px;color:#fde047;">⚙️ AYARLAR</div><div style="width:72px;"></div></div>' +
      '<div style="background:rgba(15,23,42,0.92);border:1.5px solid rgba(250,204,21,0.4);border-radius:18px;padding:14px;margin-bottom:12px;"><div style="font-size:13px;color:#fde047;margin-bottom:10px;">🎧 SES & MÜZİK</div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;"><span>🎵 Müzik</span><button id="hopeBgmToggle" type="button" style="padding:6px 14px;border-radius:10px;border:none;background:'+(bgmOn?'#10b981':'#475569')+';color:#fff;">'+(bgmOn?'Açık':'Kapalı')+'</button></div>' +
      '<input id="hopeBgmRange" type="range" min="0" max="100" value="'+Math.round(bgmVol*100)+'" style="width:100%;margin-bottom:12px;">' +
      '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;"><span>🔊 Efektler (SFX)</span><button id="hopeSfxToggle" type="button" style="padding:6px 14px;border-radius:10px;border:none;background:'+(sfxOn?'#eab308':'#475569')+';color:#0f172a;">'+(sfxOn?'Açık':'Kapalı')+'</button></div>' +
      '<input id="hopeSfxRange" type="range" min="0" max="100" value="'+Math.round(sfxVol*100)+'" style="width:100%;"></div>' +
      '<div style="background:rgba(15,23,42,0.92);border:1.5px solid rgba(250,204,21,0.4);border-radius:18px;padding:14px;margin-bottom:12px;"><div style="font-size:13px;color:#fde047;margin-bottom:6px;">👤 HESAP ('+curUser+')</div>' +
      '<button id="hopeSetG" type="button" style="width:100%;padding:11px;border-radius:12px;background:#fff;color:#0f172a;border:none;margin-bottom:8px;">Google Hesabını Bağla</button>' +
      '<button id="hopeSetA" type="button" style="width:100%;padding:11px;border-radius:12px;background:#000;color:#fff;border:1px solid #475569;">Apple ID Hesabını Bağla</button></div>' +
      '<button id="hopeLogoutBtn" type="button" style="width:100%;padding:10px;border-radius:12px;background:rgba(239,68,68,0.2);border:1px solid #ef4444;color:#fca5a5;">🚪 Çıkış Yap / Hesap Değiştir</button>' +
      '<div style="margin-top:auto;padding:10px;text-align:center;color:#fde047;">👑 HOPE Games</div>';
    page.style.display = 'flex';
    page.querySelector('#hopeSettingsBack').onclick = function(){ page.style.display = 'none'; };
    page.querySelector('#hopeBgmToggle').onclick = function(){ bgmOn = !bgmOn; applyAudio(); openSettingsPage(); };
    page.querySelector('#hopeSfxToggle').onclick = function(){ sfxOn = !sfxOn; applyAudio(); openSettingsPage(); };
    page.querySelector('#hopeBgmRange').oninput = function(e){ bgmVol = Number(e.target.value)/100; if(bgmVol>0) bgmOn=true; applyAudio(); };
    page.querySelector('#hopeSfxRange').oninput = function(e){ sfxVol = Number(e.target.value)/100; if(sfxVol>0) sfxOn=true; applyAudio(); };
    page.querySelector('#hopeSetG').onclick = function(){ connectGoogleAccount(function(){ openSettingsPage(); }); };
    page.querySelector('#hopeSetA').onclick = function(){ connectAppleAccount(function(){ openSettingsPage(); }); };
    page.querySelector('#hopeLogoutBtn').onclick = function(){ localStorage.removeItem('hope_user_name'); sessionStorage.removeItem('hope_guest_session'); page.style.display='none'; if(typeof openAuthScreen==='function') openAuthScreen(); };
  };
})();