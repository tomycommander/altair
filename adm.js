(function () {
var C = window.RQH_CFG || {};
if (!C.url || !C.key || window.RQA) return;
var URL0 = C.url.replace(/\/+$/, ''), BLOG = C.blog || 'reliquary', SK = 'rqh-sess-' + URL0;
var A = window.RQA = {};
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function sess() { try { return JSON.parse(localStorage.getItem(SK) || 'null'); } catch (e) { return null; } }
function keep(s) { try { if (s) localStorage.setItem(SK, JSON.stringify(s)); else localStorage.removeItem(SK); } catch (e) {} }
function auth(grant, body) {
return fetch(URL0 + '/auth/v1/token?grant_type=' + grant, { method: 'POST', headers: { apikey: C.key, 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
.then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error_description || j.msg || j.message || r.status); return j; }); })
.then(function (j) { var s = { at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 - 60000 }; keep(s); return s; });
}
function token() {
var s = sess(); if (!s) return Promise.reject(new Error('login'));
if (Date.now() < s.exp) return Promise.resolve(s.at);
/* 열쇠 새로 받기는 한 번만 (방명록 등 여러 곳에서 같이 받으면 열쇠가 막혀서 로그아웃되던 것) */
if (window.__rqRef) return window.__rqRef;
var rt = s.rt;
window.__rqRef = auth('refresh_token', { refresh_token: rt }).then(function (n) { window.__rqRef = null; return n.at; }, function (e) {
window.__rqRef = null;
var now = sess(); if (now && now.rt !== rt && Date.now() < now.exp) return now.at;   /* 다른 곳에서 먼저 새로 받았으면 그걸 써요 */
if (!/fetch|network|load failed/i.test(e.message)) keep(null);   /* 인터넷이 잠깐 끊긴 거면 로그아웃하지 않아요 */
throw e; });
return window.__rqRef;
}
window.RQH_TOKEN = token;
function rpc(fn, body) {
return token().then(function (t) {
return fetch(URL0 + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: C.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify(body || {}) });
}).then(function (r) { return r.text().then(function (x) { var j = x ? JSON.parse(x) : null; if (!r.ok) throw new Error((j && j.message) || r.status); return j; }); });
}
function upload(blob, name) {
if (window.RQ_META && !blob.__ok) return RQ_META.blob(blob).then(function (b) { b.__ok = 1; return upload(b, name); });   /* 올리기 직전에 숨은 정보 지우기 */
return token().then(function (t) {
var path = BLOG + '/' + new Date().toISOString().slice(0, 7) + '/' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7) + name;
return fetch(URL0 + '/storage/v1/object/photos/' + path, { method: 'POST', headers: { apikey: C.key, Authorization: 'Bearer ' + t, 'Content-Type': blob.type, 'x-upsert': 'false' }, body: blob })
.then(function (r) { if (!r.ok) return r.text().then(function (x) { throw new Error(x); }); return URL0 + '/storage/v1/object/public/photos/' + path; });
});
}
/* 사진 줄이기: 긴 쪽 1600px, WebP(안 되면 JPEG) */
function shrink(file) {
return new Promise(function (ok, no) {
var img = new Image(), u = URL.createObjectURL(file);
img.onload = function () {
var k = Math.min(1, 1600 / Math.max(img.width, img.height)), w = Math.round(img.width * k), h = Math.round(img.height * k), c = document.createElement('canvas');
c.width = w; c.height = h; c.getContext('2d').drawImage(img, 0, 0, w, h); URL.revokeObjectURL(u);
c.toBlob(function (b) {
if (b && b.type === 'image/webp') return ok({ b: b, ext: '.webp' });
c.toBlob(function (j) { j ? ok({ b: j, ext: '.jpg' }) : no(new Error('사진을 줄이지 못했어요')); }, 'image/jpeg', .85);
}, 'image/webp', .82);
};
img.onerror = function () { no(new Error('사진을 읽지 못했어요')); };
img.src = u;
});
}

/* ---------- 모양 ---------- */
var st = document.createElement('style');
st.textContent = '#rqBack{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}' +
'.rqa-ov{position:fixed;inset:0;z-index:2147483600;background:rgba(5,4,4,.88);-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);overflow:auto;-webkit-overflow-scrolling:touch;color:#ece4d6;font:15px "Nanum Myeongjo",serif}' +
'.rqa-box{max-width:640px;margin:0 auto;padding:calc(70px + env(safe-area-inset-top)) 18px 90px}' +
'.rqa-k{font:12px "EB Garamond","Cormorant Garamond",Georgia,serif;letter-spacing:.45em;color:#b02a2a}' +
'.rqa-h{margin:6px 0 18px;font:400 28px/1.2 "IM Fell English",Georgia,serif;color:#ece4d6}' +
'.rqa-ov input[type=text],.rqa-ov input[type=email],.rqa-ov input[type=password],.rqa-ov select{width:100%;box-sizing:border-box;height:42px;margin:0 0 12px;padding:0 2px;border:0;border-bottom:1px solid rgba(236,228,214,.22);border-radius:0;background:none;color:#ece4d6;font:16px "Nanum Myeongjo",serif;outline:0}' +
'.rqa-ov select option{background:#111;color:#ece4d6}.rqa-ov label{display:block;margin:6px 0 2px;font:11px "EB Garamond",Georgia,serif;letter-spacing:.25em;color:#8a7f78;text-transform:uppercase}' +
'.rqa-btn{height:38px;padding:0 16px;border:1px solid #8a1520;background:#2a0609;color:#ece4d6;font:13px "Nanum Myeongjo",serif;letter-spacing:.06em;cursor:pointer;border-radius:0}' +
'.rqa-btn.g{border-color:rgba(236,228,214,.25);background:none}.rqa-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:14px}' +
'.rqa-msg{min-height:18px;margin:8px 0 0;font:12px "Nanum Myeongjo",serif;color:#d0534a}' +
'.rqa-x{position:fixed;right:calc(14px + env(safe-area-inset-right));top:calc(14px + env(safe-area-inset-top));z-index:2;width:40px;height:40px;border:1px solid rgba(236,228,214,.18);border-radius:50%;background:rgba(11,9,8,.8);color:#ece4d6;font:18px serif;cursor:pointer}' +
'.rqa-ed .rq-html{position:relative;margin:10px 0;padding:22px 10px 8px;border:1px dashed #c8a15a;border-radius:4px;cursor:pointer;overflow:auto}.rqa-ed .rq-html::before{content:"HTML 칸 · 눌러서 고치기";position:absolute;left:8px;top:4px;font:11px sans-serif;color:#c8a15a}.rqa-hb{position:fixed;inset:0;z-index:2147483647;background:rgba(0,0,0,.7);display:flex;align-items:center;justify-content:center;padding:14px}.rqa-hbb{width:min(640px,100%);background:#0b0908;border:1px solid #3a2a26;padding:14px;color:#ece4d6}.rqa-hbb b{display:block;font:600 13px sans-serif;color:#c8a15a;margin-bottom:8px}.rqa-hbb textarea{width:100%;min-height:42vh;box-sizing:border-box;background:#0d0b0b;color:#ece4d6;border:1px solid #3a2a26;font:12px/1.5 ui-monospace,Menlo,monospace;padding:10px}.rqa-tb{position:sticky;top:0;z-index:1;display:flex;gap:4px;flex-wrap:wrap;padding:6px 0;background:#0b0908;border-bottom:1px solid rgba(236,228,214,.12)}' +
'.rqa-tb button{min-width:36px;height:34px;padding:0 9px;border:1px solid rgba(236,228,214,.16);background:none;color:#ece4d6;font:13px "Nanum Myeongjo",serif;cursor:pointer;border-radius:0}' +
'.rqa-ed{min-height:46vh;padding:14px 4px;outline:0;font:15.5px/1.9 "Nanum Myeongjo",serif;color:#ece4d6;word-break:keep-all}.rqa-ed:empty::before{content:attr(data-ph);color:#5f5650;font-style:italic}' +
'.rqa-ed img{max-width:100%;height:auto}.rqa-ed p{margin:0 0 .6em}' +
'.rqa-vis{display:flex;gap:6px;margin:4px 0 10px}.rqa-vis button{flex:1;height:36px;border:1px solid rgba(236,228,214,.18);background:none;color:#8a7f78;font:13px "Nanum Myeongjo",serif;cursor:pointer;border-radius:0}.rqa-vis button.on{border-color:#8a1520;background:#2a0609;color:#ece4d6}' +
'.rqa-list a{display:flex;justify-content:space-between;gap:10px;padding:12px 2px;border-bottom:1px solid rgba(236,228,214,.08);color:#ece4d6;text-decoration:none}.rqa-list small{color:#8a7f78;font:12px "EB Garamond",Georgia,serif;white-space:nowrap}' +
'#rqaPill{position:fixed;z-index:9001;top:calc(12px + env(safe-area-inset-top));display:flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border:1px solid rgba(176,42,42,.55);border-radius:999px;background:rgba(11,9,8,.82);color:#ece4d6;font:italic 15px "Cormorant Garamond",Georgia,serif;cursor:pointer}' +
'#rqaPill b{color:#b02a2a;font-style:normal}#rqaPost{position:fixed;z-index:9001;right:calc(14px + env(safe-area-inset-right));bottom:calc(66px + env(safe-area-inset-bottom));display:flex;gap:6px}#rqaPost.dock{position:sticky;right:auto;justify-content:flex-end;margin:28px 0 -22px;pointer-events:none}#rqaPost.dock button{pointer-events:auto;background:#0b0908}' +
'body.bl-locked #rqToNox{display:none!important}body.bl-locked>#rqaDoor,body.bl-locked>.rqa-ov{visibility:visible!important}#rqaDoor{position:fixed;z-index:2147483000;right:calc(14px + env(safe-area-inset-right));bottom:calc(14px + env(safe-area-inset-bottom));width:40px;height:40px;padding:0;border:1px solid rgba(176,42,42,.5);border-radius:50%;background:rgba(11,9,8,.72);color:#b02a2a;font:18px/1 serif;opacity:.7;cursor:pointer;-webkit-tap-highlight-color:transparent}#rqaDoor:active{opacity:1}html.rq-hosting #rqaDoor{display:none}.ros-cross{cursor:pointer}' +
'#rqaPost button{height:38px;padding:0 14px;border:1px solid rgba(236,228,214,.2);border-radius:999px;background:rgba(11,9,8,.85);color:#ece4d6;font:13px "Nanum Myeongjo",serif;cursor:pointer}#rqaPost button.d{border-color:#8a1520;color:#e07a72}';
document.head.appendChild(st);
function overlay(html) {
var o = document.createElement('div'); o.className = 'rqa-ov'; o.innerHTML = '<button class="rqa-x" type="button" aria-label="닫기">✕</button><div class="rqa-box">' + html + '</div>';
o.querySelector('.rqa-x').onclick = function () { o.remove(); };
document.documentElement.appendChild(o); return o;
}

