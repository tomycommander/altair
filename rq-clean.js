/* 메타데이터 지우기 — RQ_CLEAN(): 사진 고르기 → 자동으로 지우고 → 바로 저장/공유. 기기 안에서만 처리. */
(function () {
  if (window.RQ_CLEAN) return;
  function toast(msg, btn, fn) {
    var t = document.getElementById('rqClnT');
    if (!t) { t = document.createElement('div'); t.id = 'rqClnT'; t.style.cssText = 'position:fixed;left:50%;bottom:calc(24px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483647;background:#140e0d;color:#efe4d2;border:1px solid #7a1a17;border-radius:22px;padding:10px 16px;font:14px/1.4 "EB Garamond","Nanum Myeongjo",serif;box-shadow:0 6px 24px #000a;display:flex;gap:10px;align-items:center;max-width:92vw'; document.documentElement.appendChild(t); }
    t.innerHTML = '<span>✠ ' + msg + '</span>';
    if (btn) { var b = document.createElement('button'); b.textContent = btn; b.style.cssText = 'border:1px solid #b02a2a;background:#7a1a17;color:#efe4d2;border-radius:14px;padding:5px 12px;font:inherit;cursor:pointer'; b.onclick = function () { fn(); }; t.appendChild(b); }
    clearTimeout(t.tm); t.style.display = 'flex'; if (!btn) t.tm = setTimeout(function () { t.style.display = 'none'; }, 2500);
  }
  function hide() { var t = document.getElementById('rqClnT'); if (t) t.style.display = 'none'; }
  function clean(file) {
    return new Promise(function (ok, no) {
      var u = URL.createObjectURL(file), img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'); c.width = img.naturalWidth; c.height = img.naturalHeight;
        c.getContext('2d').drawImage(img, 0, 0); URL.revokeObjectURL(u);
        var png = /png$/i.test(file.type), base = (file.name || 'photo').replace(/\.[^.]+$/, '');
        c.toBlob(function (b) { b ? ok(new File([b], base + '.' + (png ? 'png' : 'jpg'), { type: png ? 'image/png' : 'image/jpeg' })) : no(); }, png ? 'image/png' : 'image/jpeg', .95);
      };
      img.onerror = function () { URL.revokeObjectURL(u); no(); };
      img.src = u;
    });
  }
  function save(files) {
    if (navigator.canShare && navigator.canShare({ files: files })) return navigator.share({ files: files }).then(hide);
    files.forEach(function (f) { var a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); a.remove(); });
    hide(); return Promise.resolve();
  }
  window.RQ_CLEAN = function () {
    var i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.multiple = true; i.style.display = 'none';
    document.body.appendChild(i);
    i.onchange = function () {
      var fs = [].slice.call(i.files); i.remove(); if (!fs.length) return;
      toast('지우는 중…');
      Promise.all(fs.map(function (f) { return clean(f).catch(function () { return null; }); })).then(function (out) {
        out = out.filter(Boolean);
        if (!out.length) return toast('사진을 열 수 없어요');
        /* 바로 저장 시도 — 막히면(아이폰) 한 번 누르는 저장 단추 */
        save(out).catch(function (e) {
          if (e && e.name === 'AbortError') return hide();
          toast(out.length + '장 지웠어요', '저장', function () { save(out).catch(hide); });
        });
      });
    };
    i.click();
  };
})();
