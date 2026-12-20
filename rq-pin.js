/* ✠ 관리자 번호(PIN)로 들어가기
   처음 한 번은 이메일·비밀번호로 들어가고, 그때 이 기기에 번호를 정해 두면
   다음부터는 번호만 눌러서 들어가요. 이메일·비밀번호는 번호로 잠가서(암호화) 이 기기에만 보관해요.
   번호를 5번 틀리면 보관한 것을 지우고 이메일로 다시 들어가야 해요. */
(function () {
'use strict';
if (window.RQ_PIN) return;
var K = 'rq-pin', TE = new TextEncoder(), TD = new TextDecoder();
function b64(u) { var s = ''; u = new Uint8Array(u); for (var i = 0; i < u.length; i++) s += String.fromCharCode(u[i]); return btoa(s); }
function ub64(s) { var b = atob(s), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
function get() { try { var d = JSON.parse(localStorage.getItem(K) || 'null'); return d && d.c ? d : null; } catch (e) { return null; } }
function put(d) { try { localStorage.setItem(K, JSON.stringify(d)); } catch (e) {} }
function key(pin, salt) {
  return crypto.subtle.importKey('raw', TE.encode(pin), 'PBKDF2', false, ['deriveKey']).then(function (b) {
    return crypto.subtle.deriveKey({ name: 'PBKDF2', salt: salt, iterations: 310000, hash: 'SHA-256' }, b, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
  });
}
var CSS = '.rqp-wrap{max-width:320px;margin:10px auto 0;text-align:center}' +
  '.rqp-t{margin:0 0 16px;font:14px "Nanum Myeongjo",serif;color:#cfc6b8;line-height:1.6}' +
  '.rqp-dots{display:flex;justify-content:center;gap:14px;height:18px;margin:0 0 22px}.rqp-dots i{width:13px;height:13px;border:1px solid #c8a15a;border-radius:50%}.rqp-dots i.on{background:#c8141e;border-color:#c8141e}' +
  '.rqp-dots.bad{animation:rqpS .35s}@keyframes rqpS{20%,60%{transform:translateX(-8px)}40%,80%{transform:translateX(8px)}}' +
  '.rqp-g{display:grid;grid-template-columns:repeat(3,72px);gap:14px 22px;justify-content:center}' +
  '.rqp-g button{width:72px;height:72px;border:1px solid rgba(236,228,214,.28);border-radius:50%;background:rgba(11,9,8,.6);color:#ece4d6;font:26px "Cormorant Garamond",Georgia,serif;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}' +
  '.rqp-g button:active{background:#2a0609;border-color:#8a1520}.rqp-g .s{border:0;background:none;font:14px "Nanum Myeongjo",serif}' +
  '.rqp-m{min-height:20px;margin:14px 0 0;font:13px "Nanum Myeongjo",serif;color:#d0534a}' +
  '.rqp-l{display:inline-block;margin-top:16px;padding:8px;border:0;background:none;color:#8a7f78;font:13px "Nanum Myeongjo",serif;text-decoration:underline;cursor:pointer}';

window.RQ_PIN = {
  has: function () { return !!get(); },
  len: function () { var d = get(); return d ? d.n : 0; },
  clear: function () { try { localStorage.removeItem(K); } catch (e) {} },
  save: function (pin, email, pw) {
    var salt = crypto.getRandomValues(new Uint8Array(16)), iv = crypto.getRandomValues(new Uint8Array(12));
    return key(pin, salt).then(function (k) { return crypto.subtle.encrypt({ name: 'AES-GCM', iv: iv }, k, TE.encode(JSON.stringify({ e: email, p: pw }))); })
      .then(function (ct) { put({ v: 1, n: pin.length, s: b64(salt), i: b64(iv), c: b64(ct), f: 0 }); });
  },
  /* 맞으면 {e, p}, 틀리면 Error('wrong' | 'wiped') */
  open: function (pin) {
    var d = get(); if (!d) return Promise.reject(new Error('wiped'));
    return key(pin, ub64(d.s)).then(function (k) { return crypto.subtle.decrypt({ name: 'AES-GCM', iv: ub64(d.i) }, k, ub64(d.c)); })
      .then(function (pt) { d.f = 0; put(d); return JSON.parse(TD.decode(pt)); },
        function () { d.f = (d.f || 0) + 1; if (d.f >= 5) { window.RQ_PIN.clear(); throw new Error('wiped'); } put(d); var e = new Error('wrong'); e.left = 5 - d.f; throw e; });
  },
  /* 번호판: host 안에 그려요. n = 정해진 자릿수(0이면 4~6자리 + 확인), done(pin) */
  pad: function (host, title, n, done, link) {
    if (!document.getElementById('rqp-css')) { var st = document.createElement('style'); st.id = 'rqp-css'; st.textContent = CSS; document.head.appendChild(st); }
    var pin = '', busy = false;
    host.innerHTML = '<div class="rqp-wrap"><p class="rqp-t"></p><div class="rqp-dots"></div><div class="rqp-g">' +
      [1, 2, 3, 4, 5, 6, 7, 8, 9].map(function (x) { return '<button type="button" data-k="' + x + '">' + x + '</button>'; }).join('') +
      '<button type="button" class="s" data-k="ok">' + (n ? '' : '확인') + '</button><button type="button" data-k="0">0</button><button type="button" class="s" data-k="del">지우기</button></div>' +
      '<div class="rqp-m"></div>' + (link ? '<button type="button" class="rqp-l">' + link[0] + '</button>' : '') + '</div>';
    var T = host.querySelector('.rqp-t'), Dt = host.querySelector('.rqp-dots'), M = host.querySelector('.rqp-m');
    T.textContent = title;
    function draw() { var k = n || Math.max(4, pin.length); Dt.innerHTML = ''; for (var i = 0; i < k; i++) Dt.insertAdjacentHTML('beforeend', '<i class="' + (i < pin.length ? 'on' : '') + '"></i>'); }
    var api = {
      msg: function (t) { M.textContent = t || ''; },
      bad: function (t) { M.textContent = t || ''; pin = ''; draw(); Dt.classList.remove('bad'); void Dt.offsetWidth; Dt.classList.add('bad'); busy = false; },
      title: function (t) { T.textContent = t; pin = ''; draw(); busy = false; },
      wait: function (b) { busy = b; }
    };
    function submit() { if (busy) return; if (!n && pin.length < 4) return api.msg('번호는 4~6자리예요'); busy = true; done(pin, api); }
    host.querySelector('.rqp-g').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b || busy) return; var k = b.dataset.k;
      if (k === 'del') pin = pin.slice(0, -1);
      else if (k === 'ok') { submit(); return; }
      else if (pin.length < (n || 6)) pin += k;
      api.msg(''); draw();
      if (n && pin.length === n) setTimeout(submit, 120);
    });
    if (link) host.querySelector('.rqp-l').onclick = link[1];
    /* 컴퓨터 자판 숫자도 받아요 */
    function kd(e) { if (!host.isConnected) { document.removeEventListener('keydown', kd); return; } if (/^[0-9]$/.test(e.key)) { var b = host.querySelector('[data-k="' + e.key + '"]'); b && b.click(); } else if (e.key === 'Backspace') host.querySelector('[data-k=del]').click(); else if (e.key === 'Enter' && !n) submit(); }
    document.addEventListener('keydown', kd);
    draw();
    return api;
  }
};
})();