/* ---------- 로그인 ---------- */
A.login = function () {
var o = overlay('<div class="rqa-k">CLAUSTRUM</div><h2 class="rqa-h">관리자</h2><div class="rqa-pin"></div><div class="rqa-mail" style="display:none"><label>email</label><input type="email" class="e" autocomplete="username"><label>password</label><input type="password" class="p" autocomplete="current-password"><div class="rqa-msg"></div><div class="rqa-row"><button class="rqa-btn go" type="button">✠ intra</button></div></div>');
var m = o.querySelector('.rqa-msg'), pinBox = o.querySelector('.rqa-pin'), mail = o.querySelector('.rqa-mail');
function finish() { o.remove(); A.list(); }
function enter(email, pw) {
return auth('password', { email: email, password: pw })
.then(function () { return rpc('is_admin'); })
.then(function (ok) { if (!ok) { keep(null); throw new Error('관리자 계정이 아니에요'); } });
}
/* 이메일로 들어가기 */
function showMail(t) { pinBox.innerHTML = ''; mail.style.display = ''; m.textContent = t || ''; setTimeout(function () { o.querySelector('.e').focus(); }, 50); }
function go() {
m.textContent = '';
var email = o.querySelector('.e').value.trim(), pw = o.querySelector('.p').value;
enter(email, pw).then(function () {
if (window.RQ_PIN && !RQ_PIN.has() && window.crypto && crypto.subtle) setPin(email, pw); else finish();
}).catch(function (e) { m.textContent = /Invalid login/i.test(e.message) ? '이메일이나 비밀번호가 맞지 않아요' : e.message; });
}
o.querySelector('.go').onclick = go; o.querySelector('.p').onkeydown = function (e) { if (e.key === 'Enter') go(); };
/* 다음부터 번호로 들어가게 이 기기에 번호 정하기 (두 번 눌러 확인) */
function setPin(email, pw) {
mail.style.display = 'none';
var first = '';
RQ_PIN.pad(pinBox, '다음부터 번호만 눌러서 들어갈까요?\n쓸 번호 4~6자리를 누르고 확인을 눌러요.', 0, function (pin, ui) {
if (!first) { first = pin; ui.title('한 번 더 똑같이 눌러 주세요'); return; }
if (pin !== first) { first = ''; ui.bad('두 번 누른 번호가 달라요. 처음부터 다시 눌러 주세요'); ui.title('쓸 번호 4~6자리를 누르고 확인을 눌러요'); return; }
ui.msg('번호를 저장하는 중…');
RQ_PIN.save(pin, email, pw).then(finish, function () { finish(); });
}, ['나중에 할게요', finish]);
pinBox.querySelector('.rqp-t').style.whiteSpace = 'pre-line';
}
/* 번호로 들어가기 */
function showPin() {
mail.style.display = 'none';
RQ_PIN.pad(pinBox, '번호를 눌러 주세요', RQ_PIN.len(), function (pin, ui) {
ui.msg('여는 중…');
RQ_PIN.open(pin).then(function (c) {
return enter(c.e, c.p).then(finish, function (e) {
if (/Invalid login/i.test(e.message)) { RQ_PIN.clear(); showMail('비밀번호가 바뀌어서 번호를 지웠어요. 이메일로 한 번 들어와 주세요'); }
else { ui.bad(/fetch|network/i.test(e.message) ? '인터넷 연결을 확인해 주세요' : e.message); }
});
}, function (e) {
if (e.message === 'wiped') showMail('번호를 5번 틀려서 지웠어요. 이메일로 들어와 주세요');
else ui.bad('번호가 틀렸어요 (남은 기회 ' + e.left + '번)');
});
}, ['이메일로 들어가기', function () { showMail(''); }]);
}
function start() { if (window.RQ_PIN && RQ_PIN.has() && window.crypto && crypto.subtle) showPin(); else showMail(''); }
if (window.RQ_PIN) start();
else { var sp = document.createElement('script'); sp.src = '/rq-pin.js?v=1'; sp.onload = start; sp.onerror = function () { showMail(''); }; document.head.appendChild(sp); }
};
A.logout = function () { keep(null); var p = document.getElementById('rqaPill'); if (p) p.remove(); var q = document.getElementById('rqaPost'); if (q) q.remove(); };

