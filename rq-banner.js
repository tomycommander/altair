/* ✠ 배너칸 — 방명록 맨 아래
   · 내 배너: 남이 퍼갈 수 있게 그림 + [코드 복사]
   · 이웃 배너: 누르면 그 사이트로
   · 관리자(냥이)는 [✎ 배너 고치기]로 그림 올리기·주소·순서·지우기를 직접 해요.
   배너 목록은 '__banners' 카테고리의 숨은 글 하나에 담아 둬요(글 목록에는 안 보여요). */
(function () {
'use strict';
if (window.RQ_BANNER_ON) return; window.RQ_BANNER_ON = 1;
var C = window.RQH_CFG || {}, U = (C.url || '').replace(/\/+$/, ''), K = C.key, BLOG = C.blog || 'reliquary', CAT = '__banners';
var art = document.querySelector('article.guestbook'); if (!art || !U) return;
var SITE = location.origin.indexOf('altairwith.me') > -1 ? 'https://altairwith.me' : location.origin;
var D = document, esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
var okUrl = function (u) { return /^https?:\/\/[^\s"'<>]+$/i.test(String(u || '').trim()); };
var siteTok = function () { try { return localStorage.getItem('rq-site-token'); } catch (e) { return null; } };
function anon(fn, body) {
  return fetch(U + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + K, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
    .then(function (r) { return r.text().then(function (x) { if (!r.ok) throw new Error(x || r.status); return x ? JSON.parse(x) : null; }); });
}
function admin(fn, body) {
  if (!window.RQH_TOKEN) return Promise.reject(new Error('관리자로 들어와 주세요'));
  return window.RQH_TOKEN().then(function (t) {
    return fetch(U + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      .then(function (r) { return r.text().then(function (x) { if (!r.ok) throw new Error(x || r.status); return x ? JSON.parse(x) : null; }); });
  });
}
function upload(file) {
  if (!window.RQH_TOKEN) return Promise.reject(new Error('관리자로 들어와 주세요'));
  if (file.size > 3 * 1024 * 1024) return Promise.reject(new Error('그림이 너무 커요 (3MB까지)'));
  var ext = (file.name.match(/\.(png|jpe?g|gif|webp)$/i) || ['.png'])[0].toLowerCase();
  return window.RQH_TOKEN().then(function (t) {
    var path = BLOG + '/banner/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + ext;
    return fetch(U + '/storage/v1/object/photos/' + path, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + t, 'Content-Type': file.type || 'image/png', 'x-upsert': 'false' }, body: file })
      .then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error(x); }); return U + '/storage/v1/object/public/photos/' + path; });
  });
}
/* 글 본문에 'RQB:' + base64(JSON)로 담아요 (글 저장할 때 HTML 정리가 되어도 안 깨지게) */
function pack(o) { var s = unescape(encodeURIComponent(JSON.stringify(o))); return '<p>RQB:' + btoa(s) + '</p>'; }
function unpack(body) { var m = String(body || '').match(/RQB:([A-Za-z0-9+\/=]+)/); if (!m) return null; try { return JSON.parse(decodeURIComponent(escape(atob(m[1])))); } catch (e) { return null; } }
var DEF = { img: SITE + '/img/banner.jpg', alt: 'altairwith.me' };   /* 내 배너 기본 그림 (깃허브 /img/banner.jpg) */
var DATA = { mine: { img: '', alt: '' }, list: [] }, PID = null, CK = 'rq-banner-cache';
try { var cached = JSON.parse(localStorage.getItem(CK) || 'null'); if (cached && cached.list) DATA = cached; } catch (e) {}

