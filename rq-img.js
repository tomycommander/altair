/* 글쓰기: 사진 크기 줄이기 · 자리(왼쪽/가운데/오른쪽) · 아스키 아트
   viper.kr 의 love-home-v3.js (imPick · imShow · imSize · ascBox) 와 똑같이 움직이고, 저장 모양도 같아요:
   <figure class="imageblock lh-sz lh-r" style="--pw: 45%"><span><img></span></figure>  (보는 화면 모양은 rq-content.css 맨 아래)
   여기 ↶ 는 브라우저 되돌리기라 모양을 바꾼 건 모르니까, 사진 일은 따로 적어 두었다가 순서가 맞을 때 그걸 되돌려요. */
(function () {
if (window.RQ_IMG) return;
var D = document, SKIP = '.rq-html,.rq-song,.rq-yt,.lh-vid,.imagegridblock,.imageslideblock,[data-ke-type=imageGrid],[data-ke-type=imageSlide],img.rq-thumb';
var st = D.createElement('style');
st.textContent =
'.rqa-ed img{cursor:pointer}.rqa-ed [data-imsel] img,.rqa-ed img[data-imsel]{outline:2px solid #c0282b;outline-offset:3px}' +
'.rqim-bar{position:fixed;z-index:2147483646;left:50%;bottom:calc(12px + env(safe-area-inset-bottom));transform:translateX(-50%);display:flex;flex-wrap:wrap;gap:6px;width:min(372px,calc(100vw - 20px));box-sizing:border-box;padding:10px;border:1px solid rgba(236,228,214,.2);background:#0b0908;color:#ece4d6;box-shadow:0 8px 30px rgba(0,0,0,.7);font:13px "Nanum Myeongjo",serif}.rqim-bar[hidden]{display:none}' +
'.rqim-bar label{flex:1 0 100%;display:flex;align-items:center;gap:12px;padding:0 4px 2px}.rqim-bar input{flex:1;min-width:0;height:30px;margin:0;accent-color:#b02a2a}.rqim-bar output{width:42px;text-align:right;color:#b8a99a}' +
'.rqim-bar button{flex:1;min-width:0;height:40px;padding:0;border:1px solid rgba(236,228,214,.18);border-radius:0;background:none;color:#ece4d6;font:13px "Nanum Myeongjo",serif;cursor:pointer;-webkit-tap-highlight-color:transparent}.rqim-bar button.on{border-color:#8a1520;background:#2a0609}.rqim-bar button.r{color:#d0534a}' +
'html.rqim-on .rqx-fab{display:none!important}' +
/* 아스키 창: 알테어 홈 색으로 */
'.rqim-dim{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:12px;background:rgba(0,0,0,.72);font:14px "Nanum Myeongjo",serif;color:#ece4d6}.rqim-box{display:flex;flex-direction:column;width:min(520px,100%);max-height:calc(100dvh - 24px);border:1px solid rgba(236,228,214,.2);background:#0b0908}' +
'.rqim-dim .lh-bh{display:flex;align-items:center;justify-content:space-between;padding:12px 14px;border-bottom:1px solid rgba(236,228,214,.12)}.rqim-dim .lh-bh b{font-weight:400;font-size:16px}.rqim-dim .x{width:36px;height:36px;border:0;background:none;color:#ece4d6;font-size:16px;cursor:pointer}.rqim-dim .lh-bb{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;padding:12px 14px}.rqim-dim .lh-bf{display:flex;gap:8px;justify-content:flex-end;padding:10px 14px;border-top:1px solid rgba(236,228,214,.12)}' +
'.rqim-dim .lh-btn{height:40px;padding:0 16px;border:1px solid rgba(236,228,214,.25);border-radius:0;background:none;color:#ece4d6;font:13px "Nanum Myeongjo",serif;cursor:pointer}.rqim-dim .lh-btn[hidden]{display:none}.rqim-dim .lh-btn.r{border-color:#8a1520;background:#2a0609}.rqim-dim .lh-btn[disabled]{opacity:.4}.rqim-dim .lh-msg{min-height:18px;margin-top:8px;font-size:12px;color:#d0534a}.rqim-dim .lh-tip{margin:6px 0;font-size:12px;color:#8a7f78}' +
'.rqim-dim .la-pv{top:-12px!important;border:1px solid rgba(236,228,214,.18)!important;border-radius:0!important;box-shadow:0 -13px 0 #0b0908,0 6px 0 #0b0908!important}'+
'.rqim-dim .la-h{color:#8a7f78!important}.rqim-dim .la-t{border:1px solid rgba(236,228,214,.18)!important;border-radius:0!important}.rqim-dim .la-t button,.rqim-dim .la-c button{color:#ece4d6!important;background:none!important;font-weight:400!important}.rqim-dim .la-c button{border-color:rgba(236,228,214,.18)!important;border-radius:0!important}.rqim-dim .la-t button.on,.rqim-dim .la-c button.on{background:#2a0609!important;border-color:#8a1520!important;color:#ece4d6!important}' +
'.rqim-dim .la-th button{border-color:rgba(236,228,214,.18)!important;border-radius:0!important;background-color:#15110f!important;color:#ece4d6;font-weight:400!important}.rqim-dim .la-th button.on{border-color:#b02a2a!important}.rqim-dim .la-s input{accent-color:#b02a2a!important}.rqim-dim .la-in{background:#15110f!important;color:#ece4d6!important;border:1px solid rgba(236,228,214,.18)!important;border-radius:0!important}';
D.head.appendChild(st);

function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function strip(root) { root.querySelectorAll('[data-imsel]').forEach(function (x) { x.removeAttribute('data-imsel'); }); }
function modal(html) {
  var d = D.createElement('div'); d.className = 'rqim-dim'; d.innerHTML = '<div class="rqim-box">' + html + '</div>'; D.documentElement.appendChild(d);
  d.addEventListener('click', function (e) { if (e.target === d || e.target.closest('.x')) d.remove(); }); return d;
}

function start(o, ed, upload, msg) {
  var sel = null, bar = D.createElement('div'); bar.className = 'rqim-bar'; bar.hidden = true;
  bar.innerHTML = '<label>크기<input type="range" min="20" max="100" step="1" aria-label="사진 크기"><output></output></label><button type="button" data-im="l">왼쪽</button><button type="button" data-im="c">가운데</button><button type="button" data-im="r">오른쪽</button><button type="button" data-im="del" class="r">빼기</button><button type="button" data-im="ok">완료</button>';
  D.documentElement.appendChild(bar);
  var rng = bar.querySelector('input'), out = bar.querySelector('output');

  /* ---------- 되돌리기: 한 일을 거꾸로 할 수 있게 적어 둬요 ---------- */
  var done = [], back = [], op = null;
  function now() { return ed.innerHTML.replace(/ (?:data-imsel=""|style=""|class=""|contenteditable="[a-z]*")/g, ''); }
  function begin() { op = { b: now(), s: [] }; }
  function step(doit, undo) { op.s.push([doit, undo]); doit(); }
  function finish() { if (!op) return; var p = op; op = null; p.a = now(); if (p.a === p.b) return; done.push(p); back = []; ed.dispatchEvent(new Event('input', { bubbles: true })); }
  function undo() { finish(); var p = done[done.length - 1]; if (!p || now() !== p.a) return false; done.pop(); pick(null); for (var i = p.s.length - 1; i >= 0; i--) p.s[i][1](); back.push(p); ed.dispatchEvent(new Event('input', { bubbles: true })); return true; }
  function redo() { var p = back[back.length - 1]; if (!p || now() !== p.b) return false; back.pop(); pick(null); p.s.forEach(function (x) { x[0](); }); done.push(p); ed.dispatchEvent(new Event('input', { bubbles: true })); return true; }
  function attr(el, k, v) { var old = el.getAttribute(k), put = function (x) { if (x == null || x === '') el.removeAttribute(k); else el.setAttribute(k, x); }; if (old === v) return; step(function () { put(v); }, function () { put(old); }); }
  function move(n, par, nx) { var p0 = n.parentNode, n0 = n.nextSibling; step(function () { if (par) par.insertBefore(n, nx); else n.remove(); }, function () { if (p0) p0.insertBefore(n, n0); else n.remove(); }); }

  /* ---------- 고르기 ---------- */
  function fig() { return sel && (sel.tagName === 'FIGURE' ? sel : sel.closest('figure')); }
  function pick(x) {
    if (op) finish(); if (sel) sel.removeAttribute('data-imsel'); sel = x; bar.hidden = !x; D.documentElement.classList.toggle('rqim-on', !!x); if (!x) return;
    x.setAttribute('data-imsel', ''); show(); var rc = x.getBoundingClientRect(); if (rc.top < 60 || rc.bottom > innerHeight - 150) x.scrollIntoView({ block: rc.height > innerHeight * .5 ? 'start' : 'center' });
  }
  function state() { var f = fig(), z = f && f.classList.contains('lh-sz') ? parseInt(f.style.getPropertyValue('--pw'), 10) || 50 : 100; return { z: z, a: !f || z >= 100 ? 'c' : f.classList.contains('lh-r') ? 'r' : f.classList.contains('lh-l') ? 'l' : 'c' }; }
  function show() { var s = state(); rng.value = s.z; out.textContent = s.z + '%'; bar.querySelectorAll('[data-im]').forEach(function (b) { b.classList.toggle('on', b.dataset.im === s.a); }); }
  /* 글줄 안에 그냥 든 사진은 크기를 바꿀 때 사진 칸(figure)으로 꺼내요. 접은글·인용 안이면 그 안에서요 */
  function toFig() {
    var f = fig(), im = sel; if (f) { if (sel !== f) swap(f); return f; }
    var top = im; while (top.parentNode !== ed && /^(A|SPAN|B|I|U|S|EM|STRONG|FONT)$/.test(top.parentNode.tagName)) top = top.parentNode;
    var host = top.parentNode, blk = host !== ed && /^(P|H[1-6])$/.test(host.tagName) ? host : top;
    f = D.createElement('figure'); f.className = 'imageblock rq-im'; var sp = D.createElement('span'); f.appendChild(sp); move(f, blk.parentNode, blk.nextSibling); move(im, sp, null);
    if (blk !== im && !blk.textContent.replace(/[\s\u200b]/g, '') && !blk.querySelector('img,video,iframe,hr')) move(blk, null);
    if (!f.nextElementSibling) { var np = D.createElement('p'); np.innerHTML = '<br>'; move(np, f.parentNode, f.nextSibling); }
    swap(f); return f;
  }
  function swap(f) { sel.removeAttribute('data-imsel'); sel = f; f.setAttribute('data-imsel', ''); }
  function look(f, z, a) {
    var c = f.className.split(/\s+/).filter(function (k) { return k && !/^lh-(sz|l|r)$/.test(k); }); if (c.indexOf('imageblock') < 0) c.push('imageblock');
    var css = (f.getAttribute('style') || '').replace(/--pw\s*:[^;]*;?\s*/g, '').trim();
    if (z < 100) { c.push('lh-sz'); if (a !== 'c') c.push('lh-' + a); css = (css ? css.replace(/;?$/, '; ') : '') + '--pw: ' + z + '%;'; }
    attr(f, 'class', c.join(' ')); attr(f, 'style', css);
  }
  ed.addEventListener('click', function (e) {
    var im = e.target.closest('img'); if (!im || im.closest(SKIP) || !ed.contains(im)) { if (sel) pick(null); return; }
    var f = im.closest('figure'), box = f || im.closest('p') || im;
    if (box.tagName !== 'IMG' && box.querySelectorAll('img').length > 1) { pick(null); msg.style.color = '#8a7f78'; msg.textContent = '여러 장 묶음은 크기를 못 바꿔요'; return; }
    e.preventDefault(); ed.blur(); var x = f || im; pick(x === sel ? null : x);
  });
  rng.addEventListener('input', function () { if (!sel) return; if (!op) begin(); look(toFig(), +this.value, state().a); show(); });
  rng.addEventListener('change', finish);
  bar.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-im]'); if (!b || !sel) return; var k = b.dataset.im; finish();
    if (k === 'ok') return pick(null);
    if (k === 'del') {
      if (!confirm('이 사진을 글에서 뺄까요?')) return; var t = fig() || sel, p = t.tagName === 'IMG' ? t.closest('p') : null; pick(null); begin(); move(t, null);
      if (p && ed.contains(p) && !p.textContent.replace(/[\s\u200b]/g, '') && !p.querySelector('img,video,iframe,hr,br')) move(p, null); finish(); return;
    }
    var s = state(); if (s.z >= 100 && k === 'c') return; begin(); look(toFig(), s.z >= 100 ? 45 : s.z, k); show(); finish();
  });

  /* ---------- 아스키 아트 (ascii.js 를 누를 때 불러와요) ---------- */
  var at = null;
  function caret() { var s = getSelection(); if (s.rangeCount && ed.contains(s.anchorNode)) at = s.anchorNode; }
  D.addEventListener('selectionchange', caret);
  function ascii() {
    function open() {
      window.lhAscii({ modal: modal, esc: esc, body: (ed.innerText || '').replace(/\s+/g, ' ').trim(),
        pics: [].filter.call(ed.querySelectorAll('img'), function (i) { return !i.closest('.rq-html,.rq-song,.rq-thumb') && i.getAttribute('src'); }),
        put: function (file, rep, w) {   /* 방금 그린 그림이라 줄이지 않고 그대로 올려요. 보이는 크기는 원본 사진과 똑같게 */
          return upload(file, /png/.test(file.type) ? '.png' : '.jpg').then(function (url) {
            begin();
            if (rep && ed.contains(rep)) { attr(rep, 'src', url); ['srcset', 'data-src', 'data-origin-width', 'data-origin-height', 'width', 'height'].forEach(function (k) { attr(rep, k, null); }); if (w && !rep.style.width) attr(rep, 'style', (rep.getAttribute('style') ? rep.getAttribute('style').replace(/;?\s*$/, '; ') : '') + 'width: ' + w + 'px; max-width: 100%; height: auto;'); finish(); return; }
            var f = D.createElement('figure'), n = at && at !== ed && ed.contains(at) ? at : null; f.className = 'imageblock';
            f.innerHTML = '<span><img src="' + esc(url) + '" alt=""' + (w ? ' style="width: ' + (+w) + 'px; max-width: 100%; height: auto;"' : '') + '></span>';
            while (n && n.parentNode !== ed) n = n.parentNode;
            move(f, ed, n ? n.nextSibling : null);
            if (n && n.tagName === 'P' && !n.textContent.replace(/[\s\u200b]/g, '') && !n.querySelector('img,video,iframe')) move(n, null);
            if (!f.nextElementSibling) { var np = D.createElement('p'); np.innerHTML = '<br>'; move(np, ed, null); }
            finish(); setTimeout(function () { f.scrollIntoView({ block: 'center' }); }, 60);
          });
        } });
    }
    pick(null); if (window.lhAscii) return open(); msg.style.color = '#8a7f78'; msg.textContent = '아스키 도구 여는 중…';
    var s = D.createElement('script'); s.src = 'https://tomycommander.github.io/ascii.js?v=2'; s.onload = function () { msg.textContent = ''; open(); }; s.onerror = function () { s.remove(); msg.style.color = ''; msg.textContent = '아스키 도구를 못 열었어요. 다시 눌러 주세요'; }; D.head.appendChild(s);
  }

  /* 도구 단추: 사진 일이 맨 마지막이면 ↶ ↷ 를 여기서 하고, 아니면 원래대로 */
  o.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-c]'), c = b && b.dataset.c; if (!c) return; var mine = false;
    if (c === 'undo') { mine = undo(); if (!mine) pick(null); } else if (c === 'redo') { mine = redo(); if (!mine) pick(null); } else if (c === 'asc') { mine = true; ascii(); } else pick(null);
    if (mine) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
  ed.addEventListener('beforeinput', function (e) { if (e.inputType === 'historyUndo' && undo() || e.inputType === 'historyRedo' && redo()) e.preventDefault(); });
  ed.addEventListener('keydown', function (e) { if ((e.metaKey || e.ctrlKey) && !e.altKey && /^z$/i.test(e.key) && (e.shiftKey ? redo() : undo())) e.preventDefault(); });
  var mo = new MutationObserver(function () {
    if (!o.isConnected) { mo.disconnect(); bar.remove(); D.documentElement.classList.remove('rqim-on'); D.removeEventListener('selectionchange', caret); return; }
    if (sel && !ed.contains(sel)) { sel.removeAttribute('data-imsel'); sel = null; bar.hidden = true; D.documentElement.classList.remove('rqim-on'); } });
  mo.observe(D.documentElement, { childList: true, subtree: true });
}
window.RQ_IMG = { start: start, strip: strip };
})();
