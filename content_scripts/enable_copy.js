/* CopyX - Content Script */

(function(){
  'use strict';
  try {
    if (window.__copyEnabled) {
      const m = document.createElement('div');
      m.textContent = 'Copy is already enabled';
      m.style.cssText = 'position:fixed;top:12px;right:12px;z-index:2147483647;background:#333;color:#fff;padding:8px 12px;border-radius:6px;font-family:Arial,sans-serif;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
      document.documentElement.appendChild(m);
      setTimeout(()=>m.remove(),2000);
      return;
    }
    window.__copyEnabled = true;

    function applyFixes(){
      try {
        if (!document.getElementById('__enable_copy_style')) {
          const style = document.createElement('style');
          style.id = '__enable_copy_style';
          style.textContent = '* { user-select: text !important; -webkit-user-select: text !important; -moz-user-select: text !important; -ms-user-select: text !important; }';
          document.documentElement.appendChild(style);
        }
      } catch(e){}

      try {
        const captHandlers = ['copy','cut','paste','selectstart','contextmenu','mousedown','mouseup','keydown'];
        captHandlers.forEach(ev => {
          const marker = '__savex_'+ev;
          if (document[marker]) return;
          const fn = function(e){
            try { e.stopImmediatePropagation(); } catch(err){}
          };
          document.addEventListener(ev, fn, true);
          document[marker] = fn;
        });
      } catch(e){}

      try {
        const attrs = ['oncopy','oncut','onpaste','onselectstart','oncontextmenu','onmousedown','onmouseup','onkeydown'];
        const all = document.querySelectorAll('*');
        for (let i=0;i<all.length;i++){
          const el = all[i];
          for (let j=0;j<attrs.length;j++){
            try { if (el.hasAttribute && el.hasAttribute(attrs[j])) el.removeAttribute(attrs[j]); } catch(e){}
          }
        }
      } catch(e){}

      try {
        const els = Array.from(document.querySelectorAll('body *')).slice(0,200);
        els.forEach(el=>{
          try{
            const s = window.getComputedStyle(el);
            if ((s.position === 'fixed' || s.position === 'sticky' || (s.zIndex && parseInt(s.zIndex))>1000) && s.pointerEvents !== 'none'){
              const rect = el.getBoundingClientRect();
              if (rect.width > window.innerWidth*0.5 && rect.height > window.innerHeight*0.5) {
                el.style.pointerEvents = 'auto';
                el.style.userSelect = 'text';
              }
            }
          }catch(e){}
        });
      } catch(e){}
    }

    applyFixes();

    try {
      const mo = new MutationObserver(() => applyFixes());
      mo.observe(document.documentElement || document, { childList: true, subtree: true, attributes: true });
    } catch(e){}

    try {
      const iframes = document.querySelectorAll('iframe');
      for (let i=0;i<iframes.length;i++){
        const f = iframes[i];
        try {
          const doc = f.contentDocument;
          if (doc) {
            const injs = doc.createElement('script');
            injs.textContent = '(' + function(){
              try{
                if (window.__copyEnabled) return;
                window.__copyEnabled = true;
                const style = document.createElement('style');
                style.textContent = '* { user-select: text !important; -webkit-user-select: text !important; }';
                document.documentElement.appendChild(style);
                ['copy','selectstart','mousedown','mouseup'].forEach(ev=>document.addEventListener(ev,e=>{ try{ e.stopImmediatePropagation(); }catch{} }, true));
              }catch(e){}
            } + ')();';
            doc.documentElement.appendChild(injs);
            injs.remove();
          }
        } catch(e) {}
      }
    } catch(e){}

    try {
      const notice = document.createElement('div');
      notice.textContent = 'Copy enabled';
      notice.style.cssText = 'position:fixed;top:12px;right:12px;z-index:2147483647;background:rgba(0,0,0,0.8);color:#fff;padding:8px 12px;border-radius:6px;font-family:Arial,sans-serif;font-size:13px;box-shadow:0 2px 8px rgba(0,0,0,.3)';
      document.documentElement.appendChild(notice);
      setTimeout(()=>notice.remove(),2500);
    } catch(e){}

  } catch(err) {}
})();
