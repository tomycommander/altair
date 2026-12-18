/* ✠ RELIQUARY — 성탄 덧씌우기 (기간 한정)
   · 12월 1일 ~ 12월 26일(한국 시간)에만 저절로 켜져요. 27일부터는 아무것도 안 해요.
   · 미리보기: 주소 뒤에 ?xmas=a (한밤의 성탄 미사) / ?xmas=b (피 묻은 성탄) / ?xmas=off
   · THEME 를 'a' 또는 'b' 로 바꾸면 기본 테마가 바뀌어요. */
(function () {
  var THEME = 'c';
  if (window.top !== window) return;            /* 음악 유지용 안쪽 창에서는 그리지 않아요 (바깥 창이 그려요) */
  if (window.__rqXmas) return; window.__rqXmas = 1;

  var q = (location.search.match(/[?&]xmas=(a|b|c|off)/) || [])[1];
  try { if (q) sessionStorage.setItem('rq-xmas', q); else q = sessionStorage.getItem('rq-xmas'); } catch (e) {}
  if (q === 'off') return;
  var now = new Date(Date.now() + 9 * 3600e3), M = now.getUTCMonth(), D = now.getUTCDate();
  var inSeason = M === 11 && D >= 1 && D <= 26;
  if (!q && !inSeason) return;
  var T = q || THEME, A = T !== 'b', C = T === 'c';
  /* 첫 화면 3D 십자가·베일 위에 쌓이는 눈 (0 → 1 로 천천히 쌓여요) */
  var t0 = Date.now(); window.RQ_SNOW = 0;
  (function grow() { window.RQ_SNOW = Math.min(1, (Date.now() - t0) / 5000); if (window.RQ_SNOW < 1) setTimeout(grow, 60); })();
  var left = Math.max(0, 25 - D), ROM = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII', 'XIX', 'XX', 'XXI', 'XXII', 'XXIII', 'XXIV'];
  var LABEL = M === 11 && D >= 25 ? (A ? 'Natus est · hodie' : 'natus est ut moreretur')
    : (A ? 'Nativitas · ' + ROM[left] + ' dies' : ROM[left] + ' · natus ut moreretur');

  var css = document.createElement('style');
  css.textContent =
    '#rqX{position:fixed;inset:0;pointer-events:none;z-index:2147482000;overflow:hidden}' +
    '#rqX canvas{position:absolute;inset:0;width:100%;height:100%}' +
    '#rqX .xv{position:absolute;inset:0;background:' + (A
      ? 'radial-gradient(120% 70% at 50% 110%,rgba(255,176,72,.16),transparent 60%),radial-gradient(90% 50% at 50% -10%,rgba(255,214,140,.10),transparent 70%)'
      : 'radial-gradient(140% 95% at 50% 50%,transparent 55%,rgba(120,0,8,.38) 100%)') + '}' +
    '#rqX .xg{position:absolute;left:0;right:0;top:0;height:46px}' +
    '#rqX .xp{position:absolute;left:50%;top:24px;transform:translateX(-50%);font:italic 12px/1 "Cormorant Garamond",serif;letter-spacing:.24em;white-space:nowrap;padding:6px 14px 7px;border-radius:999px;' + (A
      ? 'color:#f3dfae;background:rgba(14,10,6,.72);border:1px solid rgba(214,174,96,.55);text-shadow:0 0 8px rgba(255,200,110,.6)'
      : 'color:#e9d6d0;background:rgba(14,4,5,.78);border:1px solid rgba(150,18,26,.7);text-shadow:0 0 6px rgba(200,20,30,.7)') + '}' +
    '@media (max-width:699px){#rqX .xp{left:auto;right:10px;top:22px;transform:none;font-size:10.5px;letter-spacing:.16em;padding:5px 10px 6px}}' +
    '#rqX .xc{position:absolute;bottom:108px;width:22px;height:96px}' +
    '#rqX .xc.l{left:8px}#rqX .xc.r{right:8px}' +
    '#rqX .xc i{position:absolute;left:3px;right:3px;bottom:0;height:66px;border-radius:3px 3px 2px 2px;' + (A
      ? 'background:linear-gradient(90deg,#cbb89a,#f4ead7 45%,#b59e7c)'
      : 'background:linear-gradient(90deg,#0c0a0a,#2a2424 45%,#080606)') + '}' +
    (A ? '' : '#rqX .xc i::after{content:"";position:absolute;left:2px;top:-1px;width:6px;height:30px;border-radius:0 0 4px 4px;background:linear-gradient(#8e0a12,#5a0309);box-shadow:9px 0 0 -1px #7a0810}') +
    '#rqX .xc b{position:absolute;left:50%;bottom:66px;width:2px;height:8px;margin-left:-1px;background:#222}' +
    '#rqX .xc em{position:absolute;left:50%;bottom:72px;width:10px;height:20px;margin-left:-5px;border-radius:50% 50% 45% 45%/65% 65% 35% 35%;transform-origin:50% 90%;animation:rqxF 1.6s ease-in-out infinite alternate;' + (A
      ? 'background:radial-gradient(circle at 50% 70%,#fff8e0 0 22%,#ffd06a 40%,rgba(255,140,30,.0) 72%);box-shadow:0 0 18px 6px rgba(255,180,70,.45),0 0 60px 16px rgba(255,160,60,.18)'
      : 'background:radial-gradient(circle at 50% 70%,#ffd9d0 0 18%,#e0303a 42%,rgba(140,0,10,0) 72%);box-shadow:0 0 16px 5px rgba(210,20,30,.5),0 0 50px 14px rgba(160,0,10,.22)') + '}' +
    '#rqX .xc.r em{animation-delay:-.7s}' +
    '@keyframes rqxF{0%{transform:scale(1,1) rotate(-2deg)}35%{transform:scale(.92,1.08) rotate(2deg)}70%{transform:scale(1.05,.95) rotate(-1deg)}100%{transform:scale(.97,1.04) rotate(1.5deg)}}' +
    '@media (min-width:700px){#rqX .xc{bottom:40px;width:28px;height:120px}#rqX .xc i{height:84px}#rqX .xc b{bottom:84px}#rqX .xc em{bottom:90px}#rqX .xc.l{left:22px}#rqX .xc.r{right:22px;bottom:130px}}' +
    '@media (prefers-reduced-motion:reduce){#rqX .xc em{animation:none}}';
  document.head.appendChild(css);

  /* 위쪽 장식줄: A = 호랑가시 잎과 열매 · B = 가시 덩굴과 핏방울 */
  function garland(w) {
    var s = '<svg class="xg" viewBox="0 0 ' + w + ' 46" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg">';
    var d = 'M0 8'; for (var x = 0; x <= w; x += 40) d += ' Q' + (x + 20) + ' ' + (x / 40 % 2 ? 20 : 15) + ' ' + (x + 40) + ' 8';
    s += '<path d="' + d + '" fill="none" stroke="' + (A ? '#2f3a22' : '#2a1a14') + '" stroke-width="' + (A ? 3 : 2) + '"/>';
    if (!A) s += '<path d="' + d.replace(/ 8/g, ' 11') + '" fill="none" stroke="#3a2218" stroke-width="1.2" stroke-dasharray="2 9"/>';
    var r = 7;
    for (x = 14; x < w; x += 40) {
      var y = 12 + (x / 40 % 2 ? 4 : 2);
      if (A) {
        s += '<path d="M' + x + ' ' + y + ' q-9 -7 -17 1 q5 1 4 6 q6 -2 6 4 q5 -6 7 -11z" fill="#1f4a2a" stroke="#0e2414" stroke-width=".7"/>' +
             '<path d="M' + x + ' ' + y + ' q9 -7 17 1 q-5 1 -4 6 q-6 -2 -6 4 q-5 -6 -7 -11z" fill="#245632" stroke="#0e2414" stroke-width=".7"/>' +
             '<circle cx="' + (x - 2) + '" cy="' + (y + 2) + '" r="2.6" fill="#b3121d"/><circle cx="' + (x + 2.5) + '" cy="' + (y + 3) + '" r="2.4" fill="#c8202b"/><circle cx="' + (x - 1) + '" cy="' + (y + 1.2) + '" r=".8" fill="#ffd7c8"/>';
      } else {
        s += '<path d="M' + (x - 6) + ' ' + (y - 3) + ' l-3 -6 M' + (x + 4) + ' ' + (y - 2) + ' l4 -6 M' + (x - 1) + ' ' + (y + 1) + ' l-1 7 M' + (x + 10) + ' ' + y + ' l5 4" stroke="#4a2a1e" stroke-width="1.4" stroke-linecap="round"/>';
        if (x / 40 % 3 === 1) s += '<path d="M' + x + ' ' + (y + 2) + ' c-2.2 4 -2.6 7 0 8.5 c2.6 -1.5 2.2 -4.5 0 -8.5z" fill="#8a0a12"/>';
      }
    }
    /* 가운데 별 (B 는 피처럼 붉은 별) */
    var c = w / 2;
    s += '<g transform="translate(' + c + ' 8)"><path d="M0 -8 L1.6 -1.6 L8 0 L1.6 1.6 L0 10 L-1.6 1.6 L-8 0 L-1.6 -1.6z" fill="' + (A ? '#ffe39a' : '#d92a34') + '"/><circle r="10" fill="' + (A ? 'rgba(255,220,140,.25)' : 'rgba(220,30,40,.22)') + '"/></g>';
    return s + '</svg>';
  }

  var box = document.createElement('div'); box.id = 'rqX';
  box.innerHTML = C ? '<canvas></canvas>' : '<div class="xv"></div><canvas></canvas>' + garland(Math.max(320, innerWidth)) +
    '<div class="xp">' + LABEL + '</div>' +
    '<div class="xc l"><i></i><b></b><em></em></div><div class="xc r"><i></i><b></b><em></em></div>';
  function mount() { document.documentElement.appendChild(box); }   /* <html> 바로 아래에 붙여서 첫 화면(무대)에서도 보여요 */
  if (document.readyState !== 'loading') mount(); else document.addEventListener('DOMContentLoaded', mount);
  addEventListener('resize', function () { var g = box.querySelector('.xg'); if (g) g.outerHTML = garland(Math.max(320, innerWidth)); });

  /* 눈 — A: 하얀/금빛 눈 · B: 하얀 눈 사이에 붉은 눈송이와 떨어지는 핏방울 */
  var cv = box.querySelector('canvas'), g = cv.getContext('2d'), W, H, R = Math.min(2, devicePixelRatio || 1), F = [];
  var calm = matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function size() { W = innerWidth; H = innerHeight; cv.width = W * R; cv.height = H * R; g.setTransform(R, 0, 0, R, 0, 0); }
  size(); addEventListener('resize', size);
  var N = calm ? 24 : Math.round(Math.min(140, W * H / 5200));
  function flake(top) {
    var red = !A && Math.random() < .22;
    return { x: Math.random() * W, y: top ? -10 - Math.random() * H * .3 : Math.random() * H, r: .7 + Math.random() * (red ? 1.6 : 2.4),
      s: .25 + Math.random() * .7, w: Math.random() * 6.28, ws: .004 + Math.random() * .012, red: red,
      c: C ? 'rgba(255,255,255,' : A ? (Math.random() < .25 ? 'rgba(255,222,160,' : 'rgba(255,255,255,') : (red ? 'rgba(170,10,20,' : 'rgba(240,236,236,'), a: .35 + Math.random() * .55 };
  }
  for (var i = 0; i < N; i++) F.push(flake(false));
  var drops = [], last = 0, run = true;
  document.addEventListener('visibilitychange', function () { run = !document.hidden; if (run) requestAnimationFrame(tick); });
  function tick(t) {
    if (!run) return;
    var dt = Math.min(50, t - (last || t)) / 16.7; last = t;
    g.clearRect(0, 0, W, H);
    for (var i = 0; i < F.length; i++) {
      var f = F[i]; f.w += f.ws * dt; f.y += f.s * dt * (calm ? .4 : 1); f.x += Math.sin(f.w) * .35 * dt;
      if (f.y > H + 6) F[i] = f = flake(true);
      g.beginPath(); g.fillStyle = f.c + f.a + ')'; g.arc(f.x, f.y, f.r, 0, 6.283); g.fill();
      if (A && !C && f.r > 2.2) { g.fillStyle = f.c + (f.a * .12) + ')'; g.beginPath(); g.arc(f.x, f.y, f.r * 3, 0, 6.283); g.fill(); }
    }
    if (!A && !calm) {                                  /* 장식줄 핏방울이 가끔 똑 떨어져요 */
      if (Math.random() < .012 * dt && drops.length < 4) drops.push({ x: 14 + 40 * (1 + 3 * Math.floor(Math.random() * (W / 120))), y: 24, v: 0, l: 0 });
      for (i = drops.length - 1; i >= 0; i--) {
        var d = drops[i]; if (d.l < 9) d.l += .08 * dt; else { d.v += .18 * dt; d.y += d.v * dt; }
        g.fillStyle = 'rgba(140,8,16,.9)'; g.beginPath(); g.ellipse(d.x, d.y + d.l, 1.9, 2.6 + Math.min(3, d.v * .3), 0, 0, 6.283); g.fill();
        if (d.l < 9) { g.fillRect(d.x - .7, 22, 1.4, d.l); }
        if (d.y > H) drops.splice(i, 1);
      }
    }
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
})();
