/* ✠ 읽던 자리 기억 (글 화면): 긴 글을 읽다 나가면 이 기기에 자리를 남기고, 다시 열면 거기로 가요.
   사진이 늦게 떠도 안 밀리게 '몇 번째 문단'으로 기억해요. 끝까지 읽거나 맨 위에 있으면 지워요. */
(function () {
var id = +window.RQH_PID, K = 'rq-pos', ready = false, hand = false, tm = 0;
if (!(id > 0) || window.RQ_READ || location.hash) return; window.RQ_READ = 1;
function get() { try { return JSON.parse(localStorage.getItem(K) || '{}') || {}; } catch (e) { return {}; } }
function put(v) { var m = get(), k; if (v) m[id] = v; else if (m[id]) delete m[id]; else return; k = Object.keys(m).sort(function (a, b) { return m[b].t - m[a].t; }); k.slice(60).forEach(function (x) { delete m[x]; }); try { localStorage.setItem(K, JSON.stringify(m)); } catch (e) {} }
function box() { return document.querySelector('.article .article-content'); }
function els(c) { return c.querySelectorAll('p,h1,h2,h3,h4,li,blockquote,figure,hr'); }
function long(c) { return c.getBoundingClientRect().height > innerHeight * 2.5; }
function keep() {
  if (!ready || document.querySelector('.rqa-ov')) return; var c = box(); if (!c || !long(c)) return;
  var r = c.getBoundingClientRect(); if (scrollY < innerHeight * .6 || r.bottom < innerHeight * 1.3) { put(null); return; }
  var L = els(c), i, q; for (i = 0; i < L.length; i++) { q = L[i].getBoundingClientRect(); if (q.height && q.bottom > 90) break; }
  put({ i: i, n: L.length, d: i < L.length ? Math.round(q.top) : 0, r: +(-r.top / r.height).toFixed(4), t: Date.now() });
}
function go(s) {
  var c = box(); if (!c || !long(c)) return false; var L = els(c), r = c.getBoundingClientRect(), y;
  y = L.length === s.n && L[s.i] ? L[s.i].getBoundingClientRect().top - s.d : r.top + s.r * r.height;   /* 글이 고쳐졌으면 대강 그 근처로 */
  if (Math.abs(y) > 2) window.scrollTo({ top: scrollY + y, behavior: 'instant' }); return true;
}
function chip() {
  var b = document.createElement('button'); b.type = 'button'; b.id = 'rqRead'; b.innerHTML = '읽던 자리예요 <span style="color:#c9584f">· 처음부터</span>';
  b.style.cssText = 'position:fixed;z-index:9000;left:50%;bottom:calc(20px + env(safe-area-inset-bottom));transform:translateX(-50%);height:32px;padding:0 16px;border:1px solid rgba(236,228,214,.18);border-radius:999px;background:rgba(11,9,8,.9);color:#d9cdbf;font:12px "Nanum Myeongjo",serif;white-space:nowrap;cursor:pointer;transition:opacity .4s';
  b.onclick = function () { hand = true; put(null); window.scrollTo({ top: 0, behavior: 'instant' }); b.remove(); };
  document.body.appendChild(b); setTimeout(function () { b.style.opacity = 0; setTimeout(function () { b.remove(); }, 450); }, 5000);
}
function boot() {
  var s = get()[id], shown = false; ['touchstart', 'wheel', 'keydown', 'mousedown'].forEach(function (n) { window.addEventListener(n, function () { hand = true; ready = true; }, { passive: true, once: true }); });
  if (s) { try { history.scrollRestoration = 'manual'; } catch (e) {} [150, 700, 1600, 3000].forEach(function (t, i) { setTimeout(function () { if (!hand && go(s) && !shown) { shown = true; chip(); } if (i === 3) ready = true; }, t); }); }
  else setTimeout(function () { ready = true; }, 800);
  window.addEventListener('scroll', function () { if (!tm) tm = setTimeout(function () { tm = 0; keep(); }, 500); }, { passive: true });
  window.addEventListener('pagehide', keep); document.addEventListener('visibilitychange', function () { if (document.hidden) keep(); });
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
