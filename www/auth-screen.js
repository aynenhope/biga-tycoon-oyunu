(function(){
  function closeAuth(){
    const el = document.getElementById('hope-auth-screen');
    if(el) el.remove();
    const oldM = document.getElementById('mStart');
    if(oldM) oldM.style.display = 'none';
  }

  window.openAuthScreen = function(){
    let scr = document.getElementById('hope-auth-screen');
    if(!scr){
      scr = document.createElement('div');
      scr.id = 'hope-auth-screen';
      scr.style.cssText = 'position:fixed;inset:0;z-index:99990;background:radial-gradient(circle at 50% 15%,rgba(6,78,59,0.96) 0%,rgba(15,23,42,0.99) 55%,#020617 100%);display:flex;align-items:center;justify-content:center;padding:20px;color:#f8fafc;';
      document.body.appendChild(scr);
    }
    const gSvg = '<svg width="18" height="18" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
    const aSvg = '<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.67-.81 1.12-1.94 1-3.07-.96.04-2.13.64-2.82 1.45-.61.7-1.15 1.85-1.01 2.96 1.07.08 2.16-.53 2.83-1.34z"/></svg>';

    scr.innerHTML = '<div style="width:100%;max-width:390px;background:rgba(15,23,42,0.95);border:2px solid rgba(250,204,21,0.55);border-radius:24px;padding:22px 20px;box-shadow:0 24px 60px rgba(0,0,0,0.92);text-align:center;">' +
      '<div style="display:inline-block;padding:4px 12px;border-radius:999px;background:rgba(250,204,21,0.15);border:1px solid rgba(250,204,21,0.4);color:#fde047;font-size:11px;margin-bottom:8px;">👑 HOPE GAMES</div>' +
      '<h1 style="margin:0;font-size:28px;color:#fde047;letter-spacing:1px;">BIGA TYCOON</h1>' +
      '<p style="margin:6px 0 16px;font-size:12px;color:#cbd5e1;">Devam etmek için giriş yapın veya misafir olarak başlayın</p>' +
      '<button id="authBtnG" type="button" style="width:100%;padding:13px;border-radius:14px;background:#fff;color:#0f172a;border:none;display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px;font-size:14px;">'+gSvg+' Google ile Giriş Yap</button>' +
      '<button id="authBtnA" type="button" style="width:100%;padding:13px;border-radius:14px;background:#000;color:#fff;border:1.5px solid #475569;display:flex;align-items:center;justify-content:center;gap:10px;margin-bottom:10px;font-size:14px;">'+aSvg+' Apple ID ile Giriş Yap</button>' +
      '<button id="authBtnETog" type="button" style="width:100%;padding:13px;border-radius:14px;background:linear-gradient(145deg,#fef08a,#eab308);color:#0f172a;border:none;margin-bottom:10px;font-size:14px;">✉️ Kullanıcı Adı / E-posta ile Giriş</button>' +
      '<div id="authEBox" style="display:none;background:rgba(2,6,23,0.88);border:1px solid rgba(250,204,21,0.35);border-radius:14px;padding:12px;margin-bottom:10px;">' +
      '<input id="authUserIn" type="text" placeholder="Kullanıcı adı veya E-posta..." style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;margin-bottom:8px;">' +
      '<input id="authPassIn" type="password" placeholder="Şifren (en az 4 karakter)..." style="width:100%;box-sizing:border-box;padding:10px;border-radius:10px;border:1px solid #475569;background:#0f172a;color:#fff;margin-bottom:8px;">' +
      '<button id="authESub" type="button" style="width:100%;padding:10px;border-radius:10px;background:#10b981;color:#fff;border:none;">Giriş Yap & Oyna ▶</button></div>' +
      '<div id="authStatusMsg" style="font-size:11px;color:#fbbf24;min-height:16px;margin-bottom:8px;"></div>' +
      '<button id="authBtnGuest" type="button" style="width:100%;padding:11px;border-radius:12px;background:rgba(30,41,59,0.85);color:#cbd5e1;border:1px solid rgba(148,163,184,0.35);font-size:13px;">👤 Misafir Olarak Devam Et</button></div>';

    const stMsg = scr.querySelector('#authStatusMsg');

    scr.querySelector('#authBtnG').onclick = async function(){
      stMsg.style.color = '#fbbf24';
      stMsg.textContent = '⏳ Google hesabı doğrulaması bekleniyor...';
      if(typeof connectGoogleAccount === 'function'){
        const ok = await connectGoogleAccount(function(){ closeAuth(); });
        if(!ok){
          stMsg.style.color = '#f87171';
          stMsg.textContent = 'Google hesabı doğrulanmadı. Lütfen girişi tamamlayın veya Misafir olarak devam edin.';
        }
      }
    };

    scr.querySelector('#authBtnA').onclick = async function(){
      stMsg.style.color = '#fbbf24';
      stMsg.textContent = '⏳ Apple ID doğrulaması bekleniyor...';
      if(typeof connectAppleAccount === 'function'){
        const ok = await connectAppleAccount(function(){ closeAuth(); });
        if(!ok){
          stMsg.style.color = '#f87171';
          stMsg.textContent = 'Apple ID doğrulanmadı. Lütfen girişi tamamlayın veya Misafir olarak devam edin.';
        }
      }
    };

    scr.querySelector('#authBtnETog').onclick = function(){
      const b = scr.querySelector('#authEBox');
      b.style.display = b.style.display === 'none' ? 'block' : 'none';
      stMsg.textContent = '';
    };

    scr.querySelector('#authESub').onclick = function(){
      const u = (scr.querySelector('#authUserIn').value || '').trim();
      const p = (scr.querySelector('#authPassIn').value || '').trim();
      const ul = u.toLowerCase();
      const isAdm = (ul === 'aynenhope' || ul === 'aynenhope@bigatycoon.com') && p === 'umutTUFAN1';
      if(isAdm){
        localStorage.setItem('hope_user_name', 'aynenhope');
        localStorage.setItem('hope_is_admin', '1');
        if(typeof window.setAdminState === 'function') window.setAdminState(true);
        const ab = document.getElementById('admBar'); if(ab) ab.style.display = 'flex';
        closeAuth();
        return;
      }
      if(u.length < 3 || p.length < 4){
        stMsg.style.color = '#f87171';
        stMsg.textContent = 'En az 3 karakter kullanıcı adı ve 4 karakter şifre girin!';
        return;
      }
      const users = JSON.parse(localStorage.getItem('hope_email_users') || '{}');
      if(users[u] && users[u] !== p){
        stMsg.style.color = '#f87171';
        stMsg.textContent = 'Bu kullanıcı adı/e-posta için şifre hatalı!';
        return;
      }
      users[u] = p;
      localStorage.setItem('hope_email_users', JSON.stringify(users));
      localStorage.setItem('hope_user_name', u);
      localStorage.removeItem('hope_is_admin');
      if(typeof window.setAdminState === 'function') window.setAdminState(false);
      closeAuth();
    };

    scr.querySelector('#authBtnGuest').onclick = function(){
      localStorage.setItem('hope_user_name', 'Misafir Oyuncu');
      sessionStorage.setItem('hope_guest_session', '1');
      closeAuth();
    };
  };

  function bootAuth(){
    if(document.getElementById('hope-splash')){
      setTimeout(bootAuth, 150);
      return;
    }
    window.openAuthScreen();
    const u = localStorage.getItem('hope_user_name');
    const scr = document.getElementById('hope-auth-screen');
    if(scr && u && u !== 'Misafir Oyuncu'){
      const card = scr.firstElementChild;
      const quick = document.createElement('button');
      quick.type = 'button';
      quick.style.cssText = 'width:100%;padding:12px;border-radius:14px;background:linear-gradient(145deg,#34d399,#059669);color:#fff;border:none;margin-bottom:10px;font-size:14px;';
      quick.textContent = '⚡ ' + u + ' ile Devam Et ▶';
      quick.onclick = function(){ closeAuth(); };
      card.insertBefore(quick, card.querySelector('#authBtnG'));
    }
  }
  if(document.readyState === 'loading'){
    document.addEventListener('DOMContentLoaded', bootAuth);
  } else {
    bootAuth();
  }
})();