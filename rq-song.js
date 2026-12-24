/* ✠ 글 속 노래 카드 — 애플뮤직·유튜브 링크 → 커버 + 제목 + ▶
   글쓰기 [노래] 단추: RQ_SONG.add(ed, msg). 커버는 카드의 [커버 끄기/켜기]로 바꿔요 (class nocv 로 저장).
   글에서는 카드를 누르면 공식 플레이어가 아래에 열리고 블로그 노래는 멈춰요. */
(function () {
'use strict';
if (window.RQ_SONG) return;
var D = document;
function parse(u) {
  u = String(u || '').trim(); var m = u.match(/(?:youtu\.be\/|[?&]v=|\/(?:embed|shorts|live)\/)([\w-]{11})/);
  if (m && /youtu/i.test(u)) return { k: 'yt', id: m[1] };
  m = u.match(/^https?:\/\/(?:embed\.)?(?:geo\.)?music\.apple\.com\/([a-z]{2})\/(album|song|playlist|music-video)\/([^\s?#]+)(?:\?([^\s#]*))?/i);
  if (!m) return null;
  var last = m[3].split('/').pop(), i = ((m[4] || '').match(/(?:^|&)i=(\d+)/) || [])[1];
  if (!/^(\d+|pl\.[\w.-]+)$/.test(last)) return null;
  return { k: 'am', cc: m[1].toLowerCase(), t: m[2].toLowerCase(), id: i || last, path: m[1].toLowerCase() + '/' + m[2].toLowerCase() + '/' + last + (i ? '?i=' + i : ''), big: !i && /^(album|playlist)$/i.test(m[2]) };
}
function jsonp(url) {
  return new Promise(function (ok, no) {
    var n = 'rqs' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), s = D.createElement('script'), t = setTimeout(function () { end(); no(new Error('시간 초과')); }, 9000);
    function end() { clearTimeout(t); s.remove(); try { delete window[n]; } catch (e) { window[n] = undefined; } }
    window[n] = function (r) { end(); ok(r); }; s.onerror = function () { end(); no(new Error('불러오기 실패')); };
    s.src = url + '&callback=' + n; D.head.appendChild(s);
  });
}
function get(u) { return fetch(u).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); }); }
function info(p) {
  if (p.k === 'yt') {
    var w = encodeURIComponent('https://www.youtube.com/watch?v=' + p.id), cv = 'https://i.ytimg.com/vi/' + p.id + '/hqdefault.jpg';
    return get('https://www.youtube.com/oembed?format=json&url=' + w).catch(function () { return get('https://noembed.com/embed?url=' + w); }).then(function (r) { return { t: r.title || '', a: (r.author_name || '').replace(/ - Topic$/, ''), c: cv }; }, function () { return { t: '', a: '', c: cv }; });
  }
  /* 한국 스토어(kr)는 애플 조회 API에 음악이 없어서 → 미국·일본 스토어에서 같은 번호로 찾고, 그래도 없으면 oEmbed */
  var oe = function (pt) { return get('https://music.apple.com/api/oembed?url=' + encodeURIComponent('https://music.apple.com/' + pt)).then(function (r) { return { t: r.title || '', a: r.author_name || '', c: r.thumbnail_url || '' }; }, function () { return { t: '', a: '', c: '' }; }); };
  var last = function () { return p.path.indexOf('?i=') > -1 ? oe(p.cc + '/song/' + p.id).then(function (r) { return r.t ? r : oe(p.path); }) : oe(p.path); };
  if (!/^\d+$/.test(p.id)) return last();
  var L = [p.cc, 'us', 'jp'].filter(function (c, n, a) { return c !== 'kr' && a.indexOf(c) === n; });
  return (function next() {
    if (!L.length) return last();
    return jsonp('https://itunes.apple.com/lookup?id=' + p.id + '&country=' + L.shift()).then(function (r) {
      var x = r && r.results && r.results[0]; if (!x) return next();
      return { t: x.trackName || x.collectionName || '', a: x.artistName || '', c: String(x.artworkUrl100 || '').replace(/\/\d+x\d+bb/, '/400x400bb').replace(/^http:/, 'https:') };
    }, next);
  })();
}
function el(t, c, x) { var e = D.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
function make(p, i) {
  var d = el('div', 'rq-song'); d.setAttribute('data-k', p.k); d.setAttribute('data-id', p.k === 'yt' ? p.id : p.path); if (p.big) d.setAttribute('data-big', '1');
  if (i.c) { var im = el('img', 'rqs-cv'); im.src = i.c; im.alt = ''; d.appendChild(im); } else d.classList.add('nocv');
  var tx = el('span', 'rqs-tx'); tx.appendChild(el('span', 'rqs-t', i.t)); if (i.a) tx.appendChild(el('span', 'rqs-a', i.a)); d.appendChild(tx);
  return d;
}
/* 글쓰기 화면에서만 붙는 [커버 끄기] [✕] */
function deco(ed) {
  ed.querySelectorAll('.rq-song').forEach(function (d) {
    d.setAttribute('contenteditable', 'false'); if (d.querySelector('.rqs-ed')) return;
    var b = el('span', 'rqs-ed'); if (d.querySelector('.rqs-cv')) b.appendChild(el('button', 'rqs-c', d.classList.contains('nocv') ? '커버 켜기' : '커버 끄기')); b.appendChild(el('button', 'rqs-x', '✕'));
    b.querySelectorAll('button').forEach(function (q) { q.type = 'button'; }); d.appendChild(b);
  });
}
function strip(root) { root.querySelectorAll('.rq-song').forEach(function (d) { d.removeAttribute('contenteditable'); d.querySelectorAll('.rqs-ed,.rqs-pl').forEach(function (x) { x.remove(); }); d.classList.remove('on'); }); }
function add(ed, msg) {
  var s = getSelection(), at = null; if (s.rangeCount && ed.contains(s.anchorNode)) { at = s.anchorNode; while (at && at.parentNode !== ed) at = at.parentNode; }
  var u = prompt('애플뮤직이나 유튜브 링크를 붙여 넣으세요'); if (!u || !u.trim()) return;
  var p = parse(u); if (!p) { msg.textContent = '애플뮤직·유튜브 링크를 알아보지 못했어요'; return; }
  msg.textContent = '노래 정보를 불러오는 중…';
  info(p).then(function (i) {
    msg.textContent = '';
    if (!i.t) { i.t = (prompt('제목을 불러오지 못했어요. 노래 제목을 적어 주세요') || '').trim(); if (!i.t) return; }
    var d = make(p, i), br = D.createElement('p'); br.innerHTML = '<br>';
    if (at && at.parentNode === ed) at.after(d); else ed.appendChild(d); d.after(br); deco(ed);
    ed.dispatchEvent(new Event('input', { bubbles: true }));
  });
}
/* 블로그 노래 멈추기 (안에 든 창·바깥 창 모두) */
function hush() {
  var w = window, i = 0; try { (window.top.__rqSolo || []).forEach(function (m) { try { if (!m.paused) m.pause(); } catch (e) {} }); } catch (e) {}
  while (w && i++ < 5) { try { var a = w.RQ_MP_AUDIO; if (a && !a.paused) a.pause(); if (w === w.parent) break; w = w.parent; } catch (e) { break; } }
}
function shut(d) { var x = d.querySelector('.rqs-pl'); if (x) x.remove(); d.classList.remove('on'); }
function play(d) {
  if (d.classList.contains('on')) { shut(d); return; }
  D.querySelectorAll('.rq-song.on').forEach(shut);
  var k = d.getAttribute('data-k'), id = d.getAttribute('data-id') || '', w = el('span', 'rqs-pl ' + k + (d.getAttribute('data-big') ? ' big' : '')), f = D.createElement('iframe');
  if (k === 'yt') { if (!/^[\w-]{11}$/.test(id)) return; f.src = 'https://www.youtube-nocookie.com/embed/' + id + '?autoplay=1&playsinline=1&rel=0'; f.allowFullscreen = true; }
  else { if (!/^[a-z]{2}\/[a-z-]+\/[\w.?=-]+$/.test(id)) return; f.src = 'https://embed.music.apple.com/' + id + (id.indexOf('?') > -1 ? '&' : '?') + 'theme=dark'; }
  f.allow = 'autoplay *; encrypted-media *; fullscreen *; clipboard-write'; f.title = '노래'; w.appendChild(f); d.appendChild(w); d.classList.add('on');
  [0, 250, 700, 1400, 2400].forEach(function (t) { setTimeout(function () { if (d.classList.contains('on')) hush(); }, t); });
}
D.addEventListener('click', function (e) {
  var d = e.target.closest && e.target.closest('.rq-song'); if (!d) return;
  if (d.closest('[contenteditable=true]')) {
    var c = e.target.closest('.rqs-c'), x = e.target.closest('.rqs-x');
    if (c) { e.preventDefault(); d.classList.toggle('nocv'); c.textContent = d.classList.contains('nocv') ? '커버 켜기' : '커버 끄기'; }
    else if (x) { e.preventDefault(); d.remove(); }
    return;
  }
  if (!e.target.closest('.rqs-pl')) play(d);
});
window.RQ_SONG = { add: add, deco: deco, strip: strip, parse: parse, info: info, make: make };
})();
