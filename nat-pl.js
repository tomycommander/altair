/* nat-pl.js — 크리스마스 플리 (NATIVITAS). 한국 시간 2026-12-18 ~ 12-31 에만 고를 수 있어요.
   성가대 플레이리스트 위에 ORDO(기존) / NATIVITAS(크리스마스) 버튼이 생겨요.
   이 파일과 /music/xmas/ 를 지우면 기존 플리만 남아요 (템플릿은 이 파일이 없으면 그냥 넘어가요).
   미리 보기: 주소 끝에 ?xmas  */
(function () {
  var q = location.search; try { q += top.location.search } catch (e) {}
  var k = new Date(Date.now() + 9 * 3600e3);
  var avail = /[?&]xmas\b/.test(q) || (k.getUTCFullYear() === 2026 && k.getUTCMonth() === 11 && k.getUTCDate() >= 18);
  if (!avail) { try { localStorage.removeItem('rq-pl') } catch (e) {} return; }
  var on = false; try { on = localStorage.getItem('rq-pl') === 'nat' } catch (e) {}

  /* 순서: 기다림(대림) → 탄생의 신비 → 헤롯의 학살 자장가 */
  var T = ['Veni, veni Emmanuel', 'O magnum mysterium', 'Coventry Carol'];
  var files = ['/music/xmas/1-veni-emmanuel.mp3', '/music/xmas/2-o-magnum-mysterium.mp3', '/music/xmas/3-coventry-carol.mp3'];
  var lyl = [
    ['Veni, veni, Emmanuel;', 'captivum solve Israel,', 'qui gemit in exilio,', 'privatus Dei Filio.', 'Gaude! Gaude! Emmanuel', 'nascetur pro te, Israel!',
     'O come, O come, Emmanuel,', 'and ransom captive Israel,', 'that mourns in lonely exile here', 'until the Son of God appear.', 'Rejoice! Rejoice! Emmanuel', 'shall come to thee, O Israel.',
     'Veni, O Sapientia,', 'quae hic disponis omnia,', 'veni, viam prudentiae', 'ut doceas et gloriae.', 'Gaude! Gaude! Emmanuel', 'nascetur pro te, Israel!',
     'Veni, veni, Adonai,', 'qui populo in Sinai', 'legem dedisti vertice', 'in maiestate gloriae.', 'Gaude! Gaude! Emmanuel', 'nascetur pro te, Israel!'],
    ['O magnum mysterium,', 'et admirabile sacramentum,', 'ut animalia viderent Dominum natum,', 'jacentem in praesepio!', 'O beata Virgo, cujus viscera', 'meruerunt portare', 'Dominum Christum.', 'Alleluia.', 'Alleluia.'],
    ['Lully, lulla, thou little tiny child,', 'By by, lully lullay.', 'Lully, lulla, thou little tiny child,', 'By by, lully lullay.',
     'O sisters too, how may we do', 'For to preserve this day', 'This poor youngling for whom we sing,', 'By by, lully lullay?',
     'Herod the king, in his raging,', 'Charged he hath this day', 'His men of might in his own sight', 'All young children to slay.',
     'That woe is me, poor child, for thee,', 'And ever mourn and may', 'For thy parting neither say nor sing,', 'By by, lully lullay.']
  ];
  var mp = T.map(function (t, i) { return { file: files[i], title: t, artist: '' } });
  window.RQ_NAT = { on: on, avail: true, T: T, files: files, lyl: lyl, mp: mp };

  function pick(v) {
    if ((v === 'nat') === on) return;
    try { v === 'nat' ? localStorage.setItem('rq-pl', 'nat') : localStorage.removeItem('rq-pl'); localStorage.removeItem('mp-resume'); localStorage.setItem('rq-pl-go', '1') } catch (e) {}
    try { var a = window.RQ_MP_AUDIO || (window.RQ_SHARED_AUDIO && RQ_SHARED_AUDIO()); if (a) { a.pause(); a.removeAttribute('src'); a.load() } } catch (e) {}
    location.reload();
  }
  function ui(doc) {
    var nm = doc.getElementById('nm5'); if (!nm || doc.getElementById('natSw')) return;
    var st = doc.createElement('style');
    st.textContent = '#natSw{display:flex;justify-content:center;gap:0;margin:2px auto 8px;font:600 10.5px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.22em}' +
      '#natSw button{appearance:none;background:none;border:1px solid currentColor;color:inherit;opacity:.5;padding:6px 12px;cursor:pointer;font:inherit;letter-spacing:inherit}' +
      '#natSw button+button{border-left:0}#natSw button.on{opacity:1;background:rgba(150,20,20,.14)}#natSw button.on:before{content:"\u2720 "}';
    doc.head.appendChild(st);
    var d = doc.createElement('div'); d.id = 'natSw'; d.setAttribute('role', 'group'); d.setAttribute('aria-label', '플레이리스트 고르기');
    d.innerHTML = '<button type="button" data-v="ordo">ORDO</button><button type="button" data-v="nat">NATIVITAS</button>';
    nm.parentNode.insertBefore(d, nm);
    d.querySelectorAll('button').forEach(function (b) { b.classList.toggle('on', (b.getAttribute('data-v') === 'nat') === on); b.onclick = function () { pick(b.getAttribute('data-v')) } });
    if (on) {
      var n = doc.querySelector('#ant .note'); if (n) n.textContent = '성탄 주간에만 부르는 노래예요. 기다림, 탄생, 그리고 헤롯의 밤 순서로 이어져요. 12월이 끝나면 이 목록은 사라져요.';
      var s = doc.getElementById('antS'); if (s) s.textContent = 'Ant. i — in nocte Nativitatis';
      am(doc);
    }
    /* 바꾼 직후면 성가대 화면을 다시 열어 줘요 */
    try { if (localStorage.getItem('rq-pl-go') === '1') { localStorage.removeItem('rq-pl-go'); var c = doc.getElementById('chant'); if (c) setTimeout(function () { c.click() }, 600) } } catch (e) {}
  }
  /* 크리스마스 플리는 애플 뮤직 플레이리스트처럼 아주 단순하게 */
  var DUR = ['5:26', '4:17', '3:46'];
  function am(doc) {
    var pg = doc.querySelector('#ant .pg2'); if (!pg || pg.classList.contains('am')) return;
    pg.classList.add('am');
    var st = doc.createElement('style');
    st.textContent = [
      '#ant .pg2.am{background:#fff!important;background-image:none!important;color:#1d1d1f;padding:0!important;border-radius:16px!important;box-shadow:0 24px 60px rgba(0,0,0,.55)!important;font-family:-apple-system,BlinkMacSystemFont,"SF Pro Text","Apple SD Gothic Neo","Noto Sans KR",sans-serif}',
      '#ant .pg2.am::before{display:none}#ant .pg2.am>*:not(#natAM){display:none!important}',
      '#natAM{padding:0 0 12px}',
      '#natAM .hd{display:flex;justify-content:space-between;align-items:center;padding:12px 14px 0}',
      '#natAM .hd button{appearance:none;border:0;background:none;color:#fa2d48;font:500 15px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;padding:8px 4px;cursor:pointer}',
      '#natAM .cv{width:62%;aspect-ratio:1;margin:10px auto 0;border-radius:10px;box-shadow:0 14px 30px rgba(0,0,0,.28);background:radial-gradient(120% 90% at 30% 15%,#7a1220,#3a0710 55%,#12060a);position:relative;overflow:hidden;display:flex;flex-direction:column;justify-content:flex-end;padding:14px;box-sizing:border-box;color:#f3e3c8}',
      '#natAM .cv svg{position:absolute;right:14px;top:14px;width:32%;height:auto}',
      '#natAM .cv b{font:400 30px/1 "IM Fell English",Georgia,serif;letter-spacing:.02em}',
      '#natAM .cv i{font:italic 12px/1.4 "IM Fell English",Georgia,serif;opacity:.75;margin-top:4px}',
      '#natAM h2{margin:16px 0 0;text-align:center;font:700 21px/1.2 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;color:#1d1d1f}',
      '#natAM .by{text-align:center;color:#fa2d48;font:400 17px/1.3 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;margin-top:2px}',
      '#natAM .meta{text-align:center;color:#8a8a8e;font:500 11px/1.4 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;text-transform:uppercase;letter-spacing:.02em;margin-top:4px}',
      '#natAM .bt{display:flex;gap:12px;padding:14px 18px 6px}',
      '#natAM .bt button{flex:1;appearance:none;border:0;border-radius:10px;background:#f2f2f7;color:#fa2d48;font:600 15px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;padding:13px 0;cursor:pointer}',
      '#natAM ol{list-style:none;margin:8px 0 0;padding:0 0 0 18px}',
      '#natAM li{display:flex;align-items:center;gap:12px;min-height:52px;padding-right:18px;border-bottom:.5px solid #d1d1d6;cursor:pointer}',
      '#natAM li:last-child{border-bottom:0}',
      '#natAM li .n{width:18px;color:#8a8a8e;font:400 15px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;text-align:center;flex:none}',
      '#natAM li .t{flex:1;min-width:0}',
      '#natAM li .t b{display:block;font:400 16px/1.25 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;color:#1d1d1f;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#natAM li .t span{display:block;font:400 13px/1.3 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;color:#8a8a8e}',
      '#natAM li .d{color:#8a8a8e;font:400 14px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif}',
      '#natAM li.on .t b{color:#fa2d48}',
      '#natAM .eq{display:none;width:18px;height:14px;gap:2px;align-items:flex-end;flex:none}#natAM li.on .eq{display:flex}#natAM li.on .n{display:none}',
      '#natAM .eq i{width:3px;background:#fa2d48;border-radius:1px;height:40%}#natAM.play .eq i{animation:amEq .9s ease-in-out infinite alternate}#natAM .eq i:nth-child(2){animation-delay:-.3s}#natAM .eq i:nth-child(3){animation-delay:-.6s}#natAM .eq i:nth-child(4){animation-delay:-.45s}',
      '@keyframes amEq{from{height:20%}to{height:100%}}',
      '#natAM .mini{margin:12px 12px 0;padding:10px 12px 12px;border-radius:12px;background:#f2f2f7}',
      '#natAM .mini .row{display:flex;align-items:center;gap:10px}',
      '#natAM .mini .row b{flex:1;min-width:0;font:600 14px/1.2 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}',
      '#natAM .mini .row button{appearance:none;border:0;background:none;width:36px;height:36px;padding:0;cursor:pointer;color:#1d1d1f}',
      '#natAM .mini .row svg{width:22px;height:22px;fill:currentColor}',
      '#natAM .bar{position:relative;height:18px;margin-top:6px;cursor:pointer;touch-action:none}',
      '#natAM .bar::before{content:"";position:absolute;left:0;right:0;top:8px;height:3px;border-radius:2px;background:#d1d1d6}',
      '#natAM .bar i{position:absolute;left:0;top:8px;height:3px;border-radius:2px;background:#8a8a8e;width:0}',
      '#natAM .tm{display:flex;justify-content:space-between;color:#8a8a8e;font:500 11px/1 -apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif}'
    ].join('');
    doc.head.appendChild(st);
    var star = '<svg viewBox="0 0 40 40"><path d="M20 2l3.6 13.2L37 20l-13.4 4.8L20 38l-3.6-13.2L3 20l13.4-4.8z" fill="#e3b45a" opacity=".9"/></svg>';
    var PL = '<svg viewBox="0 0 24 24"><path d="M7 4.5v15l12-7.5z"/></svg>', PA = '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>', NX = '<svg viewBox="0 0 24 24"><path d="M3 5v14l9-7zM12 5v14l9-7z"/></svg>';
    var w = doc.createElement('div'); w.id = 'natAM';
    w.innerHTML = '<div class="hd"><button type="button" data-a="x">닫기</button><button type="button" data-a="ordo">기존 플리</button></div>' +
      '<div class="cv">' + star + '<b>Nativitas</b><i>in nocte Nativitatis</i></div>' +
      '<h2>성탄 주간</h2><div class="by">RELIQUARY</div><div class="meta">3곡 · 13분 · 12월 31일까지</div>' +
      '<div class="bt"><button type="button" data-a="play">▶ 재생</button><button type="button" data-a="shuf">⤮ 임의 재생</button></div>' +
      '<ol>' + T.map(function (t, i) { return '<li data-i="' + i + '"><span class="n">' + (i + 1) + '</span><span class="eq"><i></i><i></i><i></i><i></i></span><span class="t"><b>' + t + '</b><span>' + ['대림 성가', 'Tomás Luis de Victoria', '16세기 영국 캐럴'][i] + '</span></span><span class="d">' + DUR[i] + '</span></li>' }).join('') + '</ol>' +
      '<div class="mini"><div class="row"><b class="mt">재생할 곡을 고르세요</b><button type="button" data-a="pp" aria-label="재생/일시정지">' + PL + '</button><button type="button" data-a="nx" aria-label="다음 곡">' + NX + '</button></div><div class="bar"><i></i></div><div class="tm"><span class="c">0:00</span><span class="r">-0:00</span></div></div>';
    pg.appendChild(w);
    var A = function () { try { return window.RQ_SHARED_AUDIO ? RQ_SHARED_AUDIO() : window.RQ_MP_AUDIO } catch (e) { return null } };
    var clickIn = function (sel) { var b = doc.querySelector(sel); if (b) b.click() };
    var pickI = function (i) { clickIn('#nm5 button[data-i="' + i + '"]') };
    var cur = function () { var a = A(), s = ''; try { s = decodeURIComponent(a.currentSrc || a.src || '') } catch (e) {} for (var i = 0; i < files.length; i++) if (s.indexOf(files[i]) > -1) return i; return -1 };
    var f2 = function (t) { t = Math.max(0, Math.floor(t || 0)); return Math.floor(t / 60) + ':' + ('0' + t % 60).slice(-2) };
    function upd() {
      var a = A(), i = cur(), pl = a && !a.paused && i > -1;
      w.classList.toggle('play', !!pl);
      w.querySelectorAll('li').forEach(function (li, k) { li.classList.toggle('on', k === i) });
      w.querySelector('.mt').textContent = i > -1 ? T[i] : '재생할 곡을 고르세요';
      w.querySelector('[data-a=pp]').innerHTML = pl ? PA : PL;
      var d = a && isFinite(a.duration) ? a.duration : 0, c = a ? a.currentTime : 0;
      w.querySelector('.bar i').style.width = (d && i > -1 ? c / d * 100 : 0) + '%';
      w.querySelector('.tm .c').textContent = f2(i > -1 ? c : 0); w.querySelector('.tm .r').textContent = '-' + f2(i > -1 ? d - c : 0);
    }
    w.addEventListener('click', function (e) {
      var li = e.target.closest('li'); if (li) { pickI(+li.getAttribute('data-i')); setTimeout(upd, 300); return }
      var b = e.target.closest('button'); if (!b) return; var k = b.getAttribute('data-a');
      if (k === 'x') clickIn('#antX');
      else if (k === 'ordo') pick('ordo');
      else if (k === 'play') pickI(0);
      else if (k === 'shuf') pickI(Math.floor(Math.random() * T.length));
      else if (k === 'pp') { if (cur() < 0) pickI(0); else clickIn('#pPlay') }
      else if (k === 'nx') { if (cur() < 0) pickI(0); else clickIn('#pNext') }
      setTimeout(upd, 300);
    });
    var bar = w.querySelector('.bar');
    function seek(e) { var a = A(); if (!a || cur() < 0 || !isFinite(a.duration)) return; var r = bar.getBoundingClientRect(), x = ((e.touches ? e.touches[0].clientX : e.clientX) - r.left) / r.width; a.currentTime = Math.max(0, Math.min(1, x)) * a.duration; upd() }
    bar.addEventListener('pointerdown', function (e) { seek(e); var mv = function (ev) { seek(ev) }, up = function () { doc.removeEventListener('pointermove', mv); doc.removeEventListener('pointerup', up) }; doc.addEventListener('pointermove', mv); doc.addEventListener('pointerup', up) });
    setInterval(upd, 500); upd();
  }
  /* 성가대는 십자가 화면(안쪽 틀) 안에 있어서, 이 창과 안쪽 틀들을 같이 살펴요 */
  function scan(w, depth) { try { ui(w.document) } catch (e) {} if (depth > 2) return; for (var i = 0; i < w.frames.length; i++) { try { scan(w.frames[i], depth + 1) } catch (e) {} } }
  setInterval(function () { scan(window, 0) }, 700);
})();
