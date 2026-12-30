/* ✠ 글 안의 3D 삐삐 — <div class="rq-html rq-pgr"><p>22:14|486|사랑해</p>…</div> 를 손으로 돌리는 삐삐로 그려요.
   - 라이브러리 없이 WebGL 로 직접 그림(판화 줄무늬). 색은 --ink/--pap 라 검은 화면(html.night)이면 같이 바뀜
   - 옆으로 끌면 돌아가고(위아래로 밀면 글이 스크롤), 톡 누르면 다음 숫자. 움직일 때만 그려서 배터리 안 먹음
   - 글쓰기 창: rq-edx.js 의 [삐삐] 단추 → RQ_PAGER.edit() */
(function () {
if (window.RQ_PAGER) return;
var D = document, H = D.documentElement;
var CSS = '.article-content .rq-pgr{display:block;margin:26px auto;padding:0;border:0;background:none;text-align:center;overflow:visible}.rq-pgr>.pgl{display:none}.pgv{position:relative;width:min(320px,100%);margin:0 auto;outline-offset:2px}.pgv canvas{display:block;width:100%;aspect-ratio:290/208;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;outline:0}.pgv canvas:active{cursor:grabbing}.pgv canvas:focus-visible{outline:1.5px dashed var(--ink,#121212)}.article .pgv .cp.cp{margin:0!important;padding:0!important;text-align:center!important;text-indent:0!important;color:var(--ink,#121212);font:14px/1.6 "Nanum Myeongjo","Noto Serif KR",serif;opacity:.78;min-height:1.6em}.article .pgv .ct.ct{margin:2px 0 0!important;padding:0!important;text-align:center!important;text-indent:0!important;color:var(--ink,#121212);font:11px/1.6 "Nanum Myeongjo",serif;opacity:.5}';
function css() { if (D.getElementById('rq-pgr-css')) return; var s = D.createElement('style'); s.id = 'rq-pgr-css'; s.textContent = CSS; D.head.appendChild(s); }

/* ---------- 액정 글자 (5×7 점) ---------- */
var F = { '0': [14, 17, 17, 17, 17, 17, 14], '1': [4, 12, 4, 4, 4, 4, 14], '2': [14, 17, 1, 6, 8, 16, 31], '3': [30, 1, 1, 14, 1, 1, 30], '4': [2, 6, 10, 18, 31, 2, 2], '5': [31, 16, 30, 1, 1, 17, 14], '6': [6, 8, 16, 30, 17, 17, 14], '7': [31, 1, 2, 4, 4, 4, 4], '8': [14, 17, 17, 14, 17, 17, 14], '9': [14, 17, 17, 15, 1, 2, 12], ':': [0, 4, 0, 0, 0, 4, 0], '-': [0, 0, 0, 14, 0, 0, 0], '*': [0, 21, 14, 31, 14, 21, 0], '#': [10, 10, 31, 10, 31, 10, 10], ' ': [0, 0, 0, 0, 0, 0, 0] };
var BELL = [8, 28, 62, 62, 62, 127, 8];
function lcd(m) {
  var W = 100, C = 8, c = D.createElement('canvas'), x = c.getContext('2d'); c.width = 1024; c.height = 256; x.fillStyle = '#000'; x.fillRect(0, 0, 1024, 256); x.fillStyle = '#fff'; x.setTransform(1024 / (W * C), 0, 0, 256 / (25 * C), 0, 0);
  function dot(i, j, s) { x.fillRect(i * C + .6, j * C + .6, C * s - 1.2, C * s - 1.2); }
  function put(t, ox, oy, s, w) { t.split('').forEach(function (h) { (F[h] || F[' ']).forEach(function (r, j) { for (var i = 0; i < 5; i++) if (r >> (4 - i) & 1) for (var a = 0; a < s; a++) for (var b = 0; b < s; b++) dot(ox + i * s + a, oy + j * s + b, 1); }); ox += 6 * s; }); }
  if (m.t) put(m.t, W - 5 - m.t.length * 6, 2, 1);
  if (m.t) BELL.forEach(function (r, j) { for (var i = 0; i < 7; i++) if (r >> (6 - i) & 1) dot(W - 16 - m.t.length * 6 + i, 2 + j, 1); });
  var s = m.n.length > 7 ? 1 : 2; put(m.n.slice(0, 15), 5, s === 2 ? 9 : 14, s); return c;
}

/* ---------- 그리기: 하나의 WebGL 을 여러 삐삐가 같이 씀 ---------- */
var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS = ['#extension GL_OES_standard_derivatives : enable', 'precision highp float;', 'uniform vec2 R;uniform mat3 M;uniform vec3 I,B;uniform float N;uniform sampler2D T;',
'float r2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}',
'float ex(float d,float z,float h,float r){vec2 w=vec2(d,abs(z)-h)+r;return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}',
'const vec2 SC=vec2(-.2,.26);',
'float map(vec3 p){',
' float o=r2(p.xy,vec2(1.5,.98),.34);float d=ex(o,p.z,.31,.13);',
' if(p.z>.1){float s=r2(p.xy-SC,vec2(1.12,.47),.17);d=max(d,-ex(abs(s)-.012,p.z-.31,.035,.008));',
'  d=max(d,-ex(r2(p.xy-SC,vec2(.93,.285),.06),p.z-.31,.055,.012));',
'  float b=r2(p.xy-vec2(-.93,-.365),vec2(.315,.085),.05);b=min(b,r2(p.xy-vec2(-.2,-.365),vec2(.315,.085),.05));b=min(b,r2(p.xy-vec2(.53,-.365),vec2(.315,.085),.05));',
'  d=min(d,ex(b,p.z-.31,.05,.03));',
'  vec2 g=p.xy-vec2(1.13,-.42);g.x+=g.y*-.42;g.x-=.105*clamp(floor(g.x/.105+.5),-1.,1.);d=max(d,-ex(r2(g,vec2(.018,.16),.018),p.z-.31,.07,.01));}',
' d=max(d,-ex(abs(p.z+.02)-.012,o,.028,.006));',
' if(p.z<-.1){float c=ex(r2(p.xy-vec2(0.,.05),vec2(.56,.72),.12),p.z+.45,.035,.025);c=min(c,ex(r2(p.xy-vec2(0.,.6),vec2(.4,.1),.05),p.z+.36,.1,.02));d=min(d,c);}',
' return d;}',
'float hs(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hs(i),hs(i+vec2(1,0)),f.x),mix(hs(i+vec2(0,1)),hs(i+vec2(1,1)),f.x),f.y);}',
'void main(){vec2 q=(gl_FragCoord.xy-.5*R)/R.y;vec3 ro=M*vec3(0.,0.,12.),rd=normalize(M*vec3(q*.268,-1.));',
' float t=9.7,md=9.,h=0.;vec3 p;for(int i=0;i<80;i++){p=ro+rd*t;float d=map(p);md=min(md,d/t);if(d<.0012){h=1.;break;}t+=d*.92;if(t>14.3)break;}',
' float px=.268/R.y;float al=h>.5?1.:clamp(1.-md/px/1.6,0.,1.);if(al<=0.){gl_FragColor=vec4(0.);return;}',
' if(h<.5){gl_FragColor=vec4(I*al,al);return;}',
' vec2 e=vec2(.0022,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));',
' vec3 L=normalize(M*vec3(-.45,.75,.8)),L2=normalize(M*vec3(.9,-.1,.5));float nv=max(dot(n,-rd),0.);',
' float ao=clamp(.35+.65*map(p+n*.09)/.09,0.,1.);vec3 rf=reflect(rd,n);',
' float s=.12+.56*max(dot(n,L),0.)+.16*max(dot(n,L2),0.);s*=mix(.45,1.,ao);s+=.75*pow(max(dot(rf,L),0.),14.);',
' s+=(ns(p.xy*2.3+7.)-.5)*.38+(ns(p.xy*vec2(5.,9.)+3.)-.5)*.10;',
' float b=min(min(r2(p.xy-vec2(-.93,-.365),vec2(.33,.1),.05),r2(p.xy-vec2(-.2,-.365),vec2(.33,.1),.05)),r2(p.xy-vec2(.53,-.365),vec2(.33,.1),.05));',
' bool bt=b<0.&&p.z>.325;if(bt){s=.62+.5*n.z;}',
' float u=(p.y+p.z*.62+p.x*.012)*31.;float w=max(fwidth(u),.02);float tr=abs(fract(u)-.5)*2.;',
' s=clamp(s,0.,1.);float cv=N>.5?.08+.9*s:.95-.93*s;float ink=clamp((cv-tr)/(2.*w)+.5,0.,1.);ink=mix(ink,cv,smoothstep(.45,.9,w));',
' if(s>.93)ink=N>.5?1.:0.;',
' if(bt){vec2 a=p.xy-vec2(-.2,-.365);float ar=max(abs(a.x)*.8+a.y-.03,-a.y-.03);vec2 c=p.xy-vec2(.53,-.365);ar=min(ar,max(abs(c.y)*1.6+c.x-.05,-c.x-.06));vec2 m=abs(p.xy-vec2(-.93,-.365))-vec2(.07,.014);ar=min(ar,max(m.x,m.y));if(ar<0.&&n.z>.9)ink=N>.5?0.:1.;}',
' vec2 v=(p.xy-SC)/vec2(.93,.285)*.5+.5;if(p.z>.2&&p.z<.29&&n.z>.8&&v.x>0.&&v.x<1.&&v.y>0.&&v.y<1.){float g=texture2D(T,vec2(v.x,1.-v.y)).r;float sh=pow(max(dot(rf,L),0.),30.)*.25;ink=N>.5?(1.-g)*(.84+sh):g*(.96-sh);}',
' float rim=1.-smoothstep(.10,.20,nv);ink=max(ink,rim*(N>.5?.9:1.));',
' vec3 c=mix(B,I,ink);gl_FragColor=vec4(c*al,al);}'].join('\n');
var G = null;
function gl() {
  if (G) return G; G = { ok: 0 };
  try {
    var c = D.createElement('canvas'), g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g || !g.getExtension('OES_standard_derivatives')) return G;
    var P = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(function (s) { var o = g.createShader(s[0]); g.shaderSource(o, s[1]); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(P, o); });
    g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P)); g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); var a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    var U = {}; ['R', 'M', 'I', 'B', 'N'].forEach(function (k) { U[k] = g.getUniformLocation(P, k); }); G = { ok: 1, c: c, g: g, U: U, tx: null };
    c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G = null; });
  } catch (e) { G = { ok: 0, err: String(e) }; window.console && console.warn('rq-pager', e); }
  return G;
}
function hex(d) { var m = getComputedStyle(H).getPropertyValue('--pap').trim().match(/^#(..)(..)(..)$/); return m ? [1, 2, 3].map(function (i) { return parseInt(m[i], 16) / 255; }) : d; }
function rgb(s, d) { var m = String(s).match(/[\d.]+/g); return m && m.length > 2 ? [m[0] / 255, m[1] / 255, m[2] / 255] : d; }

function make(box) {
  if (box.querySelector('.pgv')) return; css();
  var ms = parse(box); if (!ms.length) return;
  var hold = D.createElement('div'); hold.className = 'pgl'; while (box.firstChild) hold.appendChild(box.firstChild); box.appendChild(hold);
  var v = D.createElement('div'); v.className = 'pgv'; v.innerHTML = '<canvas tabindex="0" role="button"></canvas><p class="cp" aria-live="polite"></p>' + (ms.length > 1 ? '<p class="ct"></p>' : ''); box.appendChild(v);
  var X = gl(); if (!X.ok) { v.remove(); hold.style.display = 'block'; hold.innerHTML = ms.map(function (m) { return '<p>' + esc(m.n + (m.k ? ' — ' + m.k : '')) + '</p>'; }).join(''); return; }
  var cv = v.querySelector('canvas'), c2 = cv.getContext('2d'), i = 0, tx = lcd(ms[0]), ry = -.42, rx = .16, vy = 0, vx = 0, buzz = 0, raf = 0, last = 0, aim = null, seen = 0;
  function cap() { v.querySelector('.cp').textContent = ms[i].k; var t = v.querySelector('.ct'); if (t) t.textContent = (i + 1) + ' / ' + ms.length; cv.setAttribute('aria-label', '삐삐: ' + ms[i].n + (ms[i].k ? ', ' + ms[i].k : '') + (ms.length > 1 ? '. 누르면 다음 숫자' : '')); }
  function draw(now) {
    X = gl(); if (!X.ok) return; var g = X.g, dp = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * dp), h = Math.round(w * 208 / 290); if (!w) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } if (X.c.width !== w || X.c.height !== h) { X.c.width = w; X.c.height = h; } g.viewport(0, 0, w, h);
    if (X.tx !== tx) { g.texImage2D(g.TEXTURE_2D, 0, g.LUMINANCE, g.LUMINANCE, g.UNSIGNED_BYTE, tx); g.generateMipmap(g.TEXTURE_2D); X.tx = tx; }
    var bz = buzz > 0 ? Math.sin(now * .09) * .05 * buzz : 0, a = -ry, b = -rx, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cz = Math.cos(bz), sz = Math.sin(bz);
    /* 화면 → 삐삐 좌표 (Rz·Ry·Rx 의 거꾸로) */
    var m = [[ca, 0, -sa], [sa * sb, cb, ca * sb], [sa * cb, -sb, ca * cb]], r = [[cz * m[0][0] - sz * m[1][0], cz * m[0][1] - sz * m[1][1], cz * m[0][2] - sz * m[1][2]], [sz * m[0][0] + cz * m[1][0], sz * m[0][1] + cz * m[1][1], sz * m[0][2] + cz * m[1][2]], m[2]];
    g.uniformMatrix3fv(X.U.M, false, new Float32Array([r[0][0], r[0][1], r[0][2], r[1][0], r[1][1], r[1][2], r[2][0], r[2][1], r[2][2]]));
    var ink = rgb(getComputedStyle(v.querySelector('.cp')).color, [.07, .07, .07]), nt = ink[0] > .5; g.uniform3fv(X.U.I, ink); g.uniform3fv(X.U.B, hex(nt ? [.047, .047, .055] : [.965, .965, .957])); g.uniform1f(X.U.N, nt ? 1 : 0); g.uniform2f(X.U.R, w, h);
    g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); c2.clearRect(0, 0, w, h); c2.drawImage(X.c, 0, 0);
  }
  function tick(now) {
    raf = 0; var dt = Math.min(40, now - (last || now)) / 16.7 || 1; last = now; var go = 0;
    if (drag) go = drag.mv; else {
      if (aim) { ry += (aim[0] - ry) * (1 - Math.pow(.86, dt)); rx += (aim[1] - rx) * (1 - Math.pow(.86, dt)); if (Math.abs(aim[0] - ry) + Math.abs(aim[1] - rx) < .004) { ry = aim[0]; rx = aim[1]; aim = null; } go = 1; }
      if (Math.abs(vy) + Math.abs(vx) > .0015) { ry += vy * dt; rx = Math.max(-1.2, Math.min(1.2, rx + vx * dt)); var f = Math.pow(.95, dt); vy *= f; vx *= f; go = 1; }
    }
    if (buzz > 0) { buzz = Math.max(0, buzz - .035 * dt); go = 1; }
    draw(now); if (go) kick(); else last = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  function next() { i = (i + 1) % ms.length; tx = lcd(ms[i]); cap(); buzz = calm ? 0 : 1; var k = Math.round(ry / 6.2832) * 6.2832; aim = [k + .2, .12]; vx = vy = 0; try { navigator.vibrate && navigator.vibrate(60); } catch (e) {} kick(); }
  var drag = null, calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  cv.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp, mv: 0 }; aim = null; vx = vy = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(8, e.timeStamp - drag.t); if (!drag.mv && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 5) return; drag.mv = 1; drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp; ry += dx * .0125; rx = Math.max(-1.2, Math.min(1.2, rx + dy * .0125)); vy = vy * .4 + dx * .0125 / dt * 16.7 * .6; vx = vx * .4 + dy * .0125 / dt * 16.7 * .6; kick(); });
  function up(e) { if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null; if (e.type === 'pointerup' && !d.mv) return next(); if (e.timeStamp - d.t > 90 || calm) vx = vy = 0; kick(); }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('keydown', function (e) { var k = e.key, s = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }[k]; if (s) { aim = [(aim || [ry])[0] + s[0], Math.max(-1.2, Math.min(1.2, (aim || [0, rx])[1] + s[1]))]; e.preventDefault(); kick(); } else if (k === 'Enter' || k === ' ') { e.preventDefault(); next(); } });
  cv.addEventListener('dragstart', function (e) { e.preventDefault(); });
  if (window.ResizeObserver) new ResizeObserver(kick).observe(cv);
  new MutationObserver(kick).observe(H, { attributes: true, attributeFilter: ['class'] });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) kick(); });
  /* 처음 화면에 들어올 때 반 바퀴쯤 돌며 앞을 봄 */
  if (!calm && window.IntersectionObserver) { ry = 2.6; var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = 1; io.disconnect(); aim = [.34, .16]; kick(); } }, { threshold: .4 }); io.observe(cv); } else { ry = .34; rx = .16; }
  cap(); kick();
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
/* 한 줄 = 시간|숫자|뜻 (시간·뜻은 없어도 됨) */
function lines(t) { return String(t).split('\n').map(function (l) { var a = l.split('|').map(function (s) { return s.trim(); }); if (a.length === 1 || !/^\d{0,2}:?\d{0,2}$/.test(a[0]) || !/[:]|^$/.test(a[0])) a.unshift(''); return { t: a[0], n: (a[1] || '').replace(/[^0-9:*# -]/g, ''), k: a.slice(2).join('|') }; }).filter(function (m) { return m.n; }); }
function parse(b) { var h = b.querySelector('.pgl') || b, p = [].slice.call(h.querySelectorAll('p')); return lines(p.length ? p.map(function (x) { return x.textContent; }).join('\n') : h.textContent); }
function run(sc) { [].forEach.call((sc || D).querySelectorAll('.article .rq-pgr'), make); }

/* ---------- 글쓰기: 삐삐 넣기 · 고치기 창 ---------- */
var ECSS = '.rqa-ed .rq-pgr.rq-pgr{position:relative;margin:12px 0;padding:26px 10px 8px;border:1px dashed currentColor;border-radius:0;cursor:pointer;text-align:center}.rqa-ed .rq-pgr.rq-pgr::before{content:"삐삐 · 눌러서 고치기";position:absolute;left:8px;top:4px;font:11px sans-serif;color:inherit;opacity:.6}.rqa-ed .rq-pgr p{margin:0!important;font-size:14px!important;line-height:1.7!important}.rqpg{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:14px;box-sizing:border-box}.rqpg .bx{box-sizing:border-box;width:100%;max-width:420px;max-height:100%;overflow:auto;padding:16px 18px 18px;background:var(--pap,#f7f7f5);color:var(--ink,#111);font:14px/1.6 var(--kr,"Nanum Myeongjo",serif)}.rqpg b.h{display:block;font-size:18px;margin-bottom:2px}.rqpg .s{margin:0 0 10px;font-size:12.5px;opacity:.65}.rqpg .r{display:grid;grid-template-columns:62px 92px 1fr 30px;gap:8px;align-items:center;margin-bottom:8px}.rqpg input{box-sizing:border-box;width:100%;height:40px;margin:0;padding:0 2px;border:0;border-bottom:1px solid currentColor;border-radius:0;background:none;color:inherit;font:16px var(--kr,"Nanum Myeongjo",serif);outline:0}.rqpg input:focus{border-bottom-width:2px}.rqpg input::placeholder{color:inherit;opacity:.35}.rqpg button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}.rqpg button:focus-visible{outline:2px solid var(--ink,#111);outline-offset:-2px}.rqpg .x{height:40px;line-height:40px;opacity:.6}.rqpg .ad{display:block;width:100%;height:42px;line-height:40px;border:1px dashed currentColor}.rqpg .er{min-height:20px;margin:6px 0;font-size:12.5px}.rqpg .f{display:flex;gap:8px}.rqpg .f button{flex:1;height:46px;line-height:44px;border:1px solid currentColor}.rqpg .f .ok{flex:2;background:var(--ink,#111);color:var(--pap,#f7f7f5);font-weight:700}';
/* 티팟 글의 <ChatLogWidget … title="PAGER LOG" liveLog="you|22:14|486(사랑해)…"> 에서 숫자 줄만 뽑기 */
function fromLog(ed) {
  var w = ed.querySelector('chatlogwidget'), L = w ? w.getAttribute('livelog') || '' : ((ed.innerText || ed.textContent).match(/<ChatLogWidget[\s\S]*?liveLog=["“”]([\s\S]*?)["“”]\s*(?:room|\/>)/i) || [])[1] || '';
  return L.split(/\n|(?=(?:you|me|sys|date)\|)/).map(function (l) { var m = l.trim().match(/^(?:you|me)\|(\d{1,2}:\d{2})\|\s*([0-9][0-9 *#-]*)\s*(?:\(([^)]*)\))?/i); return m && { t: m[1], n: m[2].trim(), k: (m[3] || '').split('/').pop().trim() }; }).filter(Boolean);
}
function edit(o, ed, blk, put) {
  var ms = blk ? parse(blk) : fromLog(ed), got = !blk && ms.length; if (!ms.length) ms = [{ t: '', n: '', k: '' }];
  var w = D.createElement('div'); w.className = 'rqpg'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '삐삐 넣기');
  w.innerHTML = '<div class="bx"><b class="h">삐삐</b><p class="s">' + (got ? '글에 있던 삐삐 기록에서 숫자를 가져왔어요. ' : '') + '글에서는 손으로 돌려 볼 수 있고, 누르면 다음 숫자로 넘어가요.</p><div class="ls"></div><button type="button" class="ad">＋ 숫자 더하기</button><p class="er" role="alert"></p><div class="f"><button type="button" class="no">취소</button>' + (blk ? '<button type="button" class="dl">빼기</button>' : '') + '<button type="button" class="ok">' + (blk ? '고치기' : '넣기') + '</button></div></div>';
  var ls = w.querySelector('.ls'), er = w.querySelector('.er');
  function row(m) { var d = D.createElement('div'); d.className = 'r'; d.innerHTML = '<input class="t" maxlength="5" placeholder="22:14" aria-label="시간" autocomplete="off"><input class="n" maxlength="15" inputmode="tel" placeholder="8282" aria-label="숫자" autocomplete="off"><input class="k" maxlength="60" placeholder="빨리빨리" aria-label="뜻" autocomplete="off"><button type="button" class="x" aria-label="이 줄 빼기">✕</button>'; d.querySelector('.t').value = m.t; d.querySelector('.n').value = m.n; d.querySelector('.k').value = m.k; ls.appendChild(d); return d; }
  ms.forEach(row);
  function close() { w.remove(); }
  w.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) { if (e.target === w) close(); return; }
    if (b.className === 'x') { b.parentNode.remove(); if (!ls.children.length) row({ t: '', n: '', k: '' }); }
    else if (b.className === 'ad') row({ t: '', n: '', k: '' }).querySelector('.n').focus();
    else if (b.className === 'no') close();
    else if (b.className === 'dl') { if (b.dataset.y) { close(); put(null); } else { b.dataset.y = 1; b.textContent = '정말 빼기'; } }
    else if (b.className === 'ok') {
      var bad = '', out = [].map.call(ls.children, function (d) { var g = function (c) { return d.querySelector(c).value.replace(/\|/g, ' ').trim(); }, t = g('.t').replace(/：/g, ':'), n = g('.n'), k = g('.k'); if (!t && !n && !k) return null; if (!/^[0-9:*# -]+$/.test(n)) bad = n ? '숫자 칸에는 숫자만 넣어 주세요: ' + n : '숫자 칸이 비었어요.'; if (t && !/^\d{1,2}:\d{2}$/.test(t)) bad = '시간은 22:14 처럼 적어 주세요.'; return { t: t, n: n, k: k }; }).filter(Boolean);
      if (!out.length) bad = '숫자를 하나는 넣어 주세요.'; if (bad) { er.textContent = bad; return; }
      close(); put(out.map(function (m) { return '<p>' + esc(m.t + '|' + m.n + '|' + m.k) + '</p>'; }).join(''));
    }
  });
  w.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
  if (!D.getElementById('rq-pgr-ecss')) { var s = D.createElement('style'); s.id = 'rq-pgr-ecss'; s.textContent = ECSS; D.head.appendChild(s); }
  o.appendChild(w);
}
function ecss() { if (!D.getElementById('rq-pgr-ecss')) { var s = D.createElement('style'); s.id = 'rq-pgr-ecss'; s.textContent = ECSS; D.head.appendChild(s); } }

window.RQ_PAGER = { edit: edit, ecss: ecss, run: run, make: make, lines: lines, parse: parse, esc: esc, gl: gl };
if (D.readyState === 'loading') D.addEventListener('DOMContentLoaded', function () { run(); }); else run();
})();
