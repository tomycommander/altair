/* 글 속 HTML 칸의 <statuswidget …> 태그를 상태창으로 그려요 (W.W 현장 기록지 · 양피지 책장에 맞춘 모양)
   글 화면(.article-content)에서만 그리고, 글쓰기 창 안에서는 그리지 않아요(저장되는 HTML이 그대로 남게). */
(function () {
  if (window.__rqWidgets) return; window.__rqWidgets = 1;
  var CSS = '.rqw-sw{display:block;margin:28px auto 18px;max-width:560px;font-family:"Nanum Myeongjo","Noto Serif KR",serif;color:#2a1d16;text-indent:0;text-align:left;word-break:keep-all}' +
    '.rqw-box{position:relative;border:1.5px solid #3a2418;background:linear-gradient(180deg,rgba(255,250,236,.55),rgba(232,218,190,.55));box-shadow:inset 0 0 0 4px rgba(239,230,212,.9),inset 0 0 0 5px rgba(58,36,24,.55);padding:18px 18px 14px}' +
    '.rqw-hd{display:flex;align-items:baseline;justify-content:space-between;gap:10px;border-bottom:1px solid rgba(58,36,24,.45);padding-bottom:8px;margin-bottom:10px}' +
    '.rqw-ep{font:italic 600 12px "Cormorant Garamond","EB Garamond",serif;letter-spacing:.22em;color:#8e1b1b;white-space:nowrap}' +
    '.rqw-st{font:600 10px ui-monospace,Menlo,monospace;letter-spacing:.18em;color:#6b5646;border:1px solid rgba(142,27,27,.55);color:#8e1b1b;padding:2px 6px;transform:rotate(-2deg)}' +
    '.rqw-ti{font:600 18px/1.45 "Nanum Myeongjo",serif;margin:2px 0 12px;color:#1e140e}' +
    '.rqw-g{display:grid;grid-template-columns:auto 1fr;gap:5px 12px;font-size:13px;line-height:1.55;margin:0}' +
    '.rqw-g dt{font:600 10.5px/1.9 ui-monospace,Menlo,monospace;letter-spacing:.12em;color:#8a6f58;text-transform:uppercase;white-space:nowrap}' +
    '.rqw-g dd{margin:0;color:#2a1d16}' +
    '.rqw-sep{height:1px;margin:12px 0;background:repeating-linear-gradient(90deg,rgba(58,36,24,.5) 0 4px,transparent 4px 8px)}' +
    '.rqw-who{display:grid;grid-template-columns:1fr 1fr;gap:10px}.rqw-who div{border-left:2px solid #8e1b1b;padding:2px 0 2px 9px;font-size:12.5px;line-height:1.5}.rqw-who b{display:block;font:600 10.5px ui-monospace,Menlo,monospace;letter-spacing:.14em;color:#8e1b1b;margin-bottom:2px}' +
    '.rqw-qa{margin-top:12px;background:rgba(58,36,24,.06);border:1px dashed rgba(58,36,24,.35);padding:10px 12px}' +
    '.rqw-q{font-size:12.5px;color:#5a4636;margin:0 0 8px}.rqw-q:before{content:"Q. ";font-weight:700;color:#8e1b1b}' +
    '.rqw-a{font:italic 15px/1.55 "Cormorant Garamond","EB Garamond",serif;color:#8e1b1b;margin:0}.rqw-a:before{content:"A. ";font-style:normal;font-weight:700}' +
    '.rqw-ak{display:block;font:12px/1.6 "Nanum Myeongjo",serif;color:#5a4636;font-style:normal;margin-top:3px}' +
    '.rqw-ft{margin-top:10px;text-align:right;font:10px ui-monospace,Menlo,monospace;letter-spacing:.2em;color:#9a8472}' +
    '@media (max-width:420px){.rqw-box{padding:15px 13px 12px}.rqw-who{grid-template-columns:1fr}.rqw-ti{font-size:16.5px}}';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clean(v) { return String(v || '').replace(/^\{+|\}+$/g, '').trim(); }
  /* "영어(한국어)" → 영어 + 아래 작은 번역 */
  function split(v) { var m = String(v || '').match(/^([\s\S]*?)\s*\(([^()]*)\)\s*$/); return m && /[가-힣]/.test(m[2]) ? [m[1], m[2]] : [v, '']; }
  function draw(w) {
    if (w.getAttribute('data-rqw') === '1') return;
    if (w.closest && w.closest('.rqa-ed, [contenteditable="true"]')) return;
    w.setAttribute('data-rqw', '1');
    var A = function (k) { return clean(w.getAttribute(k)); };
    var rows = [['Date', [A('date'), A('time')].filter(Boolean).join(' · ')], ['Location', A('location')], ['Objective', A('objective')]].filter(function (r) { return r[1]; });
    var ans = split(A('npca')), npc = A('npcname'), ep = A('episodeno');
    var h = '<div class="rqw-box"><div class="rqw-hd"><span class="rqw-ep">' + (ep ? 'EPISODE ' + esc(ep) : 'STATUS') + '</span><span class="rqw-st">W.W · CLASSIFIED</span></div>' +
      (A('episodetitle') ? '<div class="rqw-ti">' + esc(A('episodetitle')) + '</div>' : '') +
      (rows.length ? '<dl class="rqw-g">' + rows.map(function (r) { return '<dt>' + r[0] + '</dt><dd>' + esc(r[1]) + '</dd>'; }).join('') + '</dl>' : '') +
      ((A('npcoutfit') || A('pcoutfit')) ? '<div class="rqw-sep"></div><div class="rqw-who">' +
        (A('npcoutfit') ? '<div><b>' + esc(npc ? npc + ' · OUTFIT' : 'NPC · OUTFIT') + '</b>' + esc(A('npcoutfit')) + '</div>' : '') +
        (A('pcoutfit') ? '<div><b>12 · OUTFIT</b>' + esc(A('pcoutfit')) + '</div>' : '') + '</div>' : '') +
      ((A('anonq') || ans[0]) ? '<div class="rqw-qa">' + (A('anonq') ? '<p class="rqw-q">' + esc(A('anonq')) + '</p>' : '') +
        (ans[0] ? '<p class="rqw-a">' + esc(ans[0]) + (ans[1] ? '<span class="rqw-ak">' + esc(ans[1]) + '</span>' : '') + '</p>' : '') + '</div>' : '') +
      '<div class="rqw-ft">✠ ' + esc(npc ? 'REPORT · ' + npc : 'REPORT') + '</div></div>';
    w.className = (w.className ? w.className + ' ' : '') + 'rqw-sw';
    w.innerHTML = h;
  }
  /* HTML 칸 안의 <script>는 글 화면에서도 실행되게 (innerHTML로 넣으면 원래 안 돌아요) */
  function runScripts(root) {
    [].slice.call(root.querySelectorAll('.rq-html script')).forEach(function (s) {
      if (s.__rqRun || (s.closest && s.closest('.rqa-ed'))) return; var n = document.createElement('script');
      [].slice.call(s.attributes).forEach(function (a) { n.setAttribute(a.name, a.value); }); n.text = s.text || s.textContent || ''; n.__rqRun = 1; s.parentNode.replaceChild(n, s);
    });
  }
  function scan() {
    var c = document.querySelectorAll('.article-content');
    for (var i = 0; i < c.length; i++) { [].slice.call(c[i].querySelectorAll('statuswidget')).forEach(draw); runScripts(c[i]); }
  }
  function css() { if (document.getElementById('rqwCss') || !document.head) return; var st = document.createElement('style'); st.id = 'rqwCss'; st.textContent = CSS; document.head.appendChild(st); }
  css(); scan();
  var t = 0; new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { css(); scan(); }, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { css(); scan(); });
})();