/* ---------- 모양 ---------- */
var F = '"Galmuri11","DotGothic16",monospace';
var css = [
  '.rqb{box-sizing:border-box;max-width:520px;margin:54px auto 34px;padding:0 4px;text-align:left;color:#cfc6b8}',
  '.rqb .lab{display:block;margin:0 0 10px;font:10px/1 ' + F + ';letter-spacing:.32em;color:#6f675d}',
  '.rqb .mine img{display:block;width:100%;height:auto;border:1px solid #2a2622}',
  '.rqb .row{display:flex;justify-content:space-between;align-items:center;margin:8px 0 34px;font:11px/1 ' + F + ';letter-spacing:.08em;color:#7d756b}',
  '.rqb .code{position:absolute;left:-9999px;width:1px;height:1px;opacity:0}',
  '.rqb button{border:0;background:none;padding:6px 0;color:#cfc6b8;font:11px/1 ' + F + ';letter-spacing:.08em;border-bottom:1px solid #4a443c;cursor:pointer;-webkit-tap-highlight-color:transparent}',
  '.rqb button:active{color:#fff}',
  '.rqb .wall{display:flex;flex-direction:column;gap:8px;margin:0 0 8px}',
  '.rqb .wall a{display:block;line-height:0;-webkit-tap-highlight-color:transparent}',
  '.rqb .wall img{display:block;width:100%;height:auto;border:1px solid #2a2622}',
  '.rqb .wall a:active img{border-color:#8a7f70}',
  '.rqb .empty{font:11px ' + F + ';color:#5a534b;margin:0 0 8px}',
  '.rqb .adm{margin-top:18px}',
  /* 관리자 고치기 창 */
  '.rqbe{position:fixed;inset:0;z-index:2147483600;overflow:auto;-webkit-overflow-scrolling:touch;background:rgba(0,0,0,.86);color:#ece4d6;font:14px "Nanum Myeongjo",serif}',
  '.rqbe .in{box-sizing:border-box;max-width:560px;margin:0 auto;padding:calc(20px + env(safe-area-inset-top)) 16px 40px}',
  '.rqbe h2{margin:0 0 4px;font-size:20px;font-weight:400}.rqbe .k{color:#c8141e;font-size:10px;letter-spacing:.4em}.rqbe p.h{margin:6px 0 18px;font-size:12.5px;color:#8a7f78;line-height:1.6}',
  '.rqbe .sec{margin:0 0 22px;padding:14px;border:1px solid rgba(236,228,214,.16);background:#0b0908}',
  '.rqbe .sec>b{display:block;margin:0 0 10px;font-size:14px;font-weight:400;color:#c8a15a}',
  '.rqbe img.pv{display:block;max-width:100%;max-height:80px;margin:0 0 10px}',
  '.rqbe .row{display:flex;gap:6px;align-items:center;flex-wrap:wrap;margin:0 0 8px}',
  '.rqbe input[type=text],.rqbe input[type=url]{flex:1 1 140px;min-width:0;box-sizing:border-box;height:40px;padding:0 10px;border:1px solid rgba(236,228,214,.3);border-radius:0;background:#000;color:#ece4d6;font:16px "Nanum Myeongjo",serif;outline:0}',
  '.rqbe button,.rqbe label.btn{display:inline-flex;align-items:center;justify-content:center;height:40px;padding:0 12px;border:1px solid rgba(236,228,214,.3);border-radius:0;background:none;color:#ece4d6;font:13.5px "Nanum Myeongjo",serif;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}',
  '.rqbe label.btn input{display:none}.rqbe .red{border-color:#8a1520;background:#2a0609}',
  '.rqbe .it{display:grid;grid-template-columns:1fr;gap:6px;padding:10px 0;border-top:1px dashed rgba(236,228,214,.14)}',
  '.rqbe .it img{height:40px;width:auto;max-width:200px;justify-self:start;outline:1px solid #333}',
  '.rqbe .it .ctl{display:flex;gap:6px}.rqbe .it .ctl button{flex:1;padding:0 6px}',
  '.rqbe .msg{min-height:20px;margin:6px 0;font-size:13px;color:#e0a060}',
  '.rqbe .bar{position:sticky;bottom:0;display:flex;gap:8px;padding:12px 0 calc(12px + env(safe-area-inset-bottom));background:linear-gradient(rgba(0,0,0,0),#000 30%)}.rqbe .bar button{flex:1;height:46px}'
].join('\n');
var st = D.createElement('style'); st.id = 'rqb-css'; st.textContent = css + '.rqb .tg{display:flex;align-items:center;gap:14px;width:100%;background:none;border:0;padding:10px 0;cursor:pointer;-webkit-tap-highlight-color:transparent}.rqb .tg:before,.rqb .tg:after{content:"";flex:1;height:1px;background:#2e2522}.rqb .tg i{font-style:normal;color:#7a1a17;font-size:14px;line-height:1;transition:color .3s,transform .4s}.rqb .tg[aria-expanded=true] i{color:#b02a2a;transform:rotate(45deg)}.rqb .bd{margin-top:10px;animation:rqbIn .45s ease}.rqb .bd[hidden]{display:none}@keyframes rqbIn{from{opacity:0;transform:translateY(-6px)}to{opacity:1;transform:none}}'; D.head.appendChild(st);

