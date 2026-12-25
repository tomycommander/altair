/* 안쪽 화면 맨 위 단추 줄: retour · 십자가 · rosarium · ✎ scriptorium · ♪ 를 작게 한 줄로.
   단추들은 원래 것(#rqBack #rqNavBtn #rqaPill)을 그대로 옮겨 담고, 십자가(#rqCrux)와 노래(#rqMute)만 새로 만들어요.
   십자가는 글 목록에서만 보여요 (목록을 펼쳤을 때 + /category). */
(function () {
if (window.RQ_BAR) return; window.RQ_BAR = 1;
var st = document.createElement('style');
st.textContent = '#rqBar{position:fixed;z-index:9001;left:calc(10px + env(safe-area-inset-left));top:calc(10px + env(safe-area-inset-top));display:flex;align-items:center;gap:6px;max-width:calc(100vw - 20px)}' +
'html.rq-stage-on #rqBar,html.rqp1-on #rqBar{display:none!important}' +
'#rqBar>#rqBack,#rqBar>#rqNavBtn,#rqBar>#rqaPill,#rqBar>#rqExc,#rqBar>#rqCrux,#rqBar>#rqMute{position:relative!important;left:auto!important;top:auto!important;box-sizing:border-box;flex:none;display:flex;align-items:center;justify-content:center;gap:5px;height:28px;min-height:0;margin:0;padding:0 10px 0 8px;border:1px solid rgba(236,228,214,.18);border-radius:999px;background:rgba(11,9,8,.82);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);color:#d9cdbf!important;text-decoration:none!important;font:italic 13px/1 "Cormorant Garamond",Georgia,serif;letter-spacing:.03em;cursor:pointer;white-space:nowrap;-webkit-tap-highlight-color:transparent}' +
'#rqBar>#rqaPill,#rqBar>#rqExc{border-color:rgba(176,42,42,.55)}#rqBar>#rqExc span{color:#d9cdbf}html.rn-open #rqBar>#rqNavBtn{border-color:#8a1520;background:#2a080b}' +
'#rqBar>*::after{content:"";position:absolute;inset:-8px -3px}' +   /* 보이는 건 작아도 누르는 자리는 넉넉하게 */
'#rqBar b{font:normal 11px/1 serif;color:#b02a2a}#rqBar span{font:10.5px/1 "Nanum Myeongjo",serif;font-style:normal;color:#8a7f78;letter-spacing:0}' +
'#rqBar>#rqCrux{display:none}html.rn-open #rqBar>#rqCrux,html.rq-inlist #rqBar>#rqCrux{display:flex}#rqBar>#rqCrux span{color:#d9cdbf}' +
'html.rn-open #rqBar>#rqaPill,html.rn-open #rqBar>#rqExc{display:none}' +
'#rqBar>#rqMute{width:28px;padding:0}#rqMute svg{width:13px;height:13px;display:block}#rqMute .off{display:none}#rqBar>#rqMute.mute{color:#6f655d!important}#rqMute.mute .off{display:inline}' +
'.rn-x{top:calc(10px + env(safe-area-inset-top))!important;right:10px!important;width:28px!important;height:28px!important;font-size:12px!important}' +
'@media(max-width:700px){#rqBar>#rqBack span,#rqBar>#rqNavBtn span{display:none}}';
document.head.appendChild(st);
var bar, mute, crux;
function A() { return window.RQ_MP_AUDIO || (window.RQ_HOST && window.RQ_HOST.audio) || null; }
function paint() { var a = A(), off = !a || a.paused; if (!mute) return; mute.classList.toggle('mute', off); mute.setAttribute('aria-label', off ? '노래 켜기' : '노래 끄기'); mute.title = off ? '노래 켜기' : '노래 끄기'; }
function make() {
  bar = document.createElement('div'); bar.id = 'rqBar';
  crux = document.createElement('a'); crux.id = 'rqCrux'; crux.href = '/?nonox'; crux.innerHTML = '<b>✝</b><span>십자가</span>'; crux.setAttribute('aria-label', '십자가 화면으로');
  crux.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); (window.top || window).location.href = '/?nonox'; });
  mute = document.createElement('button'); mute.id = 'rqMute'; mute.type = 'button';
  mute.innerHTML = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"><path d="M6 12.2V3.4l7-1.4v8.6"/><ellipse cx="4.2" cy="12.3" rx="1.9" ry="1.5" fill="currentColor" stroke="none"/><ellipse cx="11.2" cy="10.7" rx="1.9" ry="1.5" fill="currentColor" stroke="none"/><path class="off" d="M1.5 1.5l13 13" stroke="#b02a2a"/></svg>';
  mute.addEventListener('click', function () { var b = document.getElementById('mpPlay'), a = A(); if (!a) return; try { a.volume = 1; } catch (e) {} if (b) b.click(); else if (a.paused) a.play(); else a.pause(); setTimeout(paint, 60); });
  bar.appendChild(crux); bar.appendChild(mute); document.body.appendChild(bar);
  var a = A(); if (a) { ['play', 'pause', 'ended'].forEach(function (n) { a.addEventListener(n, paint); }); window.addEventListener('pagehide', function () { ['play', 'pause', 'ended'].forEach(function (n) { try { a.removeEventListener(n, paint); } catch (e) {} }); }); }
  if (/^\/category(\/|$)/.test(location.pathname)) document.documentElement.classList.add('rq-inlist');
  paint();
}
function gather() {
  var k = document.getElementById('rqBack'); if (!k || !document.body) return; if (!bar) make();
  if (k.parentNode !== bar) bar.insertBefore(k, bar.firstChild); if (crux.previousSibling !== k) k.after(crux);
  var n = document.getElementById('rqNavBtn'), p = document.getElementById('rqaPill'); if (n && n.parentNode !== bar) crux.after(n); if (p && p.parentNode !== bar) bar.insertBefore(p, mute);
  /* 로그인했을 때만: 발췌 사이트. 끼워 넣으면 아이폰에서 보관함이 따로 놀아서 새 탭으로 열어요 */
  var x = document.getElementById('rqExc');
  if (p && !x) { x = document.createElement('a'); x.id = 'rqExc'; x.href = 'https://tomycommander.github.io/viper.html'; x.target = '_blank'; x.rel = 'noopener'; x.innerHTML = '<b>❞</b><span>발췌</span>'; x.setAttribute('aria-label', '발췌 사이트 열기'); bar.insertBefore(x, mute); }
  else if (!p && x) x.remove();
}
function go() { gather(); var q = 0, mo = new MutationObserver(function () { if (!q) q = setTimeout(function () { q = 0; gather(); ob(); }, 30); }); mo.observe(document.body, { childList: true }); var ob = function () { if (bar && !bar.__o) { bar.__o = 1; mo.observe(bar, { childList: true }); } }; ob(); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go); else go();
})();
