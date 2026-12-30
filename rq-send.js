/* ❞ 홈 → 발췌 사이트(viper.html). rq-recv.js 의 반대 방향이에요.
   ① 글쓰기 도구 [❞ 발췌로]: 쓰던 글을 그대로 들고 발췌로 (저장·올리기는 안 해요)
   ② altairwith.me/category#rqpick: 발췌에서 [이 홈의 글 불러오기]를 누르면 와요. 관리자만, 글을 고르면 들고 돌아가요
   보내는 모양: viper.html#rqin=<1=접음|0=그대로><base64url JSON {t,h,r,l}>
   h 는 줄마다 <div>, <hr>, <pre>(AA), <img src data-w data-al>, 줄 안은 b i u s sup sub span[style] · span[data-cz] · sup[data-fn] 만 */
(function () {
'use strict';
if (window.RQ_SEND) return;
var EX = 'https://tomycommander.github.io/viper.html', ROOM = 0, FK = 'rq-pick', MAX = 60000, WIN = 'rqexc';
var C = window.RQH_CFG || {}, SK = 'rqh-sess-' + String(C.url || '').replace(/\/+$/, ''), box = null, hooked = false;
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

/* ---------- 홈 글 → 발췌가 아는 모양 ---------- */
var INL = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', S: 's', STRIKE: 's', DEL: 's', SUP: 'sup', SUB: 'sub' };
var BLK = /^(DIV|P|LI|UL|OL|BLOCKQUOTE|H[1-6]|SECTION|ARTICLE|FIGURE|FIGCAPTION|TABLE|TBODY|THEAD|TR|TD|TH|HR|PRE)$/;
var KEEP = ['color', 'background-color', 'font-size', 'font-weight', 'font-style', 'text-decoration-line', 'font-family'];
var PLAIN = /^(#000|#000000|black|rgb\(0, 0, 0\)|#fff|#ffffff|white|rgb\(255, 255, 255\)|transparent|inherit|initial)$/i;   /* 바탕색과 겹쳐 안 보일 수 있는 색은 안 옮겨요 */
function convert(html) {
  var src = new DOMParser().parseFromString('<body>' + String(html || ''), 'text/html').body, out = document.createElement('div'), p = null, lost = {};
  function miss(k) { lost[k] = (lost[k] || 0) + 1; }
  function line(al) { p = document.createElement('div'); if (al) p.style.textAlign = al; out.appendChild(p); return p; }
  function img(c) {
    if (c.classList.contains('rq-thumb')) return; var u = c.getAttribute('src') || ''; if (!/^https:\/\//.test(u)) { miss('사진'); return; }
    var i = document.createElement('img'), f = c.closest('figure'); i.setAttribute('src', u);
    if (f && f.classList.contains('lh-sz')) { i.setAttribute('data-w', parseInt(f.style.getPropertyValue('--pw'), 10) || 50); if (/\blh-([lr])\b/.test(f.className)) i.setAttribute('data-al', RegExp.$1); }
    p = null; out.appendChild(i);
  }
  function walk(n, to, al) {
    [].forEach.call(n.childNodes, function (c) {
      if (c.nodeType === 3) { if (!to && !p) { if (!c.data.trim()) return; line(al); } (to || p).appendChild(document.createTextNode(c.data.replace(/\u200b/g, ''))); return; }
      if (c.nodeType !== 1) return; var k = c.classList, T = c.tagName;
      if (c.hasAttribute('data-rq-noskin') || /^(SCRIPT|STYLE|TEMPLATE|BUTTON|LINK|META)$/i.test(T)) return;
      if (T === 'IMG') { img(c); if (to) p = null; return; }
      if (k.contains('rq-song')) { miss('노래'); return; } if (k.contains('rq-yt') || /^(VIDEO|IFRAME|OBJECT|EMBED|AUDIO|SVG|CANVAS)$/i.test(T)) { miss(/^(SVG|CANVAS|OBJECT|EMBED)$/i.test(T) ? 'HTML 칸' : '영상'); return; }
      if (k.contains('rq-html')) { var pr = !k.contains('rq-page') && c.children.length === 1 && c.firstElementChild.tagName === 'PRE' ? c.firstElementChild : null; if (pr) { p = null; var q = document.createElement('pre'); q.textContent = pr.textContent; out.appendChild(q); } else miss('HTML 칸'); return; }
      if (T === 'BR') { (to || p || line(al)).appendChild(document.createElement('br')); return; }
      if (T === 'HR') { p = null; out.appendChild(document.createElement('hr')); return; }
      if (T === 'PRE') { p = null; var q2 = document.createElement('pre'); q2.textContent = c.textContent; out.appendChild(q2); return; }
      if (BLK.test(T) || k.contains('btn-toggle-moreless')) { p = null; var a = c.style.textAlign; a = /^(left|right|center|justify)$/.test(a) ? a : al; walk(c, null, a); if (!p && !c.querySelector('div,p,li,pre,hr,img,video,iframe,figure') && !c.children.length) line(a); p = null; return; }
      var fn = c.getAttribute('data-fn'), cz = c.getAttribute('data-cz') || (k.contains('rq-spo') ? 'spoiler' : '');
      if (c.querySelector('img,p,div,hr') && !cz) { walk(c, to, al); return; }   /* 글줄 안에 사진·문단이 든 묶음은 풀어요 */
      var host = to || p || line(al); if (fn != null) { var f = document.createElement('sup'); f.setAttribute('data-fn', fn); f.textContent = '†'; host.appendChild(f); return; }
      var e = document.createElement(INL[T] || 'span'); if (cz) e.setAttribute('data-cz', cz);
      KEEP.forEach(function (s) { var v = c.style.getPropertyValue(s); if (v && !(/color/.test(s) && PLAIN.test(v))) e.style.setProperty(s, v); }); if (T === 'FONT' && c.color && !PLAIN.test(c.color)) e.style.color = c.color;
      walk(c, e, al); if (e.tagName === 'SPAN' && !cz && !e.getAttribute('style')) while (e.firstChild) host.appendChild(e.firstChild); else host.appendChild(e);
    });
  }
  walk(src, null, '');
  [].forEach.call(out.querySelectorAll(':scope > div'), function (x) { if (!x.childNodes.length) x.innerHTML = '<br>'; });
  function blank(x) { return x && x.tagName === 'DIV' && !x.textContent.trim(); }
  while (blank(out.firstChild)) out.firstChild.remove(); while (blank(out.lastChild)) out.lastChild.remove();
  return { h: out.innerHTML, l: Object.keys(lost).map(function (k) { return k + ' ' + lost[k] + '개'; }) };
}
function b64(u) { var s = ''; for (var i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
function link(t, html) {
  var g = convert(html); if (!g.h) return Promise.reject(new Error('보낼 글이 없어요'));
  var raw = new TextEncoder().encode(JSON.stringify({ t: t || '', h: g.h, r: ROOM, l: g.l })), z = '0';
  return Promise.resolve().then(function () { return new Response(new Blob([raw]).stream().pipeThrough(new CompressionStream('deflate-raw'))).arrayBuffer(); }).then(function (b) { z = '1'; return new Uint8Array(b); }, function () { return raw; })
    .then(function (u) { var l = EX + '#rqin=' + z + b64(u); if (l.length > MAX) throw new Error('글이 너무 길어서 한 번에 못 보내요. 나눠서 보내 주세요'); return { url: l, l: g.l }; });
}

/* ---------- ① 글쓰기 도구 ---------- */
function start(o, ed, msg) {
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c="exc"]'); if (!b) return; e.preventDefault(); e.stopImmediatePropagation();
    var s = o.querySelector('.rqa-src'); if (s && s.style.display !== 'none' && window.RQ_PAGE) RQ_PAGE.put(ed, s.value);
    var d = document.createElement('div'); d.innerHTML = ed.innerHTML; if (window.RQ_IMG) RQ_IMG.strip(d);
    /* 아이폰은 누른 바로 그때 연 창만 허락해서, 먼저 열고 주소는 나중에 넣어요 */
    var w = window.open('', WIN); msg.style.color = '#8a7f78'; msg.textContent = '발췌로 보내는 중…';
    link(o.querySelector('.t').value.trim(), d.innerHTML).then(function (r) { if (w) w.location.href = r.url; else location.href = r.url; msg.textContent = '발췌 사이트에 새 글로 열었어요. 여기 글은 아직 저장 전이에요' + (r.l.length ? ' (빠진 것: ' + r.l.join(', ') + ')' : ''); },
      function (x) { try { if (w && w.location.href === 'about:blank') w.close(); } catch (y) {} msg.style.color = ''; msg.textContent = x.message; });
  }, true);
}

/* ---------- ② 발췌에서 불러오러 왔을 때: 글 고르기 ---------- */
function want() { try { return sessionStorage.getItem(FK) === '1'; } catch (e) { return false; } }
function done() { try { sessionStorage.removeItem(FK); } catch (e) {} }
function admin() { try { return !!localStorage.getItem(SK); } catch (e) { return false; } }
function rpc(fn, body) {
  return window.RQH_TOKEN().then(function (t) { return fetch(String(C.url).replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: C.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }); })
    .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.message || r.status); return j; }); });
}
function show() {
  if (box || !want()) return; box = document.createElement('div'); box.className = 'rqa-ov'; box.id = 'rqPick';
  box.innerHTML = '<button class="rqa-x" type="button" aria-label="닫기">✕</button><div class="rqa-box"><div class="rqa-k">SCRIPTORIUM</div><h2 class="rqa-h">발췌로 가져갈 글</h2><p style="margin:0 0 12px;font:13px/1.7 \'Nanum Myeongjo\',serif;color:#8a7f78">고르면 발췌 사이트에 새 글로 열려요. 여기 글은 그대로 있어요</p><input type="text" class="q" placeholder="제목으로 찾기"><div class="rqa-msg"></div><div class="rqa-list"><p style="color:#8a7f78">…</p></div></div>';
  document.documentElement.appendChild(box); var L = box.querySelector('.rqa-list'), M = box.querySelector('.rqa-msg'), all = [], busy = false;
  box.querySelector('.rqa-x').onclick = function () { done(); box.remove(); box = null; location.href = EX; };
  function draw() { var q = box.querySelector('.q').value.trim().toLowerCase(), r = all.filter(function (x) { return !q || String(x.title || '').toLowerCase().indexOf(q) >= 0; });
    L.innerHTML = r.map(function (x) { return '<a href="#" data-id="' + x.id + '"><span>' + esc(x.title || '(제목 없음)') + '</span><small>' + (x.is_draft ? '임시저장' : x.visibility === 'protected' ? '보호' : x.visibility === 'private' ? '비공개' : '공개') + '</small></a>'; }).join('') || '<p style="color:#8a7f78">글이 없어요</p>'; }
  box.querySelector('.q').oninput = draw;
  L.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); if (busy) return; busy = true; M.style.color = '#8a7f78'; M.textContent = '글을 접는 중…';
    rpc('admin_get_post', { p_id: +a.getAttribute('data-id') }).then(function (r) { r = r && r[0]; if (!r) throw new Error('글을 찾지 못했어요'); return link(r.title, r.body); })
      .then(function (r) { done(); location.href = r.url; }, function (x) { busy = false; M.style.color = ''; M.textContent = x.message === 'login' ? '로그인이 풀렸어요. 새로 고쳐 주세요' : x.message; }); };
  rpc('admin_list_posts', { p_blog: C.blog || 'reliquary' }).then(function (rows) { all = (rows || []).filter(function (r) { return r.category !== '__banners'; }); draw(); }, function (e) { L.innerHTML = '<p class="rqa-msg">' + (e.message === 'login' ? '로그인이 풀렸어요. 새로 고쳐 주세요' : '글 목록을 불러오지 못했어요') + '</p>'; });
}
function go() {
  if (!want()) return; if (!window.RQA) { setTimeout(go, 150); return; }
  if (!hooked) { hooked = true; var L0 = RQA.list; RQA.list = function () { if (want() && admin()) { show(); return; } return L0.apply(this, arguments); }; }
  if (!admin()) { RQA.login(); return; }
  window.RQH_TOKEN().then(show, function () { if (admin()) show(); else RQA.login(); });
}
window.RQ_SEND = { start: start, link: link, convert: convert };
if (window.top !== window) return;
if (/^#rqpick$/.test(location.hash)) { try { sessionStorage.setItem(FK, '1'); history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {} }
else if (want() && !/^\/(category|p\.html)/.test(location.pathname)) done();
if (want()) { if (document.readyState === 'complete') setTimeout(go, 200); else window.addEventListener('load', function () { setTimeout(go, 200); }); }
})();
