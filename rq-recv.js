/* ✠ 발췌 사이트(viper.html)에서 보낸 글 받기 — altairwith.me/category#rqx=…
   관리자만. 받은 글은 정해 둔 꾸밈만 남기고 다시 짜서 글쓰기 창에 넣고, 올리기는 직접 눌러야 해요.
   글쓰기 창에 넣는 자리는 A.write(id, 공지, add) 의 add (템플릿 5개 공통) */
(function () {
'use strict';
if (window.RQ_RECV || window.top !== window) return; window.RQ_RECV = 1;
var XK = 'rq-x', C = window.RQH_CFG || {}, SK = 'rqh-sess-' + String(C.url || '').replace(/\/+$/, ''), box = null, hooked = false;
function get() { try { return JSON.parse(sessionStorage.getItem(XK) || 'null'); } catch (e) { return null; } }
function drop() { try { sessionStorage.removeItem(XK); } catch (e) {} }
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function admin() { try { return !!localStorage.getItem(SK); } catch (e) { return false; } }
function rpc(fn, body) {
  return window.RQH_TOKEN().then(function (t) { return fetch(String(C.url).replace(/\/+$/, '') + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: C.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) }); })
    .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j && j.message || r.status); return j; }); });
}
/* ---------- 받은 글 다시 짜기 ---------- */
var INL = { B: 'b', STRONG: 'b', I: 'i', EM: 'i', U: 'u', S: 's', STRIKE: 's', DEL: 's', SUP: 'sup', SUB: 'sub' };
var BLK = /^(DIV|P|LI|UL|OL|BLOCKQUOTE|H[1-6]|SECTION|FIGURE|FIGCAPTION|TABLE|TBODY|TR|TD)$/;
var COL = /^(#[0-9a-f]{3,8}|rgba?\([\d.,\s%\/]+\)|[a-z]+)$/i;
var OK = { 'color': COL, 'background-color': COL, 'font-size': /^[\d.]+(em|%|px)$/, 'font-weight': /^(bold|normal|[1-9]\d\d)$/, 'font-style': /^italic$/, 'text-decoration-line': /^[a-z\- ]+$/, 'font-family': /^[\w\s"',\-\u3131-\ud7a3]+$/ };
var CZ = /^(bar|mosaic|mosaicp|blur|tape|scribble|spoiler|stamp|heart|dots|stars)$/;
function clean(h) {
  var src = new DOMParser().parseFromString('<body>' + String(h || ''), 'text/html').body, out = document.createElement('div'), p = null;
  function line(al) { p = document.createElement('p'); if (al) p.style.textAlign = al; out.appendChild(p); return p; }
  function walk(n, to, al) {
    [].forEach.call(n.childNodes, function (c) {
      if (c.nodeType === 3) { if (!c.data) return; if (!to && !p) { if (!c.data.trim()) return; line(al); } (to || p).appendChild(document.createTextNode(c.data)); return; }
      if (c.nodeType !== 1 || /^(SCRIPT|STYLE|TEMPLATE|IFRAME|OBJECT|SVG|IMG|VIDEO|BUTTON)$/i.test(c.tagName)) return;
      if (c.tagName === 'BR') { (to || p || line(al)).appendChild(document.createElement('br')); return; }
      if (c.tagName === 'HR' && !to) { p = null; var hr = document.createElement('hr'); hr.className = 'rq-x'; out.appendChild(hr); return; }
      if (c.tagName === 'PRE' && !to) { if (!c.textContent.trim()) return; p = null;   /* 얼굴문자·AA: 모양이 안 깨지게 HTML 칸으로 */
        var bk = document.createElement('div'), pr = document.createElement('pre'), ib = document.createElement('span'); bk.className = 'rq-html'; pr.style.cssText = 'margin:12px 0;padding:0;border:0;background:none;white-space:pre;overflow-x:auto;text-align:center;font:13px/1.2 "MS PGothic","Hiragino Sans","Noto Sans JP",monospace;letter-spacing:0;color:inherit';
        ib.style.cssText = 'display:inline-block;text-align:left'; ib.textContent = c.textContent; pr.appendChild(ib); bk.appendChild(pr); out.appendChild(bk); return; }
      if (BLK.test(c.tagName)) { if (to) { walk(c, to, al); return; } p = null; var a = c.style.textAlign; a = /^(left|right|center|justify)$/.test(a) ? a : al; walk(c, null, a); if (!p && !c.querySelector('div,p,li,pre,hr')) line(a); p = null; return; }
      var host = to || p || line(al), fn = c.getAttribute('data-fn'), cz = c.getAttribute('data-cz');
      if (fn != null) { var f = document.createElement('sup'); f.className = 'rq-fn'; f.setAttribute('data-fn', fn.slice(0, 2000)); f.textContent = '†'; host.appendChild(f); return; }
      var e = document.createElement(INL[c.tagName] || 'span'), k;
      if (cz) { e.className = 'cz'; e.setAttribute('data-cz', CZ.test(cz) ? cz : 'bar'); }
      for (k in OK) { var v = c.style.getPropertyValue(k); if (v && OK[k].test(v)) e.style.setProperty(k, v); }
      if (c.tagName === 'FONT' && COL.test(c.getAttribute('color') || '')) e.style.color = c.getAttribute('color');
      walk(c, e, al);
      if (e.tagName === 'SPAN' && !cz && !e.getAttribute('style')) while (e.firstChild) host.appendChild(e.firstChild); else host.appendChild(e);
    });
  }
  walk(src, null, '');
  [].forEach.call(out.querySelectorAll('p'), function (x) { if (!x.childNodes.length) x.innerHTML = '<br>'; });
  while (out.firstChild && out.firstChild.tagName !== 'HR' && !out.firstChild.textContent.trim()) out.firstChild.remove();
  while (out.lastChild && !out.lastChild.textContent.trim()) out.lastChild.remove();
  return out.innerHTML;
}
/* ---------- 어디에 넣을지 고르는 창 ---------- */
function put(x, h, id) {
  box.remove(); box = null;
  RQA.write(id, false, function (o, ed) {
    var d = document.createElement('div'); d.innerHTML = h; var n = d.children.length;
    if (id) { while (ed.lastElementChild && ed.lastElementChild.tagName === 'P' && !ed.lastElementChild.textContent.trim() && !ed.lastElementChild.querySelector('img,video,iframe')) ed.lastElementChild.remove(); if (ed.textContent.trim() || ed.children.length) { var gap = document.createElement('p'); gap.innerHTML = '<br>'; ed.appendChild(gap); } }
    else if (x.t) o.querySelector('.t').value = x.t;
    var first = d.firstChild; while (d.firstChild) ed.appendChild(d.firstChild); drop();
    var m = o.querySelector('.rqa-msg'); m.style.color = '#8a7f78'; m.textContent = '발췌에서 온 글을 ' + (id ? '맨 끝에 붙였어요' : '넣었어요') + ' (' + n + '줄). 아직 올리기 전이에요';
    if (id && first && first.scrollIntoView) setTimeout(function () { first.scrollIntoView({ block: 'center' }); }, 60);
  });
}
function show() {
  var x = get(); if (!x || box) return;
  var h = clean(x.h), tx = document.createElement('div'); tx.innerHTML = h.replace(/<\/p>/g, ' </p>'); var plain = tx.textContent.replace(/\s+/g, ' ').trim(); if (!plain) { drop(); return; }
  box = document.createElement('div'); box.className = 'rqa-ov'; box.id = 'rqRecv';
  box.innerHTML = '<button class="rqa-x" type="button" aria-label="닫기">✕</button><div class="rqa-box"><div class="rqa-k">SCRIPTORIUM</div><h2 class="rqa-h">발췌에서 온 글</h2><p style="margin:0 0 14px;padding:12px 14px;border:1px solid rgba(236,228,214,.18);font:14px/1.8 \'Nanum Myeongjo\',serif;color:#b9aea1">' + (x.t ? '<b style="color:#ece4d6">' + esc(x.t) + '</b><br>' : '') + esc(plain.slice(0, 90)) + (plain.length > 90 ? '…' : '') + '</p><button type="button" class="rqa-btn xn" style="width:100%">✎ 새 글로 쓰기</button><p style="margin:20px 0 4px;font:13px \'Nanum Myeongjo\',serif;color:#8a7f78">이어붙일 글을 고르면 그 글 맨 끝에 붙어요</p><div class="rqa-list"><p style="color:#8a7f78">…</p></div></div>';
  document.documentElement.appendChild(box);
  box.querySelector('.rqa-x').onclick = function () { drop(); box.remove(); box = null; };
  box.querySelector('.xn').onclick = function () { put(x, h, null); };
  var L = box.querySelector('.rqa-list');
  rpc('admin_list_posts', { p_blog: C.blog || 'reliquary' }).then(function (rows) {
    rows = (rows || []).filter(function (r) { return r.category !== '__banners'; });
    L.innerHTML = rows.map(function (r) { return '<a href="#" data-id="' + r.id + '"><span>' + esc(r.title || '(제목 없음)') + '</span><small>' + (r.is_draft ? '임시저장' : r.visibility === 'protected' ? '보호' : r.visibility === 'private' ? '비공개' : '공개') + '</small></a>'; }).join('') || '<p style="color:#8a7f78">아직 쓴 글이 없어요</p>';
    L.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); put(x, h, +a.getAttribute('data-id')); };
  }).catch(function (e) { L.innerHTML = '<p class="rqa-msg">' + (e.message === 'login' ? '로그인이 풀렸어요. 창을 닫지 말고 새로 고쳐 주세요' : '글 목록을 불러오지 못했어요') + '</p>'; });
}
function start() {
  if (!get()) return; if (!window.RQA) { setTimeout(start, 150); return; }
  if (!hooked) { hooked = true; var L0 = RQA.list; RQA.list = function () { if (get() && admin()) { show(); return; } return L0.apply(this, arguments); }; }   /* 로그인하면 글 목록 대신 이 창이 떠요 */
  if (!admin()) { RQA.login(); return; }
  window.RQH_TOKEN().then(show, function (e) { if (admin()) show(); else RQA.login(); });
}
function boot() { if (document.readyState === 'complete') setTimeout(start, 200); else window.addEventListener('load', function () { setTimeout(start, 200); }); }
/* 주소 뒤 #rqx= 를 읽고 바로 지워요 (# 뒤는 서버로 안 가요) */
window.addEventListener('hashchange', function () { if (/^#rqx=/.test(location.hash)) location.reload(); });
var m = location.hash.match(/^#rqx=([01])([\w-]+)$/);
if (!m) { if (get()) boot(); return; }
try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) {}
function bad() { alert('보낸 글을 펴지 못했어요. 발췌 사이트에서 다시 보내 주세요'); }
try {
  var b = atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  (m[1] === '1' ? new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : Promise.resolve(new TextDecoder().decode(u))).then(function (t) {
    var o = JSON.parse(t); sessionStorage.setItem(XK, JSON.stringify({ t: String(o.t || '').slice(0, 200), h: String(o.h || '') })); boot();
  }).catch(bad);
} catch (e) { bad(); }
})();
