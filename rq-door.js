/* 사이트 잠금 화면 3D — 봉쇄 수도원 문. 쇠못 머리가 숫자 단추예요.
   비밀번호 확인은 템플릿의 #blogLock 코드가 그대로 하고, 여기서는 모습만 그려요.
   (.bl-mk 의 켜진 칸 수 · bl-bad · bl-win 을 보고 움직여요. WebGL 이 안 되면 원래 평평한 화면) */
(function () {
var box = document.getElementById('blogLock'); if (!box) return;
function flat() { box.classList.remove('d3'); var c = box.querySelector('canvas'); if (c) c.remove(); }
var cv = document.createElement('canvas'), gl = null;
try { gl = cv.getContext('webgl', { antialias: false, alpha: false }); } catch (e) {}
if (!gl) return flat();
var st = document.createElement('style');
st.textContent = '#blogLock.d3{background:#060505}#blogLock.d3::before,#blogLock.d3::after,#blogLock.d3 .bl-fr,#blogLock.d3 .bl-k1,#blogLock.d3 .bl-t,#blogLock.d3 .bl-v,#blogLock.d3 .bl-vk,#blogLock.d3 .bl-mk,#blogLock.d3 .bl-sg,#blogLock.d3 .bl-oks{display:none!important}' +
'#blogLock.d3 canvas{position:absolute;inset:0;width:100%;height:100%;display:block}' +
'#blogLock.d3 .bl-in{position:absolute!important;inset:0;width:auto!important;max-width:none!important;margin:0!important;padding:0!important;animation:none!important;opacity:1;transition:opacity .3s}' +
'#blogLock.d3 .bl-kp{display:block;margin:0;position:static}' +
'#blogLock.d3 .bl-k{position:absolute;margin:0;padding:0;background:none!important;box-shadow:none!important;border-radius:50%;font-size:0;transform:translate(-50%,-50%)!important;touch-action:manipulation}' +
'#blogLock.d3 .bl-k::before,#blogLock.d3 .bl-k *{display:none!important}#blogLock.d3 .bl-k:focus-visible{outline:1px solid rgba(230,190,130,.7)}' +
'#blogLock.d3 .bl-h,#blogLock.d3 .bl-e{position:absolute;left:50%;transform:translate(-50%,-50%);width:min(78vw,300px);margin:0;text-align:center;font:400 13px/1.6 "Nanum Myeongjo",serif;letter-spacing:.02em;color:#cdbfa9;font-size:13px;text-shadow:0 1px 3px #000,0 0 8px #000}' +
'#blogLock.d3 .bl-h{color:transparent;text-shadow:none;font-size:0}#blogLock.d3 .bl-h span{font:400 13px/1.6 "Nanum Myeongjo",serif;color:#cdbfa9;letter-spacing:.02em;text-shadow:0 1px 3px #000,0 0 8px #000}' +
'#blogLock.d3 .bl-e em{display:none}#blogLock.d3 .bl-e span{font:400 13px/1.6 "Nanum Myeongjo",serif;color:#e0685c}' +
'#blogLock.d3.bl-win .bl-in{opacity:0;pointer-events:none}'+
'#blogLock.d3 .bl-ok{transition:opacity .7s .75s}#blogLock.d3 .bl-okt{color:#3a1408;text-shadow:none}';
document.head.appendChild(st);

/* ---------- 못 자리 (문 앞면 좌표) ---------- */
var CX = .56, Y0 = .34, CY = .5, DIST = 6.2;
var LAB = ['1', '2', '3', '4', '5', '6', '7', '8', '9', 'del', '0', 'go'];
function atlas() {
  var S = 128, c = document.createElement('canvas'); c.width = 512; c.height = 512; var x = c.getContext('2d');
  x.fillStyle = '#000'; x.fillRect(0, 0, 512, 512); x.fillStyle = x.strokeStyle = '#fff'; x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  LAB.forEach(function (l, i) {
    var cx = (i % 3) * S + S / 2, cy = Math.floor(i / 3) * S + S / 2;
    if (l === 'go') { for (var k = 0; k < 4; k++) { x.save(); x.translate(cx, cy); x.rotate(k * Math.PI / 2); x.beginPath(); x.moveTo(0, 0); x.lineTo(-17, -36); x.quadraticCurveTo(0, -31, 17, -36); x.closePath(); x.fill(); x.restore(); } return; }
    if (l === 'del') { x.lineWidth = 6; x.lineCap = 'round'; x.lineJoin = 'round'; x.beginPath(); x.moveTo(cx + 28, cy); x.lineTo(cx - 26, cy); x.moveTo(cx - 8, cy - 18); x.lineTo(cx - 27, cy); x.lineTo(cx - 8, cy + 18); x.stroke(); return; }
    x.font = '600 82px "Cormorant Garamond","EB Garamond",Georgia,"Times New Roman",serif';
    var m = x.measureText(l), a = m.actualBoundingBoxAscent || 54, d = m.actualBoundingBoxDescent || 0; x.fillText(l, cx, cy + (a - d) / 2);
  });
  return c;
}

var FS = [
'precision highp float;uniform vec2 uR;uniform float uT,uH,uO,uShake,uN,uOn,uBad;uniform vec4 uK;uniform vec2 uEye;uniform sampler2D uTex;',
'float h1(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}',
'float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}',
'float fb(vec2 p){return ns(p)*.5+ns(p*2.03+7.)*.27+ns(p*4.1+3.)*.15+ns(p*8.3)*.08;}',
'float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}',
'float b2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}',
/* 뾰족 아치: 안쪽이 음수 */
'const float SP=.62,BT=-2.62;',
'float arch(vec2 p,float w){float x=abs(p.x);float d=x-w;if(p.y>SP){float r=2.*1.02;d=length(vec2(x+1.02,p.y-SP))-(r+w-1.02);}return d;}',
'float slit(vec2 p){p-=vec2(0.,1.42);return min(b2(p,vec2(.05,.5)),b2(p-vec2(0.,.13),vec2(.24,.05)));}',
'vec2 cell(vec2 p){return vec2(clamp(floor(p.x/.56+.5),-1.,1.),clamp(floor((.34-p.y)/.5+.5),0.,3.));}',
'float pr(vec2 c){float k=c.y*3.+c.x+1.;return uK.y*step(abs(k-uK.x),.5)+uK.w*step(abs(k-uK.z),.5);}',
/* 문짝 자리로: 왼쪽 돌쩌귀에서 안쪽으로 열려요 */
'vec3 toD(vec3 p){float a=uO;vec2 q=p.xz-vec2(-1.02,-.06);float c=cos(a),s=sin(a);q=vec2(c*q.x-s*q.y,s*q.x+c*q.y);return vec3(q.x-1.02,p.y,q.y+.06);}',
'float gM;',
'float strap(vec3 q,float y,float e){vec2 a=vec2(abs(q.x),q.y-y);float w=.085+.012*cos(a.x*9.);return bx(vec3(q.x,a.y,q.z-.0),vec3(e,w,.035),.012);}',
'float door(vec3 p){vec3 q=toD(p);gM=1.;if(q.z>.2)return q.z-.13;',
' float a=arch(q.xy,1.0);float px=(q.x+1.)/.2857;float g=abs(fract(px)-.5);float gro=smoothstep(.44,.5,g)*.028;float bow=.012*(h1(vec2(floor(px),3.))-.5);',
' float d=max(max(a,abs(q.z+.09)-.09+gro+bow),BT-q.y);d=max(d,-slit(q.xy));',
/* 십자 창 쇠테 */
' float sl=slit(q.xy);float fr=max(abs(sl-.03)-.026,abs(q.z-.01)-.03);if(fr<d){d=fr;gM=2.;}',
' float s=min(strap(q,.79,.97),strap(q,-1.66,.97));',
/* 띠 위 작은 못 */
' vec2 e=vec2(abs(abs(q.x)-.86),min(abs(q.y-.79),abs(q.y+1.66)));s=min(s,length(vec3(e,(q.z-.03)*1.3))-.034);',
/* 누른 수만큼 불이 들어오는 구멍 */
' if(uN>.5){float sp=min(.2,1.4/uN);float i=clamp(floor(q.x/sp+uN*.5),0.,uN-1.);float hx=q.x-(i+.5-uN*.5)*sp;s=max(s,-(length(vec2(hx,q.y-.79))-min(.042,sp*.3)));}',
' if(s<d){d=s;gM=2.;}',
/* 숫자 못 */
' vec2 c=cell(q.xy);vec2 k=q.xy-vec2(c.x*.56,.34-c.y*.5);float z=q.z+pr(c)*.05;',
' float pl=max(length(k)-.212,abs(q.z)-.022)-.006;',
' float dm=max(length(vec3(k,z+.26))-.37,length(k)-.178);dm=max(dm,-z-.1);dm-=.008;',
' float kk=min(pl,dm);if(kk<d){d=kk;gM=dm<pl?3.:2.;}',
' return d;}',
'float map(vec3 p){float d=door(p);',
/* 돌 문틀: 안으로 들어갈수록 좁아지는 세 겹 */
' float a=arch(p.xy,1.02);float w=max(-a,p.z-.10);w=min(w,max(-(a-.12),p.z-.26));w=min(w,max(-(a-.26),p.z-.44));w=max(w,-.35-p.z);',
' float ro=length(vec2(a-.12,p.z-.20))-.055;w=min(w,ro);ro=length(vec2(a-.26,p.z-.37))-.065;w=min(w,ro);',
' w=min(w,p.y-BT);if(w<d){d=w;gM=0.;}return d;}',
'vec3 nor(vec3 p){vec2 e=vec2(.0018,0.);return normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));}',
'float wood(vec2 q){float id=floor((q.x+1.)/.2857);vec2 g=vec2(q.x*26.+id*9.,q.y*1.3+id*5.);float w=fb(g+vec2(ns(q*vec2(3.,1.2)+id)*5.,0.));return w;}',
'float blk(vec2 p){float r=floor(p.y/.42);float ox=mod(r,2.)*.4;vec2 f=vec2(fract((p.x+ox)/.8),fract(p.y/.42));vec2 m=min(f,1.-f)*vec2(.8,.42);return smoothstep(.0,.022,min(m.x,m.y));}',
'float bump(vec3 p,float m){if(m<.5){return (blk(p.xy)*.6+fb(p.xy*7.+p.z*5.)*.55+ns(p.xy*38.)*.12)*.03;}vec3 q=toD(p);if(m<1.5)return wood(q.xy)*.022;',
' float b=(ns(q.xy*17.)*.7+ns(q.xy*41.)*.3)*.011;if(m>2.5){vec2 c=cell(q.xy);vec2 k=q.xy-vec2(c.x*.56,.34-c.y*.5);vec2 uv=(vec2(c.x+1.5,c.y+.5)+vec2(k.x,-k.y)/.36)/4.;b=b*.6-texture2D(uTex,uv).r*.02;}return b;}',
'void main(){vec2 uv=(gl_FragCoord.xy*2.-uR)/uR.y*uH;uv.x+=uShake;',
' vec3 ro=vec3(uEye,6.2);vec3 rd=normalize(vec3(uv,0.)-ro);',
' float t=(ro.z-.55)/-rd.z;float m=-1.;vec3 p=ro;for(int i=0;i<56;i++){p=ro+rd*t;float d=map(p);if(d<.0012){m=gM;break;}t+=d*.85;if(p.z<-2.6)break;}if(m<-.5&&p.z>-.4&&map(p)<.03)m=gM;',
' float fl=.9+.1*sin(uT*7.3)*sin(uT*3.1+1.)+.05*sin(uT*17.);float op=smoothstep(0.,.9,uO);',
/* 문 너머: 따뜻한 빛 */
' vec3 gold=vec3(1.,.62,.27);vec3 beyond=mix(gold*1.35*fl,vec3(1.5,1.25,.95),op);beyond*=.75+.35*smoothstep(2.4,-1.,abs(p.y-.8));vec3 col=beyond;',
' if(m>-.5){vec3 n=nor(p);map(p);float mm=m;',
'  vec2 e=vec2(.004,0.);float b0=bump(p,mm);vec3 gb=vec3(bump(p+e.xyy,mm)-b0,bump(p+e.yxy,mm)-b0,0.)/e.x;n=normalize(n-(gb-n*dot(gb,n))*(mm>2.5?.9:1.));',
'  vec3 al;float sp=0.,gl=12.;vec3 q=toD(p);',
'  if(mm<.5){float s=fb(p.xy*4.);al=mix(vec3(.17,.165,.17),vec3(.33,.32,.31),s)*(.55+.45*blk(p.xy));al*=.8+.4*h1(vec2(floor(p.y/.42),floor((p.x+mod(floor(p.y/.42),2.)*.4)/.8)));sp=.12;}',
'  else if(mm<1.5){float w=wood(q.xy);float id=floor((q.x+1.)/.2857);al=mix(vec3(.050,.026,.016),vec3(.235,.125,.068),smoothstep(.2,.8,w))*(.75+.5*h1(vec2(id,1.)));al*=mix(.45,1.,smoothstep(BT,BT+1.3,q.y));sp=.18;gl=18.;}',
'  else{float r=fb(q.xy*9.);al=mix(vec3(.085,.082,.085),vec3(.13,.085,.06),smoothstep(.5,.75,r));sp=.9;gl=26.;}',
'  float ink=0.;float go=0.;if(mm>2.5){vec2 c=cell(q.xy);vec2 k=q.xy-vec2(c.x*.56,.34-c.y*.5);vec2 tu=(vec2(c.x+1.5,c.y+.5)+vec2(k.x,-k.y)/.36)/4.;ink=texture2D(uTex,tu).r;go=step(2.5,c.y)*step(.5,c.x);al=mix(al,vec3(.30,.018,.02),go*.9);al=mix(al,vec3(.86,.78,.62),ink);sp*=1.-.7*ink;}',
/* 달빛(왼쪽 위) + 짧은 그림자 */
'  vec3 L=normalize(vec3(-.55,.75,.75));float sh=1.;float s=.02;for(int i=0;i<10;i++){float d=map(p+n*.01+L*s);sh=min(sh,9.*d/s);s+=clamp(d,.02,.12);if(sh<.02||s>1.2)break;}sh=clamp(sh,0.,1.);',
'  float ao=clamp(.35+map(p+n*.05)*5.+map(p+n*.14)*3.,0.,1.);',
'  vec3 V=-rd,H=normalize(L+V);float df=max(dot(n,L),0.);vec3 lc=vec3(.80,.86,1.)*1.75;',
'  col=al*(lc*df*sh+vec3(.20,.20,.25)*ao+vec3(.28,.15,.09)*ao*max(dot(n,normalize(vec3(.7,-.5,.8))),0.));col+=sp*lc*.5*pow(max(dot(n,H),0.),gl)*sh;',
/* 십자 창에서 새는 빛 */
'  if(mm<.5)col*=mix(.16,1.,exp(-max(abs(p.x)-1.15,0.)*.95));',
'  float sd=slit(q.xy);if(mm<2.5&&mm>.5)col+=al*gold*fl*2.6*exp(-max(sd,0.)*7.);if(mm<2.5)col+=gold*fl*.045*exp(-max(sd,0.)*5.);if(sd<.012&&mm<1.5&&mm>.5)col=mix(gold*.95*fl,beyond,.45);',
/* 누른 못 둘레 불씨 */
'  vec2 c=cell(q.xy);float P=pr(c);vec2 k=q.xy-vec2(c.x*.56,.34-c.y*.5);if(mm>.5)col+=P*vec3(1.,.28,.07)*exp(-abs(length(k)-.2)*22.)*.9;col+=ink*P*vec3(.9,.35,.1);',
/* 켜진 구멍 */
'  if(uN>.5&&mm>.5){float spc=min(.2,1.4/uN),r=min(.042,spc*.3);float i=clamp(floor(q.x/spc+uN*.5),0.,uN-1.);float hd=length(vec2(q.x-(i+.5-uN*.5)*spc,q.y-.79));float on=max(step(i+.5,uOn),uBad);if(hd<r+.004)col=mix(vec3(.012),mix(vec3(1.5,.42,.10),vec3(.9,.03,.02),uBad)*fl*(1.25-hd/r*.7),on);else col+=on*vec3(.8,.2,.05)*exp(-(hd-r)*26.)*.35;}',
/* 열릴 때 문틀에 쏟아지는 빛 */
'  col+=al*gold*op*2.2*max(0.,1.-abs(p.x)*.35)*(mm<.5?1.:.6);',
' }',
' float gx=length((uv-vec2(0.,1.45))*vec2(1.,.75));col+=gold*fl*.05*exp(-gx*2.2);col+=vec3(1.,.8,.52)*op*op*.8*exp(-length(uv*vec2(.8,.35)));',
' vec2 v=gl_FragCoord.xy/uR-.5;col*=mix(1.-dot(v,v)*1.35,1.,op);col=col/(1.+col*.32);col=pow(max(col,0.),vec3(.86));',
' col=mix(col,vec3(1.,.95,.86),smoothstep(.75,1.25,uO));gl_FragColor=vec4(col+(h1(gl_FragCoord.xy+fract(uT))-.5)*.022,1.);}'
].join('\n');
var U = {}, prog;
try {
  var sh = function (t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(x); return x; };
  prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}')); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog); if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw gl.getProgramInfoLog(prog);
} catch (e) { console.warn('door', e); return flat(); }
gl.useProgram(prog);
var bf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, bf); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
var la = gl.getAttribLocation(prog, 'a'); gl.enableVertexAttribArray(la); gl.vertexAttribPointer(la, 2, gl.FLOAT, false, 0, 0);
['uR', 'uT', 'uH', 'uO', 'uShake', 'uN', 'uOn', 'uBad', 'uEye', 'uTex'].forEach(function (n) { U[n] = gl.getUniformLocation(prog, n); }); U.uK = gl.getUniformLocation(prog, 'uK');
var tex = gl.createTexture();
function up() { gl.bindTexture(gl.TEXTURE_2D, tex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, atlas()); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); }
up(); try { document.fonts.load('600 82px "Cormorant Garamond"', '0123456789').then(up); } catch (e) {}
box.insertBefore(cv, box.firstChild); box.classList.add('d3');

