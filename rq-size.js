/* 저장공간: 관리자 화면 버튼. 사진·영상 칸의 파일 크기를 전부 더하고, 글 본문 크기를 재서 보여줘요. 읽기만 하고 아무것도 바꾸지 않아요.
   x: { overlay, rpc, token, url, key, blog } */
(function () {
var MB = 1048576, MAX = 1024 * MB;   /* 무료 파일 칸 1GB */
function sz(b) { return b >= 1024 * MB ? (b / 1024 / MB).toFixed(2) + 'GB' : b >= 10 * MB ? Math.round(b / MB) + 'MB' : b >= MB / 10 ? (b / MB).toFixed(1) + 'MB' : Math.max(b ? 1 : 0, Math.round(b / 1024)) + 'KB'; }
window.RQ_SIZE = function (x) {
  var o = x.overlay('<div class="rqa-k">HORREUM</div><h2 class="rqa-h">저장공간</h2><div class="rqz"><p class="zs" role="status">파일을 세는 중…</p><div class="zb"></div></div>');
  if (!document.getElementById('rqz-css')) { var c = document.createElement('style'); c.id = 'rqz-css'; c.textContent =
    '.rqz{font-size:14px;line-height:1.7;word-break:keep-all}.rqz p{margin:0 0 10px;color:inherit}.rqz h3{margin:26px 0 6px;font:inherit;font-size:14px;font-weight:700;color:inherit}.rqz .big{font-size:30px;font-weight:700;line-height:1.25;margin:0 0 10px}.rqz .big small{font-size:14px;font-weight:400;opacity:.7;margin-left:8px}' +
    '.rqz .bar{height:10px;border:1px solid currentColor;margin:0 0 10px}.rqz .bar i{display:block;height:100%;min-width:2px;background:currentColor}.rqz .r{display:flex;gap:14px;justify-content:space-between;padding:8px 0;border-top:1px solid;border-color:color-mix(in srgb,currentColor 22%,transparent)}.rqz .r span:first-child{min-width:0;overflow-wrap:anywhere}.rqz .r span:last-child{flex:none;font-variant-numeric:tabular-nums}.rqz .n{font-size:13px;opacity:.75}.rqz a{color:inherit;text-decoration:underline;text-underline-offset:4px}'; document.head.appendChild(c); }
  var S = o.querySelector('.zs'), B = o.querySelector('.zb'), seen = {}, F = [];
  function row(a, b) { var d = document.createElement('div'); d.className = 'r'; [a, b].forEach(function (t) { var s = document.createElement('span'); s.textContent = t; d.appendChild(s); }); B.appendChild(d); }
  function add(tag, cls, t) { var e = document.createElement(tag); if (cls) e.className = cls; e.textContent = t; B.appendChild(e); return e; }
  function page(pre, off) {
    return x.token().then(function (t) { return fetch(x.url + '/storage/v1/object/list/photos', { method: 'POST', headers: { apikey: x.key, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: JSON.stringify({ prefix: pre, limit: 1000, offset: off, sortBy: { column: 'name', order: 'asc' } }) }); })
      .then(function (r) { if (!r.ok) throw new Error('목록'); return r.json(); });
  }
  function walk(pre, off) {
    if (!o.isConnected) return Promise.reject(new Error('stop'));
    return page(pre, off || 0).then(function (a) {
      var dirs = [];
      a.forEach(function (f) { var p = pre + f.name; if (!f.id) return dirs.push(p + '/'); if (seen[p]) return; seen[p] = 1; var m = f.metadata || {}; F.push({ p: p, s: +m.size || 0, t: m.mimetype || '' }); });
      S.textContent = '파일을 세는 중… ' + F.length + '개';
      return dirs.reduce(function (q, d) { return q.then(function () { if (seen[d]) return; seen[d] = 1; return walk(d); }); }, Promise.resolve()).then(function () { if (a.length === 1000) return walk(pre, (off || 0) + 1000); });
    });
  }
  function posts() {   /* 글 본문 크기: 글마다 한 번씩 읽어서 재요 */
    return x.rpc('admin_list_posts', { p_blog: x.blog }).then(function (L) {
      L = L || []; var i = 0, sum = 0;
      function one() { if (i >= L.length || !o.isConnected) return Promise.resolve(); var r = L[i++]; return x.rpc('admin_get_post', { p_id: r.id }).then(function (a) { sum += new Blob([JSON.stringify(a)]).size; return one(); }); }
      return Promise.all([one(), one(), one(), one()]).then(function () { return { n: L.length, s: sum }; });
    });
  }
  /* 맨 위부터 보고, 맨 위 목록이 막혀 있어도 이 홈의 두 칸은 꼭 봐요 */
  walk('').then(function () { return [x.blog + '/', 'site/'].reduce(function (q, d) { return q.then(function () { if (seen[d]) return; seen[d] = 1; return walk(d); }); }, Promise.resolve()); }).then(function () {
    if (!F.length) throw new Error('빈');   /* 권한이 없으면 오류 대신 빈 목록이 와요 → 0 이라고 말하지 않기 */
    return posts().catch(function () { return null; });
  }).then(function (P) {
    if (!o.isConnected) return;
    var T = 0, K = { '사진': [0, 0], '영상': [0, 0], '그 밖 (글꼴·스킨 파일)': [0, 0] };
    F.forEach(function (f) { T += f.s; var k = K[/^image\//.test(f.t) ? '사진' : /^video\//.test(f.t) ? '영상' : '그 밖 (글꼴·스킨 파일)']; k[0]++; k[1] += f.s; });
    var pc = T / MAX * 100; S.textContent = pc >= 90 ? '거의 다 찼어요. 큰 파일부터 정리해 주세요.' : pc >= 70 ? '조금씩 차고 있어요.' : '넉넉해요.';
    add('h3', '', '사진·영상 칸');
    var b = add('p', 'big', sz(T)), s = document.createElement('small'); s.textContent = '1GB 중 ' + (pc < 1 ? '1% 미만' : Math.round(pc) + '%'); b.appendChild(s);
    var bar = add('div', 'bar', ''), i = document.createElement('i'); i.style.width = Math.min(100, pc) + '%'; bar.appendChild(i);
    Object.keys(K).forEach(function (k) { row(k + ' ' + K[k][0] + '개', sz(K[k][1])); }); row('남은 자리', sz(Math.max(0, MAX - T)));
    add('h3', '', '제일 큰 파일');
    F.slice().sort(function (a, c) { return c.s - a.s; }).slice(0, 5).forEach(function (f) { row(f.p, sz(f.s)); });
    add('h3', '', '글');
    if (P) row('글 ' + P.n + '개의 본문', sz(P.s)); else add('p', '', '글 크기는 못 쟀어요. 다시 열어 주세요.');
    var n = add('p', 'n', '1GB는 무료 요금제 기준이에요. 이 홈이 볼 수 있는 파일만 더한 거라, 방명록·댓글까지 넣은 전체 숫자는 '); n.style.marginTop = '18px';
    var a = document.createElement('a'); a.href = 'https://supabase.com/dashboard/org/_/usage'; a.target = '_blank'; a.rel = 'noopener'; a.textContent = 'Supabase 사용량'; n.appendChild(a); n.appendChild(document.createTextNode('에서 볼 수 있어요.'));
  }).catch(function (e) {
    if (e.message === 'stop' || !o.isConnected) return; B.textContent = '';
    S.textContent = e.message === 'login' ? '로그인이 풀렸어요. 다시 로그인해 주세요.' : e.message === '빈' ? '파일 목록을 볼 수 없어서 용량을 못 쟀어요.' : '용량을 못 불러왔어요. 창을 닫고 다시 눌러 주세요.';
  });
};
})();
