/* scriptorium 글쓰기 더하기 — 발췌 사이트(viper.html)에서 가져온 기능
   글꼴 · 크기(가−/가＋) · 밑줄 · 취소선 · 굵기 · 글자색 · 형광펜 · ▒ 가리기 · 정렬 · 인용 · 서식 지우기 · 되돌리기/다시 하기 · ⇄ 바꾸기
   원래 있던 단추(B · I · 빨강 · 기본색 · 사진 · 접은글 · 구분선 · HTML 칸 · HTML)는 그대로 두고, 그 아래 한 줄을 더 붙여요. */
(function () {
'use strict';
if (window.RQ_EDX) return;

/* ---------- 목록 (발췌 사이트 Sang du Christ ! 칸 그대로) ---------- */
var KO = [['나눔명조', '"Nanum Myeongjo"'], ['송명', '"Song Myung"'], ['노토 세리프 (본명조)', '"Noto Serif KR"'], ['함렛', '"Hahmlet"'], ['고운바탕', '"Gowun Batang"']];
var MED = [['Unifraktur (프락투어)', '"UnifrakturMaguntia"'], ['Texturina (텍스투라)', '"Texturina"'], ['Grenze Gotisch (고딕)', '"Grenze Gotisch"'], ['Uncial Antiqua (언셜)', '"Uncial Antiqua"'], ['Pirata One', '"Pirata One"'], ['MedievalSharp', '"MedievalSharp"'], ['Cormorant Garamond', '"Cormorant Garamond"']];
var stack = function (f) { return f + ',"Nanum Myeongjo","Noto Serif KR",serif'; };
var COLORS = ['#1e1812', '#4a3c2c', '#8d887d', '#f2f2f2', '#8a1c1c', '#7c1414', '#b3141e', '#6b1f4a', '#2c3e6b', '#1f5b5e', '#3d5a2a', '#b08d3c', '#d22f3c', '#e8768a', '#2f5fa8', '#5f3dc4', '#2f9e44', '#e8590c'];
var HLS = ['#f3d27a', '#fff176', '#ffd8a8', '#f5b7b1', '#fcc2d7', '#fde3ea', '#d0bfff', '#a5d8ff', '#b2f2bb', '#e6dcc4', '#c9a86866', 'none'];
var CZS = [['검은 줄', 'bar'], ['모자이크', 'mosaic'], ['분홍 모자이크', 'mosaicp'], ['흐리게', 'blur'], ['수정테이프', 'tape'], ['볼펜 낙서', 'scribble'], ['스포일러', 'spoiler'], ['검열 도장', 'stamp'], ['하트로', 'heart'], ['점점점', 'dots'], ['별표 ***', 'stars']];
var SZMIN = 40, SZMAX = 400;
var FONTS = 'https://fonts.googleapis.com/css2?family=Song+Myung&family=Hahmlet:wght@300;400;600;700;900&family=Gowun+Batang:wght@400;700&family=UnifrakturMaguntia&family=Texturina:wght@300;400;600;700;900&family=Grenze+Gotisch:wght@300;400;600;700;900&family=Uncial+Antiqua&family=Pirata+One&family=MedievalSharp&family=Cormorant+Garamond:wght@300;400;600;700&display=swap';

/* ---------- 모양 ---------- */
var CSS = [
'.rqx-tb{display:flex;flex-wrap:wrap;gap:4px;margin:4px 0 6px}',
'.rqx-tb button{min-width:36px;height:34px;padding:0 9px;border:1px solid rgba(236,228,214,.16);background:none;color:#ece4d6;font:13px "Nanum Myeongjo",serif;cursor:pointer;border-radius:0;display:inline-flex;align-items:center;justify-content:center;gap:2px;-webkit-tap-highlight-color:transparent}',
'.rqx-tb button:active{background:rgba(236,228,214,.08)}',
'.rqx-tb .szb{min-width:38px;font-weight:700}.rqx-tb .szb small{font-size:11px;margin-left:1px}.rqx-tb .szb big{font-size:17px}',
'.rqx-tb .cv{display:block;width:16px;height:3px;margin-top:1px}',
'.rqx-pop{position:fixed;z-index:2147483646;display:none;background:#000;border:1px solid rgba(236,228,214,.25);padding:8px;max-width:calc(100vw - 16px);max-height:60vh;overflow:auto;color:#ece4d6;font:14px "Nanum Myeongjo",serif;-webkit-overflow-scrolling:touch}',
'.rqx-pop.on{display:block}',
'.rqx-pop button{background:none;border:0;color:inherit;font:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}',
'.rqx-pop .gh{padding:8px 14px 4px;font-size:11.5px;color:#8a7f78;letter-spacing:.1em}',
'.rqx-pop .ls button{display:block;width:100%;text-align:left;padding:7px 14px;min-height:40px;white-space:nowrap;font-size:16px}',
'.rqx-pop .ls button+button{border-top:1px solid #2a2a2a}',
'.rqx-pop .sws{display:grid;grid-template-columns:repeat(6,32px);gap:6px}',
'.rqx-pop .sw{width:32px;height:32px;border:1px solid #555}',
'.rqx-pop .sw.none{background:linear-gradient(135deg,#000 46%,#c33 46% 54%,#000 54%)}',
'.rqx-pop .row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:10px;font-size:13px;color:#8a7f78}',
'.rqx-pop .row input{width:44px;height:30px;padding:0;border:1px solid #555;background:none}',
'.rqx-pop .szbox{width:min(300px,84vw);padding:4px 6px 6px}',
'.rqx-pop .szrow{display:flex;align-items:center;gap:8px;padding:6px 8px}.rqx-pop .szrow input{flex:1;accent-color:#8a1520}.rqx-pop .szrow b{min-width:30px;text-align:center;font-weight:600}',
'.rqx-pop .szrow button{width:36px;height:36px;border:1px solid #555;font-size:18px;flex:none}',
'.rqx-pop .szq{display:flex;flex-wrap:wrap;gap:4px;padding:4px 8px}.rqx-pop .szq button{min-width:38px;height:32px;border:1px solid #444;font-size:13px}.rqx-pop .szq .szreset{min-width:0;padding:0 12px}',
'.rqx-pop .wtl{display:grid;grid-template-columns:1fr 1fr 1fr;gap:6px;width:min(300px,84vw)}',
'.rqx-pop .wtl button{display:flex;flex-direction:column;align-items:center;gap:3px;padding:8px 4px;border:1px solid #444;font-size:16px}.rqx-pop .wtl button em{font-style:normal;font-size:11.5px;opacity:.75;font-weight:400}',
'.rqx-pop .czl{display:grid;grid-template-columns:1fr 1fr;gap:6px;width:min(320px,86vw)}.rqx-pop .czl .gh{grid-column:1/-1}',
'.rqx-pop .czl button{display:flex;flex-direction:column;align-items:flex-start;gap:4px;padding:8px;border:1px solid #444;font-size:14px;text-align:left}',
'.rqx-pop .czl button em{font-style:normal;font-size:12px;opacity:.75}.rqx-pop .czl .czoff{grid-column:1/-1;align-items:center;font-weight:600}',
/* 쓰는 칸 안에서는 가린 글자가 보이게 (회색 + 빨간 점선) — 글 화면에서 진짜로 가려져요 */
'html .rqa-ed .cz.cz.cz.cz,html .rqa-ed .cz.cz.cz.cz *{background:rgba(150,150,150,.28)!important;border-bottom:2px dashed #d0605a;box-shadow:none!important;color:inherit!important;-webkit-text-fill-color:currentColor!important;filter:none!important;text-shadow:none!important}',
'html .rqa-ed .cz.cz.cz.cz *{background:none!important;border:0}',
'html .rqa-ed .cz.cz.cz.cz::after{content:none!important}',
'.rqa-ed blockquote{margin:.6em 0;padding:2px 0 2px 14px;border-left:2px solid #8a1520;color:#cfc6b8}',
/* 바꾸기 창 */
'.rqx-ov{position:fixed;inset:0;z-index:2147483646;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.7)}.rqx-ov.on{display:flex}',
'.rqx-sh{box-sizing:border-box;width:calc(100% - 40px);max-width:380px;max-height:88vh;overflow:auto;padding:22px 20px 18px;background:#0b0908;border:1px solid rgba(236,228,214,.2);color:#ece4d6;font:14px "Nanum Myeongjo",serif;text-align:center}',
'.rqx-sh>b{display:block;font-size:17px;margin-bottom:8px}.rqx-sh>p{font-size:13px;opacity:.75;margin:0 0 16px;line-height:1.5;word-break:break-all}',
'.rqx-sh button{background:none;border:0;color:inherit;font:inherit;cursor:pointer}',
'.rqx-sh .rh,.rqx-sh .rr{display:grid;grid-template-columns:20px minmax(0,1fr) 16px minmax(0,1fr) 34px;gap:6px;align-items:center}',
'.rqx-sh .rh span{font-size:12px;opacity:.7}.rqx-sh .rr{margin-bottom:8px}.rqx-sh .rr>i{font-style:normal;text-align:center;opacity:.6}',
'.rqx-sh .rr input[type=text]{box-sizing:border-box;width:100%;height:42px;padding:0 10px;border:1px solid rgba(236,228,214,.35);border-radius:0;background:none;color:inherit;font:16px "Nanum Myeongjo",serif;outline:0}',
'.rqx-sh .rr button{width:34px;height:42px;font-size:16px;opacity:.6}.rqx-sh .rr small{grid-column:1/-1;font-size:11px;opacity:.65;margin:-2px 0 2px 4px;text-align:left}',
'.rqx-sh input[type=checkbox]{width:18px;height:18px;padding:0;margin:0;accent-color:#b3141e;flex:none}',
'.rqx-sh .radd{display:block;width:100%;height:42px;margin:4px 0 12px;border:1px dashed rgba(236,228,214,.5)!important;font-size:14px!important;opacity:.85}',
'.rqx-sh .vxro{margin:-2px 0 12px;text-align:left}.rqx-sh .chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin-bottom:8px}',
'.rqx-sh .chip{display:inline-flex;align-items:center;height:32px;padding:0 11px;border:1px solid #444!important;font-size:13px!important;white-space:nowrap}',
'.rqx-sh .vxrt{display:flex;align-items:center;gap:8px;margin:6px 2px;font-size:13px;cursor:pointer}.rqx-sh .vxrt small{display:block;font-size:11px;opacity:.6}',
'.rqx-sh .rc{font-size:13px;margin:0 0 14px;opacity:.8;min-height:18px}',
'.rqx-sh .askb{display:flex;gap:8px}.rqx-sh .askb button{flex:1;height:44px;font-size:14px!important;border:1px solid rgba(236,228,214,.4)!important;white-space:nowrap}',
'.rqx-sh .askb .blk{background:#2a0609;border-color:#8a1520!important}',
'.rqx-sh .rx{display:block;width:100%;margin-top:8px;height:40px;font-size:13px!important;opacity:.75;text-decoration:underline}.rqx-sh .rx[hidden]{display:none}',
'.rqx-toast{position:fixed;left:50%;bottom:calc(76px + env(safe-area-inset-bottom));transform:translateX(-50%);z-index:2147483647;max-width:calc(100vw - 32px);background:#2a0609;border:1px solid #8a1520;color:#ece4d6;font:13px "Nanum Myeongjo",serif;padding:7px 14px;opacity:0;transition:opacity .3s;pointer-events:none;text-align:center}',
'.rqx-toast.on{opacity:1}',
/* 쓰는 동안엔 사이트 떠 있는 단추(nox illa·retour·목록·scriptorium·✠)를 숨겨서 창을 가리지 않게 */
'html.rqx-on #rqToNox,html.rqx-on #rqBack,html.rqx-on #rqNavBtn,html.rqx-on #rqaPill,html.rqx-on #rqaDoor,html.rqx-on #rqaPost{opacity:0!important;pointer-events:none!important;transform:translateY(-300%)!important}',
/* 폰에서 쓰기 편하게: 도구줄이 화면 위에 붙어 따라오고, 줄은 옆으로 밀어서 보기 */
'.rqx-dock{position:sticky;top:0;z-index:1;margin:0 -18px 6px;padding:calc(6px + env(safe-area-inset-top)) 18px 6px;background:#0b0908;border-bottom:1px solid rgba(236,228,214,.12)}',
'.rqx-dock .rqa-tb,.rqx-dock .rqx-tb{margin:0 0 5px}',
'.rqx-act{display:flex;align-items:center;gap:6px}.rqx-act button{flex:none;white-space:nowrap;height:32px;padding:0 10px;border:1px solid rgba(236,228,214,.2);background:none;color:#ece4d6;font:12.5px "Nanum Myeongjo",serif;cursor:pointer;border-radius:0;-webkit-tap-highlight-color:transparent}',
'.rqx-act .sp{flex:1}.rqx-act .up{border-color:#8a1520;background:#2a0609}',
'.rqx-dock.fold .rqx-gs,.rqx-dock.mov .rqx-gs{display:none}.rqx-dock:not(.fold):not(.mov){position:static}',   /* 펼친 도구는 제자리에 (글 칸을 가리지 않게) · 쓰는 중엔 ✎ 단추로 불러요 */
'.rqx-gs{margin:0 0 4px}.rqx-g{display:flex;align-items:flex-start;gap:8px;padding:5px 0;border-bottom:1px solid rgba(236,228,214,.08)}.rqx-g:last-child{border-bottom:0}.rqx-g .gl{flex:none;width:26px;line-height:32px;font:12px/32px "Nanum Myeongjo",serif;color:#b8483f}.rqx-g .rqx-tb{flex:1;min-width:0;margin:0!important}',
'@media (max-width:700px){.rqx-dock{padding-left:14px;padding-right:14px;margin-left:-18px;margin-right:-18px}.rqx-dock .rqa-tb,.rqx-dock .rqx-tb{gap:4px}.rqx-dock .rqa-tb button,.rqx-dock .rqx-tb button{min-width:0;height:32px;padding:0 8px;font-size:12.5px}}',   /* 폰: 단추가 다 보이게 여러 줄로 (옆으로 밀지 않아도 돼요) */
'@media (pointer:coarse){.rqa-ed{font-size:16px!important}.rqa-hbb textarea{font-size:16px!important}}',
/* 스킨 고르기 창 */
'.rqx-skv{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:max(14px,env(safe-area-inset-top)) 14px max(14px,env(safe-area-inset-bottom));box-sizing:border-box}',
'.rqx-skv .bx{display:flex;flex-direction:column;box-sizing:border-box;width:100%;max-width:440px;max-height:100%;background:var(--pap,#f7f7f5);color:var(--ink,#111);font-family:var(--kr,"Nanum Myeongjo",serif)}',
'.rqx-skv button{all:unset;box-sizing:border-box;cursor:pointer;-webkit-tap-highlight-color:transparent}.rqx-skv .skh{display:flex;align-items:center;justify-content:space-between;padding:10px 10px 6px 18px}.rqx-skv .skh b{font-size:18px}.rqx-skv .skh .no{padding:10px;font-size:14px}',
'.rqx-skv .gd{flex:1;min-height:0;overflow:auto;-webkit-overflow-scrolling:touch;display:grid;grid-template-columns:1fr 1fr;gap:14px 12px;padding:6px 18px 14px}',
'.rqx-skv .it{display:block;text-align:center}.rqx-skv .it img{display:block;box-sizing:border-box;width:100%;height:auto;aspect-ratio:540/657;border:1px solid color-mix(in srgb,var(--ink,#111) 30%,transparent)}.rqx-skv .it span{display:block;margin-top:7px;font-size:14px;line-height:1.35}.rqx-skv .it.on img{border-color:var(--ink,#111);outline:2.5px solid var(--ink,#111)}.rqx-skv .it.on span{font-weight:700}.rqx-skv button:focus-visible{outline:2px solid var(--ink,#111);outline-offset:-2px}',
'.rqx-skv .ok{flex:none;display:block;margin:0 18px 18px;height:48px;line-height:48px;text-align:center;font-size:16px;font-weight:700;background:var(--ink,#111);color:var(--pap,#f7f7f5)}',
'@media (min-width:760px){.rqx-skv .bx{max-width:820px}.rqx-skv .gd{grid-template-columns:repeat(4,1fr)}}',
/* HTML 칸 자리 옮기기 */
'.rqa-ed .rq-html.rqx-moving{outline:2px solid var(--ink,#111);outline-offset:3px}',
'.rqx-mv{display:none;align-items:center;gap:6px;margin:6px 0 2px;padding:8px;border:1px solid var(--ink,#111);background:var(--pap,#f7f7f5);color:var(--ink,#111);font:12.5px "Nanum Myeongjo",serif}',
'.rqx-mv.on{display:flex}.rqx-mv span{flex:none;font-size:12px;color:inherit}',
/* 흐림 효과(backdrop-filter)가 있으면 그 안의 fixed 가 화면이 아니라 창에 붙어서 글과 함께 밀려 올라가요 → 글쓰기에선 꺼요. ✕(닫기)는 예전처럼 맨 위에만 */
'html.rqx-on .rqa-ov{-webkit-backdrop-filter:none!important;backdrop-filter:none!important;background:rgba(5,4,4,.96)}html.rqx-on .rqa-x{position:absolute}',
'.rqx-dock.mov .rqx-act{display:none}\n.rqx-fab{position:fixed;right:14px;z-index:2147483647;width:44px;height:44px;border-radius:50%;border:1px solid rgba(176,42,42,.7);background:rgba(11,9,8,.92);color:#ece4d6;font:18px/1 serif;box-shadow:0 4px 14px rgba(0,0,0,.6);-webkit-tap-highlight-color:transparent;padding:0}.rqx-fab.on{background:#7a1a17;border-color:#b02a2a}\n.rqx-tabs{display:none}.rqx-dock.rqx-fly{position:fixed!important;left:0;right:0;margin:0!important;z-index:2147483645;padding:0 10px 4px!important;border:0;border-top:1px solid rgba(176,42,42,.55)}.rqx-dock.rqx-fly:not(.mov) .rqx-tabs{display:flex;align-items:center}.rqx-tabs button{flex:none;height:36px;padding:0 9px;border:0;background:none;color:#ece4d6;font:13.5px "Nanum Myeongjo",serif;opacity:.5;cursor:pointer;-webkit-tap-highlight-color:transparent}.rqx-tabs button.on{opacity:1;font-weight:700;box-shadow:inset 0 -2px 0 currentColor}.rqx-tabs .x{margin-left:auto;width:44px;opacity:1;font-size:17px}.rqx-dock.rqx-fly .rqx-act .fd,.rqx-dock.rqx-fly .rqx-g:not(.cur),.rqx-dock.rqx-fly .rqx-g .gl,.rqx-dock.rqx-fly:not(.sv) .rqx-act,.rqx-dock.rqx-fly.sv .rqx-gs{display:none!important}.rqx-dock.rqx-fly .rqx-gs{margin:0}.rqx-dock.rqx-fly .rqx-g{border:0!important;padding:3px 0 0!important}.rqx-dock.rqx-fly .rqx-tb{gap:0 2px!important}',
'.rqx-mv button{flex:1;height:40px;min-width:0;padding:0 6px;border:1px solid currentColor;background:none;color:inherit;font:14px "Nanum Myeongjo",serif;cursor:pointer;border-radius:0;white-space:nowrap;-webkit-tap-highlight-color:transparent}.rqx-mv .ok{border-color:var(--ink,#111);background:var(--ink,#111);color:var(--pap,#f7f7f5)}'
].join('\n');

/* 모자이크·하트 무늬 (발췌 사이트와 똑같이 만들어요) */
function czVars() {
  var sd = 11, rnd = function () { return (sd = (sd * 9301 + 49297) % 233280) / 233280; };
  var mz = function (pal) { var r = ''; for (var y = 0; y < 4; y++) for (var x = 0; x < 24; x++) r += "<rect x='" + x * 6 + "' y='" + y * 6 + "' width='6' height='6' fill='" + pal[Math.floor(rnd() * pal.length)] + "'/>"; return 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' width='144' height='24' shape-rendering='crispEdges'>" + r + '</svg>') + '")'; };
  return ':root{--mz1:' + mz(['#6f6f6f', '#8a8a8a', '#9d9d9d', '#7b7b7b', '#b0b0b0', '#5e5e5e', '#c2c2c2', '#a3a3a3']) + ';--mz2:' + mz(['#f7c6d5', '#f2a7bf', '#e8768a', '#fde3ea', '#f4b4c4', '#d95c78', '#fbd3df']) + '}';
}

window.RQ_EDX = function (o, ed) {
  if (!o || !ed || o.querySelector('.rqx-tb')) return;
  var D = document, $ = function (s) { return o.querySelector(s); };
  if (!D.getElementById('rqx-css')) { var st = D.createElement('style'); st.id = 'rqx-css'; st.textContent = CSS + '\n' + czVars(); D.head.appendChild(st); }
  if (!D.getElementById('rqx-fonts')) { var lk = D.createElement('link'); lk.id = 'rqx-fonts'; lk.rel = 'stylesheet'; lk.href = FONTS; D.head.appendChild(lk); }
  var ttl = $('input.t');

  /* ---------- 도구줄 한 줄 더 ---------- */
  var tb = D.createElement('div'); tb.className = 'rqx-tb';
  tb.innerHTML =
    '<button type="button" data-x="rep" title="글자 찾아 바꾸기">⇄ 바꾸기</button>' +
    '<button type="button" data-x="pgr" title="돌려 볼 수 있는 삐삐 넣기">삐삐</button>' +
    '<button type="button" data-pop="font" class="fontB">글꼴</button>' +
    '<button type="button" class="szb" data-sz="-1" title="글씨 줄이기" aria-label="글씨 줄이기">글씨 줄이기</button>' +
    '<button type="button" data-pop="size" class="sizeB">크기</button>' +
    '<button type="button" class="szb" data-sz="1" title="글씨 키우기" aria-label="글씨 키우기">글씨 키우기</button>' +
    '<button type="button" data-c="underline" title="밑줄"><u>U</u></button>' +
    '<button type="button" data-c="strikeThrough" title="취소선"><s>S</s></button>' +
    '<button type="button" data-pop="wt" title="글씨 굵기">굵기</button>' +
    '<button type="button" data-pop="color" title="글자색" style="flex-direction:column;gap:0"><span>A</span><i class="cv cvA" style="background:#b3141e"></i></button>' +
    '<button type="button" data-pop="hl" title="형광펜" style="flex-direction:column;gap:0"><span>✎</span><i class="cv cvH" style="background:#f3d27a"></i></button>' +
    '<button type="button" data-pop="cz" title="가리기 · 검열">▒ 가리기</button>' +
    '<button type="button" data-pop="align" title="정렬">≡</button>' +
    '<button type="button" data-c="quote" title="인용">❝</button>' +
    '<button type="button" data-c="removeFormat" title="서식 지우기">T<small>✕</small></button>' +
    '<button type="button" data-c="undo" title="되돌리기">↶</button>' +
    '<button type="button" data-c="redo" title="다시 하기">↷</button>';
  $('.rqa-tb').after(tb);
  /* ---------- 도구줄 묶어서 화면 위에 붙이기 + 올리기·임시저장·꾸미기 접기 ---------- */
  var dock = D.createElement('div'); dock.className = 'rqx-dock'; $('.rqa-tb').before(dock);
  var act = D.createElement('div'); act.className = 'rqx-act';
  act.innerHTML = '<button type="button" class="fd">▾ 접기</button><button type="button" class="sk" title="글 스킨 고르기">스킨: 📖 책장</button><span class="sp"></span><button type="button" class="pv">미리보기</button><button type="button" class="dr2">임시저장</button><button type="button" class="up">✠ 올리기</button><button type="button" class="cl" aria-label="쓰기 창 닫기">✕</button>';
  dock.appendChild($('.rqa-tb')); dock.appendChild(tb); dock.appendChild(act); if (o.__sch) o.__sch();   /* 예약이면 단추 이름이 '예약하기' */
  var pop = D.createElement('div'); pop.className = 'rqx-pop'; D.documentElement.appendChild(pop);
  /* 지금 눈에 보이는 위·아래 자리(이 창 기준). 글쓰기 창은 index.html 안의 iframe(#SB)에 떠서, 아이폰 자판은 맨 바깥 창의 visualViewport 에만 나타나요 → 바깥 것을 읽어서 이 창 자리로 바꿔요 */
  var TW = window, FR = []; try { while (TW.parent !== TW && TW.frameElement) { FR.push(TW.frameElement); TW = TW.parent; } } catch (e) {}
  var TV = TW.visualViewport;
  function vis() {
    var a = TV ? TV.offsetTop : 0, b = a + (TV ? TV.height : TW.innerHeight), i, r, k;
    for (i = FR.length - 1; i >= 0; i--) { r = FR[i].getBoundingClientRect(); k = r.height && FR[i].clientHeight ? r.height / FR[i].clientHeight : 1; a = (a - r.top) / k; b = (b - r.top) / k; }
    b = Math.min(b, window.innerHeight); a = Math.max(0, a); if (!(b > a + 80)) { a = 0; b = window.innerHeight; } return { top: a, bot: b };
  }
  /* ---------- 떠 있는 작은 단추: 누르면 도구줄을 지금 보이는 화면 맨 위로 불러와요 (원래 자리 도구줄은 그대로) ---------- */
  (function () {
    var ph = D.createElement('div'), fb = D.createElement('button'), on = false, was = false, V = TV;
    fb.type = 'button'; fb.className = 'rqx-fab'; fb.setAttribute('aria-label', '글쓰기 도구'); fb.textContent = '✎';
    o.appendChild(fb);
    /* 자판이 올라오면 visualViewport 가 줄어서, 도구는 늘 자판 바로 위에 얇게 붙어요: 종류 이름 한 줄 + 고른 종류의 단추만. 글은 그 위로 다 보여요 */
    function place() {
      var q = vis(), top = q.top, bot = q.bot;
      fb.style.display = on ? 'none' : ''; if (!on) { fb.style.top = bot - 58 + 'px'; return; }
      dock.style.top = Math.max(top, bot - dock.offsetHeight) + 'px';
      o.style.paddingBottom = Math.max(0, window.innerHeight - bot) + dock.offsetHeight + 'px';   /* 글 맨 끝도 도구 위로 올라오게 */
    }
    /* 쓰던 줄이 도구 밑에 숨으면 그만큼만 올려요 */
    function seeCaret() {
      if (!on) return; var s = getSelection(); if (!s.rangeCount || !ed.contains(s.focusNode)) return;
      var r = D.createRange(), q; try { r.setStart(s.focusNode, s.focusOffset); } catch (e) { return; } r.collapse(true);
      q = r.getClientRects()[0] || (s.focusNode.nodeType === 1 ? (s.focusNode.childNodes[s.focusOffset] || s.focusNode) : s.focusNode.parentNode); if (q && q.getBoundingClientRect) q = q.getBoundingClientRect();
      if (!q) return; var lim = dock.getBoundingClientRect().top - 14, b = Math.min(q.bottom, q.top + 40); if (b > lim) o.scrollTop += b - lim;
    }
    if (window.ResizeObserver) new ResizeObserver(function () { if (on) { place(); seeCaret(); } }).observe(dock);
    ed.addEventListener('input', function () { if (on) requestAnimationFrame(seeCaret); });
    function set(v) {
      if (v === on) return; on = v; closePop();
      if (on) { ph.style.height = dock.offsetHeight + 'px'; ph.style.marginBottom = getComputedStyle(dock).marginBottom; was = dock.classList.contains('fold'); dock.classList.remove('fold'); dock.before(ph); dock.classList.add('rqx-fly'); }
      else { if (was) dock.classList.add('fold'); dock.classList.remove('rqx-fly'); dock.style.top = ''; o.style.paddingBottom = ''; if (ph.parentNode) ph.remove(); }
      place(); if (on) seeCaret();
    }
    function mvd() { place(); seeCaret(); }
    dock.__set = set;
    fb.addEventListener('pointerdown', function (e) { e.preventDefault(); });
    fb.addEventListener('mousedown', function (e) { e.preventDefault(); });
    fb.addEventListener('click', function () { set(!on); });
    if (V) { V.addEventListener('resize', mvd); V.addEventListener('scroll', place); }
    window.addEventListener('resize', place); o.addEventListener('scroll', place);
    /* 글 칸을 누르면(자판이 올라오면) 저절로 자판 위에 붙고, 자판을 내리면 저절로 들어가요. ✕ 로 닫으면 다음에 글 칸을 다시 누를 때까지 쉬어요 */
    var auto = false, inAt = 0, tm = 0, lastB = 0, touch = window.matchMedia('(pointer:coarse)').matches || navigator.maxTouchPoints > 0;
    function mine() { var a = D.activeElement; return a && (ed.contains(a) || pop.contains(a) || dock.contains(a)); }
    /* 아이폰은 자판이 다 올라온 뒤의 자리를 안 알려 줄 때가 있어서, 쓰는 동안은 계속 다시 재요 */
    function watch() {
      if (!o.isConnected) { clearInterval(tm); if (V) { V.removeEventListener('resize', mvd); V.removeEventListener('scroll', place); } return; }
      var b = vis().bot; if (Math.abs(b - lastB) > 1) { lastB = b; place(); seeCaret(); }
      if (auto && on && !mine() && Date.now() - inAt > 700) { auto = false; set(false); }
    }
    tm = setInterval(watch, 120);
    [dock, pop].forEach(function (x) { ['pointerdown', 'touchstart'].forEach(function (n) { x.addEventListener(n, function () { inAt = Date.now(); }, { passive: true, capture: true }); }); });
    function wake() { if (!touch || on || dock.classList.contains('mov')) return; auto = true; inAt = Date.now(); set(true); }
    ed.addEventListener('focus', wake);
    ed.addEventListener('click', function (e) { if (!(e.target.closest && e.target.closest('[contenteditable=false]')) && D.activeElement === ed) wake(); });
    place();
  })();
  try { if (localStorage.getItem('rq-edfold') === '1') { dock.classList.add('fold'); act.querySelector('.fd').textContent = '▸ 도구'; } } catch (e) {}
  act.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
  act.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return;
    if (b.classList.contains('fd')) { var f = dock.classList.toggle('fold'); b.textContent = f ? '▸ 도구' : '▾ 접기'; try { localStorage.setItem('rq-edfold', f ? '1' : '0'); } catch (x) {} closePop(); return; }
    if (b.classList.contains('cl')) { if ((ed.textContent.trim() || (ttl && ttl.value.trim())) && !confirm('쓰던 글 창을 닫을까요?\n쓰던 글은 이 기기에 남아서 다시 열면 이어 쓸 수 있어요.')) return; var xb = o.querySelector('.rqa-x'); xb && xb.click(); return; }
    if (b.classList.contains('sk')) { skOpen(); return; }
    if (b.classList.contains('pv')) { closePop(); if (o.__pv) o.__pv(); return; }
    if (b.classList.contains('dr2')) { var d0 = $('.rqa-btn.dr'); d0 && d0.click(); return; }
    if (b.classList.contains('up')) { var g = $('.rqa-btn.go'); if (g) { g.scrollIntoView({ block: 'center' }); g.click(); } } });
  /* 글 스킨(성경 책장) 켜고 끄기 — 끄면 글 맨 앞에 보이지 않는 표시를 넣어 두고, 글 화면이 그걸 보고 꾸밈을 안 씌워요 */
  /* 스킨 고르기 창: 그림(sk/이름.webp = 실제 글 화면을 찍은 것)을 보고 고름. 새 스킨은 SKS 에 한 줄 + 그림 한 장 */
  var SKS = [['livre', '책장'], ['312', '3 ✠ 12'], ['312l', '3 ✠ 12 레이스'], ['hj', '蝕骨之愛'], ['ny', '새해 묵주', Date.UTC(2027, 0, 1, 15)], ['none', '없음']]; /* 세 번째 값 = 이때(한국 시간 1월 2일 0시)부터 고르는 창에서 사라짐. 이미 쓴 글은 그대로 */
  function skNow() { var m = ed.querySelector('[data-rq-noskin]'); var v = !m ? 'livre' : m.getAttribute('data-rq-skin') || 'none'; return v === 'nyb' ? 'ny' : v; }
  function skSet(v) {
    [].slice.call(ed.querySelectorAll('[data-rq-noskin]')).forEach(function (m) { m.remove(); });
    if (v !== 'livre') { var z = D.createElement('span'); z.setAttribute('data-rq-noskin', '1'); if (v !== 'none') z.setAttribute('data-rq-skin', v); z.setAttribute('contenteditable', 'false'); z.style.display = 'none'; ed.insertBefore(z, ed.firstChild); }
    skLab(); ed.dispatchEvent(new Event('input', { bubbles: true }));
  }
  function skOpen() {
    closePop(); if (D.activeElement && D.activeElement.blur) D.activeElement.blur();
    var v = skNow(), w = D.createElement('div'); w.className = 'rqx-skv'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '스킨 고르기');
    w.innerHTML = '<div class="bx"><div class="skh"><b>스킨</b><button type="button" class="no">취소</button></div><div class="gd">' + SKS.filter(function (k) { return !k[2] || Date.now() < k[2]; }).map(function (k) { return '<button type="button" class="it" data-k="' + k[0] + '"><img src="/sk/' + k[0] + (D.documentElement.classList.contains('night') && /^(hj|ny)$/.test(k[0]) ? '-n' : '') + '.webp?v=2" alt="" width="540" height="657"><span>' + k[1] + '</span></button>'; }).join('') + '</div><button type="button" class="ok">이걸로 하기</button></div>';
    function mark() { [].forEach.call(w.querySelectorAll('.it'), function (b) { var y = b.dataset.k === v; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); }
    w.addEventListener('click', function (e) { var b = e.target.closest('.it'); if (b) { v = b.dataset.k; mark(); return; } if (e.target.closest('.ok')) { if (v !== skNow()) skSet(v); w.remove(); return; } if (e.target === w || e.target.closest('.no')) w.remove(); });
    mark(); o.appendChild(w);
  }
  function skLab() { var m = ed.querySelector('[data-rq-noskin]'), k = act.querySelector('.sk'), t = m && m.hasAttribute('data-rq-skin'); if (k) { k.textContent = '스킨: ' + ((SKS || []).filter(function (x) { return x[0] === skNow(); })[0] || ['', '3 ✠ 12'])[1]; k.style.opacity = m && !t ? '.55' : '1'; } }
  skLab(); try { new MutationObserver(skLab).observe(ed, { childList: true, subtree: true, attributes: true, attributeFilter: ['data-rq-skin', 'data-rq-noskin'] }); } catch (e) {}
  /* 원래 단추(B·I·빨강…)도 폰에서 누를 때 고른 글자가 풀리지 않게 */
  $('.rqa-tb').addEventListener('pointerdown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
  var tbA = $('.rqa-tb');
  function clickA(e) { var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.c === 'hblk') { e.preventDefault(); addBlock(); return; }
    if (/^(bold|italic|red|ivory|more|hr)$/.test(b.dataset.c || '')) restore();
    if (tbA.onclick) tbA.onclick(e); }
  /* HTML 칸 넣기: 글 쓰던 자리(없으면 맨 아래) 다음 줄에 칸을 넣고, 바로 HTML 넣는 창을 열어요 — 폰에서 글자 칸을 안 눌러 둬도 돼요 */
  /* 삐삐(3D) 넣기 · 고치기 — 창과 그림은 rq-pager.js */
  function pgrJs(f) { if (window.RQ_PAGER) return f(); var x = D.createElement('script'); x.src = '/rq-pager.js?v=6'; x.onload = f; x.onerror = function () { toast('삐삐를 불러오지 못했어요. 새로고침해 주세요'); }; D.head.appendChild(x); }
  function pgr(blk) { pgrJs(function () { RQ_PAGER.edit(o, ed, blk, function (h, mvn, who) {
    if (h == null) { if (moving === blk) stopMove(); blk.remove(); after(); return; }
    if (blk) { blk.innerHTML = h; blk.classList.toggle('p12', who === 12); } else { var b = D.createElement('div'); b.className = 'rq-html rq-pgr' + (who === 12 ? ' p12' : ''); b.setAttribute('contenteditable', 'false'); b.innerHTML = h; place1(b); b.scrollIntoView({ block: 'center' }); }
    after(); if (mvn) startMove(blk); }); }); }
  ed.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.rq-pgr'); if (!b || !ed.contains(b)) return; e.preventDefault(); e.stopPropagation(); lastBlk = b; pgr(b); }, true);
  if (ed.querySelector('.rq-pgr')) pgrJs(function () { RQ_PAGER.ecss(); }); else { var pmo = new MutationObserver(function () { if (ed.querySelector('.rq-pgr')) { pmo.disconnect(); pgrJs(function () { RQ_PAGER.ecss(); }); } }); pmo.observe(ed, { childList: true, subtree: true }); }
  /* 글 쓰던 자리 다음 줄(없으면 맨 아래)에 넣기 */
  function place1(blk) {
    var tail = D.createElement('p'); tail.innerHTML = '<br>';
    var s = getSelection(), r = null;
    if (s.rangeCount && inEd(s.anchorNode)) r = s.getRangeAt(0); else if (saved && saved.startContainer.isConnected && inEd(saved.startContainer)) r = saved;
    if (r) { var n = r.endContainer;
      if (n === ed) { var ch = ed.childNodes[r.endOffset - 1]; if (ch) ch.after(blk); else ed.prepend(blk); }
      else { while (n.parentNode && n.parentNode !== ed) n = n.parentNode; n.after(blk); } }
    else ed.appendChild(blk);
    if (!blk.nextElementSibling) blk.after(tail);
  }
  function addBlock() {
    var blk = D.createElement('div'); blk.className = 'rq-html'; blk.setAttribute('contenteditable', 'false'); blk.innerHTML = '<p>여기를 눌러 HTML을 넣으세요</p>';
    var tail = D.createElement('p'); tail.innerHTML = '<br>';
    var s = getSelection(), r = null;
    if (s.rangeCount && inEd(s.anchorNode)) r = s.getRangeAt(0); else if (saved && saved.startContainer.isConnected && inEd(saved.startContainer)) r = saved;
    if (r) { var n = r.endContainer;
      if (n === ed) { var ch = ed.childNodes[r.endOffset - 1]; if (ch) ch.after(blk); else ed.prepend(blk); }
      else { while (n.parentNode && n.parentNode !== ed) n = n.parentNode; n.after(blk); } }
    else ed.appendChild(blk);
    blk.after(tail); after(); lastBlk = blk;
    blk.scrollIntoView({ block: 'center' });
    setTimeout(function () { blk.click(); }, 200);
  }

  /* ---------- HTML 칸 자리 옮기기 ---------- */
  var mv = D.createElement('div'); mv.className = 'rqx-mv';
  mv.innerHTML = '<span>HTML 칸</span><button type="button" class="u" aria-label="위로">▲ 위로</button><button type="button" class="d" aria-label="아래로">▼ 아래로</button><button type="button" class="ok">다 됐어요</button>';
  dock.appendChild(mv);   /* 위에 붙어 따라오는 단추 묶음 안에 — 폰에서도 늘 보여요 */
  var lastBlk = null, moving = null;
  ed.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('.rq-html'); if (b) lastBlk = b; }, true);
  function top(b) { while (b.parentNode && b.parentNode !== ed) b = b.parentNode; return b; }
  function lift(b) { if (b.parentNode === ed) return; var t = top(b); t.after(b); }
  function sib(b, dir) { var x = dir < 0 ? b.previousSibling : b.nextSibling; while (x && x.nodeType === 3 && !x.data.trim()) x = dir < 0 ? x.previousSibling : x.nextSibling; return x; }
  function show(b) { b.scrollIntoView({ block: 'center', behavior: 'smooth' }); }
  function startMove(b) { if (moving) moving.classList.remove('rqx-moving'); moving = b; mv.firstChild.textContent = b.classList.contains('rq-pgr') ? '삐삐' : 'HTML 칸'; lift(b); b.classList.add('rqx-moving'); mv.classList.add('on'); dock.classList.add('mov'); show(b); }
  function stopMove() { if (moving) moving.classList.remove('rqx-moving'); moving = null; mv.classList.remove('on'); dock.classList.remove('mov'); after(); }
  mv.addEventListener('pointerdown', function (e) { e.preventDefault(); });
  mv.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b || !moving) return;
    if (b.classList.contains('ok')) return stopMove();
    var dir = b.classList.contains('u') ? -1 : 1, x = sib(moving, dir);
    if (!x) return toast(dir < 0 ? '맨 위예요' : '맨 아래예요');
    if (dir < 0) ed.insertBefore(moving, x); else x.after(moving);
    if (!sib(moving, 1)) { var p = D.createElement('p'); p.innerHTML = '<br>'; moving.after(p); }   /* 맨 아래로 가도 그 밑에 글을 쓸 수 있게 */
    after(); show(moving); });
  /* HTML 칸 고치는 창에 '↕ 자리 옮기기' 단추를 더해요 */
  new MutationObserver(function (ms) { ms.forEach(function (m) { [].forEach.call(m.addedNodes, function (w) {
    if (!w.classList || !w.classList.contains('rqa-hb') || w.querySelector('.rqx-mvb')) return;
    var blk = lastBlk, row = w.querySelector('.rqa-row'); if (!blk || !row) return;
    var bt = D.createElement('button'); bt.type = 'button'; bt.className = 'rqa-btn g rqx-mvb'; bt.textContent = '↕ 자리 옮기기';
    bt.onclick = function () { var ok = w.querySelector('.ok'); ok && ok.onclick(); if (blk.isConnected) startMove(blk); };
    row.appendChild(bt); }); }); }).observe(o, { childList: true, subtree: true });
  var toastEl = D.createElement('div'); toastEl.className = 'rqx-toast'; D.documentElement.appendChild(toastEl);
  var tT = 0; function toast(m) { toastEl.textContent = m; toastEl.classList.add('on'); clearTimeout(tT); tT = setTimeout(function () { toastEl.classList.remove('on'); }, 1800); }
  /* 쓰기 창을 닫으면 같이 정리 */
  /* 쓰는 동안 화면 확대 막기 (아이폰에서 칸을 누르면 확대되던 것) — 창을 닫으면 원래대로 */
  D.documentElement.classList.add('rqx-on');
  var vpm = D.querySelector('meta[name=viewport]'), vp0 = vpm ? vpm.getAttribute('content') : null;
  if (vpm) vpm.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover');
  var mo = new MutationObserver(function () { if (!o.isConnected) { pop.remove(); toastEl.remove(); ov.remove(); mo.disconnect(); D.documentElement.classList.remove('rqx-on'); if (vpm && vp0 != null && !D.querySelector('article.rqps')) vpm.setAttribute('content', vp0); } }); mo.observe(D.documentElement, { childList: true, subtree: true });

  /* ---------- 복사해 온 글에 딸려 온 색 지우기 ----------
     어두운 화면(티팟·메모 등)에서 복사하면 그 화면의 배경색까지 글자에 붙어서 검정 형광펜처럼 보여요.
     붙여넣을 때: 검정·흰색·회색 배경과 글자색은 지우고, 알록달록한 형광펜·글자색은 둬요.
     이미 들어와 있던 것: 글자가 안 보일 만큼 어두운 배경만 지워요. 가리기·HTML 칸은 안 건드려요 */
  var hlAt = 0, pasteAt = 0;
  function rgb(c) { var m = String(c || '').match(/[\d.]+/g); return m && m.length > 2 ? [+m[0], +m[1], +m[2], m.length > 3 ? +m[3] : 1] : null; }
  function plain(c) { return Math.max(c[0], c[1], c[2]) - Math.min(c[0], c[1], c[2]) < 26; }
  function tidyBg(root, pasted) {
    var L = [].slice.call(root.querySelectorAll('[style*="background"],[bgcolor]' + (pasted ? ',[style*="color"],font[color]' : ''))); if (root !== ed && root.matches && root.matches('[style],[bgcolor]')) L.unshift(root);
    var n = 0; L.forEach(function (x) {
      if (x.closest('.rq-html,.rq-page,.rq-song,.cz,[class*="cz-"],[data-cz],.rq-spo')) return;
      var c = rgb(getComputedStyle(x).backgroundColor), own = x.style.background || x.style.backgroundColor || x.getAttribute('bgcolor');
      if (own && c && c[3] > .05 && x.style.backgroundImage.indexOf('url') < 0) { var dark = Math.max(c[0], c[1], c[2]) < 70; var tc = rgb(getComputedStyle(x).color), hid = dark && tc && Math.max(tc[0], tc[1], tc[2]) < 120; if (hid || pasted && plain(c)) { x.style.removeProperty('background'); x.style.removeProperty('background-color'); x.removeAttribute('bgcolor'); n++; } }
      if (pasted && !x.hasAttribute('data-rqc')) { var f = x.style.color || x.getAttribute('color'), t = f && rgb(getComputedStyle(x).color); if (t && plain(t)) { x.style.removeProperty('color'); x.removeAttribute('color'); n++; } }
      if (x.getAttribute('style') === '') x.removeAttribute('style');
    }); return n; }
  ed.addEventListener('paste', function () { pasteAt = Date.now(); }, true);
  new MutationObserver(function (ms) { if (Date.now() - hlAt < 500) return; var p = Date.now() - pasteAt < 900, any = 0;
    ms.forEach(function (m) { if (m.type === 'attributes') { if (p) any += tidyBg(m.target, p); return; } [].forEach.call(m.addedNodes, function (x) { if (x.nodeType === 1 && ed.contains(x)) any += tidyBg(x, p); }); }); if (any) after(); }).observe(ed, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });
  setTimeout(function () { if (tidyBg(ed, false)) after(); }, 0);

  /* ---------- 고른 곳 기억 ---------- */
  var saved = null, lastSpans = null, lastMade = [];
  var inEd = function (n) { return n && ed.contains(n); };
  D.addEventListener('selectionchange', function () { var s = getSelection(); if (s.rangeCount && inEd(s.anchorNode)) saved = s.getRangeAt(0).cloneRange(); });
  function restore() { var cs = getSelection(); if (cs.rangeCount && inEd(cs.anchorNode) && D.activeElement === ed) { saved = cs.getRangeAt(0).cloneRange(); return true; }   /* 지금 고른 곳이 그대로 있으면 그걸 써요 */
    if (!saved || !saved.startContainer.isConnected) return false; try { ed.focus({ preventScroll: true }); } catch (x) { ed.focus(); } var s = getSelection(); s.removeAllRanges(); s.addRange(saved); return true; }
  function after() { ed.dispatchEvent(new Event('input', { bubbles: true })); }
  function cmd(c, v) { restore(); D.execCommand('styleWithCSS', false, true); D.execCommand(c, false, v); after(); }

  /* 고른 글자를 글자 조각마다 span으로 감싸기 (안쪽 span이 이기므로 겹쳐도 마지막 것이 보임) */
  function wrapRange(r, root) {
    var sc = r.startContainer, so = r.startOffset, ec = r.endContainer, eo = r.endOffset;
    if (ec.nodeType == 3 && eo < ec.length) ec.splitText(eo);
    if (sc.nodeType == 3 && so > 0) { var nx = sc.splitText(so); if (ec === sc) ec = nx; sc = nx; so = 0; }
    var rr = D.createRange(); rr.setStart(sc, so); if (ec.nodeType == 3) rr.setEnd(ec, ec.length); else rr.setEnd(ec, eo);
    var tw = D.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], t;
    while ((t = tw.nextNode())) { if (!t.data.length || !rr.intersectsNode(t)) continue; var pe = t.parentElement; if (pe && pe.closest('[contenteditable=false]')) continue; list.push(t); }
    return list.map(function (t) { var p = t.parentNode; if (p && p.nodeType == 1 && p.tagName == 'SPAN' && p !== root && p.childNodes.length === 1) return p; var sp = D.createElement('span'); p.insertBefore(sp, t); sp.appendChild(t); return sp; });
  }
  function selectSpans(made) { if (!made.length) return; var s = getSelection(), r = D.createRange(); r.setStartBefore(made[0]); r.setEndAfter(made[made.length - 1]); s.removeAllRanges(); s.addRange(r); saved = r.cloneRange(); }
  function wrap(st) {
    if (!restore() || getSelection().isCollapsed) return toast('먼저 글자를 골라 주세요');
    var r = getSelection().getRangeAt(0), made = wrapRange(r, ed);
    made.forEach(function (sp) { for (var k in st) sp.style[k] = st[k]; });
    selectSpans(made); lastMade = made; after();
  }

  /* ---------- 크기: 고른 글자 = 그 줄 글자에 대한 비율(em) ---------- */
  function relOf(n) { var f = 1; for (var x = n; x && x !== ed && x.nodeType == 1; x = x.parentNode) { var v = x.style && x.style.fontSize, m; if (!v) continue;
    if ((m = v.match(/^([\d.]+)em$/))) f *= +m[1]; else if ((m = v.match(/^([\d.]+)%$/))) f *= m[1] / 100; else if ((m = v.match(/^([\d.]+)px$/))) { f *= m[1] / 15.5; break; } } return f; }
  var fmtEm = function (v) { return (+v.toFixed(3)) + 'em'; };
  function setRel(sp, ratio) { var up = relOf(sp.parentNode); if (Math.abs(ratio - up) < .001 && up === 1) sp.style.fontSize = ''; else sp.style.fontSize = fmtEm(ratio / up); }
  function spansOk() { if (!(lastSpans && lastSpans.length && lastSpans.every(function (s) { return s.isConnected; }))) return false; var s = getSelection(); if (!s.rangeCount || s.isCollapsed) return true; var z = function (x) { return x.replace(/\s+/g, ''); }; return z(lastSpans.map(function (x) { return x.textContent; }).join('')) === z(s.toString()); }   /* 여러 줄이면 줄바꿈이 끼어서 빈칸은 빼고 견줘요 */
  function selPct() { restore(); if (spansOk()) return Math.round(relOf(lastSpans[0]) * 100); var s = getSelection(); if (!s.rangeCount || !inEd(s.anchorNode)) return 100;
    var a = s.anchorNode; if (a.nodeType == 3) { var r = s.getRangeAt(0); a = r.startContainer; }
    if (a.nodeType == 1) { var rg = s.getRangeAt(0); a = rg.startContainer; if (a.nodeType == 1 && a.childNodes[rg.startOffset]) a = a.childNodes[rg.startOffset]; while (a.nodeType == 1 && a.firstChild) a = a.firstChild; }
    if (a.nodeType == 3) a = a.parentElement; return Math.round(relOf(a) * 100); }
  function stepSz(d) { var ok = restore(); if (ok && getSelection().isCollapsed) {   /* 고른 글자가 없으면 커서가 있는 줄 전체 */
      var n = getSelection().anchorNode, bl = n && (n.nodeType == 3 ? n.parentElement : n); bl = bl && bl.closest('p,h1,h2,h3,h4,li,blockquote,div'); ok = false;
      if (bl && bl !== ed && ed.contains(bl) && bl.textContent.trim()) { var lr = D.createRange(); lr.selectNodeContents(bl); getSelection().removeAllRanges(); getSelection().addRange(lr); saved = lr.cloneRange(); ok = true; } }
    if (!ok) return toast('크기를 바꿀 글자를 고르거나, 그 줄을 한 번 눌러 주세요'); if (!spansOk()) lastSpans = null; var cur = selPct(); setSz(Math.round((cur + d * 10) / 5) * 5); }
  function setSz(v) { v = Math.max(SZMIN, Math.min(SZMAX, Math.round(v)));
    if (!spansOk()) { var ok = restore() && !getSelection().isCollapsed; if (!ok) return toast('먼저 글자를 골라 주세요'); wrap({}); lastSpans = lastMade.slice(); if (!lastSpans.length) return; }
    lastSpans.forEach(function (s) { setRel(s, v / 100); }); after();
    var r = pop.querySelector('#rqxSzR'), ob = pop.querySelector('#rqxSzO'); if (r) { r.value = v; ob.textContent = v + '%'; } $('.sizeB').textContent = v == 100 ? '크기' : v + '%'; toast(v == 100 ? '고른 글자를 원래 크기로' : '고른 글자 ' + v + '%'); }

  /* ---------- 가리기 (검열) ---------- */
  function czApply(k) { if (!restore()) return toast('먼저 글자를 골라 주세요'); var s = getSelection();
    if (k == 'off') { var r = s.getRangeAt(0), n = 0; ed.querySelectorAll('span.cz').forEach(function (x) { if (r.intersectsNode(x)) { x.replaceWith.apply(x, [].slice.call(x.childNodes)); n++; } });
      if (!n) { var a = s.anchorNode && (s.anchorNode.nodeType == 3 ? s.anchorNode.parentElement : s.anchorNode), c = a && a.closest && a.closest('span.cz'); if (c) { c.replaceWith.apply(c, [].slice.call(c.childNodes)); n++; } }
      after(); return toast(n ? '가리기를 풀었어요' : '가린 글자를 골라 주세요'); }
    if (s.isCollapsed) return toast('가릴 글자를 먼저 골라 주세요');
    wrap({}); lastMade.forEach(function (sp) { sp.querySelectorAll('span.cz').forEach(function (x) { x.replaceWith.apply(x, [].slice.call(x.childNodes)); }); var p = sp.parentElement && sp.parentElement.closest('span.cz'); sp.className = 'cz'; sp.dataset.cz = k; if (p && p.textContent == sp.textContent) { p.dataset.cz = k; sp.replaceWith.apply(sp, [].slice.call(sp.childNodes)); } });
    after(); toast(CZS.filter(function (c) { return c[1] == k; })[0][0] + '(으)로 가렸어요 · 글 화면에서 가려져요'); }

  /* ---------- 단추 ---------- */
  tb.addEventListener('pointerdown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
  tb.addEventListener('mousedown', function (e) { if (e.target.closest('button')) e.preventDefault(); });
  pop.addEventListener('pointerdown', function (e) { if (e.target.tagName != 'INPUT' && e.target.tagName != 'TEXTAREA') e.preventDefault(); });
  function clickB(e) {
    var sb = e.target.closest('[data-sz]'); if (sb) { stepSz(+sb.dataset.sz); return; }
    var b = e.target.closest('button'); if (!b) return;
    if (b.dataset.x == 'rep') { closePop(); openRep(); return; }
    if (b.dataset.x == 'pgr') { closePop(); pgr(null); return; }
    if (b.dataset.pop) return openPop(b.dataset.pop, b);
    var c = b.dataset.c; if (!c) return; closePop();
    if (c == 'quote') { restore(); var an = getSelection().anchorNode, inQ = an && (an.nodeType == 3 ? an.parentElement : an).closest('blockquote'); cmd('formatBlock', inQ ? 'p' : 'blockquote'); return; }
    cmd(c);
  }
  /* ---------- 도구를 종류별로 나눠 놓기 (단추는 그대로 옮기고, 누르면 원래 하던 일을 해요) ---------- */
  var secs = [
    ['글자', '[data-sz="-1"] [data-sz="1"] [data-pop=size] [data-c=bold] [data-c=italic] [data-c=underline] [data-c=strikeThrough] [data-pop=wt] [data-pop=font] [data-pop=color] [data-pop=hl] [data-c=red] [data-c=ivory] [data-c=removeFormat]'],
    ['문단', '[data-pop=align] [data-c=quote] [data-c=more] [data-c=hr]'],
    ['대사', '[data-c=d3] [data-c=d12] [data-c=fn] [data-c=spo] [data-pop=cz]'],
    ['넣기', '[data-c=img] [data-c=asc] [data-c=vid] [data-c=yt] [data-c=song] [data-x=pgr] [data-c=hfile] [data-c=hblk]'],
    ['편집', '[data-c=undo] [data-c=redo] [data-x=rep] [data-c=exc] [data-c=html] [data-c=copy]']
  ], gs = D.createElement('div'); gs.className = 'rqx-gs';
  secs.forEach(function (g) {
    var row = D.createElement('div'), lb = D.createElement('span'), bx = D.createElement('div'); row.className = 'rqx-g'; lb.className = 'gl'; lb.textContent = g[0]; bx.className = 'rqx-tb';
    g[1].split(' ').forEach(function (q) { var b = tbA.querySelector(q), a = !!b; b = b || tb.querySelector(q); if (!b) return; b.__a = a; bx.appendChild(b); });
    row.appendChild(lb); row.appendChild(bx); gs.appendChild(row);
  });
  /* 혹시 목록에 없는 단추가 생기면 편집 줄 끝에 */
  [tbA, tb].forEach(function (t) { t.querySelectorAll('button').forEach(function (b) { b.__a = t === tbA; gs.lastChild.lastChild.appendChild(b); }); t.style.display = 'none'; });
  tbA.before(gs);
  /* 떠 있을 때 쓰는 종류 이름 줄 */
  var tabs = D.createElement('div'); tabs.className = 'rqx-tabs';
  tabs.innerHTML = secs.map(function (g, i) { return '<button type="button" data-t="' + i + '">' + g[0] + '</button>'; }).join('') + '<button type="button" data-t="s">저장</button><button type="button" class="x" aria-label="도구 닫기">✕</button>';
  gs.before(tabs);
  function tab(k) { closePop(); [].forEach.call(tabs.querySelectorAll('[data-t]'), function (b) { var y = b.dataset.t === k; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); [].forEach.call(gs.children, function (r, i) { r.classList.toggle('cur', String(i) === k); }); dock.classList.toggle('sv', k === 's'); }
  tab('0');
  tabs.addEventListener('pointerdown', function (e) { e.preventDefault(); }); tabs.addEventListener('mousedown', function (e) { e.preventDefault(); });
  tabs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; if (b.dataset.t) tab(b.dataset.t); else dock.__set(false); });
  ['pointerdown', 'mousedown'].forEach(function (n) { gs.addEventListener(n, function (e) { if (e.target.closest('button')) e.preventDefault(); }); });
  gs.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) (b.__a ? clickA : clickB)(e); });
  function openPop(k, b) {
    if (pop.classList.contains('on') && pop.dataset.k == k) return closePop();
    var h = '', fl = function (arr) { return arr.map(function (f) { return '<button type="button" data-ff=\'' + f[1] + '\' style=\'font-family:' + stack(f[1]) + '\'>' + f[0] + '</button>'; }).join(''); };
    if (k == 'font') h = '<div class="ls"><div class="gh">한글 성경체</div>' + fl(KO) + '<div class="gh">중세 서체 (로마자)</div>' + fl(MED) + '</div>';
    if (k == 'size') { lastSpans = null; var cur = selPct();
      h = '<div class="szbox"><div class="gh">고른 글자만 크기 바꾸기 (줄 글자 = 100%)</div><div class="szrow"><button type="button" data-sd="-1" aria-label="작게">−</button><input type="range" id="rqxSzR" min="' + SZMIN + '" max="' + SZMAX + '" step="5" value="' + cur + '" aria-label="고른 글자 크기"><b id="rqxSzO">' + cur + '%</b><button type="button" data-sd="1" aria-label="크게">＋</button></div>' +
        '<div class="szq">' + [60, 80, 100, 120, 150, 200, 250, 300].map(function (s) { return '<button type="button" data-s="' + s + '">' + s + '%</button>'; }).join('') + '</div>' +
        '<div class="szq"><button type="button" data-s="100" class="szreset">↺ 원래 크기로</button></div></div>'; }
    if (k == 'color') h = '<div class="sws">' + COLORS.map(function (c) { return '<button type="button" class="sw" data-col="' + c + '" style="background:' + c + '" aria-label="' + c + '"></button>'; }).join('') + '</div><div class="row">직접 고르기<input type="color" class="cusC" value="#8a1c1c"></div>';
    if (k == 'hl') h = '<div class="sws">' + HLS.map(function (c) { return '<button type="button" class="sw ' + (c == 'none' ? 'none' : '') + '" data-hl="' + c + '" style="' + (c == 'none' ? '' : 'background:' + c) + '" aria-label="' + (c == 'none' ? '형광펜 지우기' : c) + '"></button>'; }).join('') + '</div><div class="row">직접 고르기<input type="color" class="cusH" value="#f3d27a"></div>';
    if (k == 'align') h = '<div class="ls">' + [['justifyFull', '양쪽 정렬'], ['justifyLeft', '왼쪽 정렬'], ['justifyCenter', '가운데 정렬'], ['justifyRight', '오른쪽 정렬']].map(function (a) { return '<button type="button" data-al="' + a[0] + '">' + a[1] + '</button>'; }).join('') + '</div>';
    if (k == 'wt') h = '<div class="gh">고른 글자의 굵기를 바꿔요</div><div class="wtl">' + [['얇게', '300'], ['보통', '400'], ['조금 굵게', '600'], ['굵게', '700'], ['아주 굵게', '900'], ['왕 굵게', '950']].map(function (w) { return '<button type="button" data-wt="' + w[1] + '"><span style="font-weight:' + Math.min(900, w[1]) + ';' + (w[1] == '950' ? '-webkit-text-stroke:.04em currentColor' : '') + '">가나 Aa</span><em>' + w[0] + '</em></button>'; }).join('') + '</div>';
    if (k == 'cz') h = '<div class="czl"><div class="gh">고른 글자를 가려요 · 글자를 먼저 골라 주세요</div>' + CZS.map(function (c) { return '<button type="button" data-czk="' + c[1] + '"><span class="cz" data-cz="' + c[1] + '">비밀 문장</span><em>' + c[0] + '</em></button>'; }).join('') + '<button type="button" data-czk="off" class="czoff">↺ 가리기 풀기</button></div>';
    pop.innerHTML = h; pop.dataset.k = k; pop.classList.add('on'); popAt = Date.now();
    var r = b.getBoundingClientRect(), w = pop.offsetWidth, ph = pop.offsetHeight, top = r.bottom + 6;
    var vq = vis(), v0 = vq.top, v1 = vq.bot; if (dock.classList.contains('rqx-fly')) v1 = Math.max(v0 + 150, dock.getBoundingClientRect().top + 2);   /* 자판 위로 보이는 만큼만 */
    pop.style.maxHeight = v1 - v0 - 16 + 'px'; pop.style.overflow = 'auto'; ph = pop.offsetHeight;
    if (top + ph > v1 - 8) top = Math.max(v0 + 8, r.top - ph - 6 > v0 + 8 ? r.top - ph - 6 : v1 - ph - 8);
    if (dock.classList.contains('rqx-fly')) top = Math.max(v0 + 6, v1 - ph - 8);   /* 떠 있는 도구 줄은 안 덮어요 */
    pop.style.top = top + 'px'; pop.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
    var cc = pop.querySelector('.cusC'), ch = pop.querySelector('.cusH');
    if (cc) cc.addEventListener('change', function () { setColor(cc.value); closePop(); });
    if (ch) ch.addEventListener('change', function () { setHL(ch.value); closePop(); });
  }
  function closePop() { pop.classList.remove('on'); }
  function setColor(c) { cmd('foreColor', c); $('.cvA').style.background = c;
    /* 이 단추로 고른 색이라는 표시 → 책장(양피지) 글에서도 이 색이 보여요 */
    var s = getSelection(); if (!s.rangeCount) return; var r = s.getRangeAt(0);
    ed.querySelectorAll('[style*="color"]').forEach(function (x) { if (x.style.color && r.intersectsNode(x)) x.setAttribute('data-rqc', '1'); }); after(); }
  function setHL(c) { hlAt = Date.now(); if (c == 'none') return cmd('hiliteColor', 'transparent'); cmd('hiliteColor', c); $('.cvH').style.background = c; }
  pop.addEventListener('input', function (e) { if (e.target.id == 'rqxSzR') setSz(+e.target.value); });
  pop.addEventListener('click', function (e) { var b = e.target.closest('button'); if (!b) return; var d = b.dataset;
    if (d.ff) { wrap({ fontFamily: stack(d.ff) }); $('.fontB').textContent = b.textContent.split(' (')[0]; }
    if (d.s) { setSz(+d.s); return; }
    if (d.sd) { setSz((+pop.querySelector('#rqxSzR').value) + (+d.sd) * 10); return; }
    if (d.col) setColor(d.col);
    if (d.hl) setHL(d.hl);
    if (d.al) cmd(d.al);
    if (d.czk) { czApply(d.czk); closePop(); return; }
    if (d.wt) { wrap(d.wt == '950' ? { fontWeight: '900', webkitTextStroke: '.035em currentColor' } : { fontWeight: d.wt, webkitTextStroke: '' }); closePop(); return; }
    closePop(); });
  D.addEventListener('pointerdown', function (e) { if (!e.target.closest('.rqx-pop,.rqx-tb')) closePop(); });
  var popAt = 0; o.addEventListener('scroll', function () { if (Date.now() - popAt > 500 && !pop.contains(D.activeElement)) closePop(); }, true);

  /* ---------- ⇄ 찾아 바꾸기 (여러 개 · 고르기 · 뒤집기 · 조사 자동 맞춤 · 다른 단어 일부 제외 · 검열로 가리기) ---------- */
  var ov = D.createElement('div'); ov.className = 'rqx-ov';
  ov.innerHTML = '<div class="rqx-sh" role="dialog" aria-modal="true"><b>⇄ 글자 바꾸기</b><p>글 전체(제목 포함)에서 찾은 말을 모두 바꿔요. 적어 둔 목록은 이 기기에 남아요.</p>' +
    '<div class="rh"><span></span><span>찾을 말</span><span></span><span>바꿀 말</span><span></span></div><div class="repL"></div>' +
    '<button type="button" class="radd">＋ 바꿀 말 추가</button>' +
    '<div class="vxro"><div class="chips"><button type="button" class="chip" data-rq="flip">⇄ 전체 뒤집기</button><button type="button" class="chip" data-rq="all">전체 선택</button><button type="button" class="chip" data-rq="none">전체 해제</button></div>' +
    '<label class="vxrt"><input type="checkbox" data-ro="j"><span>조사 자동 맞춤 <small>은/는 · 이/가 · 을/를 · 과/와 · 으로/로…</small></span></label>' +
    '<label class="vxrt"><input type="checkbox" data-ro="w"><span>다른 단어 일부 제외 <small>‘하늘’을 바꿀 때 ‘하늘색’은 그대로</small></span></label></div>' +
    '<div class="rc"></div><div class="askb"><button type="button" class="rX">닫기</button><button type="button" class="rCz">▒ 검열로 가리기</button><button type="button" class="blk rGo">모두 바꾸기</button></div>' +
    '<button type="button" class="rx rU" hidden>↶ 방금 바꾼 것 되돌리기</button></div>';
  D.documentElement.appendChild(ov);
  var q = function (s) { return ov.querySelector(s); }, repL = q('.repL');
  var REPU = null, REPS = []; try { REPS = JSON.parse(localStorage.getItem('rq-rep') || '[]'); } catch (e) {} if (!Array.isArray(REPS) || !REPS.length) REPS = [['', '']];
  var VXRO = { j: 1, w: 0 }; try { var vo = JSON.parse(localStorage.getItem('rq-repopt') || '{}'); for (var kk in vo) VXRO[kk] = vo[kk]; } catch (e) {}
  function repKeep() { try { localStorage.setItem('rq-rep', JSON.stringify(REPS)); } catch (e) {} }
  function roKeep() { try { localStorage.setItem('rq-repopt', JSON.stringify(VXRO)); } catch (e) {} }
  var escA = function (x) { return String(x).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); };
  var VXJ = [['이에요', '예요'], ['이었', '였'], ['이랑', '랑'], ['으로', '로'], ['이나', '나'], ['이라', '라'], ['이며', '며'], ['이든', '든'], ['이여', '여'], ['이다', '다'], ['은', '는'], ['이', '가'], ['을', '를'], ['과', '와']];
  var VXJF = []; VXJ.forEach(function (p) { p.forEach(function (f) { VXJF.push([f, p]); }); }); VXJF.sort(function (a, b) { return b[0].length - a[0].length; });
  var VXJW = ['에게서', '에서', '에게', '한테', '부터', '까지', '처럼', '보다', '하고', '의', '에', '도', '만', '께'];
  var vxJong = function (w) { var c = w.charCodeAt(w.length - 1) - 0xAC00; return c >= 0 && c < 11172 ? c % 28 : -1; };
  var vxIsL = function (ch) { return !!ch && /[가-힣A-Za-z0-9]/.test(ch); };
  /* 한 글자 덩어리 안에서 찾기 → [{a,b,pa,pb,pv}] (pv: 맞춘 조사) */
  function vxFind(d, f, t) { var out = []; if (!f) return out; var i = 0;
    while ((i = d.indexOf(f, i)) > -1) { var e = i + f.length, rest = d.slice(e), pj = null;
      for (var z = 0; z < VXJF.length; z++) if (rest.indexOf(VXJF[z][0]) === 0) { pj = VXJF[z]; break; }
      if (VXRO.w) { var ok = !vxIsL(d[i - 1]); if (ok && vxIsL(rest[0])) { var pl = pj ? pj[0].length : (VXJW.filter(function (w) { return rest.indexOf(w) === 0; })[0] || '').length; ok = pl > 0 && !/[가-힣]/.test(rest[pl] || ''); }
        if (!ok) { i = e; continue; } }
      var pa = e, pb = e, pv = '';
      if (VXRO.j && pj && t) { var jn = vxJong(t); if (jn >= 0) { var p = pj[1]; pv = (p[0] == '으로') ? (jn == 0 || jn == 8 ? '로' : '으로') : (jn ? p[0] : p[1]); pb = e + pj[0].length; } }
      out.push({ a: i, b: e, pa: pa, pb: pb, pv: pv }); i = pb > e ? pb : e; }
    return out; }
  function repNodes() { var out = [], tw = D.createTreeWalker(ed, NodeFilter.SHOW_TEXT), t; while ((t = tw.nextNode())) { var pe = t.parentElement; if (pe && pe.closest('.rq-html')) continue; out.push(t); } return out; }
  function vxRows() { return REPS.map(function (r, i) { return [r, i]; }).filter(function (x) { return x[0][0] && !x[0][2]; }); }
  function vxCount(f, t) { var n = 0; repNodes().forEach(function (x) { n += vxFind(x.data, f, t).length; }); if (ttl) n += vxFind(ttl.value, f, t).length; return n; }
  function repShow() { var tot = 0; repL.querySelectorAll('.rr').forEach(function (row) { var r = REPS[+row.dataset.i], n = vxCount(r[0], r[1]); if (!r[2]) tot += n; row.querySelector('small').textContent = r[0] ? (r[2] ? '고르지 않음' : (n ? n + '개 있어요' : '글 안에 없어요')) : ''; }); q('.rc').textContent = tot ? '모두 ' + tot + '개를 바꿀 수 있어요' : ''; }
  function repDraw() { repL.innerHTML = REPS.map(function (r, i) { return '<div class="rr" data-i="' + i + '"><input type="checkbox" class="vxrk" aria-label="이 줄 고르기"' + (r[2] ? '' : ' checked') + '><input type="text" data-f="0" value="' + escA(r[0]) + '" placeholder="예: 당신이" autocomplete="off"><i>→</i><input type="text" data-f="1" value="' + escA(r[1]) + '" placeholder="예: 그녀가" autocomplete="off"><button type="button" data-del aria-label="이 줄 지우기">✕</button><small></small></div>'; }).join('');
    q('[data-ro=j]').checked = !!VXRO.j; q('[data-ro=w]').checked = !!VXRO.w; repShow(); }
  repL.addEventListener('input', function (e) { var x = e.target.closest('input[type=text]'); if (!x) return; var i = +x.closest('.rr').dataset.i; REPS[i][+x.dataset.f] = x.value; repKeep(); repShow(); });
  repL.addEventListener('change', function (e) { var c = e.target.closest('.vxrk'); if (!c) return; var i = +c.closest('.rr').dataset.i; if (c.checked) REPS[i].length = 2; else REPS[i][2] = 1; repKeep(); repShow(); });
  repL.addEventListener('click', function (e) { if (!e.target.closest('[data-del]')) return; var i = +e.target.closest('.rr').dataset.i; REPS.splice(i, 1); if (!REPS.length) REPS = [['', '']]; repKeep(); repDraw(); });
  q('.radd').onclick = function () { REPS.push(['', '']); repKeep(); repDraw(); var ins = repL.querySelectorAll('.rr:last-child input[type=text]'); ins[0] && ins[0].focus(); };
  q('.vxro').addEventListener('click', function (e) { var b = e.target.closest('[data-rq]'); if (!b) return; var k = b.dataset.rq;
    if (k == 'flip') { REPS.forEach(function (r) { var a = r[0]; r[0] = r[1]; r[1] = a; }); toast('찾을 말과 바꿀 말을 뒤집었어요'); }
    if (k == 'all') REPS.forEach(function (r) { r.length = 2; }); if (k == 'none') REPS.forEach(function (r) { r[2] = 1; }); repKeep(); repDraw(); });
  q('.vxro').addEventListener('change', function (e) { var c = e.target.closest('[data-ro]'); if (!c) return; VXRO[c.dataset.ro] = c.checked ? 1 : 0; roKeep(); repShow(); });
  function run(cz) { var list = vxRows(); if (!list.length) { toast(REPS.some(function (r) { return r[0]; }) ? '고른 줄이 없어요' : '찾을 말을 먼저 써 주세요'); return; }
    var tot = 0; list.forEach(function (x) { tot += vxCount(x[0][0], x[0][1]); }); if (!tot) { toast('바꿀 말을 글 안에서 못 찾았어요'); return; }
    REPU = { t: ttl ? ttl.value : '', b: ed.innerHTML }; tot = 0;
    list.forEach(function (x) { var f = x[0][0], t = x[0][1];
      if (!cz && ttl) { var hs0 = vxFind(ttl.value, f, t); if (hs0.length) { var d0 = ttl.value, s0 = '', p0 = 0; hs0.forEach(function (h) { s0 += d0.slice(p0, h.a) + t + (h.pv || d0.slice(h.b, h.pb)); p0 = h.pb; }); ttl.value = s0 + d0.slice(p0); tot += hs0.length; } }
      repNodes().forEach(function (n) { if (cz && n.parentElement && n.parentElement.closest('span.cz')) return; var hs = vxFind(n.data, f, t); if (!hs.length) return; tot += hs.length; var d = n.data;
        if (!cz) { var s = '', p = 0; hs.forEach(function (h) { s += d.slice(p, h.a) + t + (h.pv || d.slice(h.b, h.pb)); p = h.pb; }); n.data = s + d.slice(p); return; }
        var fr = D.createDocumentFragment(), p2 = 0; hs.forEach(function (h) { fr.append(d.slice(p2, h.a)); var sp = D.createElement('span'); sp.className = 'cz'; sp.dataset.cz = 'bar'; sp.textContent = d.slice(h.a, h.b); fr.append(sp); p2 = h.b; }); fr.append(d.slice(p2)); n.replaceWith(fr); }); });
    after(); q('.rU').hidden = false; repShow(); var m = cz ? tot + '개를 가렸어요' : tot + '개 바꿨어요'; q('.rc').textContent = m; toast(m); }
  q('.rGo').onclick = function () { run(0); }; q('.rCz').onclick = function () { run(1); };
  q('.rU').onclick = function () { if (!REPU) return; if (ttl) ttl.value = REPU.t; ed.innerHTML = REPU.b; REPU = null; after(); q('.rU').hidden = true; repShow(); toast('되돌렸어요'); };
  function openRep() { q('.rU').hidden = !REPU; repDraw(); ov.classList.add('on'); }
  q('.rX').onclick = function () { ov.classList.remove('on'); D.activeElement && D.activeElement.blur(); };
  ov.addEventListener('click', function (e) { if (e.target === ov) q('.rX').onclick(); });
  D.addEventListener('keydown', function (e) { if (!o.isConnected) return; var on = ov.classList.contains('on'), k = (e.key || '').toLowerCase();
    if ((e.ctrlKey || e.metaKey) && !e.altKey && k == 'h') { e.preventDefault(); if (!on) openRep(); return; }
    if (!on) return;
    if (k == 'escape') { e.preventDefault(); q('.rX').onclick(); return; }
    if (k == 'enter' && e.target.closest && e.target.closest('.repL') && !e.isComposing) { e.preventDefault(); run(0); return; }
    if ((e.ctrlKey || e.metaKey) && k == 'z' && !e.shiftKey && REPU) { e.preventDefault(); q('.rU').onclick(); } }, true);
};
})();