/* ---------- 단추 자리 맞추기 ---------- */
var keys = [].slice.call(box.querySelectorAll('.bl-k')), P = new Float32Array(12), want = new Float32Array(12), H = 2.65, q = window.RQ_DOOR_Q || Math.min(1.25, window.devicePixelRatio || 1), W = 0, Hh = 0;
function idx(b) { return b.dataset.x === 'del' ? 9 : b.dataset.x === 'go' ? 11 : b.dataset.d === '0' ? 10 : +b.dataset.d - 1; }
function lay() {
  W = box.clientWidth; Hh = box.clientHeight; if (!W || !Hh) return;
  H = Math.max(2.62, 1.2 * Hh / W); var s = Hh / 2 / H, r = Math.max(44, s * .5);
  keys.forEach(function (b) { var i = idx(b); b.style.left = W / 2 + (i % 3 - 1) * CX * s + 'px'; b.style.top = Hh / 2 - (Y0 - Math.floor(i / 3) * CY) * s + 'px'; b.style.width = b.style.height = r + 'px'; b.setAttribute('aria-label', i === 9 ? '지우기' : i === 11 ? '들어가기' : b.dataset.d); });
  ['.bl-h', '.bl-e'].forEach(function (c) { var e = box.querySelector(c); if (e) e.style.top = Hh / 2 + 1.98 * s + 'px'; });
  size();
}
function size() { cv.width = Math.round(W * q); cv.height = Math.round(Hh * q); gl.viewport(0, 0, cv.width, cv.height); }
lay(); window.addEventListener('resize', lay);
function hit(i) { want[i] = 1; setTimeout(function () { want[i] = 0; }, 170); }
box.addEventListener('pointerdown', function (e) { var b = e.target.closest('.bl-k'); if (b) hit(idx(b)); });
document.addEventListener('keydown', function (e) { if (/^[0-9]$/.test(e.key)) hit(e.key === '0' ? 10 : +e.key - 1); else if (e.key === 'Backspace') hit(9); else if (e.key === 'Enter') hit(11); });
/* 손가락·마우스 쪽으로 눈이 조금 움직여요 */
var ex = 0, ey = 0, tx = 0, ty = 0;
box.addEventListener('pointermove', function (e) { tx = (e.clientX / W - .5) * 1.5; ty = (.5 - e.clientY / Hh) * 1; });