/* ---------- 그리기 ---------- */
var box = D.createElement('section'); box.className = 'rqb'; art.after(box);
var isAdmin = false, OPEN = false;
function mine() { return DATA.mine && DATA.mine.img ? DATA.mine : DEF; }
function code() { var m = mine(); return m.img ? '<a href="' + SITE + '" target="_blank"><img src="' + m.img + '" alt="' + esc(m.alt || '') + '" border="0"></a>' : ''; }
function draw() {
  var m = mine(), L = DATA.list.filter(function (b) { return b.img && okUrl(b.img); });
  var h = '<button type="button" class="tg" aria-label="배너" aria-expanded="' + (OPEN ? 'true' : 'false') + '"><i>✠</i></button><div class="bd"' + (OPEN ? '' : ' hidden') + '><div class="mine"><img src="' + esc(m.img) + '" alt="' + esc(m.alt || '') + '"></div>'
    + '<div class="row"><span>altairwith.me</span><textarea class="code" readonly tabindex="-1" aria-hidden="true">' + esc(code()) + '</textarea><button type="button" class="cp">코드 복사</button></div>';
  if (L.length || isAdmin) h += '<span class="lab">NEIGHBORS</span>';
  if (L.length || isAdmin) h += L.length ? '<div class="wall">' + L.map(function (b) { var u = okUrl(b.url) ? b.url : '#'; return '<a href="' + esc(u) + '" target="_blank" rel="noopener" title="' + esc(b.name || '') + '"><img src="' + esc(b.img) + '" alt="' + esc(b.name || '배너') + '" loading="lazy"></a>'; }).join('') + '</div>' : '<p class="empty">아직 이웃 배너가 없어요</p>';
  if (isAdmin) h += '<div class="adm"><button type="button" class="ed">✎ 배너 고치기</button></div>';
  box.innerHTML = h + '</div>';
}
box.addEventListener('click', function (e) {
  var b = e.target.closest('button'); if (!b) return;
  if (b.classList.contains('tg')) { OPEN = !OPEN; draw(); return; }
  if (b.classList.contains('cp')) {
    var ta = box.querySelector('.code'), t = ta.value, done = function () { b.textContent = '복사했어요 ✓'; setTimeout(function () { b.textContent = '코드 복사'; }, 1600); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(done, function () { ta.focus(); ta.select(); try { D.execCommand('copy'); done(); } catch (x) {} });
    else { ta.focus(); ta.setSelectionRange(0, t.length); try { D.execCommand('copy'); done(); } catch (x) {} }
  }
  if (b.classList.contains('ed')) openEditor();
});
draw();

/* ---------- 불러오기 ---------- */
function load() {
  return anon('list_posts_home', { p_blog: BLOG, p_token: siteTok() }).then(function (all) {
    var p = (all || []).filter(function (x) { return x.category === CAT; }).sort(function (a, b) { return b.id - a.id; })[0];
    if (!p) { DATA = { mine: { img: '', alt: '' }, list: [] }; PID = null; return; }
    PID = p.id;
    return anon('get_post_blog', { p_id: p.id, p_blog: BLOG, p_token: siteTok() }).then(function (r) { var d = unpack(r && r[0] && r[0].body); if (d) DATA = { mine: d.mine || { img: '', alt: '' }, list: d.list || [] }; });
  }).then(function () { try { localStorage.setItem(CK, JSON.stringify(DATA)); } catch (e) {} draw(); }).catch(function () {});
}
load();
/* 관리자면 고치기 단추 */
var hasSess = false; try { hasSess = Object.keys(localStorage).some(function (k) { return k.indexOf('rqh-sess') === 0; }); } catch (e) {}
if (hasSess) admin('is_admin', {}).then(function (a) { isAdmin = a === true; draw(); }).catch(function () {});

/* ---------- 관리자: 배너 고치기 ---------- */
function openEditor() {
  var W = JSON.parse(JSON.stringify(DATA));
  var o = D.createElement('div'); o.className = 'rqbe'; D.documentElement.appendChild(o);
  var prevOv = D.documentElement.style.overflow; D.documentElement.style.overflow = 'hidden';
  function close() { o.remove(); D.documentElement.style.overflow = prevOv; }
  function fileBtn(cls, label) { return '<label class="btn ' + cls + '">' + label + '<input type="file" accept="image/png,image/jpeg,image/gif,image/webp"></label>'; }
  function render(msg) {
    o.innerHTML = '<div class="in"><div class="k">AMICI</div><h2>배너 고치기</h2><p class="h">그림은 직접 올리거나(움직이는 gif도 돼요) 그림 주소를 붙여 넣어요. 다 고치면 맨 아래 <b>저장</b>을 눌러요.</p>' +
      '<div class="sec"><b>내 배너 (남이 퍼가는 용)</b>' + (W.mine.img ? '<img class="pv" src="' + esc(W.mine.img) + '">' : '<p class="h" style="margin:0 0 10px">아직 그림이 없어요</p>') +
      '<div class="row">' + fileBtn('upM', '그림 올리기') + '<input type="url" class="mImg" placeholder="또는 그림 주소 https://…" value="' + esc(W.mine.img) + '"></div>' +
      '<div class="row"><input type="text" class="mAlt" placeholder="배너 이름 (그림 설명)" value="' + esc(W.mine.alt || '') + '">' + (W.mine.img ? '<button type="button" class="mDel">그림 빼기</button>' : '') + '</div></div>' +
      '<div class="sec"><b>이웃 배너 (' + W.list.length + ')</b>' +
      W.list.map(function (b, i) { return '<div class="it" data-i="' + i + '">' + (b.img ? '<img src="' + esc(b.img) + '">' : '') +
        '<div class="row"><input type="text" class="bName" placeholder="이름" value="' + esc(b.name || '') + '"></div>' +
        '<div class="row"><input type="url" class="bUrl" placeholder="누르면 갈 주소 https://…" value="' + esc(b.url || '') + '"></div>' +
        '<div class="ctl"><button type="button" class="up">▲ 위로</button><button type="button" class="dn">▼ 아래로</button><button type="button" class="del">✕ 지우기</button></div></div>'; }).join('') +
      '<div class="it"><b style="font-weight:400;font-size:13px;color:#8a7f78">＋ 새 이웃 배너</b><div class="row">' + fileBtn('upN', '그림 올리기') + '<input type="url" class="nImg" placeholder="또는 그림 주소 https://…"></div>' +
      '<div class="row"><input type="url" class="nUrl" placeholder="누르면 갈 주소 https://…"></div><div class="row"><input type="text" class="nName" placeholder="이름"></div>' +
      '<div class="row"><button type="button" class="add red">＋ 목록에 넣기</button></div></div></div>' +
      '<div class="msg">' + esc(msg || '') + '</div><div class="bar"><button type="button" class="cls">닫기</button><button type="button" class="sv red">✠ 저장</button></div></div>';
  }
  /* 칸에 쓴 글을 W에 담기 */
  function grab() {
    var q = function (s) { return o.querySelector(s); };
    W.mine.img = q('.mImg').value.trim(); W.mine.alt = q('.mAlt').value.trim();
    o.querySelectorAll('.it[data-i]').forEach(function (r) { var b = W.list[+r.dataset.i]; b.name = r.querySelector('.bName').value.trim(); b.url = r.querySelector('.bUrl').value.trim(); });
  }
  var pendingNew = '';
  function say(t) { o.querySelector('.msg').textContent = t; }
  o.addEventListener('change', function (e) {
    var inp = e.target; if (inp.type !== 'file' || !inp.files[0]) return;
    var isMine = !!inp.closest('.upM'); grab(); say('그림 올리는 중…');
    upload(inp.files[0]).then(function (url) {
      if (isMine) { W.mine.img = url; render('올렸어요. 저장하는 중…'); var sv = o.querySelector('.sv'); if (sv) sv.click(); }
      else { var keep = { u: o.querySelector('.nUrl').value, n: o.querySelector('.nName').value }; pendingNew = url; render('그림을 올렸어요. 주소·이름을 쓰고 [목록에 넣기]를 눌러요'); o.querySelector('.nImg').value = url; o.querySelector('.nUrl').value = keep.u; o.querySelector('.nName').value = keep.n; }
    }, function (er) { say('올리지 못했어요: ' + er.message); });
  });
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('cls')) { close(); return; }
    var r = b.closest('.it[data-i]'), i = r ? +r.dataset.i : -1;
    if (b.classList.contains('mDel')) { grab(); W.mine.img = ''; render(); return; }
    if (b.classList.contains('up') && i > 0) { grab(); var t = W.list[i]; W.list[i] = W.list[i - 1]; W.list[i - 1] = t; render(); return; }
    if (b.classList.contains('dn') && i > -1 && i < W.list.length - 1) { grab(); var t2 = W.list[i]; W.list[i] = W.list[i + 1]; W.list[i + 1] = t2; render(); return; }
    if (b.classList.contains('del')) { if (!confirm('이 배너를 지울까요?')) return; grab(); W.list.splice(i, 1); render('지웠어요. 저장을 눌러야 반영돼요'); return; }
    if (b.classList.contains('add')) {
      grab(); var img = o.querySelector('.nImg').value.trim() || pendingNew, url = o.querySelector('.nUrl').value.trim(), nm = o.querySelector('.nName').value.trim();
      if (!okUrl(img)) return say('배너 그림을 올리거나 그림 주소(https://…)를 넣어 주세요');
      if (url && !okUrl(url)) return say('갈 주소는 https:// 로 시작해야 해요');
      W.list.push({ img: img, url: url, name: nm }); pendingNew = ''; render('목록에 넣었어요. 저장을 눌러야 반영돼요'); return;
    }
    if (b.classList.contains('sv')) {
      grab();
      /* 새 이웃 배너 칸에 그림만 올려 두고 [목록에 넣기]를 안 눌렀어도 같이 넣어요 */
      var nImg = (o.querySelector('.nImg') || {}).value, nI = String(nImg || '').trim() || pendingNew;
      if (nI && okUrl(nI) && !W.list.some(function (x) { return x.img === nI; })) { var nU = String((o.querySelector('.nUrl') || {}).value || '').trim(); W.list.push({ img: nI, url: okUrl(nU) ? nU : '', name: String((o.querySelector('.nName') || {}).value || '').trim() }); pendingNew = ''; }
      if (W.mine.img && !okUrl(W.mine.img)) return say('내 배너 그림 주소가 이상해요');
      var bad = W.list.filter(function (x) { return x.url && !okUrl(x.url); })[0]; if (bad) return say('‘' + (bad.name || '이름 없음') + '’의 갈 주소는 https:// 로 시작해야 해요');
      b.disabled = true; say('저장하는 중…');
      admin('save_post', { p_id: PID, p_blog: BLOG, p_title: '배너칸 (지우지 마세요)', p_category: CAT, p_body: pack(W), p_visibility: 'public', p_hint: null, p_is_draft: false, p_pw: null })
        .then(function (nid) { if (nid) PID = nid; DATA = JSON.parse(JSON.stringify(W)); try { localStorage.setItem(CK, JSON.stringify(DATA)); } catch (x) {} draw(); close(); var t = D.createElement('div'); t.textContent = '✠ 배너를 저장했어요'; t.style.cssText = 'position:fixed;left:50%;bottom:calc(30px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483647;background:#140e0d;color:#ece4d6;border:1px solid #7a1a17;border-radius:20px;padding:9px 16px;font:13px "Nanum Myeongjo",serif'; D.body.appendChild(t); setTimeout(function () { t.remove(); }, 2200); })
        .catch(function (er) { b.disabled = false; say('저장하지 못했어요: ' + er.message); });
    }
  });
  render();
}
})();