if (window.RQ_SITELOCK) RQ_SITELOCK.admit(rpc, BLOG);   /* 잠겨 있어도 관리자는 바로 통과 */
/* ---------- 내 글 목록 ---------- */
A.list = function () {
var o = overlay('<div class="rqa-k">SCRIPTORIUM</div><h2 class="rqa-h">내 글</h2><div class="rqa-row" style="margin:0 0 10px"><button class="rqa-btn nw" type="button">✎ 새 글 쓰기</button><a class="rqa-btn g ex" href="https://tomycommander.github.io/viper.html" target="_blank" rel="noopener" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center">❞ 발췌 사이트</a><button class="rqa-btn g nt" type="button">공지 고치기</button><button class="rqa-btn g ph" type="button">사진 정리</button><button class="rqa-btn g mt" type="button">메타데이터 지우기</button><button class="rqa-btn g lk" type="button">사이트 잠금</button><button class="rqa-btn g bu" type="button">글 백업</button><button class="rqa-btn g vi" type="button">방문 기록</button><button class="rqa-btn g sz" type="button">저장공간</button><button class="rqa-btn g out" type="button">로그아웃</button></div><div class="rqa-list"><p style="color:#8a7f78">…</p></div>');
o.querySelector('.nw').onclick = function () { o.remove(); A.write(null); };
o.querySelector('.out').onclick = function () { A.logout(); o.remove(); };
o.querySelector('.ph').onclick = function () { o.remove(); A.photos(); };
o.querySelector('.nt').onclick = function () { o.remove(); A.notice(); };
o.querySelector('.mt').onclick = function () { o.remove(); RQ_META.panel({ overlay: overlay, token: token, url: URL0, key: C.key, blog: BLOG }); };
var KX = { overlay: overlay, rpc: rpc, token: token, url: URL0, key: C.key, blog: BLOG, list: A.list };
o.querySelector('.bu').onclick = function () { o.remove(); RQ_KEEP.backup(KX); };
o.querySelector('.vi').onclick = function () { o.remove(); RQ_KEEP.visits(KX); };
o.querySelector('.sz').onclick = function () { var b = this; if (window.RQ_SIZE) { o.remove(); return RQ_SIZE(KX); } b.disabled = true; var s = document.createElement('script'); s.src = '/rq-size.js?v=1'; s.onload = function () { b.disabled = false; o.remove(); RQ_SIZE(KX); }; s.onerror = function () { b.disabled = false; s.remove(); alert('저장공간 창을 못 불러왔어요. 다시 눌러 주세요'); }; document.head.appendChild(s); };
if (window.RQ_KEEP) RQ_KEEP.drafts(o, function (i, n, k) { A.write(i, n, null, k); });   /* 쓰다 만 글 */
o.querySelector('.lk').onclick = function () { o.remove(); RQ_SITELOCK.panel(rpc, BLOG, overlay); };
if (window.RQ_SITELOCK) RQ_SITELOCK.admit(rpc, BLOG);
var NT = {};   /* 공지 글 번호 */
Promise.all([rpc('admin_list_posts', { p_blog: BLOG }), rpc('admin_notices', { p_blog: BLOG }).catch(function () { return []; })]).then(function (two) {
(two[1] || []).forEach(function (n) { NT[n.id] = 1; });
var rows = (two[0] || []).filter(function (r) { return r.category !== '__banners'; });   /* 배너칸 숨은 글은 방명록 아래 [✎ 배너 고치기]에서 고쳐요 */
var L = o.querySelector('.rqa-list');
if (!rows || !rows.length) { L.innerHTML = '<p style="color:#8a7f78">아직 쓴 글이 없어요</p>'; return; }
L.innerHTML = rows.map(function (r) {
var tag = r.is_draft ? '임시저장' : r.visibility === 'protected' ? '보호' : r.visibility === 'private' ? '비공개' : '공개'; if (!r.is_draft && r.created_at && new Date(r.created_at) > new Date()) { var sd = new Date(r.created_at); tag = '예약 · ' + (sd.getMonth() + 1) + '/' + sd.getDate() + ' ' + ('0' + sd.getHours()).slice(-2) + ':' + ('0' + sd.getMinutes()).slice(-2) + ' · ' + tag; }
return '<a href="#" data-id="' + r.id + '"><span>' + esc(r.title || '(제목 없음)') + '</span><small>' + tag + ' · ' + (NT[r.id] ? '공지' : esc(r.category || '')) + '</small></a>';
}).join('');
L.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); o.remove(); A.write(+a.dataset.id, !!NT[a.dataset.id]); };
}).catch(function (e) { o.querySelector('.rqa-list').innerHTML = '<p class="rqa-msg">' + esc(e.message === 'login' ? '다시 로그인해 주세요' : e.message) + '</p>'; });
};

/* ---------- 공지 ---------- */
A.notice = function () {
var o = overlay('<div class="rqa-k">LUMEN IN TENEBRIS</div><h2 class="rqa-h">공지</h2><div class="rqa-row" style="margin:0 0 10px"><button class="rqa-btn nn" type="button">✎ 새 공지 쓰기</button><button class="rqa-btn g bk" type="button">내 글</button></div><div class="rqa-list"><p style="color:#8a7f78">…</p></div>'), L = o.querySelector('.rqa-list');
o.querySelector('.nn').onclick = function () { o.remove(); A.write(null, true); };
o.querySelector('.bk').onclick = function () { o.remove(); A.list(); };
rpc('admin_notices', { p_blog: BLOG }).then(function (rows) {
if (!rows || !rows.length) { L.innerHTML = '<p style="color:#8a7f78">아직 공지가 없어요</p>'; return; }
L.innerHTML = rows.map(function (r) { return '<a href="#" data-id="' + r.id + '"><span>' + esc(r.title || '(제목 없음)') + '</span><small>' + (r.is_draft ? '임시저장' : r.visibility === 'protected' ? '보호' : r.visibility === 'private' ? '비공개' : '공개') + ' · 눌러서 고치기</small></a>'; }).join('');
L.onclick = function (e) { var a = e.target.closest('a[data-id]'); if (!a) return; e.preventDefault(); o.remove(); A.write(+a.dataset.id, true); };
}).catch(function (e) { L.innerHTML = '<p class="rqa-msg">' + esc(e.message === 'login' ? '다시 로그인해 주세요' : e.message) + '</p>'; });
};

