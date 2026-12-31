/* ✠ 글 안의 3D 삐삐 — <div class="rq-html rq-pgr"><p>22:14|486|사랑해</p>…</div> 를 손으로 돌리는 삐삐로 그려요.
   - 라이브러리 없이 WebGL 로 직접 그림(검은 무광 플라스틱·유리 액정). 검은 화면(html.night)이면 테두리 빛이 조금 밝아짐. 멈추면 한 번 더 곱게 그림
   - 옆으로 끌면 돌아가고(위아래로 밀면 글이 스크롤), 톡 누르면 다음 숫자. 움직일 때만 그려서 배터리 안 먹음
   - 글쓰기 창: rq-edx.js 의 [삐삐] 단추 → RQ_PAGER.edit() */
(function () {
if (window.RQ_PAGER) return;
var D = document, H = D.documentElement;
var CSS = '.article-content .rq-pgr{display:block;margin:26px auto;padding:0;border:0;background:none;text-align:center;overflow:visible}.rq-pgr>.pgl{display:none}.pgv{position:relative;width:min(320px,100%);margin:0 auto;outline-offset:2px}.pgv canvas{display:block;width:100%;aspect-ratio:290/208;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;outline:0}.pgv canvas:active{cursor:grabbing}.pgv canvas:focus-visible{outline:1.5px dashed var(--ink,#121212)}.article .pgv .cp.cp{margin:0!important;padding:0!important;text-align:center!important;text-indent:0!important;color:var(--ink,#121212);font:14px/1.6 "Nanum Myeongjo","Noto Serif KR",serif;opacity:.78;min-height:1.6em}.article .pgv .ct.ct{margin:2px 0 0!important;padding:0!important;text-align:center!important;text-indent:0!important;color:var(--ink,#121212);font:11px/1.6 "Nanum Myeongjo",serif;opacity:.5}';
function css() { if (D.getElementById('rq-pgr-css')) return; var s = D.createElement('style'); s.id = 'rq-pgr-css'; s.textContent = CSS; D.head.appendChild(s); }

/* ---------- 액정: 전자시계 숫자 (빨강=켜진 칸, 초록=꺼진 칸 자국) ---------- */
var SG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
function lcd(m) {
  var c = D.createElement('canvas'), x = c.getContext('2d'); c.width = 1800; c.height = 512; x.fillStyle = '#000'; x.fillRect(0, 0, 1800, 512); x.globalCompositeOperation = 'lighter';
  function poly(a) { x.beginPath(); a.forEach(function (p, i) { x[i ? 'lineTo' : 'moveTo'](p[0], p[1]); }); x.closePath(); x.fill(); }
  function digit(ch, X, Y, w, h) {
    var t = h * .125, g = h * .007, q = h / 2; x.save(); x.transform(1, 0, -.09, 1, X + h * .09, Y);
    function H_(y) { var a = t / 2 + g, k = t / 2; return [[a, y], [a + k, y - k], [w - a - k, y - k], [w - a, y], [w - a - k, y + k], [a + k, y + k]]; }
    function V_(u, y) { var a = t / 2 + g, k = t / 2; return [[u, y + a], [u + k, y + a + k], [u + k, y + q - t / 2 - a - k + t / 2], [u, y + q - a], [u - k, y + q - t / 2 - a - k + t / 2], [u - k, y + a + k]]; }
    var k = t / 2, S = { a: H_(k), g: H_(q), d: H_(h - k), f: V_(k, 0), b: V_(w - k, 0), e: V_(k, q), c: V_(w - k, q) }, on = SG[ch];
    if (on === undefined) { x.fillStyle = '#f00'; if (ch === ':') { x.fillRect(w / 2 - k, h * .28, t, t); x.fillRect(w / 2 - k, h * .64, t, t); } else for (var i = -1; i < 2; i++) { x.save(); x.translate(w / 2, q); x.rotate(i * 1.05); x.fillRect(-w * .38, -k * .7, w * .76, t * .7); x.restore(); } }
    else for (var s in S) { x.fillStyle = on.indexOf(s) >= 0 ? '#f00' : '#0f0'; poly(S[s]); }
    x.restore();
  }
  function text(t, X, Y, h, p) { t.split('').forEach(function (ch) { digit(ch, X, Y, h * .54, h); X += (ch === ':' ? .5 : 1) * p; }); }
  var n = m.n.slice(0, 15), N = Math.max(7, n.length), p = 1690 / N, hh = Math.min(292, p * 1.42); 
  /* 숫자가 8칸보다 짧으면 남는 칸은 꺼진 채로 */
  while (n.length < N) n += ' ';
  x.save(); x.translate(56, (m.t ? 178 : 110) + (292 - hh) / 2); n.split('').forEach(function (ch, i) { digit(ch, i * p, 0, hh * .55, hh); }); x.restore();
  if (m.t) { var th = 104, tp = 78, W = m.t.split('').reduce(function (a, ch) { return a + (ch === ':' ? .62 : 1) * tp; }, 0), X = 1740 - W; m.t.split('').forEach(function (ch) { digit(ch, X - (ch === ':' ? 5 : 0), 46, 57, th); X += (ch === ':' ? .62 : 1) * tp; });
    /* 종 그림 */ x.save(); x.translate(108, 92); x.scale(1.5, 1.5); x.fillStyle = '#f00'; x.beginPath(); x.moveTo(-30, 24); x.quadraticCurveTo(-20, 14, -20, -4); x.bezierCurveTo(-20, -34, 20, -34, 20, -4); x.quadraticCurveTo(20, 14, 30, 24); x.closePath(); x.fill(); x.beginPath(); x.arc(0, 30, 7, 0, 7); x.fill(); x.restore(); }
  return c;
}

/* ---------- 그리기: 검은 무광 플라스틱 + 유리 액정. 하나의 WebGL 을 여러 삐삐가 같이 씀 ---------- */
var VS = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS = `precision highp float;
uniform vec2 R;uniform mat3 M;uniform float N,A;uniform sampler2D T;
float r2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ex(float d,float z,float h,float r){vec2 w=vec2(d,abs(z)-h)+r;return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
const float Z=.35;
const vec2 LC=vec2(.02,.33),LS=vec2(1.16,.43),DS=vec2(.95,.27);
float body(vec2 p){return r2(p,vec2(1.5,1.),.27);}
float lens(vec2 p){vec2 q=p-LC;q.y+=q.x*q.x*.035;return r2(q,LS,.2);}
float btn(vec2 p){vec2 q=p-vec2(.02,-.335);q.y+=q.x*q.x*.035;float x=q.x-.68*clamp(floor(q.x/.68+.5),-1.,1.);return r2(vec2(x,q.y),vec2(.322,.092),.045);}
float leaf(vec2 p){vec2 q=p-vec2(.22,-.7);float k=mix(.115,.045,smoothstep(-.8,.8,q.x));return r2(q,vec2(.82,k),k);}
float slot(vec2 p){vec2 g=p-vec2(-1.08,-.66);g.x-=g.y*.3+g.y*g.y*1.2;g.x-=.115*clamp(floor(g.x/.115+.5),-1.,1.);return r2(g,vec2(.02,.13),.02);}
float map(vec3 p){
 float o=body(p.xy);
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8)));
 float d=ex(o,p.z,Z+(p.z>0.?dome:0.),.17);
 if(p.z>.1){float f=p.z-Z-dome;
  float l=lens(p.xy);d=smx(d,-ex(l,f,.03,.015),.03);d=min(d,ex(l+.022,f+.03,.022,.012));
  float b=btn(p.xy);d=max(d,-ex(b-.02,f,.05,.01));d=min(d,ex(b,f+.03,.058,.028));
  d=smx(d,-ex(leaf(p.xy),f,.022,.02),.035);
  d=max(d,-ex(slot(p.xy),f,.07,.012));}
 d=max(d,-ex(abs(p.z+.06)-.011,o,.022,.006));
 if(p.z<-.1){
  float k=r2(p.xy-vec2(.95,-.1),vec2(.3,.62),.06);d=max(d,-ex(abs(k)-.01,p.z+Z,.02,.005));
  float c=ex(r2(p.xy-vec2(-.25,.02),vec2(.5,.74),.12),p.z+.5+.05*smoothstep(-.7,.7,p.y),.035,.03);c=min(c,ex(r2(p.xy-vec2(-.25,.56),vec2(.36,.12),.05),p.z+.4,.12,.02));d=min(d,c);}
 return d;}
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gr(vec3 p){return ns(p*78.)*.6+ns(p*150.+9.)*.4;}
/* 사진관 조명: 위쪽 큰 창 + 오른쪽 긴 창 + 바닥 반사 (보는 쪽에 고정) */
float env(vec3 r,float b){vec3 v=r*M;float e=.05+.10*smoothstep(-1.,1.,v.y);
 vec2 q=v.xy/max(.25,v.z+1.);
 e+=2.6*smoothstep(.10+b,-.02-b,r2(q-vec2(-.34,.62),vec2(.40,.17),.05))*(1.-.55*b);
 e+=1.3*smoothstep(.06+b,-.02-b,r2(q-vec2(.86,.0),vec2(.07,.5),.05))*(1.-.4*b);
 e+=.5*smoothstep(.1+b,-.05-b,r2(q-vec2(-.2,-.95),vec2(.7,.1),.05));return e;}
vec4 shade(vec2 fc){vec2 q=(fc-.5*R)/R.y;vec3 ro=M*vec3(0.,0.,12.),rd=normalize(M*vec3(q*.268,-1.));
 float t=9.8,md=9.,h=0.;vec3 p;for(int i=0;i<90;i++){p=ro+rd*t;float d=map(p);md=min(md,d/t);if(d<.0008){h=1.;break;}t+=d*.88;if(t>14.2)break;}
 if(h<.5)return vec4(0.);
 vec2 e=vec2(.0016,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8))),f=p.z-Z-dome;
 bool fr=p.z>.2&&n.z>.3;bool gl=fr&&lens(p.xy)<-.018&&f>-.06;bool bt=p.z>.2&&btn(p.xy)<.002&&f>-.045;bool in_=p.z>.2&&slot(p.xy)<.0;
 vec3 L=normalize(M*vec3(-.42,.72,.62)),L2=normalize(M*vec3(.95,.05,.35));
 float ao=clamp(map(p+n*.05)/.05,0.,1.)*.55+clamp(map(p+n*.16)/.16,0.,1.)*.45;
 float c;
 if(gl){
  /* 유리 아래 한 단 깊은 액정 */
  vec3 gd=refract(rd,vec3(0.,0.,1.),.68);vec2 u=p.xy+gd.xy/max(.3,-gd.z)*.05-LC-vec2(0.,-.015);
  float ed=r2(u,DS,.03);c=.006;
  if(ed<0.){vec2 v=u/DS*.5+.5;v.y=1.-v.y;vec3 g=texture2D(T,v).rgb;float s=texture2D(T,v-vec2(.007,.022)).r;
   float bs=.40+.10*(1.-v.y)+.05*v.x;bs*=.62+.38*smoothstep(0.,-.05,ed);bs*=mix(.82,1.,smoothstep(.0,.16,v.y));
   bs*=.985+.03*hs(vec3(floor(p.xy*130.),1.));
   bs*=1.-.16*s;bs*=1.-.045*g.g;c=mix(bs,.004,g.r*.99);c*=.55+.45*max(-rd.z,0.);}
  else c+=.05*smoothstep(.018,.0,abs(ed-.012));
  float F=.045+.955*pow(1.-max(dot(n,-rd),0.),5.);if(ed<0.)F*=.42;vec3 gm=normalize(n+vec3(p.xy-LC,0.)*vec3(.10,.16,0.));vec3 gr_=reflect(rd,gm)*M;float sb=gr_.x+gr_.y*.55;c+=env(reflect(rd,gm),.02)*F*.8+(2.1*smoothstep(.05,.09,sb)*smoothstep(.40,.34,sb)+1.2*smoothstep(.45,.48,sb)*smoothstep(.56,.52,sb))*F*(.35+.65*smoothstep(-.4,.3,p.y-LC.y));
 }else{
  /* 오돌토돌한 무광 플라스틱 */
  float am=bt?.0025:.0085;vec2 k=vec2(.0035,0.);float g0=gr(p);vec3 gn=vec3(gr(p+k.xyy),gr(p+k.yxy),gr(p+k.yyx))-g0;
  vec3 m=normalize(n-gn/k.x*am);
  float al=bt?.021:.0135;al*=.7+.6*g0;
  float df=.16+1.05*max(dot(m,L),0.)+.35*max(dot(m,L2),0.);
  float nv=max(dot(m,-rd),0.);float F=.04+.55*pow(1.-nv,4.);
  c=al*df+env(reflect(rd,m),.20)*F*.50+env(reflect(rd,n),.10)*F*.16;
  vec3 hv=normalize(L-rd);float hb=max(dot(m,hv),0.);c+=.10*pow(hb,18.)+.05*pow(hb,70.);
  c*=mix(.16,1.,ao);if(in_)c*=.35;
  if(bt&&n.z>.9){vec2 a=p.xy-vec2(.02,-.335);a.y+=a.x*a.x*.035;
   float i1=max(abs(a.y)*1.5-(a.x+.68)-.035,(a.x+.68)-.045);
   float i2=max(abs(a.x)*.9+a.y-.032,-a.y-.026);
   vec2 z=abs(a-vec2(.68,0.))-vec2(.062,.011);float i3=max(z.x,z.y);
   c=mix(c,.42*(.4+.6*df),smoothstep(.004,-.004,min(i1,min(i2,i3))));}
 }
 if(N>.5)c=c*1.18+.004+.09*pow(1.-max(dot(n,-rd),0.),3.);
 c=1.-exp(-c*1.55);c=pow(c,1./2.2);
 return vec4(vec3(c),1.);}
void main(){vec4 s=shade(gl_FragCoord.xy);
 if(A>1.5){s=shade(gl_FragCoord.xy+vec2(-.125,-.375))+shade(gl_FragCoord.xy+vec2(.375,-.125))+shade(gl_FragCoord.xy+vec2(.125,.375))+shade(gl_FragCoord.xy+vec2(-.375,.125));s*=.25;}
 gl_FragColor=s;}`;
var G = null;
function gl() {
  if (G) return G; G = { ok: 0 };
  try {
    var c = D.createElement('canvas'), g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g) return G;
    var P = g.createProgram(); [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, FS]].forEach(function (s) { var o = g.createShader(s[0]); g.shaderSource(o, s[1]); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(P, o); });
    g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P)); g.useProgram(P);
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); var a = g.getAttribLocation(P, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE);
    var U = {}; ['R', 'M', 'N', 'A'].forEach(function (k) { U[k] = g.getUniformLocation(P, k); }); G = { ok: 1, c: c, g: g, U: U, tx: null };
    c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G = null; });
  } catch (e) { G = { ok: 0, err: String(e) }; window.console && console.warn('rq-pager', e); }
  return G;
}
function rgb(s, d) { var m = String(s).match(/[\d.]+/g); return m && m.length > 2 ? [m[0] / 255, m[1] / 255, m[2] / 255] : d; }

