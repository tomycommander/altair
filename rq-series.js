/* ✠ 시리즈: 카테고리 없이 이름이 같은 글끼리 묶어요. 글쓰기 창의 '시리즈' 칸 · 글 위의 편 목록 · 글 끝의 이전/다음 편 · 묵주 목록의 편 번호.
   저장 자리는 posts.tags 안의 'series:이름|번호' (다른 태그는 그대로 둠). 읽는 쪽 목록은 index.html 이 RQ_SER 로 넘겨줘요 */
(function () {
if (window.RQ_SERIES) return;
var FONT = '"Nanum Myeongjo",serif', LAT = '"Cormorant Garamond",serif';
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function rom(n) { n = +n; if (!(n > 0 && n < 4000)) return String(n || ''); var o = ''; [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']].forEach(function (p) { while (n >= p[0]) { o += p[1]; n -= p[0]; } }); return o; }
function of(tags) { var m = String(tags || '').match(/(?:^|,)\s*series:([^,|]+)\|(\d+)/); return m ? { name: m[1].trim(), no: +m[2] } : null; }
function num(tags) { var s = of(tags); return s ? rom(s.no) : ''; }
/* 묵주 구슬 옆 제목 + 번호 (긴 제목은 제목만 줄여요) */
function bead(t, n) { return n ? '<span class="rs-t"><span>' + esc(t) + '</span><b>' + esc(n) + '</b></span>' : esc(t); }
var st = document.createElement('style');
st.textContent = '.rs-t{display:flex;gap:8px;align-items:baseline}.rs-t>span{min-width:0;overflow:hidden;text-overflow:ellipsis}.rs-t>b{flex:none;font:italic 14px ' + LAT + ';color:#c04a46}.ros-bead:nth-of-type(even) .rs-t{flex-direction:row-reverse;justify-content:flex-start}'
+ '.rs-h{display:block;margin:10px auto 2px;padding:7px 12px;border:0;background:none;text-align:center;font:13.5px/1.6 ' + FONT + ';color:#b9aea1;letter-spacing:.04em;cursor:pointer;-webkit-tap-highlight-color:transparent}.rs-h b{font-weight:400;color:#c9584f}'
+ '.rs-l{display:none;margin:4px 6px 10px;padding:5px 0;border:solid rgba(236,228,214,.16);border-width:1px 0}.rs-l.on{display:block}.rs-l a{display:flex;gap:14px;padding:8px;font:15px/1.5 ' + FONT + ';color:#d9cdbf!important;text-align:left;text-decoration:none!important;word-break:keep-all}.rs-l i{flex:none;width:26px;font:italic 15px/1.5 ' + LAT + ';color:#8a7f78}.rs-l a.me,.rs-l a.me i{color:#c9584f!important}'
+ '.rs-n{display:flex;justify-content:space-between;gap:20px;margin:28px 0 8px;padding-top:14px;border-top:1px solid rgba(236,228,214,.16)}.rs-n a{max-width:48%;font:15px/1.5 ' + FONT + ';color:#d9cdbf!important;text-decoration:none!important;word-break:keep-all}.rs-n a+a,.rs-n span+a{text-align:right}.rs-n small{display:block;font-size:12px;color:#8a7f78}'
+ '.bp-ti~.rs-h{color:#5f5344!important}.bp-ti~.rs-h b{color:#8a1a1a!important}.bp-ti~.rs-l,.bp-ti~.rs-n{border-color:#cfc3aa}.bp-ti~.rs-l a,.bp-ti~.rs-n a{color:#3a3129!important}.bp-ti~.rs-l i,.bp-ti~.rs-n small{color:#857967!important}.bp-ti~.rs-l a.me,.bp-ti~.rs-l a.me i{color:#8a1a1a!important}';
(document.head || document.documentElement).appendChild(st);

/* ---------- 글 화면 ---------- */
function draw() {
  var S = window.RQ_SER, c = document.querySelector('.article .article-content'); if (!S || !S.list || !c || c.closest('.rqa-ov')) return;
  var ti = c.querySelector(':scope>.bp-ti'), old = document.querySelectorAll('.article .rs-h,.article .rs-l,.article .rs-n');
  if (old.length) { if (!!ti === !!c.querySelector(':scope>.rs-h') && document.querySelectorAll('.article .rs-h').length === 1 && document.querySelector('.article .rs-n')) return; old.forEach(function (x) { x.remove(); }); }
  var L = S.list, at = -1, top = 0; L.forEach(function (p, i) { if (p.id === S.id) at = i; top = Math.max(top, p.no); }); if (at < 0) return;
  var h = document.createElement('button'), l = document.createElement('div'), n = document.createElement('div'), a = L[at - 1], b = L[at + 1];
  h.type = 'button'; h.className = 'rs-h'; l.className = 'rs-l'; n.className = 'rs-n';
  function lab() { var on = l.classList.contains('on'); h.setAttribute('aria-expanded', on); h.innerHTML = esc(S.name) + ' · <b>' + rom(L[at].no) + '</b> / ' + rom(top) + ' ' + (on ? '▴' : '▾'); }
  l.innerHTML = L.map(function (p, i) { return '<a href="' + esc(p.h) + '"' + (i === at ? ' class="me"' : '') + '><i>' + rom(p.no) + '</i><span>' + esc(p.t) + '</span></a>'; }).join('');
  h.onclick = function (e) { e.preventDefault(); e.stopPropagation(); l.classList.toggle('on'); lab(); }; lab();
  l.addEventListener('click', function (e) { if (e.target.closest('.me')) { e.preventDefault(); l.classList.remove('on'); lab(); } });
  n.innerHTML = (a ? '<a href="' + esc(a.h) + '"><small>‹ 이전 편</small>' + esc(a.t) + '</a>' : '<span></span>') + (b ? '<a href="' + esc(b.h) + '"><small>다음 편 ›</small>' + esc(b.t) + '</a>' : '<span></span>');
  if (ti) { ti.after(h, l); var ft = c.querySelector(':scope>.bp-ft'); ft ? ft.before(n) : c.appendChild(n); }
  else { c.before(h, l); c.after(n); }
  if (!a && !b) n.style.display = 'none';
}
function boot() { if (!window.RQ_SER) return; draw(); [200, 700, 1600, 3000].forEach(function (t) { setTimeout(draw, t); }); window.addEventListener('load', draw); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { setTimeout(boot, 0); }); else setTimeout(boot, 0);

/* ---------- 글쓰기 창의 시리즈 칸 ---------- */
function clean(s) { return String(s || '').replace(/[,|]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 40).trim(); }
function field(o, id, x) {
  var w = document.createElement('div'), touched = false, had = false, ready = false, ALL = [];
  w.innerHTML = '<label>시리즈 <small style="opacity:.6">비우면 보통 글</small></label><div style="display:flex;gap:10px;align-items:baseline"><input type="text" class="sn" maxlength="40" autocomplete="off" style="flex:1;min-width:0"><input type="text" class="sk" inputmode="numeric" maxlength="3" autocomplete="off" aria-label="몇 편" style="flex:none;width:54px;text-align:center"><span style="flex:none;color:#8a7f78;font-size:14px">편</span></div><div class="ss" style="display:flex;flex-wrap:wrap;gap:8px;margin:2px 0 10px"></div>';
  o.querySelector('.c').parentElement.after(w);
  var N = w.querySelector('.sn'), I = w.querySelector('.sk'), B = w.querySelector('.ss');
  function call(q, opt) { return x.token().then(function (t) { opt = opt || {}; opt.headers = Object.assign({ apikey: x.key, Authorization: 'Bearer ' + t }, opt.headers || {}); return fetch(x.url + '/rest/v1/posts?' + q, opt); }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
  function load() { return call('select=id,title,tags,created_at&order=created_at.desc&limit=5000&blog=eq.' + encodeURIComponent(x.blog)).then(function (a) { ALL = a; return a; }); }
  function mem(name, me) { return ALL.filter(function (p) { var s = of(p.tags); return s && s.name === name && p.id !== me; }).map(function (p) { return { p: p, no: of(p.tags).no }; }).sort(function (a, b) { return a.no - b.no; }); }
  function next(name, me) { return mem(name, me).reduce(function (m, q) { return Math.max(m, q.no); }, 0) + 1; }
  function hint() { var n = clean(N.value); I.placeholder = n && ready ? next(n, id) : ''; B.querySelectorAll('button').forEach(function (b) { var on = b.getAttribute('data-n') === n; b.style.borderColor = on ? '#8a1520' : ''; b.style.color = on ? '#e4dccd' : ''; }); }
  N.oninput = function () { touched = true; hint(); }; I.oninput = function () { touched = true; I.value = I.value.replace(/\D/g, ''); };
  B.onclick = function (e) { var b = e.target.closest('button'); if (!b) return; var n = b.getAttribute('data-n'); touched = true; if (clean(N.value) === n) { N.value = ''; I.value = ''; } else { var me = ALL.filter(function (p) { return p.id === id; })[0], s = me && of(me.tags); N.value = n; I.value = s && s.name === n ? s.no : next(n, id); } hint(); };
  load().then(function () {
    ready = true; var me = ALL.filter(function (p) { return p.id === id; })[0], s = me && of(me.tags), seen = [];
    if (s) { had = true; if (!touched) { N.value = s.name; I.value = s.no; } }
    ALL.forEach(function (p) { var q = of(p.tags); if (q && seen.indexOf(q.name) < 0) seen.push(q.name); });
    B.innerHTML = seen.slice(0, 8).map(function (n) { return '<button type="button" class="rqa-btn g" data-n="' + esc(n) + '">' + esc(n) + '</button>'; }).join(''); hint();
  }).catch(function () { B.innerHTML = '<small style="color:#8a7f78">시리즈 목록을 못 불러왔어요</small>'; });
  function patch(pid, tags) { return call('id=eq.' + pid + '&blog=eq.' + encodeURIComponent(x.blog) + '&select=id', { method: 'PATCH', headers: { 'Content-Type': 'application/json', Prefer: 'return=representation' }, body: JSON.stringify({ tags: tags }) }).then(function (r) { if (!r || !r.length) throw new Error('0'); }); }
  function mix(tags, s) { var a = String(tags || '').split(',').filter(function (t) { return t.trim() && !/^\s*series:/.test(t); }); if (s) a.push(s); return a.join(','); }
  return {
    get: function () { return [N.value, I.value]; },
    set: function (d) { if (!d) return; touched = true; N.value = d[0] || ''; I.value = d[1] || ''; hint(); },
    /* 글이 저장된 다음에 불러요. 이미 있는 번호를 고르면 뒤 편들이 하나씩 밀려요 */
    save: function (nid) {
      var name = clean(N.value), no = parseInt(I.value, 10) || 0; if (!name && !had && !(ready === false && id)) return Promise.resolve();
      if (!ready && !touched) return Promise.resolve();   /* 원래 시리즈를 못 읽었고 손도 안 댔으면 그대로 */
      return load().then(function () {
        ready = true; var me = ALL.filter(function (p) { return p.id === nid; })[0]; if (!me) throw new Error('0');
        if (name && !no) no = next(name, nid);
        var want = mix(me.tags, name ? 'series:' + name + '|' + no : ''), P = [], c = no;
        if (name) mem(name, nid).forEach(function (q) { if (q.no === c) { c++; P.push([q.p, c]); } });
        P.reverse(); var run = P.reduce(function (r, q) { return r.then(function () { return patch(q[0].id, mix(q[0].tags, 'series:' + name + '|' + q[1])); }); }, Promise.resolve());
        return run.then(function () { return want === String(me.tags || '') ? null : patch(nid, want); }).then(function () { had = !!name; id = nid; if (name) I.value = no; });
      }).catch(function () { throw new Error('글은 저장됐는데 시리즈만 못 넣었어요. 한 번 더 눌러 주세요'); });
    }
  };
}
window.RQ_SERIES = { of: of, num: num, bead: bead, field: field, draw: draw };
})();
