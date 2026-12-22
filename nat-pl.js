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
      /* 크리스마스 플리에서는 수녀 성가대 화면을 빼요 */
      var cv = doc.getElementById('choir3d'); if (cv) cv.style.display = 'none';
      var hc = doc.querySelector('#ant .hy-card'); if (hc) hc.style.display = 'none';
    }
    /* 바꾼 직후면 성가대 화면을 다시 열어 줘요 */
    try { if (localStorage.getItem('rq-pl-go') === '1') { localStorage.removeItem('rq-pl-go'); var c = doc.getElementById('chant'); if (c) setTimeout(function () { c.click() }, 600) } } catch (e) {}
  }
  /* 성가대는 십자가 화면(안쪽 틀) 안에 있어서, 이 창과 안쪽 틀들을 같이 살펴요 */
  function scan(w, depth) { try { ui(w.document) } catch (e) {} if (depth > 2) return; for (var i = 0; i < w.frames.length; i++) { try { scan(w.frames[i], depth + 1) } catch (e) {} } }
  setInterval(function () { scan(window, 0) }, 700);
})();
