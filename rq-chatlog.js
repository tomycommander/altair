/* ✠ 글 안의 <chatlogwidget …> 를 폰 메신저 화면으로 그려 줘요
   - 속성: devicetime, title, npcname(폰 주인), livename/livestatus/livelog(지금 대화),
           roomNtype(chat|radio) roomNname roomNpreview roomNtime roomNunread roomNlog
   - 대화 줄: "me|23:14|영어(한국어)" · "you|…" · "date|2080. 06. 22"
   - 처음엔 지금 대화(live)가 열려 있고, ‹ 를 누르면 대화방 목록이 나와요 */
(function () {
  if (window.RQ_CHATLOG) return;
  var CSS = [
    '.rqcl{all:initial;display:block;box-sizing:border-box;width:100%;max-width:360px;min-width:260px;margin:26px auto;border-radius:30px;padding:10px;background:#050404;box-shadow:0 0 0 1px #2c2622,0 18px 40px rgba(0,0,0,.6);font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif;-webkit-text-size-adjust:100%}',
    '.rqcl *{box-sizing:border-box;margin:0;padding:0;font-family:inherit;line-height:1.4;letter-spacing:0;text-transform:none;text-shadow:none}',
    '.rqcl .sc{position:relative;width:100%;height:560px;border-radius:22px;overflow:hidden;background:#0e0c0b;color:#e9e1d4}',
    '.rqcl .sb{display:flex;justify-content:space-between;align-items:center;height:30px;padding:0 18px;font-size:12px;font-weight:600;color:#e9e1d4}',
    '.rqcl .sb i{font-style:normal;font-size:10px;letter-spacing:.04em;color:#a89f92}',
    '.rqcl .pg{position:absolute;top:30px;left:0;right:0;bottom:0;display:flex;flex-direction:column;background:#0e0c0b;transition:transform .28s ease}',
    '.rqcl .pg.off{transform:translateX(100%)}',
    '.rqcl .lst.off{transform:translateX(-30%)}',
    '.rqcl .hd{display:flex;align-items:center;gap:10px;height:50px;padding:0 12px;border-bottom:1px solid #221e1b;flex:none}',
    '.rqcl .hd h4{font-size:17px;font-weight:700;letter-spacing:.08em;color:#f2ebe0}',
    '.rqcl .bk{border:0;background:none;color:#c9a46a;font-size:26px;line-height:1;width:30px;height:40px;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.rqcl .av{flex:none;display:flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:#2a2421;color:#f2ebe0;font-size:13px;font-weight:700}',
    '.rqcl .av.r{background:#1b2324}',
    '.rqcl .nm{font-size:15px;font-weight:700;color:#f2ebe0}',
    '.rqcl .st{font-size:11px;color:#8f877c}',
    '.rqcl .st.on{color:#6fcf8a}',
    '.rqcl .st.on:before{content:"";display:inline-block;width:6px;height:6px;margin-right:4px;border-radius:50%;background:#6fcf8a;vertical-align:1px}',
    '.rqcl .bd{flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;overscroll-behavior:contain;padding:10px 12px 16px}',
    '.rqcl .rm{display:flex;align-items:center;gap:10px;width:100%;padding:10px 4px;border:0;border-bottom:1px solid #1c1917;background:none;color:inherit;text-align:left;cursor:pointer;-webkit-tap-highlight-color:transparent}',
    '.rqcl .rm:active{background:#171412}',
    '.rqcl .rm .tx{flex:1;min-width:0}',
    '.rqcl .rm .pv{font-size:12.5px;color:#9b9388;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
    '.rqcl .rm .mt{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px;font-size:11px;color:#7d756b}',
    '.rqcl .ub{min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#b3262f;color:#fff;font-size:11px;font-weight:700;display:flex;align-items:center;justify-content:center}',
    '.rqcl .dv{margin:10px auto 12px;width:max-content;padding:3px 10px;border-radius:10px;background:#1c1917;font-size:11px;color:#9b9388}',
    '.rqcl .ln{display:flex;align-items:flex-end;gap:5px;margin:0 0 7px}',
    '.rqcl .ln.me{flex-direction:row-reverse}',
    '.rqcl .bb{max-width:76%;padding:8px 11px;border-radius:16px 16px 16px 5px;background:#22201d;color:#f1eadf;font-size:14px;word-break:break-word;overflow-wrap:anywhere}',
    '.rqcl .ln.me .bb{border-radius:16px 16px 5px 16px;background:#5d1a20;color:#fff4ea}',
    '.rqcl .bb small{display:block;margin-top:4px;padding-top:4px;border-top:1px solid rgba(255,255,255,.1);font-size:12px;color:#b9ae9f}',
    '.rqcl .ln.me .bb small{color:#e5bfb7;border-top-color:rgba(255,255,255,.16)}',
    '.rqcl .tm{flex:none;font-size:10px;color:#6f675d;margin-bottom:2px}',
    '.rqcl .rd .bb{border-radius:4px;background:#121a1b;border-left:3px solid #4f8c8f;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12.5px;color:#cfe3e2}',
    '.rqcl .rd .ln.me .bb{background:#1b1612;border-left-color:#c9a46a;color:#efe3cf}',
    '.rqcl .rd .bb small{font-family:-apple-system,"Apple SD Gothic Neo",sans-serif;color:#8fb0ae}',
    '.rqcl .ft{flex:none;display:flex;align-items:center;gap:8px;padding:8px 12px 12px;border-top:1px solid #221e1b}',
    '.rqcl .ft span{flex:1;height:32px;border-radius:16px;background:#1a1715;color:#5f584f;font-size:13px;display:flex;align-items:center;padding:0 14px}',
    '.rqcl .ft b{width:32px;height:32px;border-radius:50%;background:#5d1a20;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px}'
  ].join('\n');

  function css() { if (document.getElementById('rqclCss')) return; var s = document.createElement('style'); s.id = 'rqclCss'; s.textContent = CSS; document.head.appendChild(s); }
  function strip(v) { return String(v == null ? '' : v).replace(/^\s*\{\s*|\s*\}\s*$/g, '').trim(); }
  function mk(tag, cls, txt) { var e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; e.setAttribute('data-rqc', '1'); return e; }
  function parse(log) {
    var out = [];
    String(log || '').split(/\r?\n/).forEach(function (raw) {
      var l = raw.trim(); if (!l) return;
      var a = l.split('|');
      if (a[0] === 'date') { out.push({ d: a.slice(1).join('|').trim() }); return; }
      if (a.length < 3) { out.push({ w: 'you', t: '', s: l }); return; }
      var body = a.slice(2).join('|').trim(), tr = '';
      var m = body.match(/^([\s\S]*?)\s*\(([^()]*)\)\s*$/);
      if (m && m[1]) { body = m[1].trim(); tr = m[2].trim(); }
      out.push({ w: a[0].trim() === 'me' ? 'me' : 'you', t: a[1].trim(), s: body, k: tr });
    });
    return out;
  }
  function lastMsg(L) { for (var i = L.length - 1; i >= 0; i--) if (!L[i].d) return L[i]; return null; }

  function build(src) {
    if (src.dataset.rqclDone) return; src.dataset.rqclDone = '1';
    var A = function (k) { return src.getAttribute(k); };
    var rooms = [];
    if (A('livelog') != null || A('livename') != null) rooms.push({ live: true, type: 'chat', name: strip(A('livename')) || '?', status: strip(A('livestatus')), log: parse(A('livelog')), unread: '' });
    for (var n = 1; n < 30; n++) {
      if (A('room' + n + 'name') == null && A('room' + n + 'log') == null) continue;
      rooms.push({ type: strip(A('room' + n + 'type')) || 'chat', name: strip(A('room' + n + 'name')) || '?', preview: strip(A('room' + n + 'preview')), time: strip(A('room' + n + 'time')), unread: strip(A('room' + n + 'unread')), log: parse(A('room' + n + 'log')) });
    }
    var root = mk('div', 'rqcl'), sc = mk('div', 'sc'), sb = mk('div', 'sb');
    sb.appendChild(mk('span', '', strip(A('devicetime')) || '')); sb.appendChild(mk('i', '', '5G ▮▮▮'));
    sc.appendChild(sb);
    /* 대화방 목록 */
    var lst = mk('div', 'pg lst'), lh = mk('div', 'hd');
    lh.appendChild(mk('h4', '', strip(A('title')) || 'MESSAGES'));
    lst.appendChild(lh);
    var lb = mk('div', 'bd'); lst.appendChild(lb);
    /* 대화 화면 */
    var chat = mk('div', 'pg off'), ch = mk('div', 'hd'), back = mk('button', 'bk', '‹');
    back.type = 'button'; back.setAttribute('aria-label', '대화방 목록');
    var cav = mk('div', 'av'), ctx = mk('div', ''), cnm = mk('div', 'nm'), cst = mk('div', 'st');
    ctx.appendChild(cnm); ctx.appendChild(cst);
    ch.appendChild(back); ch.appendChild(cav); ch.appendChild(ctx); chat.appendChild(ch);
    var cb = mk('div', 'bd'); chat.appendChild(cb);
    var ft = mk('div', 'ft'); ft.appendChild(mk('span', '', '메시지 보내기')); ft.appendChild(mk('b', '', '➤')); chat.appendChild(ft);

    function open(r) {
      cnm.textContent = r.name; cav.textContent = r.name.slice(0, 2); cav.className = 'av' + (r.type === 'radio' ? ' r' : '');
      cst.textContent = r.live ? (r.status || '') : (r.type === 'radio' ? 'RADIO' : '');
      cst.className = 'st' + (r.live && /online/i.test(r.status) ? ' on' : '');
      cb.className = 'bd' + (r.type === 'radio' ? ' rd' : '');
      cb.textContent = '';
      r.log.forEach(function (m) {
        if (m.d) { cb.appendChild(mk('div', 'dv', m.d)); return; }
        var ln = mk('div', 'ln ' + m.w), bb = mk('div', 'bb');
        bb.appendChild(document.createTextNode(m.s));
        if (m.k) bb.appendChild(mk('small', '', m.k));
        ln.appendChild(bb); if (m.t) ln.appendChild(mk('span', 'tm', m.t));
        cb.appendChild(ln);
      });
      chat.classList.remove('off'); lst.classList.add('off');
      setTimeout(function () { cb.scrollTop = cb.scrollHeight; }, 30);
    }
    back.onclick = function () { chat.classList.add('off'); lst.classList.remove('off'); };
    rooms.forEach(function (r) {
      var b = mk('button', 'rm'); b.type = 'button';
      var av = mk('div', 'av' + (r.type === 'radio' ? ' r' : ''), r.name.slice(0, 2));
      var tx = mk('div', 'tx'), lm = lastMsg(r.log);
      var top = mk('div', 'nm', r.name + (r.type === 'radio' ? '  📻' : ''));
      if (r.live && r.status) { var s = mk('span', 'st' + (/online/i.test(r.status) ? ' on' : ''), ' ' + r.status); s.style.marginLeft = '6px'; top.appendChild(s); }
      tx.appendChild(top);
      tx.appendChild(mk('div', 'pv', r.preview || (lm ? lm.s : '')));
      var mt = mk('div', 'mt'); mt.appendChild(mk('span', '', r.time || (lm ? lm.t : '')));
      var un = parseInt(r.unread, 10); if (un > 0) mt.appendChild(mk('span', 'ub', String(un)));
      b.appendChild(av); b.appendChild(tx); b.appendChild(mt);
      b.onclick = function () { open(r); var u = b.querySelector('.ub'); if (u) u.remove(); };   /* 열어 본 방은 안 읽음 표시가 사라져요 */
      lb.appendChild(b);
    });
    sc.appendChild(lst); sc.appendChild(chat); root.appendChild(sc);
    src.style.display = 'none';
    src.parentNode.insertBefore(root, src);
    if (rooms.length) open(rooms[0]);
  }

  window.RQ_CHATLOG = function (scope) {
    var els = (scope || document).querySelectorAll('chatlogwidget');
    if (!els.length) return;
    css();
    for (var i = 0; i < els.length; i++) { try { build(els[i]); } catch (e) {} }
  };
  function go() { window.RQ_CHATLOG(document); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
  setTimeout(go, 800); setTimeout(go, 2500);
})();
