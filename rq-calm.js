/* ✠ 글쓰기 렉 없애기: 관리자 창(.rqa-ov)이 떠 있는 동안 뒤에서 도는 3D 화면(묵주·십자가·성당·섬)과 움직임을 멈춰요.
   그리기 되풀이(requestAnimationFrame 안에서 다시 부르는 것)만 붙잡아 두고, 창을 닫으면 멈춘 데서 이어 가요. 노래는 안 멈춰요. */
(function () {
if (window.RQ_CALM) return;
var on = false, wins = [], tm = 0;
function hook(w) {
  if (w.__rqCalm) return w.__rqCalm;
  var R = w.requestAnimationFrame.bind(w), X = w.cancelAnimationFrame.bind(w), deep = 0, held = {}, n = 0, S = { on: false };
  w.requestAnimationFrame = function (f) {
    if (S.on && deep) { var id = -(++n); held[id] = f; return id; }
    return R(function (t) { deep++; try { f(t); } finally { deep--; } });
  };
  w.cancelAnimationFrame = function (id) { if (id < 0) delete held[id]; else X(id); };
  S.go = function () { S.on = false; var h = held; held = {}; Object.keys(h).forEach(function (k) { w.requestAnimationFrame(h[k]); }); };
  return w.__rqCalm = S;
}
/* 이 창 · 안쪽 틀 · 바깥 창까지 (다른 사이트 틀은 못 건드리니 넘어가요) */
function walk(w) {
  try { void w.document.body; } catch (e) { return; }
  try { var s = hook(w); s.on = true; if (wins.indexOf(s) < 0) wins.push(s); w.document.documentElement.classList.add('rq-calm');
    if (!w.document.getElementById('rqCalmCss')) { var c = w.document.createElement('style'); c.id = 'rqCalmCss'; c.textContent = 'html.rq-calm body *,html.rq-calm body *::before,html.rq-calm body *::after{animation-play-state:paused!important}.rqa-ov{background:rgba(5,4,4,.96)!important;-webkit-backdrop-filter:none!important;backdrop-filter:none!important}'; w.document.head.appendChild(c); } } catch (e) {}
  for (var i = 0; i < w.frames.length; i++) walk(w.frames[i]);
}
function un(w) { try { w.document.documentElement.classList.remove('rq-calm'); } catch (e) { return; } for (var i = 0; i < w.frames.length; i++) un(w.frames[i]); }
function root() { var w = window; try { while (w.parent !== w && w.parent.document) w = w.parent; } catch (e) {} return w; }
function check() {
  var v = !!document.querySelector('html>.rqa-ov'); if (v === on) return; on = v; clearInterval(tm);
  if (on) { walk(root()); tm = setInterval(function () { walk(root()); }, 1500); }   /* 늦게 뜬 틀도 */
  else { un(root()); wins.forEach(function (s) { try { s.go(); } catch (e) {} }); wins = []; }
}
window.RQ_CALM = 1;
new MutationObserver(check).observe(document.documentElement, { childList: true }); check();
window.addEventListener('pagehide', function () { if (on) { on = false; clearInterval(tm); un(root()); wins.forEach(function (s) { try { s.go(); } catch (e) {} }); wins = []; } });
window.addEventListener('pageshow', check);
})();
