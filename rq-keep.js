/* ✠ 글 지키기 (관리자 글쓰기 창 · 내 글): ① 쓰던 글 자동 저장 ② 휴지통 ③ 글 전체 백업
   ① 이 기기 localStorage 에만 'rq-au:번호' 로 남겨요 (비밀번호는 안 담음). 3초마다 + 화면을 떠날 때.
   ② Supabase rq_trash (rq_trash_post · _list · _restore · _purge). 30일 지난 건 휴지통을 쓸 때 지워져요.
   ③ 글(json + 읽기용 html)과 사진·영상을 zip 하나로. 서버에 안 보내고 이 기기 안에서 묶어요. */
(function () {
if (window.RQ_KEEP) return;
var PRE = 'rq-au:', DAY = 864e5, FONT = '\'Nanum Myeongjo\',serif';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function two(n) { return ('0' + n).slice(-2); }
function when(t) { var d = new Date(t); return (d.getMonth() + 1) + '/' + d.getDate() + ' ' + two(d.getHours()) + ':' + two(d.getMinutes()); }
function plain(h) { return String(h || '').replace(/<(style|script)[\s\S]*?<\/\1>/gi, ' ').replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/[\s\u200b]+/g, ' ').trim(); }

/* ---------- ① 자동 저장 ---------- */
function all() {
  var L = [], i, k, s; try { for (i = 0; i < localStorage.length; i++) { k = localStorage.key(i); if (k.indexOf(PRE) === 0) { try { s = JSON.parse(localStorage.getItem(k)); if (s && s.d) { s.k = k; L.push(s); } } catch (e) {} } } } catch (e) {}
  return L.sort(function (a, b) { return b.at - a.at; });
}
function drop(k) { try { localStorage.removeItem(k); } catch (e) {} }
function prune() { all().forEach(function (s, i) { if (i >= 10 || Date.now() - s.at > 30 * DAY) drop(s.k); }); }
function name(s) { return s.d.t || plain(s.d.b).slice(0, 24) || '(제목 없음)'; }
/* c: { o, ed, id, ntc, key, quiet, get(), set(d) } */
function start(c) {
  prune();
  var key = PRE + (c.id || 'n') + ':' + Date.now().toString(36), id = c.id || null, stop = false, dirty = false, base = JSON.stringify(c.get()), marked = null;
  var line = document.createElement('p'); line.className = 'rqk-au'; line.style.cssText = 'margin:-10px 0 14px;min-height:16px;font:12px/1.4 ' + FONT + ';color:#8a7f78'; var hh = c.o.querySelector('.rqa-h'), at = c.o.querySelector('.at'); if (hh) hh.after(line); else if (at) at.prepend(line); else c.ed.before(line);   /* 글 고치기는 새 디자인이 제목(.rqa-h)을 먼저 바꿔 놓아서 자리를 못 찾고 멈췄어요 */
  function empty(d) { return !d.t.trim() && !plain(d.b) && !d.th && !/<(img|video|iframe|hr)|rq-(html|song|yt|page)/.test(d.b); }
  function put(d) {
    var s = JSON.stringify({ at: Date.now(), id: id, ntc: !!c.ntc, d: d });
    for (;;) { try { localStorage.setItem(key, s); return true; } catch (e) { var old = all().filter(function (x) { return x.k !== key; }).pop(); if (!old || Date.now() - old.at < DAY) return false; drop(old.k); } }   /* 자리가 모자라면 하루 넘은 것부터 비워요 */
  }
  function tick() {
    if (stop) return; var gone = !c.o.isConnected;
    if (dirty || gone) {
      dirty = false; var d = c.get(), s = JSON.stringify(d);
      if (s !== base) {
        if (empty(d)) { base = s; drop(key); line.textContent = ''; }
        else if (put(d)) { base = s; line.style.color = '#8a7f78'; line.textContent = '✠ ' + two(new Date().getHours()) + ':' + two(new Date().getMinutes()) + ' 자동 저장됨 (이 기기)'; }
        else { dirty = true; line.style.color = '#d0534a'; line.textContent = '글이 너무 커서 자동 저장이 안 돼요. 임시저장을 눌러 주세요'; }
      }
    }
    if (gone) end();
  }
  function end() { stop = true; clearInterval(tm); mo.disconnect(); window.removeEventListener('pagehide', tick); document.removeEventListener('visibilitychange', tick); }
  function touch() { dirty = true; }
  var mo = new MutationObserver(touch); mo.observe(c.ed, { childList: true, subtree: true, characterData: true, attributes: true });
  ['input', 'change', 'click'].forEach(function (n) { c.o.addEventListener(n, touch); });
  var tm = setInterval(tick, 3000); window.addEventListener('pagehide', tick); document.addEventListener('visibilitychange', tick);

  function load(s) { tick(); if (base !== JSON.stringify(c.get())) return; key = s.k; c.set(s.d); base = JSON.stringify(c.get()); dirty = false; line.style.color = '#8a7f78'; line.textContent = '✠ ' + when(s.at) + '에 쓰던 데부터 이어서 써요'; }
  var mine = all().filter(function (s) { return s.k !== key && (c.id ? s.id === c.id : !s.id && !!s.ntc === !!c.ntc); });
  mine = mine.filter(function (s) { if (JSON.stringify(s.d) === base) { drop(s.k); return false; } return true; });
  var pick = c.key && mine.filter(function (s) { return s.k === c.key; })[0];
  if (pick) load(pick);
  else if (mine[0] && !c.quiet) {
    var m = mine[0], b = document.createElement('div'); b.className = 'rqk-ask'; b.style.cssText = 'margin:0 0 18px;padding:12px 14px;border:1px solid rgba(176,42,42,.55);font:14px/1.7 ' + FONT + ';color:#ece4d6';
    b.innerHTML = '쓰다 만 글이 있어요. 이어서 쓸까요?<div style="color:#8a7f78;font-size:12.5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + when(m.at) + ' · ' + esc(name(m)) + '</div><div class="rqa-row" style="margin-top:8px"><button type="button" class="rqa-btn y">✠ 이어서 쓰기</button><button type="button" class="rqa-btn g n">버리기</button></div>';
    line.after(b);
    b.querySelector('.y').onclick = function (e) { e.stopPropagation(); b.remove(); load(m); };
    b.querySelector('.n').onclick = function (e) { e.stopPropagation(); if (!confirm('쓰다 만 글을 버릴까요? 되돌릴 수 없어요.')) return; drop(m.k); b.remove(); };
  }
  return {
    mark: function () { marked = JSON.stringify(c.get()); },
    saved: function (nid) { id = nid || id; drop(key); if (marked) base = marked; dirty = true; line.textContent = ''; },   /* 임시저장·예약: 창은 그대로 */
    done: function () { end(); drop(key); }   /* 올렸음 */
  };
}
/* 내 글 맨 위에 쓰다 만 글 */
function drafts(o, open) {
  prune(); var L = all(); if (!L.length) return;
  var b = document.createElement('div'); b.className = 'rqk-dr'; b.style.cssText = 'margin:0 0 16px;padding:0 12px;border:1px solid rgba(176,42,42,.45)';   /* rqa-list 라고 이름 붙이면 A.list 가 여기에 글 목록을 그려요 */
  b.innerHTML = L.map(function (s) { return '<a href="#" data-k="' + esc(s.k) + '" style="display:flex;justify-content:space-between;gap:10px;padding:12px 2px;border-bottom:1px solid rgba(236,228,214,.08);color:#ece4d6;text-decoration:none"><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(name(s)) + '</span><small style="color:#c9584f;font:12px ' + FONT + ';white-space:nowrap">쓰다 만 글 · ' + when(s.at) + '</small></a>'; }).join('');
  b.lastChild.style.borderBottom = '0';
  o.querySelector('.rqa-list').before(b);
  b.onclick = function (e) { var a = e.target.closest('a[data-k]'); if (!a) return; e.preventDefault(); var s = L.filter(function (x) { return x.k === a.getAttribute('data-k'); })[0]; o.remove(); open(s.id, s.ntc, s.k); };
}

/* ---------- ② 휴지통 ---------- */
function says(e) { return e.message === 'login' || e.message === 'not_admin' ? '다시 로그인해 주세요' : /fetch|network|load failed/i.test(e.message) ? '인터넷 연결을 확인해 주세요' : e.message; }
function trash(x) {
  var o = x.overlay('<div class="rqa-k">PVLVIS</div><h2 class="rqa-h">휴지통</h2><p style="margin:0 0 12px;font:13px/1.7 ' + FONT + ';color:#8a7f78">지운 글은 30일 동안 여기 있어요.</p><div class="rqa-msg"></div><div class="rqa-list"><p style="color:#8a7f78">…</p></div><div class="rqa-row"><button class="rqa-btn g bk" type="button">내 글</button></div>'), L = o.querySelector('.rqa-list'), M = o.querySelector('.rqa-msg');
  o.querySelector('.bk').onclick = function () { o.remove(); x.list(); };
  function draw() {
    return x.rpc('rq_trash_list', { p_blog: x.blog }).then(function (rows) {
      if (!rows || !rows.length) { L.innerHTML = '<p style="color:#8a7f78">비어 있어요</p>'; return; }
      L.innerHTML = rows.map(function (r) { var left = Math.max(1, Math.ceil((new Date(r.deleted_at).getTime() + 30 * DAY - Date.now()) / DAY)); return '<div data-id="' + r.id + '" style="padding:12px 2px;border-bottom:1px solid rgba(236,228,214,.08)"><div>' + esc(r.title || '(제목 없음)') + '</div><small style="color:#8a7f78;font:12px ' + FONT + '">' + when(r.deleted_at) + '에 지움 · ' + left + '일 남음</small><div class="rqa-row" style="margin-top:8px"><button class="rqa-btn rs" type="button">되돌리기</button><button class="rqa-btn g pg" type="button">완전히 지우기</button></div></div>'; }).join('');
    });
  }
  function fail(e) { M.style.color = '#d0534a'; M.textContent = says(e); }
  L.onclick = function (e) {
    var b = e.target.closest('button'), d = b && b.closest('[data-id]'); if (!d) return; var id = +d.getAttribute('data-id'), rs = b.classList.contains('rs');
    if (!rs && !confirm('이 글을 완전히 지울까요? 되돌릴 수 없어요.')) return;
    L.querySelectorAll('button').forEach(function (q) { q.disabled = true; });
    x.rpc(rs ? 'rq_trash_restore' : 'rq_trash_purge', { p_id: id, p_blog: x.blog }).then(function () { M.style.color = '#8a7f78'; M.textContent = rs ? '되돌렸어요 ✠ 원래 공개 범위 그대로예요' : '완전히 지웠어요'; return draw(); }).catch(function (er) { fail(er); L.querySelectorAll('button').forEach(function (q) { q.disabled = false; }); });
  };
  draw().catch(function (e) { L.innerHTML = ''; fail(e); });
}

/* ---------- ③ 백업 (zip, 압축 없이 묶기만) ---------- */
var CT = null;
function crc(u) { if (!CT) { CT = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CT[n] = c >>> 0; } } var r = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) r = CT[(r ^ u[i]) & 255] ^ (r >>> 8); return (r ^ 0xFFFFFFFF) >>> 0; }
function Zip() {
  var parts = [], cen = [], off = 0, n = 0, te = new TextEncoder(), d = new Date(), tt = d.getHours() << 11 | d.getMinutes() << 5 | d.getSeconds() >> 1, dd = d.getFullYear() - 1980 << 9 | d.getMonth() + 1 << 5 | d.getDate();
  function head(sig, nm, c, size, at) { var z = sig === 0x02014b50, b = new DataView(new ArrayBuffer(z ? 46 : 30)), p = 4; b.setUint32(0, sig, true); if (z) { b.setUint16(4, 20, true); p = 6; } b.setUint16(p, 20, true); b.setUint16(p + 2, 0x800, true); b.setUint16(p + 6, tt, true); b.setUint16(p + 8, dd, true); b.setUint32(p + 10, c, true); b.setUint32(p + 14, size, true); b.setUint32(p + 18, size, true); b.setUint16(p + 22, nm.length, true); if (z) b.setUint32(42, at, true); return b.buffer; }
  this.add = function (name, u) { if (typeof u === 'string') u = te.encode(u); var nm = te.encode(name), c = crc(u); parts.push(head(0x04034b50, nm, c, u.length), nm, new Blob([u])); cen.push(head(0x02014b50, nm, c, u.length, off), nm); off += 30 + nm.length + u.length; n++; };
  this.blob = function () { var cs = 0; cen.forEach(function (x) { cs += x.byteLength; }); var e = new DataView(new ArrayBuffer(22)); e.setUint32(0, 0x06054b50, true); e.setUint16(8, n, true); e.setUint16(10, n, true); e.setUint32(12, cs, true); e.setUint32(16, off, true); return new Blob(parts.concat(cen, [e.buffer]), { type: 'application/zip' }); };
}
function safe(s) { return String(s || '').replace(/[\\\/:*?"<>|#%\u0000-\u001f]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40) || '제목 없음'; }
function backup(x) {
  var o = x.overlay('<div class="rqa-k">ARCHIVVM</div><h2 class="rqa-h">글 백업</h2><p style="margin:0 0 14px;font:14px/1.8 ' + FONT + ';color:#b9aea1">글을 전부 파일 하나로 받아요. 보호글·비공개·임시저장 글도 비밀번호 없이 읽을 수 있게 들어가니까 파일은 혼자만 가지고 있으세요.</p><div class="rqa-row" style="margin:0"><button class="rqa-btn wp" type="button">✠ 글 + 사진</button><button class="rqa-btn g wo" type="button">글만</button></div><div style="height:2px;margin:18px 0 10px;background:rgba(236,228,214,.12)"><i style="display:block;width:0;height:100%;background:#b02a2a"></i></div><p class="st" style="margin:0 0 12px;font:13px/1.8 ' + FONT + ';color:#8a7f78">사진까지 받으면 꽤 커요. 와이파이에서 받는 게 좋아요.</p><div class="sv"></div>');
  var S = o.querySelector('.st'), bar = o.querySelector('i'), sv = o.querySelector('.sv'), bs = o.querySelectorAll('.wp,.wo'), sb = x.url + '/storage/v1/object/', url = null;
  function call(u, opt) { return x.token().then(function (t) { opt = opt || {}; opt.headers = Object.assign({ apikey: x.key, Authorization: 'Bearer ' + t }, opt.headers || {}); return fetch(u, opt); }).then(function (r) { if (!r.ok) throw new Error('불러오지 못했어요 (' + r.status + ')'); return r; }); }
  function posts(from) { return call(x.url + '/rest/v1/posts?select=id,src_no,title,category,tags,visibility,hint,is_draft,is_notice,created_at,updated_at,thumb_url,body&order=id&limit=100&id=gt.' + from + '&blog=eq.' + encodeURIComponent(x.blog)).then(function (r) { return r.json(); }).then(function (a) { return a.length === 100 ? posts(a[99].id).then(function (b) { return a.concat(b); }) : a; }); }
  function files(pre, off) {
    return call(sb + 'list/photos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prefix: pre, limit: 1000, offset: off || 0, sortBy: { column: 'name', order: 'asc' } }) }).then(function (r) { return r.json(); }).then(function (a) {
      return a.reduce(function (p, f) { return p.then(function (L) { return f.id ? L.concat([pre + f.name]) : files(pre + f.name + '/').then(function (m) { return L.concat(m); }); }); }, Promise.resolve([])).then(function (L) { return a.length === 1000 ? files(pre, (off || 0) + 1000).then(function (m) { return L.concat(m); }) : L; });
    });
  }
  function page(p, pics) {   /* 읽기용: 사진 주소를 zip 안의 사진으로 */
    var b = p.body || ''; if (pics) b = b.split(sb + 'public/photos/').join('../사진/');
    return '<!DOCTYPE html><html lang="ko"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>' + esc(p.title) + '</title><style>body{max-width:640px;margin:40px auto;padding:0 18px;font:16px/1.9 serif;word-break:keep-all}img,video{max-width:100%;height:auto}small{color:#777}.rq-thumb{display:none}</style></head><body><h1>' + esc(p.title) + '</h1><small>' + esc((p.category || '') + ' · ' + new Date(p.created_at).toLocaleString('ko-KR', { timeZone: 'Asia/Seoul' })) + '</small><hr>' + b + '</body></html>';
  }
  function go(pics) {
    bs.forEach(function (b) { b.disabled = true; }); if (url) { URL.revokeObjectURL(url); url = null; } sv.innerHTML = ''; bar.style.width = 0; S.style.color = '#8a7f78'; S.textContent = '글을 모으는 중…';
    var z = new Zip(), P, bad = [], n = 0;
    posts(0).then(function (a) {
      P = a; z.add('글.json', JSON.stringify({ blog: x.blog, at: new Date().toISOString(), posts: a }, null, 1));
      a.forEach(function (p) { if (p.category !== '__banners') z.add('글/' + p.id + ' ' + safe(p.title) + '.html', page(p, pics)); });
      return pics ? Promise.all([files(x.blog + '/'), files('site/')]) : [[], []];
    }).then(function (f) {
      var F = f[0].concat(f[1]);
      return F.reduce(function (q, f) { return q.then(function () {
        if (!o.isConnected) throw new Error('stop'); S.textContent = '사진 ' + (n + 1) + ' / ' + F.length + ' 담는 중. 끝날 때까지 이 창을 열어 두세요';
        var u = sb + 'public/photos/' + f.split('/').map(encodeURIComponent).join('/');
        function one() { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }); }
        return one().catch(one).then(function (b) { z.add('사진/' + f, new Uint8Array(b)); }, function () { bad.push(f); }).then(function () { n++; bar.style.width = n / F.length * 100 + '%'; });
      }); }, Promise.resolve());
    }).then(function () {
      if (!o.isConnected) return; if (bad.length) z.add('못 담은 사진.txt', bad.join('\n'));
      var b = z.blob(), d = new Date(), a = document.createElement('a'); url = URL.createObjectURL(b); bar.style.width = '100%';
      a.href = url; a.download = 'altair-글백업-' + d.getFullYear() + two(d.getMonth() + 1) + two(d.getDate()) + '.zip'; a.className = 'rqa-btn'; a.textContent = '✠ 파일로 저장 (' + (b.size / 1048576).toFixed(1) + 'MB)'; a.style.cssText = 'display:flex;align-items:center;justify-content:center;text-decoration:none'; sv.appendChild(a);
      S.style.color = bad.length ? '#d0534a' : '#ece4d6'; S.textContent = '다 모았어요. 글 ' + P.filter(function (p) { return p.category !== '__banners'; }).length + '개' + (pics ? ', 사진·영상 ' + (n - bad.length) + '개' : '') + (bad.length ? '. ' + bad.length + '개는 못 담았어요' : '') + '. 아래를 눌러 저장하세요.';
    }).catch(function (e) { if (e.message === 'stop') return; S.style.color = '#d0534a'; S.textContent = says(e); }).then(function () { bs.forEach(function (b) { b.disabled = false; }); });
  }
  o.querySelector('.wp').onclick = function () { go(true); }; o.querySelector('.wo').onclick = function () { go(false); };
}
/* ---------- ④ 방문 기록 (남기는 쪽은 rq-hit.js) ---------- */
function visits(x) {
  var o = x.overlay('<div class="rqa-k">PEREGRINI</div><h2 class="rqa-h">방문 기록</h2><div class="rqa-row dy" style="margin:0 0 18px"></div><div class="vb"><p style="color:#8a7f78">…</p></div><p style="margin:22px 0 14px;font:12px/1.8 ' + FONT + ';color:#8a7f78">관리자로 로그인한 적 있는 기기는 안 세요. 카톡이나 디엠으로 온 건 "직접"으로 나올 수 있어요. 링크 끝에 ?from=kakao 처럼 붙이면 그 이름으로 세요. 90일이 지난 기록은 지워져요.</p><div class="rqa-row"><button class="rqa-btn g bk" type="button">내 글</button></div>');
  var B = o.querySelector('.vb'), D = o.querySelector('.dy'), DS = [[1, '오늘'], [7, '7일'], [30, '30일'], [90, '90일']], T = '\'Cormorant Garamond\',serif';
  var NM = { '/': '첫 화면', '/category': '글 목록', '/notice': '공지', '/guestbook': '방명록', '/f3.html': '3 페이지', '/f12.html': '12 페이지', '/aftermess-3.html': '3 채팅', '/aftermess-12.html': '12 채팅' };
  o.querySelector('.bk').onclick = function () { o.remove(); x.list(); };
  D.innerHTML = DS.map(function (d) { return '<button type="button" class="rqa-btn g" data-d="' + d[0] + '">' + d[1] + '</button>'; }).join('');
  function rows(t, L, empty) { var m = Math.max.apply(0, [1].concat(L.map(function (r) { return r.n; }))); return '<h3 style="margin:24px 0 6px;font:13px ' + FONT + ';color:#8a7f78">' + t + '</h3>' + (L.length ? L.map(function (r) { return '<div style="position:relative;display:flex;justify-content:space-between;gap:12px;padding:9px 2px;font:14.5px/1.4 ' + FONT + ';color:#ece4d6;border-bottom:1px solid rgba(236,228,214,.08)"><i style="position:absolute;left:0;bottom:-1px;height:1px;width:' + (r.n / m * 100) + '%;background:#b02a2a"></i><span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">' + esc(r.k) + '</span><span style="flex:none;color:#b9aea1">' + r.n + '</span></div>'; }).join('') : '<p style="margin:6px 0;color:#8a7f78;font-size:13.5px">' + empty + '</p>'); }
  function draw(d) {
    D.querySelectorAll('button').forEach(function (b) { b.classList.toggle('g', +b.getAttribute('data-d') !== d); });
    return x.rpc('rq_visit_stats', { p_days: d }).then(function (r) {
      if (!o.isConnected || +D.querySelector('button:not(.g)').getAttribute('data-d') !== d) return;
      var v = r.visits || 0, big = Math.max.apply(0, [1].concat(r.days.map(function (q) { return q.n; })));
      B.innerHTML = '<div style="display:flex;align-items:baseline;gap:12px"><b style="font:500 46px/1 ' + T + ';color:#ece4d6">' + v + '</b><span style="font:13px ' + FONT + ';color:#8a7f78">번 방문 · 화면 ' + (r.views || 0) + '번 봄' + (v ? ' · 폰·태블릿 ' + Math.round((r.phone || 0) / v * 100) + '%' : '') + '</span></div>'
        + (d > 1 ? '<div style="display:flex;align-items:flex-end;gap:' + (d > 30 ? 1 : 3) + 'px;height:64px;margin-top:18px;border-bottom:1px solid rgba(236,228,214,.18)">' + r.days.map(function (q) { return '<i title="' + q.d + ' · ' + q.n + '" style="flex:1;height:' + (q.n ? Math.max(3, q.n / big * 64) : 0) + 'px;background:#8a1520"></i>'; }).join('') + '</div><div style="display:flex;justify-content:space-between;margin-top:4px;font:12px ' + T + ';color:#8a7f78"><span>' + r.days[0].d + '</span><span>' + r.days[r.days.length - 1].d + '</span></div>' : '')
        + rows('어디서 왔는지', r.src.map(function (q) { return { k: q.k || '직접 들어옴', n: q.n }; }), '아직 없어요')
        + rows('많이 본 화면', r.pages.map(function (q) { return { k: q.t || NM[q.k] || q.k, n: q.n }; }), '아직 없어요');
    }).catch(function (e) { B.innerHTML = '<p style="color:#d0534a">' + esc(says(e)) + '</p>'; });
  }
  D.onclick = function (e) { var b = e.target.closest('button'); if (b) draw(+b.getAttribute('data-d')); };
  draw(7);
}
window.RQ_KEEP = { start: start, drafts: drafts, trash: trash, backup: backup, visits: visits };
})();