/* ---------- 그리기 ---------- */
var t0 = performance.now(), last = 0, badT = -9, winT = -1, wasBad = false, slow = 0, cnt = 0, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
function frame(now) {
  if (!document.body.contains(cv)) return; requestAnimationFrame(frame);
  if (now - last < 30 || document.hidden) return; var gap = now - last; last = now; var t = (now - t0) / 1000;
  /* 느린 기기는 해상도를 낮춰요 */
  if (cnt++ > 4 && gap < 1000) { slow = gap > 60 ? slow + 1 : Math.max(0, slow - 1); if (slow > 6 && q > (window.RQ_DOOR_Q || .55)) { q *= .78; slow = 0; size(); } }
  var bad = box.classList.contains('bl-bad'); if (bad && !wasBad) badT = t; wasBad = bad;
  if (winT < 0 && box.classList.contains('bl-win')) winT = t;
  var bt = t - badT, rat = bt < .6 ? Math.exp(-bt * 6) * Math.sin(bt * 60) : 0, o = 0;
  if (winT >= 0) { var w = Math.min(1, (t - winT) / 1.55); o = 1.3 * w * w * (3 - 2 * w); } else if (bt < .6) o = Math.abs(rat) * .03;
  for (var i = 0; i < 12; i++) P[i] += (want[i] - P[i]) * (want[i] ? .6 : .22);
  var sway = calm ? 0 : 1; ex += (tx + sway * Math.sin(t * .35) * .55 - ex) * .06; ey += (ty + sway * Math.sin(t * .27 + 1) * .25 - ey) * .06;
  var mk = box.querySelectorAll('.bl-mk span');
  gl.uniform2f(U.uR, cv.width, cv.height); gl.uniform1f(U.uT, t % 1000); gl.uniform1f(U.uH, H); gl.uniform1f(U.uO, o); gl.uniform1f(U.uShake, calm ? 0 : rat * .025);
  gl.uniform1f(U.uN, mk.length); gl.uniform1f(U.uOn, box.querySelectorAll('.bl-mk span.on').length); gl.uniform1f(U.uBad, bt < .65 ? 1 : 0); gl.uniform2f(U.uEye, ex, ey); gl.uniform1i(U.uTex, 0); var A = 0, B = 1; for (i = 1; i < 12; i++) if (P[i] > P[A]) A = i; B = A ? 0 : 1; for (i = 0; i < 12; i++) if (i !== A && P[i] > P[B]) B = i;
  gl.uniform4f(U.uK, A, P[A], B, P[B]);
  gl.drawArrays(gl.TRIANGLES, 0, 3);
}
cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); console.warn('door lost'); flat(); });
requestAnimationFrame(frame);
})();