/* ---------- 글쓰기 ---------- */
function cats() {
var out = ['Les Confessions', 'Notes en marge', 'Le Reliquaire', 'Le Reliquaire/Vitraux', 'Le Reliquaire/Ex-voto'];
document.querySelectorAll('.tt_category a.link_item, .tt_category .sub_category_list a').forEach(function (a) {
var m = String(a.getAttribute('href') || '').match(/\/category\/([^?#]+)/), n = ''; if (!m) return; try { n = decodeURIComponent(m[1]).replace(/\+/g, ' ').trim(); } catch (e) { n = m[1]; } if (n && out.indexOf(n) < 0) out.push(n);   /* 하위 카테고리는 꼭 '부모/하위' 이름 전체로 */
});
return out;
}
/* 카테고리 고르기 칸 (누르면 목록이 떠요) — 하위 카테고리는 └ 로 */
function catOpt(n, t) { var i = n.indexOf('/'); return '<option value="' + esc(n) + '">' + esc(t || (i > -1 ? '\u00a0\u00a0└ ' + n.slice(i + 1) : n === 'Le Reliquaire' ? n + ' (사진 백업)' : n)) + '</option>'; }
function setCat(s, v) { v = fixCat(v); if (v === '카테고리 없음') s.options[0].value = v; if (![].some.call(s.options, function (p) { return p.value === v; })) s.insertAdjacentHTML('beforeend', catOpt(v)); s.value = v; }
/* 'Vitraux'처럼 하위 이름만 적어도 'Le Reliquaire/Vitraux'로 바로잡아요 (안 그러면 사진 백업 칸에 안 떠요) */
function fixCat(v) {
v = String(v || '').replace(/\s*\/\s*/g, '/').replace(/\s+/g, ' ').trim(); if (!v) return v; if (v === '사진 백업' || v === '사진백업') return 'Le Reliquaire';
var k = v.toLowerCase(), all = cats(), i; for (i = 0; i < all.length; i++) if (all[i].toLowerCase() === k) return all[i];
for (i = 0; i < all.length; i++) if (all[i].indexOf('/') > -1 && all[i].split('/').pop().toLowerCase() === k) return all[i];
return v;
}
A.write = function (id, ntc, add, auk) {   /* ntc: 공지 · add: 발췌에서 온 글 넣기 (rq-recv.js) · auk: 이어 쓸 자동 저장 (rq-keep.js) */
var cl = cats();
var o = overlay('<div class="rqa-k">SCRIPTORIUM</div><h2 class="rqa-h">' + (ntc ? (id ? '공지 고치기' : '새 공지') : id ? '글 고치기' : '새 글') + '</h2>' +
'<label>제목</label><input type="text" class="t" maxlength="200">' +
(ntc ? '<div style="display:none">' : '<div>') + '<label>카테고리</label><select class="c">' + catOpt('', '없음') + cl.map(function (n) { return catOpt(n); }).join('') + '</select></div>' +
'<div class="rqa-thw" style="display:none"><label>썸네일 <small style="opacity:.6">사진 백업 칸 목록에 보이는 사진</small></label><div style="display:flex;align-items:center;gap:8px;margin:4px 0 8px"><img class="rqa-thi" alt="" style="display:none;width:96px;height:48px;object-fit:cover;object-position:center 30%;border:1px solid #333"><button type="button" class="rqa-btn g thp" style="flex:none">썸네일 고르기</button><button type="button" class="rqa-btn g thx" style="flex:none;display:none">빼기</button></div><input type="file" accept="image/*" class="tf" style="display:none"></div>' +
'<label>공개 범위</label><div class="rqa-vis"><button type="button" data-v="public" class="on">공개</button><button type="button" data-v="protected">보호</button><button type="button" data-v="private">비공개</button></div>' +
'<label>예약 발행 <small style="opacity:.6">비우면 바로 발행 · 한국 시간</small></label><div style="display:flex;gap:8px;align-items:center;margin-bottom:6px"><span class="schw"><input type="datetime-local" class="pa" aria-label="예약 발행 날짜와 시간"><i class="schh" aria-hidden="true">날짜 · 시간 고르기</i></span><button type="button" class="rqa-btn g pax" style="flex:none">비우기</button></div><div class="pan" aria-live="polite" style="display:none"></div>' +
'<div class="pw" style="display:none"><label>글 비밀번호</label><input type="password" class="p" autocomplete="new-password" placeholder="' + (id ? '바꿀 때만 입력' : '') + '"><label>힌트</label><input type="text" class="h" placeholder="계정 생일"></div>' +
'<label>본문</label><div class="rqa-tb"><button type="button" data-c="bold"><b>B</b></button><button type="button" data-c="italic"><i>I</i></button><button type="button" data-c="red" style="color:#e05a4a">빨강</button><button type="button" data-c="ivory">기본색</button><button type="button" data-c="d3" title="3 대사">3 |</button><button type="button" data-c="d12" title="12 대사">12 |</button><button type="button" data-c="img">사진</button><button type="button" data-c="asc">아스키</button><button type="button" data-c="vid">영상</button><button type="button" data-c="yt">유튜브</button><button type="button" data-c="song">노래</button><button type="button" data-c="more">접은글</button><button type="button" data-c="spo">가리기</button><button type="button" data-c="fn">각주</button><button type="button" data-c="hr">✠ 구분선</button><button type="button" data-c="hblk">HTML 칸</button><button type="button" data-c="hfile" title="HTML 파일을 통째로 넣기">HTML 파일</button><button type="button" data-c="exc" title="쓰던 글을 발췌 사이트에 열기">❞ 발췌로</button><button type="button" data-c="html">HTML</button><button type="button" data-c="copy" style="display:none">전체 복사</button></div><textarea class="rqa-src" spellcheck="false" autocapitalize="off" autocorrect="off" style="display:none;width:100%;min-height:46vh;background:#0d0b0b;color:#ece4d6;border:1px solid #3a2a26;font:12px/1.5 ui-monospace,Menlo,monospace;padding:10px"></textarea>' +
'<div class="rqa-ed" contenteditable="true" data-ph="여기에 쓰세요. 한 줄에 「구절.」 「구절 사랑.」 「시.」를 쓰면 성경 책장 구절이 들어가요."></div><input type="file" accept="image/*" multiple style="display:none" class="f"><input type="file" accept="video/*" style="display:none" class="vf">' +
'<div class="rqa-msg"></div><div class="rqa-row"><button class="rqa-btn go" type="button">✠ 올리기</button><button class="rqa-btn g pvb" type="button">미리보기</button><button class="rqa-btn g dr" type="button">임시저장</button></div>');
var SR = ntc || !window.RQ_SERIES ? null : RQ_SERIES.field(o, id, { token: token, key: C.key, url: URL0, blog: BLOG });   /* 시리즈 칸 (rq-series.js) */
var ed = o.querySelector('.rqa-ed'), _hb = (function () { var e0 = o.querySelector('.rqa-ed');
 function mark() { e0.querySelectorAll('.rq-html').forEach(function (x) { if (x.getAttribute('contenteditable') !== 'false') x.setAttribute('contenteditable', 'false'); }); }
 new MutationObserver(mark).observe(e0, { childList: true, subtree: true });
 /* HTML 칸: 누르면 그 칸의 HTML만 고치는 창이 떠요 (티스토리 글쓰기의 HTML 블록처럼) */
 e0.addEventListener('click', function (ev) { var blk = ev.target.closest && ev.target.closest('.rq-html'); if (!blk || !e0.contains(blk)) return; ev.preventDefault();
  var w = document.createElement('div'); w.className = 'rqa-hb'; w.innerHTML = '<div class="rqa-hbb"><b>HTML 칸</b><textarea spellcheck="false" autocapitalize="off" autocorrect="off"></textarea><div class="rqa-row"><button class="rqa-btn ok" type="button">적용</button><button class="rqa-btn g cx" type="button">취소</button><button class="rqa-btn g rm" type="button">칸 지우기</button></div></div>';
  var ta = w.querySelector('textarea'); ta.value = /여기를 눌러 HTML을 넣으세요/.test(blk.textContent) && blk.children.length === 1 ? '' : blk.classList.contains('rq-page') ? RQ_PAGE.raw(blk) : blk.innerHTML; o.appendChild(w); setTimeout(function () { ta.focus(); }, 50);
  w.querySelector('.ok').onclick = function () { RQ_PAGE.apply(blk, ta.value); w.remove(); };
  w.querySelector('.cx').onclick = function () { w.remove(); };
  w.querySelector('.rm').onclick = function () { blk.remove(); w.remove(); }; });
 return 1; })(), msg = o.querySelector('.rqa-msg'), vis = 'public', wasDraft = !id, hasPw = false;
RQ_PAGE.watch(ed);
if (window.RQ_IMG) RQ_IMG.start(o, ed, upload, msg);   /* 사진 크기·자리, 아스키 */
if (window.RQ_SEND) RQ_SEND.start(o, ed, msg);   /* 쓰던 글을 발췌 사이트로 */
try { document.execCommand('defaultParagraphSeparator', false, 'p'); } catch (e) {}
function setVis(v) { vis = v; o.querySelectorAll('.rqa-vis button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === v); }); o.querySelector('.pw').style.display = v === 'protected' ? 'block' : 'none'; }
o.querySelector('.rqa-vis').onclick = function (e) { var b = e.target.closest('button'); if (b) setVis(b.dataset.v); };
o.querySelector('.rqa-tb').addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
o.querySelector('.rqa-tb').onclick = function (e) {
var b = e.target.closest('button'); if (!b) return; var c = b.dataset.c; ed.focus(); if (c === 'hblk') { document.execCommand('insertHTML', false, '<div class="rq-html" contenteditable="false"><p>여기를 눌러 HTML을 넣으세요</p></div><p><br></p>'); return; }
if (c === 'bold' || c === 'italic') document.execCommand(c);
else if (c === 'red') document.execCommand('foreColor', false, '#c8141e');
else if (c === 'ivory') document.execCommand('removeFormat');
else if (c === 'hr') document.execCommand('insertHTML', false, '<hr class="rq-x"><p><br></p>');
else if (c === 'fn') { var sl = getSelection(), rg = sl.rangeCount ? sl.getRangeAt(0).cloneRange() : null; var tx = prompt('각주 내용 (글에서 † 표시를 누르면 보여요)'); if (tx && tx.trim()) { ed.focus(); if (rg) { sl.removeAllRanges(); sl.addRange(rg); rg.collapse(false); sl.removeAllRanges(); sl.addRange(rg); } document.execCommand('insertHTML', false, '<sup class="rq-fn" data-fn="' + tx.trim().replace(/[&<>"]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[x]; }) + '">†</sup>\u200b'); } }
else if (c === 'spo') { var st = String(getSelection()).replace(/[&<>]/g, function (x) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[x]; }); document.execCommand('insertHTML', false, '<span class="rq-spo">' + (st || '가릴 글자') + '</span>\u200b'); }
else if (c === 'more') document.execCommand('insertHTML', false, '<div data-ke-type="moreLess"><a class="btn-toggle-moreless">접은글 제목</a><div class="moreless-content"><p>접은글 내용</p></div></div><p><br></p>');
else if (c === 'd3' || c === 'd12') { /* 대사 줄: 3 | 만 넣어요 (따옴표 없이) */ ed.focus(); document.execCommand('insertText', false, (c === 'd3' ? '3' : '12') + ' | '); }
else if (c === 'img') o.querySelector('.f').click();
else if (c === 'vid') o.querySelector('.vf').click();
else if (c === 'hfile') RQ_PAGE.pick(ed, msg);
else if (c === 'song') { if (window.RQ_SONG) RQ_SONG.add(ed, msg); }
else if (c === 'yt') { var yu = prompt('유튜브 링크를 붙여 넣으세요'); if (!yu) return; var ym = String(yu).match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/); if (!ym) { msg.textContent = '유튜브 링크를 알아보지 못했어요'; return; } ed.focus(); document.execCommand('insertHTML', false, '<div class="rq-yt" data-yt="' + ym[1] + '"><iframe src="https://www.youtube-nocookie.com/embed/' + ym[1] + '?playsinline=1&rel=0" title="YouTube" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div><p><br></p>'); }
else if (c === 'html') { var sr = o.querySelector('.rqa-src'), cb = o.querySelector('[data-c="copy"]'); if (sr.style.display === 'none') { sr.value = RQ_PAGE.source(ed); sr.style.display = ''; ed.style.display = 'none'; cb.style.display = ''; b.textContent = '보통 화면'; sr.oninput = function () { RQ_PAGE.put(ed, sr.value); }; } else { RQ_PAGE.put(ed, sr.value); sr.style.display = 'none'; ed.style.display = ''; cb.style.display = 'none'; b.textContent = 'HTML'; } }
else if (c === 'copy') { var sr2 = o.querySelector('.rqa-src'); sr2.focus(); sr2.select(); sr2.setSelectionRange(0, sr2.value.length); var okc = false; try { okc = document.execCommand('copy'); } catch (er) {} if (navigator.clipboard) navigator.clipboard.writeText(sr2.value).then(function () { b.textContent = '복사됨 ✓'; }, function () { b.textContent = okc ? '복사됨 ✓' : '길게 눌러 복사'; }); else b.textContent = okc ? '복사됨 ✓' : '길게 눌러 복사'; setTimeout(function () { b.textContent = '전체 복사'; }, 2500); }
};
/* 발췌 사이트에서 가져온 글쓰기 기능 (글꼴·크기·색·형광펜·가리기·정렬·인용·되돌리기·바꾸기) */
(function () { function go() { window.RQ_EDX(o, ed); } if (window.RQ_EDX) go(); else { var sx = document.createElement('script'); sx.src = '/rq-edx.js?v=32'; sx.onload = go; document.head.appendChild(sx); } })();
/* 썸네일 칸: 카테고리가 Le Reliquaire(사진 백업, 하위 포함)일 때만 보여요. 본문 맨 앞 <img class="rq-thumb"> 로 저장 (글에서는 안 보임) */
var thU = '', thW = o.querySelector('.rqa-thw'), thI = o.querySelector('.rqa-thi'), thX = o.querySelector('.thx');
function thSet(u) { thU = u || ''; thI.src = thU || ''; thI.style.display = thU ? '' : 'none'; thX.style.display = thU ? '' : 'none'; }
function thCat() { thW.style.display = /^Le Reliquaire/i.test(fixCat(o.querySelector('.c').value)) ? '' : 'none'; }
function thLoad() { if (window.RQ_SONG) RQ_SONG.deco(ed); var t = ed.querySelector('img.rq-thumb'); if (t) { thSet(t.getAttribute('src')); var pp = t.parentNode; t.remove(); if (pp && pp !== ed && !pp.textContent.trim() && !pp.querySelector('img')) pp.remove(); } thCat(); }
o.querySelector('.c').addEventListener('input', thCat); o.querySelector('.c').addEventListener('change', function () { this.value = fixCat(this.value); thCat(); });
o.querySelector('.thp').onclick = function () { o.querySelector('.tf').click(); };
thX.onclick = function () { thSet(''); }; thCat();
o.querySelector('.tf').onchange = function () { var f0 = this.files[0]; this.value = ''; if (!f0) return; msg.style.color = '#8a7f78'; msg.textContent = '썸네일 올리는 중…';
 shrink(f0).then(function (r) { return upload(r.b, r.ext); }).then(function (u) { thSet(u); msg.textContent = ''; msg.style.color = ''; }, function (e) { msg.style.color = ''; msg.textContent = '썸네일 올리기 실패: ' + e.message; }); };
/* 영상 올리기: 줄이지 않고 그대로 올려요 (아이폰 .mov 도 그대로) */
o.querySelector('.vf').onchange = function () { var v0 = this.files[0]; this.value = ''; if (!v0) return; if (v0.size > 50 * 1024 * 1024) { msg.textContent = '영상이 너무 커요 (50MB까지)'; return; } msg.style.color = '#8a7f78'; msg.textContent = '영상 올리는 중… (' + Math.round(v0.size / 1048576) + 'MB)';
 var ve = ((v0.name.match(/\.\w+$/) || ['.mp4'])[0]).toLowerCase();
 upload(v0, ve).then(function (u) { ed.focus(); document.execCommand('insertHTML', false, '<p><video src="' + u + '" controls playsinline preload="metadata"></video></p><p><br></p>'); msg.textContent = ''; msg.style.color = ''; }, function (e) { msg.style.color = ''; msg.textContent = '영상 올리기 실패: ' + e.message; }); };
o.querySelector('.f').onchange = function () {
var fs = [].slice.call(this.files); this.value = '';
fs.reduce(function (p, f) {
return p.then(function () { msg.style.color = '#8a7f78'; msg.textContent = '사진 줄여서 올리는 중…'; return shrink(f); })
.then(function (r) { return upload(r.b, r.ext); })
.then(function (u) { ed.focus(); document.execCommand('insertHTML', false, '<p><img src="' + u + '" alt=""></p><p><br></p>'); });
}, Promise.resolve()).then(function () { msg.textContent = ''; msg.style.color = ''; }, function (e) { msg.style.color = ''; msg.textContent = '사진 올리기 실패: ' + e.message; });
};
/* 저장할 본문 (미리보기도 똑같은 걸 써요) */
function outBody() { return ((thU && /^Le Reliquaire/i.test(fixCat(o.querySelector('.c').value)) ? '<p><img class="rq-thumb" src="' + thU + '" alt=""></p>' : '') + clean()).replace(/<div[^>]*data-ke-type="moreLess"[^>]*>/g, function (t) { return t.replace(/\sclass="([^"]*)"/, function (_, c) { c = c.replace(/\bopen\b/, '').trim(); return c ? ' class="' + c + '"' : ''; }); }); }
/* 미리보기: 올리기 전에 진짜 글 화면 그대로 (아무것도 저장 안 해요) */
o.__pv = function () {
if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
var pa = o.querySelector('.pa').value, pd = pa ? new Date(pa) : null;
window.RQ_PV = { id: id || -1, title: o.querySelector('.t').value.trim() || '(제목 없음)', category: fixCat(o.querySelector('.c').value), is_notice: !!ntc, pv: outBody(), created_at: pd && !isNaN(pd) ? pd.toISOString() : null };
var w = document.createElement('div'); w.className = 'rqa-pv'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '미리보기');
w.innerHTML = '<div class="pvh"><b>미리보기</b><button type="button" class="pvc">더 고치기</button><button type="button" class="pvg"></button></div><iframe title="글 미리보기" src="p.html?pv&v=' + Date.now() + '"></iframe>';
w.querySelector('.pvg').textContent = o.querySelector('.rqa-btn.go').textContent.replace(/^✠\s*/, '');
w.querySelector('.pvc').onclick = function () { w.remove(); };
w.querySelector('.pvg').onclick = function () { w.remove(); var g = o.querySelector('.rqa-btn.go'); g.scrollIntoView({ block: 'center' }); g.click(); };
o.appendChild(w);
};
function clean() { var d = document.createElement('div'); d.innerHTML = ed.innerHTML; RQ_PAGE.strip(d); if (window.RQ_IMG) RQ_IMG.strip(d); if (window.RQ_SONG) RQ_SONG.strip(d); d.querySelectorAll('.rq-html').forEach(function (x) { x.removeAttribute('contenteditable'); });
[].slice.call(d.childNodes).forEach(function (n) {
if (n.nodeType === 3 && n.nodeValue.trim()) { var p = document.createElement('p'); p.textContent = n.nodeValue; d.replaceChild(p, n); }
else if (n.nodeType === 1 && n.tagName === 'DIV' && !n.attributes.length) { var q = document.createElement('p'); q.innerHTML = n.innerHTML; d.replaceChild(q, n); }
});
while (d.lastElementChild && /^(<br>)?$/.test(d.lastElementChild.innerHTML.trim()) && d.lastElementChild.tagName === 'P') d.removeChild(d.lastElementChild);
return d.innerHTML;
}
function save(draft) {
msg.textContent = '';
var t = o.querySelector('.t').value.trim(), pw = o.querySelector('.p').value;
if (!t) { msg.textContent = '제목을 써 주세요'; return; }
var bad = RQ_PAGE.ready(o, ed); if (bad && !draft) { msg.textContent = bad; msg.scrollIntoView({ block: 'center' }); alert(bad); return; }   /* 빈 글이 그냥 올라가지 않게 */
if (vis === 'protected' && !pw && !hasPw) { msg.textContent = '보호글은 비밀번호가 필요해요'; return; }
var paV = o.querySelector('.pa').value, paD = paV ? new Date(paV) : null;
if (paD && isNaN(paD)) { msg.textContent = '예약 시간을 다시 골라 주세요'; return; }
if (paD && paD <= new Date() && !wasSch && !draft) { msg.style.color = ''; msg.textContent = '예약 시간이 이미 지났어요. 다시 고르거나 비우기를 눌러 주세요'; msg.scrollIntoView({ block: 'center' }); return; }   /* 실수로 바로 올라가지 않게 */
if (paD && paD <= new Date()) paD = null;
var pubAt = paD ? paD.toISOString() : (wasSch && !draft ? new Date().toISOString() : null);
var bt = o.querySelectorAll('.rqa-btn'); bt.forEach(function (b) { b.disabled = true; });
var SV = { p_publish_at: pubAt, p_id: id, p_blog: BLOG, p_title: t, p_category: fixCat(o.querySelector('.c').value), p_body: outBody(), p_visibility: vis, p_hint: o.querySelector('.h').value.trim() || null, p_is_draft: !!draft, p_pw: pw || null };
if (au) au.mark();
/* 새 공지는 임시로 먼저 만들고 공지 표시를 단 다음 올려요 (잠깐이라도 보통 글 목록에 뜨지 않게) */
(ntc && !id ? (SV.p_is_draft = true, rpc('save_post', SV).then(function (nid) { id = nid; return rpc('set_notice', { p_id: nid, p_blog: BLOG }).then(function () { if (draft) return nid; SV.p_id = nid; SV.p_is_draft = false; return rpc('save_post', SV); }); })) : rpc('save_post', SV))
.then(function (nid) { id = nid; return SR ? SR.save(nid).then(function () { return nid; }) : nid; })
.then(function (nid) {
id = nid; hasPw = hasPw || !!pw; if (au) { if (draft || paD) au.saved(nid); else au.done(); }
try { sessionStorage.removeItem('rqh-u' + nid); sessionStorage.removeItem('rq-nb' + nid); } catch (e) {}
if (draft) { msg.style.color = '#8a7f78'; msg.textContent = '임시저장했어요 ✠'; bt.forEach(function (b) { b.disabled = false; }); return; }
if (paD) { wasSch = true; msg.style.color = '#8a7f78'; msg.textContent = '예약했어요 ✠ ' + (paD.getMonth() + 1) + '/' + paD.getDate() + ' ' + ('0' + paD.getHours()).slice(-2) + ':' + ('0' + paD.getMinutes()).slice(-2) + ' 에 올라가요'; bt.forEach(function (b) { b.disabled = false; }); return; }
o.remove();
if (ntc) { if (vis === 'private') A.notice(); else location.href = 'p.html?o&t=' + Date.now(); return; }
if (vis === 'private') { A.list(); return; }
location.href = 'p.html?i=' + nid + '&t=' + Date.now();
})
.catch(function (e) { bt.forEach(function (b) { b.disabled = false; }); msg.style.color = ''; msg.textContent = e.message === 'login' ? '로그인이 풀렸어요. 오른쪽 아래 ✠를 눌러 다시 로그인해 주세요' : '저장이 안 됐어요: ' + e.message; });
}
/* 자동 저장 (rq-keep.js): 이 기기에 3초마다 */
var au = null;
function auto() { if (!window.RQ_KEEP) return; au = RQ_KEEP.start({ o: o, ed: ed, id: id, ntc: ntc, key: auk, quiet: !!add,
get: function () { return { t: o.querySelector('.t').value, c: o.querySelector('.c').value, h: o.querySelector('.h').value, pa: o.querySelector('.pa').value, v: vis, th: thU, b: clean(), sr: SR ? SR.get() : null }; },
set: function (d) { o.querySelector('.t').value = d.t || ''; setCat(o.querySelector('.c'), d.c); o.querySelector('.h').value = d.h || ''; o.querySelector('.pa').value = d.pa || ''; sch(); if (SR) SR.set(d.sr); setVis(d.v || 'public'); ed.innerHTML = d.b || ''; thSet(''); thLoad(); if (d.th) thSet(d.th); var sr = o.querySelector('.rqa-src'); if (sr.style.display !== 'none') sr.value = RQ_PAGE.source(ed); } }); }
/* 예약 발행 칸 */
var wasSch = false, paI = o.querySelector('.pa'); o.querySelector('.pax').onclick = function () { paI.value = ''; sch(); };
/* 고른 시간 보여 주기 + 올리기 단추를 '예약하기'로 */
function sch() {
var d = paI.value ? new Date(paI.value) : null, ok = d && !isNaN(d), fu = ok && d > new Date(), n = o.querySelector('.pan'), H = ok ? d.getHours() : 0;
paI.parentNode.classList.toggle('sch0', !ok); o.querySelector('.pax').style.display = ok ? '' : 'none'; n.style.display = ok || wasSch ? '' : 'none'; if (/예약/.test(msg.textContent)) msg.textContent = '';
n.textContent = !ok ? (wasSch ? '올리기를 누르면 바로 올라가요' : '') : fu ? (d.getFullYear() !== new Date().getFullYear() ? d.getFullYear() + '년 ' : '') + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + '일월화수목금토'.charAt(d.getDay()) + '요일 ' + (H < 12 ? '오전 ' : '오후 ') + (H % 12 || 12) + ':' + ('0' + d.getMinutes()).slice(-2) + '에 올라가요' : '이미 지난 시간이에요';
[].forEach.call(o.querySelectorAll('.rqa-btn.go,.rqx-act .up'), function (b) { b.textContent = fu ? '예약하기' : '올리기'; });
}
o.__sch = sch; paI.addEventListener('input', sch); paI.addEventListener('change', sch); sch();
function locDT(d) { d = new Date(d); var z = function (n) { return ('0' + n).slice(-2); }; return d.getFullYear() + '-' + z(d.getMonth() + 1) + '-' + z(d.getDate()) + 'T' + z(d.getHours()) + ':' + z(d.getMinutes()); }
o.querySelector('.go').onclick = function () { save(false); };
o.querySelector('.dr').onclick = function () { save(true); };
o.querySelector('.pvb').onclick = o.__pv;
if (id) rpc('admin_get_post', { p_id: id }).then(function (r) {
r = r && r[0]; if (!r) { msg.textContent = '글을 찾지 못했어요'; return; }
o.querySelector('.t').value = r.title || ''; setCat(o.querySelector('.c'), r.category); o.querySelector('.h').value = r.hint || '';
if (r.created_at && new Date(r.created_at) > new Date()) { o.querySelector('.pa').value = locDT(r.created_at); wasSch = !r.is_draft; } sch();
ed.innerHTML = r.body || ''; thLoad(); hasPw = !!r.has_pw; wasDraft = r.is_draft; setVis(r.visibility || 'public'); auto(); if (add) add(o, ed);
}).catch(function (e) { msg.textContent = e.message; });
else { auto(); if (add) add(o, ed); }
};
A.host = function () {
var h = 0; document.querySelectorAll('a[href]').forEach(function (a) { if (h) return; var m = (a.getAttribute('href') || '').match(/^(?:https?:\/\/[^\/]+)?\/(\d+)$/); if (m && m[1] !== '3' && m[1] !== '16' && !/rqp=/.test(a.href)) h = m[1]; });
return h;
};

/* ---------- 로그인했을 때 보이는 단추 ---------- */
function mount() {
if (!sess()) return;
if (!document.getElementById('rqaPill')) {
var b = document.createElement('button'); b.id = 'rqaPill'; b.type = 'button'; b.innerHTML = '<b>✎</b>scriptorium';
b.onclick = function () { A.list(); };
document.body.appendChild(b);
/* 자리: retour 옆, 'rosarium 목록' 단추가 있으면 그 옆. 화면이 좁아 넘치면 retour 아래 줄로 */
var place = function () { var r = document.getElementById('rqBack'), n = document.getElementById('rqNavBtn'), a = n && n.getBoundingClientRect().width ? n : r;
if (!a || !a.getBoundingClientRect().width) { b.style.left = 'calc(12px + env(safe-area-inset-left))'; b.style.top = ''; return; }
var q = a.getBoundingClientRect(), L = Math.round(q.right + 8);
if (L + b.offsetWidth > (document.documentElement.clientWidth || window.innerWidth) - 8) { var s = (r || a).getBoundingClientRect(); b.style.left = Math.round(s.left) + 'px'; b.style.top = Math.round(s.bottom + 8) + 'px'; }
else { b.style.left = L + 'px'; b.style.top = ''; } };
place(); var pn = 0, pi = setInterval(function () { place(); if (++pn > 30) clearInterval(pi); }, 400);
window.addEventListener('load', place); window.addEventListener('resize', place); if (document.fonts && document.fonts.ready) document.fonts.ready.then(place);
}
/* 공지 화면에서는 공지마다 고치기 단추 */
var nt1 = document.querySelector('article.notice[data-rqid]'); if (nt1 && innerWidth < 700) nt1.style.setProperty('margin-top', '64px', 'important');
document.querySelectorAll('article.notice[data-rqid]').forEach(function (a) { var h = a.querySelector('.info-box'); if (!h || a.querySelector('.rqa-ne')) return; var e = document.createElement('button'); e.type = 'button'; e.className = 'rqa-ne'; e.textContent = '✎ 고치기'; e.style.cssText = 'margin-top:8px;padding:6px 12px;border:1px solid rgba(236,228,214,.25);background:none;color:#ece4d6;font:13px "Nanum Myeongjo",serif;cursor:pointer'; e.onclick = function () { A.write(+a.getAttribute('data-rqid'), true); }; h.appendChild(e); });
var m = location.search.match(/[?&]rqp=(\d+)/);
if (m && !document.getElementById('rqaPost')) {
var pid = +m[1], w = document.createElement('div'); w.id = 'rqaPost';
w.innerHTML = '<button type="button" class="e">✎ 수정</button><button type="button" class="d">✕ 삭제</button>';
w.querySelector('.e').onclick = function () { A.write(pid); };
w.querySelector('.d').onclick = function () {
if (!confirm('이 글을 지울까요? 댓글도 같이 지워져요.')) return;
rpc('delete_post', { p_id: pid, p_blog: BLOG }).then(function () { location.href = '/category'; }, function (e) { alert('지우지 못했어요: ' + e.message); });
};
document.body.appendChild(w);
var dk = document.querySelector('.article .article-post-btn'); if (dk && !dk.children.length) { w.className = 'dock'; dk.before(w); }   /* 읽는 동안은 오른쪽 아래에 떠 있다가 글 끝에서는 구분선 위 제자리에 */
}
}

/* ---------- 들어가는 곳: ① 오른쪽 아래 ✠ 단추 (첫 화면 포함 모든 화면) · ③ 묵주 끝 십자가 ---------- */
function door() { if (sess()) A.list(); else A.login(); }
A.door = door;
/* ---------- 옛 블로그 사진·링크 정리 (관리자 전용 · 내 글 목록의 '사진 정리' 또는 주소 끝 ?rqphotos) ---------- */
A.rpc = rpc; A.upload = upload;
var OLDH = /(?:kakaocdn\.net|daumcdn\.net|tistory\.com)/i, OLDBLOG = /^(?:https?:)?\/\/altair\.tistory\.com/i;
function norm(u) { u = String(u || '').trim().replace(/^\/\//, 'https://'); var m = u.match(/[?&]fname=([^&]+)/); if (m && /daumcdn\.net\/thumb/i.test(u)) { try { return decodeURIComponent(m[1]); } catch (e) {} } return u; }
var IMGK = ['src', 'data-src', 'data-url', 'data-phocus', 'data-lazy-src', 'data-original'];
function oldUrls(body) {
var box = document.createElement('div'); box.innerHTML = body; var u = {};
box.querySelectorAll('*').forEach(function (el) {
IMGK.forEach(function (k) { var v = el.getAttribute(k); if (v && OLDH.test(v) && !OLDBLOG.test(v)) u[norm(v)] = 1; });
['srcset', 'data-srcset'].forEach(function (k) { var v = el.getAttribute(k); if (v && OLDH.test(v)) { var f = v.trim().split(/\s+/)[0]; if (f) u[norm(f)] = 1; } });
var st = el.getAttribute('style'); if (st) st.replace(/url\((['"]?)([^'")]+)\1\)/g, function (a, q, x) { if (OLDH.test(x)) u[norm(x)] = 1; return a; });
});
return Object.keys(u);
}
function grab(u) {
var tries = [u]; if (/blog\.kakaocdn\.net/i.test(u)) tries.push('https://img1.daumcdn.net/thumb/R1280x0/?fname=' + encodeURIComponent(u));
return tries.reduce(function (p, x) { return p.catch(function () { return fetch(x, { mode: 'cors', credentials: 'omit' }).then(function (r) { if (!r.ok) throw 0; return r.blob(); }).then(function (b) { if (!b.size || !/^image\//.test(b.type)) throw 0; return b; }); }); }, Promise.reject());
}
function fixBody(body, map) {
var box = document.createElement('div'); box.innerHTML = body; var left = 0, links = 0;
box.querySelectorAll('*').forEach(function (el) {
var h = el.getAttribute('href'); if (h && OLDBLOG.test(h)) { el.setAttribute('href', h.replace(OLDBLOG, '') || '/'); links++; }
else if (h && OLDH.test(h) && map[norm(h)]) el.setAttribute('href', map[norm(h)]);
IMGK.forEach(function (k) { var v = el.getAttribute(k); if (!v || !OLDH.test(v)) return; var n = map[norm(v)]; if (n) el.setAttribute(k, n); else if (k === 'src' || k === 'data-src') left++; });
['srcset', 'data-srcset'].forEach(function (k) { var v = el.getAttribute(k); if (!v || !OLDH.test(v)) return; var s = el.getAttribute('src'); if (s && !OLDH.test(s)) el.removeAttribute(k); });
var oe = el.getAttribute('onerror'); if (oe && OLDH.test(oe)) el.removeAttribute('onerror');
var st = el.getAttribute('style'); if (st && OLDH.test(st)) { st = st.replace(/url\((['"]?)([^'")]+)\1\)/g, function (a, q, x) { var n = OLDH.test(x) && map[norm(x)]; if (!n && OLDH.test(x)) left++; return n ? 'url(' + q + n + q + ')' : a; }); el.setAttribute('style', st); }
});
return { body: box.innerHTML, left: left, links: links };
}
A.photos = function () {
if (!sess()) { A.login(); return; }
var o = overlay('<div class="rqa-k">PURGATIO</div><h2 class="rqa-h">사진 정리</h2>' +
'<p style="margin:0 0 14px;color:#a89c90;font-size:13.5px;line-height:1.8">모든 글을 열어서, 아직 옛 블로그 서버에 남아 있는 사진을 Supabase로 옮기고 옛 블로그 주소로 된 링크를 이 사이트 주소로 바꿔요. 글 내용은 그대로예요.<br>끝에 <b>남은 사진 0</b>이 나오면 옛 블로그를 지워도 사진이 깨지지 않아요.</p>' +
'<div class="rqa-row" style="margin-top:0"><button class="rqa-btn" type="button" id="phGo">✠ 찾아서 옮기기</button><span id="phS" style="font-size:13px;color:#a89c90"></span></div><div id="phL" style="margin-top:10px;font-size:12.5px;line-height:1.9;color:#8a7f78"></div>');
var $ = function (id) { return o.querySelector('#' + id); }, busy = false;
$('phGo').onclick = function () {
if (busy) return; busy = true; var S = $('phS'), L = $('phL'); L.innerHTML = ''; S.textContent = '글 목록 읽는 중…';
var T = { posts: 0, moved: 0, left: 0, links: 0, fail: 0 }, bad = [];
rpc('admin_list_posts', { p_blog: BLOG }).then(function (rows) {
rows = rows || []; var i = 0;
return rows.reduce(function (p, r) {
return p.then(function () {
i++; S.textContent = i + ' / ' + rows.length;
return rpc('admin_get_post', { p_id: r.id }).then(function (g) {
var q = g && g[0]; T.posts++; if (!q || !q.body) return;
var us = oldUrls(q.body); if (!us.length && !/altair\.tistory\.com/i.test(q.body)) return;
var map = {}, mv = 0;
return us.reduce(function (pp, u) { return pp.then(function () { return grab(u).then(function (b) { var ext = (b.type.split('/')[1] || 'jpg').replace('jpeg', 'jpg').replace(/[^a-z0-9]/g, ''); return upload(b, '.' + ext); }).then(function (nu) { map[u] = nu; mv++; }, function () {}); }); }, Promise.resolve())
.then(function () {
var f = fixBody(q.body, map), line = document.createElement('div');
line.textContent = (q.title || '(제목 없음)') + ' — 옮긴 사진 ' + mv + (f.links ? ' · 고친 링크 ' + f.links : '') + (f.left ? ' · 남은 사진 ' + f.left : '');
line.style.color = f.left ? '#d0534a' : '#7fae7a'; L.appendChild(line);
T.moved += mv; T.left += f.left; T.links += f.links; if (f.left) bad.push(q.title || r.id);
if (f.body === q.body) return;
return rpc('save_post', { p_id: r.id, p_blog: BLOG, p_title: q.title, p_category: q.category || '', p_body: f.body, p_visibility: q.visibility || 'public', p_hint: q.hint || null, p_is_draft: !!q.is_draft, p_pw: null })
.then(function () { try { sessionStorage.removeItem('rqh-u' + r.id); } catch (e) {} }, function (e) { T.fail++; line.style.color = '#d0534a'; line.textContent += ' · 저장 실패 (' + e.message + ')'; });
});
});
});
}, Promise.resolve());
}).then(function () {
busy = false;
S.style.color = T.left || T.fail ? '#d0534a' : '#7fae7a';
S.textContent = '글 ' + T.posts + '개 확인 — 옮긴 사진 ' + T.moved + ' · 고친 링크 ' + T.links + ' · 남은 사진 ' + T.left + (T.fail ? ' · 저장 실패 ' + T.fail : '');
var e = document.createElement('p'); e.style.cssText = 'margin:14px 0 0;font-size:13.5px;line-height:1.8;color:' + (T.left || T.fail ? '#d0534a' : '#7fae7a');
e.textContent = T.left || T.fail ? '빨간 글은 옛 서버가 사진을 내주지 않았어요. 그 글을 열어 사진을 지우고 「사진」 단추로 다시 올려 주세요. 그 전에는 옛 블로그를 지우지 마세요.' : '남은 사진이 없어요. 이제 옛 블로그를 지워도 돼요 ✠';
L.appendChild(e);
}, function (e) { busy = false; S.textContent = '멈췄어요: ' + (e.message === 'login' ? '다시 로그인해 주세요' : e.message); });
};
};
if (/[?&]rq(?:migrate|photos)/.test(location.search)) setTimeout(function () { A.photos(); }, 600);

function candle() {
if (document.getElementById('rqaDoor')) return;
var b = document.createElement('button'); b.id = 'rqaDoor'; b.type = 'button'; b.setAttribute('aria-label', 'scriptorium'); b.textContent = '✠';
b.onclick = function (e) { e.stopPropagation(); door(); };
document.documentElement.appendChild(b);   /* body 밖에 붙여서 첫 화면이 덮어도 보여요 */
}
document.addEventListener('click', function (e) {
var t = e.target; if (!t || !t.closest) return;
if (t.closest('.ros-cross')) { e.preventDefault(); door(); return; }
var w = t.closest('.ros-wrap'); if (!w || t.closest('.ros-bead')) return;
var r = w.getBoundingClientRect();
if (e.clientY > r.bottom - 90 && Math.abs(e.clientX - (r.left + r.width / 2)) < 50) { e.preventDefault(); door(); }   /* 3D 묵주 맨 아래 십자가 자리 */
}, true);

})();

/* ✠ 종이 화면용 관리자 창: 하는 일은 위(원래 코드) 그대로, 자리만 다시 놓아요. 모양은 adm.css */
(function(){var W={CLAUSTRUM:'Claus<i>trum</i>',SCRIPTORIUM:'Scrip<i>torium</i>','LUMEN IN TENEBRIS':'Scrip<i>torium</i>',PURGATIO:'Pur<i>gatio</i>'};
function el(t,c,h){var e=document.createElement(t);if(c)e.className=c;if(h!=null)e.innerHTML=h;return e}
/* 도구줄(rq-edx.js)이 붙으면: 폰은 접어 두고, 그림글자는 글자만 */
function dock(o,D){var n=0,t=setInterval(function(){var a=D.querySelector('.rqx-act');if(!a){if(++n>80)clearInterval(t);return}clearInterval(t);var fix=function(){[].forEach.call(D.querySelectorAll('.rqx-act button,.rqx-dock [data-c=hr]'),function(b){[].forEach.call(b.childNodes,function(c){if(c.nodeType===3&&/[📖✠▾▸▴]/u.test(c.nodeValue))c.nodeValue=c.nodeValue.replace(/[📖✠▾▸▴]\s*/gu,'')})})};fix();new MutationObserver(fix).observe(a,{childList:true,subtree:true,characterData:true});
 if(!matchMedia('(min-width:760px)').matches){var f=a.querySelector('.fd');if(f&&!D.querySelector('.rqx-dock').classList.contains('fold'))f.click()}},50)}
function dress(o){var B=o.querySelector('.rqa-box');if(!B||o.__d)return;o.__d=1;var k=B.querySelector('.rqa-k'),h=B.querySelector('.rqa-h');if(!k||!h)return;var kt=k.textContent.trim(),ht=h.textContent.trim(),wr=!!B.querySelector('.rqa-ed'),li=!!B.querySelector('.rqa-list');
 var hd=el('div','ah','<span class="rqa-c"></span><h1 class="rqa-t1">'+(W[kt]||kt.charAt(0)+kt.slice(1).toLowerCase())+'</h1>');hd.firstChild.textContent=ht;k.replaceWith(hd);h.remove();o.classList.add('pa',wr?'aw':li?'al':'ax');
 var x=o.querySelector('.rqa-x');x.innerHTML='<svg viewBox="0 0 16 24" fill="currentColor"><path d="M6.300 0h3.400L8.800 6.300 16 5.500v3.400L8.800 8.100 9.900 24H6.100L7.200 8.100 0 8.900V5.500L7.200 6.300z"/></svg>';
 if(wr){var T=el('div','at'),S=el('div','as'),D=el('div','ab'),n=hd.nextSibling,m='t';while(n){var z=n.nextSibling;if(n.nodeType===1){if(m==='t'&&n.tagName==='DIV')m='s';if(m==='s'&&n.tagName==='LABEL'&&n.textContent.trim()==='본문')m='b';(m==='t'?T:m==='s'?S:D).appendChild(n)}n=z}
  T.querySelector('input').placeholder='제목';B.append(T,S,D);var mg=D.querySelector('.rqa-msg');if(mg)D.prepend(mg);var pa=S.querySelector('.pa');if(pa)pa.closest('div').classList.add('dt_');S.querySelectorAll(':scope>label').forEach(function(l){if(/^예약/.test(l.textContent))l.firstChild.nodeValue='예약 발행'});var g=B.querySelector('.go');if(g&&g.textContent!=='예약하기')g.textContent='올리기';dock(o,D)}
 else if(!li){B.querySelectorAll('.rqa-mail label').forEach(function(l){l.textContent=l.textContent==='email'?'이메일':'비밀번호'});var q=B.querySelector('.rqa-mail .go');if(q)q.textContent='들어가기'}
 else if(li){var r=B.querySelector('.rqa-row');if(!r)return;var nw=r.querySelector('.nw,.nn');hd.after(r);if(nw)nw.textContent=nw.textContent.replace(/^✎\s*/,'')}}
new MutationObserver(function(l){l.forEach(function(m){m.addedNodes.forEach(function(n){if(n.classList&&n.classList.contains('rqa-ov'))dress(n)})})}).observe(document.documentElement,{childList:true});
})();
