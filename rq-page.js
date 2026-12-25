/* 통짜 HTML(파일째)을 글 안에 그대로 보여 주기.
   원본은 <div class="rq-html rq-page" data-h="base64"> 에 한 글자도 안 바꾸고 담고, 화면에서는 따로 떨어진 창(iframe)에 띄워요.
   창은 sandbox 라 블로그 모양·로그인 정보에 손대지 못하고, 그쪽 CSS·스크립트도 블로그와 안 섞여요. */
(function () {
if (window.RQ_PAGE) return;
var DOC = /^\s*(?:\ufeff|<!--[\s\S]*?-->|<\?xml[^>]*>|\s)*<(?:!doctype|html|head|body)[\s>]/i;
function enc(s) { var b = new TextEncoder().encode(s), o = ''; for (var i = 0; i < b.length; i += 8192) o += String.fromCharCode.apply(null, b.subarray(i, i + 8192)); return btoa(o); }
function dec(s) { var t = atob(s), b = new Uint8Array(t.length); for (var i = 0; i < t.length; i++) b[i] = t.charCodeAt(i); return new TextDecoder().decode(b); }
function isDoc(s) { return DOC.test(s); }
function unfence(s) { var m = String(s).trim().match(/^```\w*\s*\n([\s\S]*?)\n?```$/); return m ? m[1] : String(s); }
/* force: 새 칸에 넣는 HTML 이면 스크립트가 있을 때도 창으로 */
function make(s, force) { s = unfence(s); return isDoc(s) || (force && /<script[\s>]/i.test(s)) ? '<div class="rq-html rq-page" data-h="' + enc(s) + '"></div>' : ''; }
function raw(d) { try { return dec(d.getAttribute('data-h') || ''); } catch (e) { return ''; } }
var PRE = '<script>(function(){["localStorage","sessionStorage"].forEach(function(k){try{window[k].length}catch(e){var m={},s={getItem:function(x){return x in m?m[x]:null},setItem:function(x,v){m[x]=String(v)},removeItem:function(x){delete m[x]},clear:function(){m={}},key:function(i){return Object.keys(m)[i]||null}};Object.defineProperty(s,"length",{get:function(){return Object.keys(m).length}});try{Object.defineProperty(window,k,{value:s,configurable:true})}catch(z){}}});' +
'var h0=0;function sz(){var b=document.body;if(!b)return;var r=b.getBoundingClientRect(),h=Math.ceil(Math.max(b.scrollHeight,r.bottom+window.pageYOffset));if(Math.abs(h-h0)>3){h0=h;parent.postMessage({rqPage:h},"*")}}' +
'addEventListener("load",function(){sz();setTimeout(sz,400);setTimeout(sz,1500);if(window.ResizeObserver)new ResizeObserver(sz).observe(document.body)});document.addEventListener("DOMContentLoaded",sz);document.addEventListener("click",function(){setTimeout(sz,350)})})()<\/script>';
function doc(s) {
  var vp = /<meta[^>]+name=["']?viewport/i.test(s) ? '' : '<meta name="viewport" content="width=device-width,initial-scale=1">', add = vp + PRE, m;
  if ((m = s.match(/<head(?:\s[^>]*)?>/i)) || (m = s.match(/<html(?:\s[^>]*)?>/i)) || (m = s.match(/<!doctype[^>]*>/i))) { var i = m.index + m[0].length; return s.slice(0, i) + add + s.slice(i); }
  return '<!DOCTYPE html>' + add + s;
}
function show(d) {
  var h = d.getAttribute('data-h') || ''; if (d.__h === h && d.querySelector('iframe')) return; d.__h = h;
  d.innerHTML = ''; var f = document.createElement('iframe');
  f.setAttribute('sandbox', 'allow-scripts allow-popups allow-forms allow-modals allow-downloads'); f.setAttribute('allow', 'autoplay; fullscreen; clipboard-write'); f.title = 'HTML';
  f.style.cssText = 'display:block;width:100%;max-width:none;height:' + Math.round(Math.min(720, innerHeight * .8)) + 'px;border:0;background:transparent';
  f.srcdoc = doc(raw(d)); f.__n = 0; d.appendChild(f);
}
addEventListener('message', function (e) {
  var h = e.data && e.data.rqPage; if (typeof h !== 'number') return;
  document.querySelectorAll('.rq-page iframe').forEach(function (f) { if (f.contentWindow !== e.source || f.__n++ > 60) return; f.style.setProperty('height', Math.max(120, Math.min(20000, h)) + 'px', 'important'); });
});
function all() { document.querySelectorAll('.rq-page[data-h]').forEach(show); if (document.querySelector('.article-content .rq-page') && document.querySelector('.article-content [data-rq-noskin]')) document.documentElement.classList.add('rq-haspage'); }
var st = document.createElement('style');
st.textContent = '.rq-page{margin:0}.rq-page iframe{max-width:none!important}.rqa-ed .rq-page iframe{pointer-events:none;max-height:420px}' +
'html.rq-haspage .article-info{display:block!important;margin:0 0 20px!important;padding:0!important;border:0!important;text-align:center;font-style:normal!important}html.rq-haspage .article-info .article-sort,html.rq-haspage .article-info .info-item:nth-child(2){display:none!important}html.rq-haspage .article-info .article-title{margin:0 0 4px!important;font:400 28px/1.3 "Cormorant Garamond","Nanum Myeongjo",serif!important;color:#ece4d6!important}html.rq-haspage .article-info .article-cate a{font:italic 14px "Cormorant Garamond",Georgia,serif!important;letter-spacing:.1em;color:#8a7f78!important;text-decoration:none!important}' +
'@media (max-width:700px){html.rq-haspage .article-content .rq-page{width:100vw;margin-left:calc(50% - 50vw)}}'; document.head.appendChild(st);

/* ---------- 글쓰기 ---------- */
/* 저장·HTML 보기용: 보여 주던 창은 빼고 원본만 */
function strip(root) { root.querySelectorAll('.rq-page').forEach(function (d) { d.innerHTML = ''; }); }
/* 책장 꾸밈: HTML 글은 처음엔 꺼 두고, '📖 책장' 단추로 켜고 끌 수 있어요 */
function off(ed) { if (ed.querySelector('[data-rq-noskin]')) return; var z = document.createElement('span'); z.setAttribute('data-rq-noskin', '1'); z.setAttribute('contenteditable', 'false'); z.style.display = 'none'; ed.insertBefore(z, ed.firstChild); }
function source(ed) { ed.__skinOn = !!ed.querySelector('.rq-page') && !ed.querySelector('[data-rq-noskin]'); var d = document.createElement('div'); d.innerHTML = ed.innerHTML; strip(d); var p = d.querySelectorAll('.rq-page'), only = p.length === 1 && !d.textContent.trim() && !d.querySelector('img,video,iframe,.rq-song,.rq-html:not(.rq-page)'); return only ? raw(p[0]) : d.innerHTML; }
function put(ed, s) { var h = make(s); ed.innerHTML = h || s; if (h && !ed.__skinOn) off(ed); all(); }
function insert(ed, s) {   /* 글 쓰던 자리 다음 줄에 */
  var t = document.createElement('div'), h = make(s, true), had = !!ed.querySelector('.rq-page'); if (h) t.innerHTML = h; else { var w = document.createElement('div'); w.className = 'rq-html'; w.innerHTML = unfence(s); t.appendChild(w); }
  var b = t.firstChild, sl = getSelection(), n = sl.rangeCount && ed.contains(sl.anchorNode) ? sl.anchorNode : null; b.setAttribute('contenteditable', 'false');
  while (n && n !== ed && n.parentNode !== ed) n = n.parentNode;
  if (n && n !== ed) n.after(b); else ed.appendChild(b);
  var p = document.createElement('p'); p.innerHTML = '<br>'; b.after(p); if (h && !had) off(ed); all(); ed.dispatchEvent(new Event('input', { bubbles: true })); return b;
}
function apply(blk, s) {   /* HTML 칸 창의 '적용' */
  var fresh = !blk.classList.contains('rq-page') && /여기를 눌러 HTML을 넣으세요/.test(blk.textContent), h = s.trim() && make(s, fresh || blk.classList.contains('rq-page'));
  if (h) { var t = document.createElement('div'); t.innerHTML = h; blk.className = 'rq-html rq-page'; blk.setAttribute('data-h', t.firstChild.getAttribute('data-h')); show(blk); if (fresh) { var e = blk.closest('.rqa-ed'); if (e && e.querySelectorAll('.rq-page').length === 1) off(e); } }
  else { blk.className = 'rq-html'; blk.removeAttribute('data-h'); blk.__h = null; blk.innerHTML = unfence(s).trim() || '<p>여기를 눌러 HTML을 넣으세요</p>'; }
}
function pick(ed, msg) {
  var f = document.createElement('input'); f.type = 'file'; f.accept = '.html,.htm,.txt,text/html,text/plain'; f.style.display = 'none'; document.body.appendChild(f);
  f.onchange = function () { var x = f.files[0]; f.remove(); if (!x) return; if (x.size > 8e6) { msg.textContent = 'HTML 파일이 너무 커요 (8MB까지)'; return; }
    x.text().then(function (s) { if (!s.trim()) { msg.textContent = '빈 파일이에요'; return; } insert(ed, s).scrollIntoView({ block: 'center' }); msg.textContent = ''; }, function () { msg.textContent = '파일을 읽지 못했어요'; }); };
  f.click();
}
function watch(ed) {   /* HTML 코드를 그냥 붙여 넣으면 글자가 아니라 HTML 로 */
  ed.addEventListener('paste', function (e) { var c = e.clipboardData; if (!c) return; var s = unfence(c.getData('text/plain') || '').trim();
    if (!(isDoc(s) || (/^<(style|script|div|section|article|table|svg|link|main|figure)[\s>]/i.test(s) && />\s*$/.test(s)))) return; e.preventDefault(); e.stopImmediatePropagation(); insert(ed, s); }, true); }
/* 올리기 직전: 안 닫은 HTML 창·HTML 보기에 있던 것까지 담고, 비었으면 이유를 돌려줘요 */
function ready(o, ed) {
  var w = o.querySelector('.rqa-hb .ok'); if (w) w.click();
  var s = o.querySelector('.rqa-src'); if (s && s.style.display !== 'none') put(ed, s.value);
  var d = document.createElement('div'); d.innerHTML = ed.innerHTML; d.querySelectorAll('.rq-html').forEach(function (x) { if (/^\s*여기를 눌러 HTML을 넣으세요\s*$/.test(x.textContent)) x.remove(); });
  if (!d.textContent.replace(/[\s\u200b]/g, '') && !d.querySelector('img,video,audio,iframe,svg,canvas,hr,.rq-page,.rq-song,.rq-html')) return '본문이 비어 있어요. HTML을 넣었다면 다시 넣어 주세요';
  return '';
}
window.RQ_PAGE = { isDoc: isDoc, make: make, raw: raw, strip: strip, source: source, put: put, insert: insert, apply: apply, pick: pick, watch: watch, ready: ready, all: all };
all(); document.addEventListener('DOMContentLoaded', all);
var tm = 0; new MutationObserver(function () { if (!tm) tm = setTimeout(function () { tm = 0; all(); }, 60); }).observe(document.documentElement, { childList: true, subtree: true });
})();
