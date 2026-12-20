/* 글 속 HTML 칸의 <statuswidget …> 태그를 상태창으로 그려요 (W.W 현장 기록지 · 양피지 책장에 맞춘 모양)
   글 화면(.article-content)에서만 그리고, 글쓰기 창 안에서는 그리지 않아요(저장되는 HTML이 그대로 남게). */
(function () {
  if (window.__rqWidgets) return; window.__rqWidgets = 1;
  var CSS = '.rqw-sw{display:block;margin:26px 0 18px;text-indent:0;text-align:left;word-break:keep-all;font-family:"Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;-webkit-text-size-adjust:100%}' +
    '.rqw-sw *{box-sizing:border-box;text-indent:0}' +
    '.rqw-box{background:#0b0b0b radial-gradient(120% 80% at 50% 0%,#161616 0%,#0b0b0b 70%);border:1.5px solid #3b3b3b;color:#f2f2f2}' +
    '.rqw-hd{display:flex;align-items:center;gap:14px;padding:16px 18px 16px 20px}' +
    '.rqw-ic{flex:none;width:16px;height:40px;position:relative}.rqw-ic:before{content:"";position:absolute;left:7px;top:0;width:1.5px;height:40px;background:linear-gradient(#d62a2a 0 30%,#d62a2a 30%,rgba(214,42,42,.25))}.rqw-ic:after{content:"";position:absolute;left:1px;top:12px;width:14px;height:1.5px;background:#d62a2a}' +
    '.rqw-tt{flex:1;min-width:0}.rqw-ep{display:block;font:500 11px/1.2 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;letter-spacing:.22em;color:#bdbdbd;margin-bottom:5px}' +
    '.rqw-ti{display:block;font:700 17px/1.35 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;color:#fff;letter-spacing:-.01em}' +
    '.rqw-on{flex:none;font:500 11px/1 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;letter-spacing:.2em;color:#cfcfcf;display:flex;align-items:center;gap:7px}.rqw-on:before{content:"";width:7px;height:7px;border-radius:50%;background:#d62a2a;box-shadow:0 0 6px rgba(214,42,42,.6)}' +
    '.rqw-tg{flex:none;position:relative;display:block;width:36px;height:36px;border:1.5px solid #6a6a6a;margin-left:4px;cursor:pointer;-webkit-tap-highlight-color:transparent}' +
    '.rqw-tg i{position:absolute;left:50%;top:50%;width:16px;height:1.5px;margin:-.75px 0 0 -8px;background:#d62a2a;transition:transform .25s;-webkit-transition:-webkit-transform .25s}' +
    '.rqw-tg i+i{transform:rotate(90deg);-webkit-transform:rotate(90deg)}' +
    '.rqw-sw.open .rqw-tg i{transform:rotate(45deg);-webkit-transform:rotate(45deg)}.rqw-sw.open .rqw-tg i+i{transform:rotate(-45deg);-webkit-transform:rotate(-45deg)}' +
    '.rqw-bd{display:none;border-top:1.5px solid #2e2e2e;padding:6px 18px 18px}.rqw-sw.open .rqw-bd{display:block}' +
    '.rqw-sh{display:flex;align-items:center;gap:12px;margin:18px 0 12px;font:500 12px/1 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;letter-spacing:.18em;color:#e6e6e6}.rqw-sh small{font-size:12px;letter-spacing:0;color:#7c7c7c}.rqw-sh:after{content:"";flex:1;height:1px;background:#333}' +
    '.rqw-sh:before{content:"↘";letter-spacing:0;color:#bdbdbd}' +
    '.rqw-tb{border:1.5px solid #3b3b3b}.rqw-r{display:grid;grid-template-columns:1fr;align-items:stretch}.rqw-r.two{grid-template-columns:1fr 1fr}.rqw-r.wrap{grid-template-columns:1fr 1fr 2fr}.rqw-r+.rqw-r{border-top:1.5px solid #3b3b3b}' +
    '.rqw-c{min-width:0;padding:14px 14px 15px;height:auto}.rqw-sw .rqw-r,.rqw-sw .rqw-c,.rqw-sw .rqw-v,.rqw-sw .rqw-l{height:auto!important;min-height:0!important;max-height:none!important;flex:none!important;aspect-ratio:auto!important;float:none!important;position:static}.rqw-sw .rqw-c{display:block!important;width:auto!important;margin:0!important}.rqw-c+.rqw-c{border-left:1.5px solid #3b3b3b}' +
    '.rqw-l{display:block;font:500 10.5px/1 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;letter-spacing:.2em;color:#8f8f8f;margin-bottom:10px}.rqw-v{display:block;font:400 15px/1.55 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;color:#f2f2f2}' +
    '.rqw-ob{margin:14px 14px 15px;padding-left:14px;border-left:3px solid #d62a2a}.rqw-ob .rqw-l{color:#e03b3b}' +
    '.rqw-qa{border:1.5px solid #3b3b3b;padding:16px 14px}.rqw-qi{display:flex;gap:14px}.rqw-qi+.rqw-qi{margin-top:16px;padding-top:16px;border-top:1.5px dashed #3e3e3e}' +
    '.rqw-mk{flex:none;width:26px;height:26px;display:grid;place-items:center;font:700 13px/1 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;color:#fff}.rqw-mk.q{background:#d32727}.rqw-mk.a{border:1.5px solid #cfcfcf}' +
    '.rqw-ak{display:block;margin-top:6px;font-size:12.5px;line-height:1.6;color:#9a9a9a}.rqw-qq{font:700 15.5px/1.55 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;color:#fff}.rqw-aa{font:400 15px/1.65 "Pretendard","Noto Sans KR","Apple SD Gothic Neo",sans-serif;color:#e2e2e2}' +
    '@media (max-width:420px){.rqw-hd{padding:14px 12px 14px 14px;gap:10px}.rqw-ti{font-size:15.5px}.rqw-on{font-size:10px;letter-spacing:.14em}.rqw-bd{padding:4px 12px 14px}.rqw-c{padding:12px 11px 13px}.rqw-v{font-size:14px}.rqw-r.wrap{grid-template-columns:1fr 1fr}.rqw-r.wrap .rqw-c.w2{grid-column:1/-1;border-left:0;border-top:1.5px solid #3b3b3b}}' +
    /* *지문* — 별표로 감싼 글은 별표만 지우고 본문과 같은 검정 글씨로 */
    '.article-content .rq-nar{color:inherit!important;font-style:normal}' +
    '.article-content .rq-tr{display:block;font-size:12.5px;line-height:1.6;margin-top:1px;color:#6a5a44;text-indent:0}html:not(.bp-on) .article-content .rq-tr{color:inherit;opacity:.62}';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function clean(v) { return String(v || '').replace(/^\{+|\}+$/g, '').trim(); }
  function draw(w) {
    if (w.getAttribute('data-rqw') === '1') return;
    if (w.closest && w.closest('.rqa-ed, [contenteditable="true"]')) return;
    w.setAttribute('data-rqw', '1');
    var A = function (k) { return clean(w.getAttribute(k)); }, ep = A('episodeno'), npc = A('npcname');
    var cell = function (l, v, c) { return v ? '<div class="rqw-c' + (c ? ' ' + c : '') + '"><span class="rqw-l">' + l + '</span><span class="rqw-v">' + esc(v) + '</span></div>' : ''; };
    var st = cell('DATE', A('date')) + cell('TIME', A('time')) + cell('LOCATION', A('location'), 'w2');
    var h = '<div class="rqw-box"><div class="rqw-hd"><span class="rqw-ic"></span><span class="rqw-tt"><span class="rqw-ep">EPISODE ' + esc(ep || '—') + '</span><span class="rqw-ti">' + esc(A('episodetitle')) + '</span></span><span class="rqw-on">ONLINE</span><span class="rqw-tg" role="button" aria-label="열기"><i></i><i></i></span></div><div class="rqw-bd">';
    if (st || A('objective')) h += '<div class="rqw-sh">STATUS <small>현재 상황</small></div><div class="rqw-tb">' + (st ? '<div class="rqw-r wrap">' + st + '</div>' : '') +
      (A('objective') ? '<div class="rqw-r"><div class="rqw-ob"><span class="rqw-l">OBJECTIVE</span><span class="rqw-v">' + esc(A('objective')) + '</span></div></div>' : '') + '</div>';
    if (A('npcoutfit') || A('pcoutfit')) h += '<div class="rqw-sh">OUTFIT <small>의상착의</small></div><div class="rqw-tb"><div class="rqw-r two">' + cell('NPC', A('npcoutfit') || '—') + cell('PC', A('pcoutfit') || '—') + '</div></div>';
    if (A('anonq') || A('npca')) h += '<div class="rqw-sh">Q&amp;A <small>랜덤 Q&amp;A</small></div><div class="rqw-qa">' +
      (A('anonq') ? '<div class="rqw-qi"><span class="rqw-mk q">Q</span><div><span class="rqw-l">RANDOM</span><div class="rqw-qq">' + esc(A('anonq')) + '</div></div></div>' : '') +
      (A('npca') ? '<div class="rqw-qi"><span class="rqw-mk a">A</span><div><span class="rqw-l">' + esc(npc || 'NPC') + '</span><div class="rqw-aa">' + (function (v) { var m = v.match(/^([\s\S]*?)\s*\(([^()]*[가-힣][^()]*)\)\s*$/); return m ? esc(m[1]) + '<span class="rqw-ak">' + esc(m[2]) + '</span>' : esc(v); })(A('npca')) + '</div></div></div>' : '') + '</div>';
    h += '</div></div>';
    w.className = (w.className ? w.className + ' ' : '') + 'rqw-sw';
    w.innerHTML = h;
    /* 책장(양피지) 글은 모든 글씨를 잉크색으로 고정하는데, data-rqc가 붙은 것은 빼 줘요 → 상태창 색 그대로 */
    w.setAttribute('data-rqc', '1'); [].slice.call(w.querySelectorAll('*')).forEach(function (e) { e.setAttribute('data-rqc', '1'); });
    w.querySelector('.rqw-hd').style.cursor = 'pointer';
  }
  /* *지문*: 별표 사이 글을 지문 모양으로 (HTML 칸·인용·표 안은 건드리지 않아요) */
  /* "대사"(번역) → 괄호를 지우고 번역은 아래 줄에 작게 */
  function trans(p) {
    if (p.__rqTr) return; p.__rqTr = 1;
    if (!/["“”]/.test(p.textContent)) return;
    var h = p.innerHTML, m = h.match(/^([\s\S]*?)\s*\(([^()<>]*[가-힣][^()<>]*)\)((?:\s|<br\s*\/?>|<\/span>)*)$/);
    if (!m) return;
    p.innerHTML = m[1] + '<span class="rq-tr" data-rqc="1">' + m[2] + '</span>' + m[3];
  }
  function narr(root) {
    [].slice.call(root.querySelectorAll('p, li, div')).forEach(function (p) {
      if (p.__rqNar || p.closest('.rq-html, .rqw-sw, blockquote, table, pre, code, .rqa-ed')) return;
      if (p.querySelector('p, div, li, img, iframe')) return;
      p.__rqNar = 1;
      try { trans(p); } catch (e) {}
      var tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT), ns = [], t; while ((t = tw.nextNode())) if (t.nodeValue.indexOf('*') >= 0) ns.push(t);
      /* 한 글자 노드 안에서 *…* 짝이 맞는 것 */
      ns.forEach(function (n) {
        var v = n.nodeValue, re = /\*([^*\n]+?)\*/g, m, last = 0, f = null;
        while ((m = re.exec(v))) { f = f || document.createDocumentFragment(); if (m.index > last) f.appendChild(document.createTextNode(v.slice(last, m.index))); var sp = document.createElement('span'); sp.className = 'rq-nar'; sp.setAttribute('data-rqc', '1'); sp.textContent = m[1]; f.appendChild(sp); last = re.lastIndex; }
        if (f) { if (last < v.length) f.appendChild(document.createTextNode(v.slice(last))); n.parentNode.replaceChild(f, n); }
      });
      /* 여러 글자 조각에 걸친 *…* (문단 맨 앞 *, 맨 끝 * 같은 경우) */
      var rest = []; tw = document.createTreeWalker(p, NodeFilter.SHOW_TEXT); while ((t = tw.nextNode())) if (!(t.parentNode.closest && t.parentNode.closest('.rq-nar')) && t.nodeValue.indexOf('*') >= 0) rest.push(t);
      for (var i = 0; i < rest.length; i++) {
        var a = rest[i], ai = a.nodeValue.indexOf('*'); if (ai < 0) continue;
        for (var j = i + 1; j < rest.length; j++) { var b = rest[j], bi = b.nodeValue.indexOf('*'); if (bi < 0) continue;
          try { var r = document.createRange(); r.setStart(a, ai + 1); r.setEnd(b, bi); var sp = document.createElement('span'); sp.className = 'rq-nar'; sp.setAttribute('data-rqc', '1'); sp.appendChild(r.extractContents()); r.insertNode(sp);
            b.nodeValue = b.nodeValue.replace('*', ''); a.nodeValue = a.nodeValue.slice(0, ai) + a.nodeValue.slice(ai + 1); } catch (e) {}
          i = j; break; }
      }
    });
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
    for (var i = 0; i < c.length; i++) { [].slice.call(c[i].querySelectorAll('statuswidget')).forEach(draw); runScripts(c[i]); if (!(c[i].closest && c[i].closest('.rqa-ed'))) narr(c[i]); }
  }
  function css() { if (document.getElementById('rqwCss') || !document.head) return; var st = document.createElement('style'); st.id = 'rqwCss'; st.textContent = CSS; document.head.appendChild(st); }
  /* [+] 열고 닫기: 문서 전체에서 한 번만 받아요 (책장 꾸밈이 칸을 옮기거나 복사해도 계속 작동) */
  function tog(e) { var hd = e.target && e.target.closest && e.target.closest('.rqw-hd'); if (!hd) return; var w = hd.closest('.rqw-sw'); if (!w) return;
    e.preventDefault(); e.stopPropagation(); if (e.type === 'touchend') w.__rqT = Date.now(); else if (w.__rqT && Date.now() - w.__rqT < 600) return;
    var o = w.classList.toggle('open'); var b = w.querySelector('.rqw-tg'); if (b) b.setAttribute('aria-label', o ? '닫기' : '열기'); }
  document.addEventListener('click', tog, true); document.addEventListener('touchend', tog, { capture: true, passive: false });
  css(); scan();
  var t = 0; new MutationObserver(function () { clearTimeout(t); t = setTimeout(function () { css(); scan(); }, 60); }).observe(document.documentElement, { childList: true, subtree: true });
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { css(); scan(); });
})();