function make(box) {
  if (box.querySelector('.pgv')) return; css();
  var ms = parse(box); if (!ms.length) return;
  var hold = D.createElement('div'); hold.className = 'pgl'; while (box.firstChild) hold.appendChild(box.firstChild); box.appendChild(hold);
  var v = D.createElement('div'); v.className = 'pgv'; v.innerHTML = '<canvas tabindex="0" role="button"></canvas><p class="cp" aria-live="polite"></p>' + (ms.length > 1 ? '<p class="ct"></p>' : ''); box.appendChild(v);
  var X = gl(); if (!X.ok) { v.remove(); hold.style.display = 'block'; hold.innerHTML = ms.map(function (m) { return '<p>' + esc(m.n + (m.k ? ' — ' + m.k : '')) + '</p>'; }).join(''); return; }
  var cv = v.querySelector('canvas'), c2 = cv.getContext('2d'), i = 0, tx = lcd(ms[0]), ry = -.42, rx = .16, vy = 0, vx = 0, buzz = 0, raf = 0, last = 0, aim = null, seen = 0, mq = 1, slow = 0;
  function cap() { v.querySelector('.cp').textContent = ms[i].k; var t = v.querySelector('.ct'); if (t) t.textContent = (i + 1) + ' / ' + ms.length; cv.setAttribute('aria-label', '삐삐: ' + ms[i].n + (ms[i].k ? ', ' + ms[i].k : '') + (ms.length > 1 ? '. 누르면 다음 숫자' : '')); }
  function draw(now, fine) {
    X = gl(); if (!X.ok) return; var g = X.g, dp = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * dp * (fine ? 1 : mq)), h = Math.round(w * 208 / 290); if (!w) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } if (X.c.width !== w || X.c.height !== h) { X.c.width = w; X.c.height = h; } g.viewport(0, 0, w, h);
    if (X.tx !== tx) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, tx); X.tx = tx; }
    var bz = buzz > 0 ? Math.sin(now * .09) * .05 * buzz : 0, a = -ry, b = -rx, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cz = Math.cos(bz), sz = Math.sin(bz);
    /* 화면 → 삐삐 좌표 (Rz·Ry·Rx 의 거꾸로) */
    var m = [[ca, 0, -sa], [sa * sb, cb, ca * sb], [sa * cb, -sb, ca * cb]], r = [[cz * m[0][0] - sz * m[1][0], cz * m[0][1] - sz * m[1][1], cz * m[0][2] - sz * m[1][2]], [sz * m[0][0] + cz * m[1][0], sz * m[0][1] + cz * m[1][1], sz * m[0][2] + cz * m[1][2]], m[2]];
    g.uniformMatrix3fv(X.U.M, false, new Float32Array([r[0][0], r[0][1], r[0][2], r[1][0], r[1][1], r[1][2], r[2][0], r[2][1], r[2][2]]));
    var ink = rgb(getComputedStyle(v.querySelector('.cp')).color, [.07, .07, .07]), nt = ink[0] > .5; g.uniform1f(X.U.A, fine ? 2 : 1); g.uniform1f(X.U.N, nt ? 1 : 0); g.uniform2f(X.U.R, w, h);
    g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); c2.clearRect(0, 0, w, h); c2.drawImage(X.c, 0, 0);
  }
  function tick(now) {
    raf = 0; if (last) { /* 느린 기기: 움직이는 동안만 덜 곱게 */ slow = now - last > 32 ? slow + 1 : Math.max(0, slow - 1); if (slow > 5 && mq > .5) { mq = mq > .8 ? .7 : .5; slow = 0; } } var dt = Math.min(40, now - (last || now)) / 16.7 || 1; last = now; var go = 0;
    if (drag) go = drag.mv; else {
      if (aim) { ry += (aim[0] - ry) * (1 - Math.pow(.86, dt)); rx += (aim[1] - rx) * (1 - Math.pow(.86, dt)); if (Math.abs(aim[0] - ry) + Math.abs(aim[1] - rx) < .004) { ry = aim[0]; rx = aim[1]; aim = null; } go = 1; }
      if (Math.abs(vy) + Math.abs(vx) > .0015) { ry += vy * dt; rx = Math.max(-1.2, Math.min(1.2, rx + vx * dt)); var f = Math.pow(.95, dt); vy *= f; vx *= f; go = 1; }
    }
    if (buzz > 0) { buzz = Math.max(0, buzz - .035 * dt); go = 1; }
    draw(now, !go); if (go) kick(); else last = 0;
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
var ECSS = '.rqa-ed .rq-pgr.rq-pgr{position:relative;margin:12px 0;padding:26px 10px 8px;border:1px dashed currentColor;border-radius:0;cursor:pointer;text-align:center}.rqa-ed .rq-pgr.rq-pgr::before{content:"삐삐 · 눌러서 고치기 · 옮기기";position:absolute;left:8px;top:4px;font:11px sans-serif;color:inherit;opacity:.6}.rqa-ed .rq-pgr p{margin:0!important;font-size:14px!important;line-height:1.7!important}.rqpg{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:14px;box-sizing:border-box}.rqpg .bx{box-sizing:border-box;width:100%;max-width:420px;max-height:100%;overflow:auto;padding:16px 18px 18px;background:var(--pap,#f7f7f5);color:var(--ink,#111);font:14px/1.6 var(--kr,"Nanum Myeongjo",serif)}.rqpg b.h{display:block;font-size:18px;margin-bottom:2px}.rqpg .s{margin:0 0 10px;font-size:12.5px;opacity:.65}.rqpg .r{display:grid;grid-template-columns:62px 92px 1fr 30px;gap:8px;align-items:center;margin-bottom:8px}.rqpg input{box-sizing:border-box;width:100%;height:40px;margin:0;padding:0 2px;border:0;border-bottom:1px solid currentColor;border-radius:0;background:none;color:inherit;font:16px var(--kr,"Nanum Myeongjo",serif);outline:0}.rqpg input:focus{border-bottom-width:2px}.rqpg input::placeholder{color:inherit;opacity:.35}.rqpg button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}.rqpg button:focus-visible{outline:2px solid var(--ink,#111);outline-offset:-2px}.rqpg .x{height:40px;line-height:40px;opacity:.6}.rqpg .ad{display:block;width:100%;height:42px;line-height:40px;border:1px dashed currentColor}.rqpg .er{min-height:20px;margin:6px 0;font-size:12.5px}.rqpg .f{display:flex;gap:8px}.rqpg .f button{flex:1;height:46px;line-height:44px;border:1px solid currentColor}.rqpg .f .ok{flex:2;background:var(--ink,#111);color:var(--pap,#f7f7f5);font-weight:700}';
/* 티팟 글의 <ChatLogWidget … title="PAGER LOG" liveLog="you|22:14|486(사랑해)…"> 에서 숫자 줄만 뽑기 */
function fromLog(ed) {
  var w = ed.querySelector('chatlogwidget'), L = w ? w.getAttribute('livelog') || '' : ((ed.innerText || ed.textContent).match(/<ChatLogWidget[\s\S]*?liveLog=["“”]([\s\S]*?)["“”]\s*(?:room|\/>)/i) || [])[1] || '';
  return L.split(/\n|(?=(?:you|me|sys|date)\|)/).map(function (l) { var m = l.trim().match(/^(?:you|me)\|(\d{1,2}:\d{2})\|\s*([0-9][0-9 *#-]*)\s*(?:\(([^)]*)\))?/i); return m && { t: m[1], n: m[2].trim(), k: (m[3] || '').split('/').pop().trim() }; }).filter(Boolean);
}
function edit(o, ed, blk, put) {
  var ms = blk ? parse(blk) : fromLog(ed), got = !blk && ms.length; if (!ms.length) ms = [{ t: '', n: '', k: '' }];
  var w = D.createElement('div'); w.className = 'rqpg'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '삐삐 넣기');
  w.innerHTML = '<div class="bx"><b class="h">삐삐</b><p class="s">' + (got ? '글에 있던 삐삐 기록에서 숫자를 가져왔어요. ' : '') + '글에서는 손으로 돌려 볼 수 있고, 누르면 다음 숫자로 넘어가요.</p><div class="ls"></div><button type="button" class="ad">＋ 숫자 더하기</button>' + (blk ? '<button type="button" class="ad mv" style="margin-top:8px;border-style:solid">↕ 자리 옮기기</button>' : '') + '<p class="er" role="alert"></p><div class="f"><button type="button" class="no">취소</button>' + (blk ? '<button type="button" class="dl">빼기</button>' : '') + '<button type="button" class="ok">' + (blk ? '고치기' : '넣기') + '</button></div></div>';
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
    else if (b.className === 'ok' || b.className === 'ad mv') {
      var bad = '', out = [].map.call(ls.children, function (d) { var g = function (c) { return d.querySelector(c).value.replace(/\|/g, ' ').trim(); }, t = g('.t').replace(/：/g, ':'), n = g('.n'), k = g('.k'); if (!t && !n && !k) return null; if (!/^[0-9:*# -]+$/.test(n)) bad = n ? '숫자 칸에는 숫자만 넣어 주세요: ' + n : '숫자 칸이 비었어요.'; if (t && !/^\d{1,2}:\d{2}$/.test(t)) bad = '시간은 22:14 처럼 적어 주세요.'; return { t: t, n: n, k: k }; }).filter(Boolean);
      if (!out.length) bad = '숫자를 하나는 넣어 주세요.'; if (bad) { er.textContent = bad; return; }
      close(); put(out.map(function (m) { return '<p>' + esc(m.t + '|' + m.n + '|' + m.k) + '</p>'; }).join(''), b.className === 'ad mv');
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
