/* ✠ 글 안의 3D 삐삐 — <div class="rq-html rq-pgr"><p>22:14|486|사랑해</p>…</div> 를 손으로 돌리는 삐삐로 그려요.
   - 라이브러리 없이 WebGL 로 직접 그림(검은 무광 플라스틱·유리 액정). 검은 화면(html.night)이면 테두리 빛이 조금 밝아짐. 멈추면 한 번 더 곱게 그림
   - 옆으로 끌면 돌아가고(위아래로 밀면 글이 스크롤), 톡 누르면 다음 숫자. 움직일 때만 그려서 배터리 안 먹음
   - 글쓰기 창: rq-edx.js 의 [삐삐] 단추 → RQ_PAGER.edit() */
(function () {
if (window.RQ_PAGER) return;
var D = document, H = D.documentElement;
var CSS = '.article-content .rq-pgr{display:block;margin:26px auto;padding:0;border:0;background:none;text-align:center;overflow:visible}.rq-pgr>.pgl{display:none}.pgv{position:relative;width:min(320px,100%);margin:0 auto;outline-offset:2px}.pgv canvas{display:block;width:100%;aspect-ratio:290/208;cursor:grab;touch-action:pan-y;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;outline:0}.pgv.p12 canvas{aspect-ratio:290/286}.pgv canvas:active{cursor:grabbing}.pgv canvas:focus-visible{outline:1.5px dashed var(--ink,#121212)}.article .pgv .cp.cp{margin:0!important;padding:0!important;text-align:center!important;text-indent:0!important;color:var(--ink,#121212);font:14px/1.6 "Nanum Myeongjo","Noto Serif KR",serif;opacity:.78;min-height:1.6em}.article .pgv .ct.ct{display:flex;align-items:center;justify-content:center;gap:4px;margin:2px 0 0!important;padding:0!important;color:var(--ink,#121212);font:14px/1 "Nanum Myeongjo",serif}.article .pgv .ct.ct span{min-width:52px;text-align:center;opacity:.65}.article .pgv .ct.ct button{all:unset;box-sizing:border-box;width:52px;height:44px;display:flex;align-items:center;justify-content:center;cursor:pointer;color:inherit;-webkit-tap-highlight-color:transparent;touch-action:manipulation}.article .pgv .ct.ct button:active{opacity:.45}.article .pgv .ct.ct button:focus-visible{outline:1.5px dashed currentColor;outline-offset:-4px}.article .pgv .ct.ct svg{display:block;width:11px;height:18px;fill:none;stroke:currentColor;stroke-width:1.8}';
function css() { if (D.getElementById('rq-pgr-css')) return; var s = D.createElement('style'); s.id = 'rq-pgr-css'; s.textContent = CSS; D.head.appendChild(s); }

/* ---------- 액정: 전자시계 숫자 (빨강=켜진 칸, 초록=꺼진 칸 자국) ---------- */
var SG = { '0': 'abcdef', '1': 'bc', '2': 'abged', '3': 'abgcd', '4': 'fgbc', '5': 'afgcd', '6': 'afgedc', '7': 'abc', '8': 'abcdefg', '9': 'abcdfg', '-': 'g', ' ': '' };
function lcd(m, who) {
  var c = D.createElement('canvas'), x = c.getContext('2d'), HH = who === 12 ? 1024 : 512; c.width = 1800; c.height = HH; x.fillStyle = '#000'; x.fillRect(0, 0, 1800, HH);
  if (who === 12) { x.fillStyle = '#fff'; x.font = '900 150px "Noto Serif KR","Nanum Myeongjo",Georgia,serif'; x.fillText('12', 30, 690); x.font = '700 74px Helvetica,Arial,"Liberation Sans",sans-serif'; var lx = 34; 'ROSALIE'.split('').forEach(function (h) { x.fillText(h, lx, 800); lx += x.measureText(h).width + 14; }); }
  x.globalCompositeOperation = 'lighter';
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
/* 12 로잘리 삐삐: 검은 몸통 + 은색 앞판 + 연두 액정 + 십자가 열쇠고리 (영상 '둘의 삐삐' 와 같은 모양. 원본 idea/pager/two/rosalie.glsl) */
var FS2 = `precision highp float;
uniform vec2 R;uniform mat3 M;uniform float N,A,G,S,F;
#define K 1.
uniform vec2 O;uniform vec3 C[9];uniform mat3 Q;uniform sampler2D T;
float r2(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float ex(float d,float z,float h,float r){vec2 w=vec2(d,abs(z)-h)+r;return min(max(w.x,w.y),0.)+length(max(w,0.))-r;}
float smx(float a,float b,float k){float h=max(k-abs(a-b),0.)/k;return max(a,b)+h*h*k*.25;}
const float Z=.35;

#define LC (K<.5?vec2(.02,.33):vec2(-.25,.33))
const vec2 LS=vec2(1.16,.43),DS=vec2(.95,.27);
float body(vec2 p){return r2(p,vec2(1.5,1.),K<.5?.27:.24);}
float plate(vec2 p){float o=r2(p-vec2(0.,.20),vec2(1.38,.69),.17);return max(o,-(length(p-vec2(1.55,-.95))-.62));}
float lens(vec2 p){if(K>.5)return r2(p-LC,vec2(1.01,.335),.06);vec2 q=p-LC;q.y+=q.x*q.x*.035;return r2(q,LS,.2);}
float btn(vec2 p){if(K>.5){vec2 g=p-vec2(-.92,-.275);g.x-=.67*clamp(floor(g.x/.67+.5),0.,2.);return min(r2(g,vec2(.318,.105),.035),r2(vec2(p.x-1.07,abs(p.y-.33)-.172),vec2(.185,.155),.045));}
 vec2 q=p-vec2(.02,-.335);q.y+=q.x*q.x*.035;float x=q.x-.68*clamp(floor(q.x/.68+.5),-1.,1.);return r2(vec2(x,q.y),vec2(.322,.092),.045);}
float led(vec2 p){return r2(p-vec2(.98,-.74),vec2(.17,.036),.036);}
float leaf(vec2 p){return 1.;vec2 q=p-vec2(.22,-.7);float k=mix(.115,.045,smoothstep(-.8,.8,q.x));return r2(q,vec2(.82,k),k);}
float crs(vec2 p){vec2 g=p-vec2(-.68,-.52);return min(r2(g,vec2(.026,.17),.01),r2(g-vec2(0.,.05),vec2(.105,.026),.01));}
float bx(vec3 p,vec3 b,float r){vec3 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.)-r;}
float ros(vec3 p){vec3 mc=(C[0]+C[7])*.5;float bd=length(p-mc)-1.15;if(bd>.25)return bd;
 vec3 t=p-C[0];float d=length(vec2(length(t.xy)-.115,t.z))-.017;
 for(int i=1;i<7;i++)d=min(d,length(p-C[i])-.040);
 for(int i=1;i<6;i++){vec3 a=p-C[i],c=C[i+1]-C[i];d=min(d,length(a-c*clamp(dot(a,c)/dot(c,c),0.,1.))-.011);}
 vec3 q=Q*(p-C[7]);
 vec3 u=q-vec3(0.,.37,0.);d=min(d,length(vec2(length(u.xy)-.05,u.z))-.013);
 float th=.036;
 float w1=.036+.034*smoothstep(.10,.33,abs(q.y+.0));float w2=.036+.034*smoothstep(.05,.21,abs(q.x));
 vec2 h=q.xy-vec2(0.,.08);
 float up=max(abs(q.x)-w1,abs(q.y)-.32),ar=max(abs(h.y)-w2,abs(h.x)-.215);float c2=min(up,ar);
 float z=abs(q.z)-th+max(0.,c2+.03)*.75;
 d=min(d,max(c2,z)*.8);d=min(d,(length(vec3(h,q.z*1.0))-.062));return d;}
float slot(vec2 p){if(K>.5)return 1.;vec2 g=p-vec2(-1.08,-.66);g.x-=g.y*.3+g.y*g.y*1.2;g.x-=.115*clamp(floor(g.x/.115+.5),-1.,1.);return r2(g,vec2(.02,.13),.02);}
float map(vec3 p){
 float o=body(p.xy);
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8)));
 float d=ex(o,p.z,Z+(p.z>0.?dome:0.),.17);
 if(p.z>.1){float f=p.z-Z-dome;
  if(K>.5)d=min(d,ex(plate(p.xy),f,.028,.022));float l=lens(p.xy);d=smx(d,-ex(l,f,.03,.015),.03);d=min(d,ex(l+.022,f+.03,.022,.012));
  float b=btn(p.xy);d=max(d,-ex(b-.02,f,.05,.01));d=min(d,ex(b,f+.03,.058,.028));
  d=smx(d,-ex(leaf(p.xy),f,.022,.02),.035);
  d=max(d,-ex(slot(p.xy),f,K>.5?.03:.07,.012));}
 d=max(d,-ex(abs(p.z+.06)-.011,o,.022,.006));
 if(p.z<-.1){
  float k=r2(p.xy-vec2(.95,-.1),vec2(.3,.62),.06);d=max(d,-ex(abs(k)-.01,p.z+Z,.02,.005));
  float c=ex(r2(p.xy-vec2(-.25,.02),vec2(.5,.74),.12),p.z+.5+.05*smoothstep(-.7,.7,p.y),.035,.03);c=min(c,ex(r2(p.xy-vec2(-.25,.56),vec2(.36,.12),.05),p.z+.4,.12,.02));d=min(d,c);}
 if(F>.5){vec2 g=vec2(p.x-1.13,p.y+1.0);d=min(d,length(vec2(length(g)-.05,p.z))-.026);d=min(d,ros(p));}return d;}
float hs(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(hs(i),hs(i+vec3(1,0,0)),f.x),mix(hs(i+vec3(0,1,0)),hs(i+vec3(1,1,0)),f.x),f.y),mix(mix(hs(i+vec3(0,0,1)),hs(i+vec3(1,0,1)),f.x),mix(hs(i+vec3(0,1,1)),hs(i+vec3(1,1,1)),f.x),f.y),f.z);}
float gr(vec3 p){return ns(p*118.)*.6+ns(p*215.+9.)*.4;}
float seg_(vec2 p,vec2 a,vec2 b){vec2 q=p-a,c=b-a;float h=clamp(dot(q,c)/dot(c,c),0.,1.);return length(q-c*h)-.0045*(1.-abs(h-.5)*1.7);}
float scr(vec2 p){float d=9.;for(int i=0;i<7;i++){float k=float(i);vec2 a=vec2(hs(vec3(k,1.3,2.7))*2.8-1.4,hs(vec3(k,7.1,4.2))*1.9-.95);float t=hs(vec3(k,3.3,9.1))*1.6-.35;float l=.08+.42*pow(hs(vec3(k,5.7,.4)),2.);d=min(d,seg_(p,a,a+l*vec2(cos(t),sin(t))));}return smoothstep(.003,-.003,d);}
/* 사진관 조명: 위쪽 큰 창 + 오른쪽 긴 창 + 바닥 반사 (보는 쪽에 고정) */
float env(vec3 r,float b){vec3 v=r*M;float e=.05+.10*smoothstep(-1.,1.,v.y);
 vec2 q=v.xy/max(.25,v.z+1.);
 e+=2.6*smoothstep(.10+b,-.02-b,r2(q-vec2(-.34,.62),vec2(.40,.17),.05))*(1.-.55*b);
 e+=1.3*smoothstep(.06+b,-.02-b,r2(q-vec2(.86,.0),vec2(.07,.5),.05))*(1.-.4*b);
 e+=.5*smoothstep(.1+b,-.05-b,r2(q-vec2(-.2,-.95),vec2(.7,.1),.05));return e;}
vec4 shade(vec2 fc){vec2 q=(fc-.5*R-O)/S;vec3 ro=M*vec3(0.,0.,12.),rd=normalize(M*vec3(q,-1.));
 float t=9.8,md=9.,h=0.;vec3 p;for(int i=0;i<100;i++){p=ro+rd*t;float d=map(p);md=min(md,d/t);if(d<.0008){h=1.;break;}t+=d*.88;if(t>14.2)break;}
 if(h<.5)return vec4(0.);
 vec2 e=vec2(.0016,0.);vec3 n=normalize(vec3(map(p+e.xyy)-map(p-e.xyy),map(p+e.yxy)-map(p-e.yxy),map(p+e.yyx)-map(p-e.yyx)));
 float dome=.035*(1.-dot(p.xy*vec2(.55,.8),p.xy*vec2(.55,.8))),f=p.z-Z-dome;
 bool fr=p.z>.2&&n.z>.3;bool gl=fr&&lens(p.xy)<-.018&&f>-.06;bool bt=p.z>.2&&btn(p.xy)<.002&&f>-.045;bool in_=p.z>.2&&slot(p.xy)<.0;
 vec3 L=normalize(M*vec3(-.42,.72,.62)),L2=normalize(M*vec3(.95,.05,.35));
 float ao=clamp(map(p+n*.05)/.05,0.,1.)*.55+clamp(map(p+n*.16)/.16,0.,1.)*.45;
 vec3 c;bool rs=F>.5&&(ros(p)<.004);if(rs){gl=false;bt=false;in_=false;}
 if(gl){
  /* 유리 아래 한 단 깊은 액정 */
  vec3 gd=refract(rd,vec3(0.,0.,1.),.68);vec2 u=p.xy+gd.xy/max(.3,-gd.z)*.05-LC-vec2(0.,-.015);
  float ed=r2(u,DS,.03);c=vec3(.006);
  if(ed<0.){vec2 v=u/DS*.5+.5;v.y=1.-v.y;vec3 g=texture2D(T,v*vec2(1.,.5)).rgb;float s=texture2D(T,(v-vec2(.007,.022))*vec2(1.,.5)).r;
   float bs=.40+.10*(1.-v.y)+.05*v.x;bs*=.62+.38*smoothstep(0.,-.05,ed);bs*=mix(.82,1.,smoothstep(.0,.16,v.y));
   bs*=.985+.03*hs(vec3(floor(p.xy*130.),1.));
   bs*=1.-.16*s;bs*=1.-.045*g.g;vec3 bc=K<.5?vec3(bs):mix(vec3(.11,.125,.10)*bs*1.6,vec3(.44,.86,.12)*(bs*1.5+.12),G);c=mix(bc,K<.5?vec3(.004):mix(vec3(.004),vec3(.012,.03,.004),G),g.r*.985);c*=.55+.45*max(-rd.z,0.);}
  else c+=.05*smoothstep(.018,.0,abs(ed-.012))+G*vec3(.10,.22,.02)*exp(-ed*9.);
  float F=.045+.955*pow(1.-max(dot(n,-rd),0.),5.);if(ed<0.)F*=.42;vec3 gm=normalize(n+vec3(p.xy-LC,0.)*vec3(.10,.16,0.));vec3 gr_=reflect(rd,gm)*M;float sb=gr_.x+gr_.y*.55;c+=env(reflect(rd,gm),.02)*F*.8+(2.1*smoothstep(.05,.09,sb)*smoothstep(.40,.34,sb)+1.2*smoothstep(.45,.48,sb)*smoothstep(.56,.52,sb))*F*(.35+.65*smoothstep(-.4,.3,p.y-LC.y));
 }else{
  /* 오돌토돌한 무광 플라스틱 */
  float am=bt?.0025:.0085;am*=.55;bool pl=K>.5&&p.z>.2&&(plate(p.xy)<.004||bt);if(pl)am=.0006;if(rs)am=0.;vec2 k=vec2(.0023,0.);float g0=gr(p);vec3 gn=vec3(gr(p+k.xyy),gr(p+k.yxy),gr(p+k.yyx))-g0;
  vec3 m=normalize(n-gn/k.x*am);
  float al=bt?.021:.0135;al*=.7+.6*g0;if(pl)al=bt?.135:.105;if(rs)al=.045;float sc_=0.;if(K<.5&&!bt&&!rs){sc_=scr(p.xy)*step(.2,abs(n.z));float ew=smoothstep(.55,.8,gr(p*.12)+.15*g0)*smoothstep(.93,.75,abs(n.z))*smoothstep(.35,.6,abs(n.z));al+=.07*sc_;}
  float df=.16+1.05*max(dot(m,L),0.)+.35*max(dot(m,L2),0.);
  float nv=max(dot(m,-rd),0.);float F=.04+.55*pow(1.-nv,4.);
  c=vec3(al*df)+env(reflect(rd,m),.20)*F*.50+env(reflect(rd,n),.10)*F*.16;
  vec3 hv=normalize(L-rd);float hb=max(dot(m,hv),0.);c+=.10*pow(hb,18.)+.05*pow(hb,70.);if(pl){vec3 rn=reflect(rd,m);float pv=(rn*M).y;c=c*.75+vec3(.075+.20*smoothstep(-.7,.75,pv+(rn*M).x*.25)+env(rn,.24)*.085)*(bt?1.12:1.);}if(rs){vec3 er=reflect(rd,n);float ev=env(er,.04);c+=.42*ev*(.55+.45*smoothstep(-.6,.6,(er*M).y))+1.3*pow(hb,60.);}c+=G*vec3(.10,.22,.02)*exp(-max(lens(p.xy),0.)*14.)*step(.1,p.z)*.35;
  c*=mix(.16,1.,ao);if(in_)c*=.35;
  if(p.z>.2&&!rs&&n.z>.9){vec2 dv=(K<.5?(p.xy-vec2(-.70,-.86)):(p.xy-vec2(-1.30,-.83)))/vec2(.95*1.1,.27*1.1*2.)*.5;dv=vec2(dv.x,.5+.30-dv.y);
   if(dv.x>0.&&dv.x<1.&&dv.y>.52&&dv.y<.82)c=mix(c,vec3(.50)*(.4+.6*df),texture2D(T,dv).b*.95);
   if(K>.5){float ld=led(p.xy);c=mix(c,mix(vec3(.02,.03,.015),vec3(.45,1.0,.12),G),smoothstep(.006,-.006,ld));c+=G*vec3(.05,.12,.01)*exp(-max(ld,0.)*22.);
    vec2 a=p.xy-vec2(-.92,-.275);float i=9.;i=min(i,max(abs(a.y)*1.5-(a.x)-.045,a.x-.055));vec2 b_=a-vec2(.67,0.);i=min(i,max(abs(b_.y)*1.5+b_.x-.045,-b_.x-.055));i=min(i,length(a-vec2(1.34,0.))-.028);
    vec2 u_=p.xy-vec2(1.07,.502);i=min(i,max(abs(u_.x)*1.5+u_.y-.045,-u_.y-.05));vec2 w_=p.xy-vec2(1.07,.158);i=min(i,max(abs(w_.x)*1.5-w_.y-.045,w_.y-.05));
    c=mix(c,vec3(.012),smoothstep(.004,-.004,i)*.92);}}
  if(bt&&n.z>.9&&K<.5){vec2 a=p.xy-vec2(.02,-.335);a.y+=a.x*a.x*.035;
   float i1=max(abs(a.y)*1.5-(a.x+.68)-.035,(a.x+.68)-.045);
   float i2=max(abs(a.x)*.9+a.y-.032,-a.y-.026);
   vec2 z=abs(a-vec2(.68,0.))-vec2(.062,.011);float i3=max(z.x,z.y);
   c=mix(c,vec3(.42*(.4+.6*df)),smoothstep(.004,-.004,min(i1,min(i2,i3))));}
 }
 if(N>.5)c=c*1.12+.05*pow(1.-max(dot(n,-rd),0.),3.);
 c=1.-exp(-c*1.55);c=pow(c,vec3(1./2.2));
 return vec4(c,1.);}
void main(){vec4 s=shade(gl_FragCoord.xy);
 if(A>1.5){s=shade(gl_FragCoord.xy+vec2(-.125,-.375))+shade(gl_FragCoord.xy+vec2(.375,-.125))+shade(gl_FragCoord.xy+vec2(.125,.375))+shade(gl_FragCoord.xy+vec2(-.375,.125));s*=.25;}
 gl_FragColor=s;}`;
var G = null;
function gl() {
  if (G) return G; G = { ok: 0 };
  try {
    var c = D.createElement('canvas'), g = c.getContext('webgl', { alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false }); if (!g) return G;
    g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0);
    g.bindTexture(g.TEXTURE_2D, g.createTexture()); [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]].forEach(function (p) { g.texParameteri(g.TEXTURE_2D, p[0], p[1]); });
    G = { ok: 1, c: c, g: g, P: {}, tx: null }; c.addEventListener('webglcontextlost', function (e) { e.preventDefault(); G = null; });
  } catch (e) { G = { ok: 0, err: String(e) }; window.console && console.warn('rq-pager', e); }
  return G;
}
/* 삐삐 종류마다 그리는 프로그램 하나 (처음 쓸 때 만듦) */
function prog(X, who) {
  if (X.P[who]) return X.P[who]; var g = X.g, P = g.createProgram(), U = { P: P };
  [[g.VERTEX_SHADER, VS], [g.FRAGMENT_SHADER, who === 12 ? FS2 : FS]].forEach(function (s) { var o = g.createShader(s[0]); g.shaderSource(o, s[1]); g.compileShader(o); if (!g.getShaderParameter(o, g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(o)); g.attachShader(P, o); });
  g.bindAttribLocation(P, 0, 'a'); g.linkProgram(P); if (!g.getProgramParameter(P, g.LINK_STATUS)) throw Error(g.getProgramInfoLog(P));
  ['R', 'M', 'N', 'A', 'G', 'S', 'F', 'O', 'C', 'Q'].forEach(function (k) { U[k] = g.getUniformLocation(P, k); }); return X.P[who] = U;
}
/* 화면 → 삐삐 좌표 (Rz·Ry·Rx 의 거꾸로). r[k] = 화면의 k 축을 삐삐 좌표로 */
function mat(ry, rx, bz) {
  var a = -ry, b = -rx, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cz = Math.cos(bz), sz = Math.sin(bz), m = [[ca, 0, -sa], [sa * sb, cb, ca * sb], [sa * cb, -sb, ca * cb]];
  return [[cz * m[0][0] - sz * m[1][0], cz * m[0][1] - sz * m[1][1], cz * m[0][2] - sz * m[1][2]], [sz * m[0][0] + cz * m[1][0], sz * m[0][1] + cz * m[1][1], sz * m[0][2] + cz * m[1][2]], m[2]];
}
/* 십자가 열쇠고리: 사슬 8점을 화면 좌표에서 흔들어요 */
var CL = [.160, .098, .098, .098, .098, .098, .415], AN = [1.13, -1.15, 0];
function anchor(r) { return r.map(function (v) { return v[0] * AN[0] + v[1] * AN[1] + v[2] * AN[2]; }); }
function chain(r, yaw) {
  var a = anchor(r), P = [a], i; CL.forEach(function (l) { var q = P[P.length - 1]; P.push([q[0], q[1] - l, q[2]]); });
  return { P: P, O: P.map(function (p) { return p.slice(); }), y: yaw };
}
function swing(h, r, yaw, ms) {
  var n = Math.max(1, Math.min(14, Math.round(ms / 4))), dt = 1 / 250, a1 = anchor(r), a0 = h.P[0].slice(), mv = 0, s, i, k, j;
  for (s = 1; s <= n; s++) {
    var A = a1.map(function (v, q) { return a0[q] + (v - a0[q]) * s / n; });
    for (i = 1; i < 8; i++) { var p = h.P[i], o = h.O[i], v = [p[0] - o[0], p[1] - o[1], p[2] - o[2]]; h.O[i] = p; h.P[i] = [p[0] + v[0] * .965, p[1] + v[1] * .965 - 24 * dt * dt, p[2] + v[2] * .965]; }
    for (k = 0; k < 14; k++) { h.P[0] = A; for (i = 0; i < 7; i++) { var u = h.P[i], w = h.P[i + 1], d = [w[0] - u[0], w[1] - u[1], w[2] - u[2]], q = Math.hypot(d[0], d[1], d[2]) || 1e-6, e = (q - CL[i]) / q, m = i === 0 ? 0 : i < 6 ? .5 : .8; h.P[i] = [u[0] + d[0] * e * m, u[1] + d[1] * e * m, u[2] + d[2] * e * m]; h.P[i + 1] = [w[0] - d[0] * e * (1 - m), w[1] - d[1] * e * (1 - m), w[2] - d[2] * e * (1 - m)]; } }
  }
  for (j = 0; j < 3; j++) mv = Math.max(mv, Math.abs(h.P[7][j] - h.O[7][j]), Math.abs(h.P[3][j] - h.O[3][j]));
  h.y += (yaw - h.y) * (1 - Math.pow(.88, ms / 16.7)); return mv > .00035 || Math.abs(yaw - h.y) > .01;
}
function charm(g, U, h, r) {
  var C = [], Q = [], i, j; for (i = 0; i < 9; i++) { var p = h.P[Math.min(i, 7)]; for (j = 0; j < 3; j++) C.push(r[0][j] * p[0] + r[1][j] * p[1] + r[2][j] * p[2]); }
  var a = h.P[6], b = h.P[7], Y = [a[0] - b[0], a[1] - b[1], a[2] - b[2]], l = Math.hypot(Y[0], Y[1], Y[2]) || 1, X = [Math.cos(h.y), 0, -Math.sin(h.y)], d; Y = Y.map(function (v) { return v / l; }); d = X[0] * Y[0] + X[2] * Y[2]; X = X.map(function (v, k) { return v - Y[k] * d; }); l = Math.hypot(X[0], X[1], X[2]) || 1; X = X.map(function (v) { return v / l; });
  var Z = [X[1] * Y[2] - X[2] * Y[1], X[2] * Y[0] - X[0] * Y[2], X[0] * Y[1] - X[1] * Y[0]];
  for (j = 0; j < 3; j++) [X, Y, Z].forEach(function (v) { Q.push(v[0] * r[0][j] + v[1] * r[1][j] + v[2] * r[2][j]); });
  g.uniform3fv(U.C, new Float32Array(C)); g.uniformMatrix3fv(U.Q, false, new Float32Array(Q));
}
/* 한 장 그리기. o = {who, tx, r:mat(), night, fine, lit, h:사슬} · w = 폭(px). 돌려주는 것 = 그려진 canvas */
function ratio(who, bare) { return who === 12 && !bare ? 286 / 290 : 208 / 290; }
function paint(o, w) {
  var X = gl(); if (!X.ok) return null; var g = X.g, U, bare = o.who === 12 && !o.h, h = Math.round(w * ratio(o.who, bare)); try { U = prog(X, o.who); } catch (e) { window.console && console.warn('rq-pager', e); return null; }
  if (X.c.width !== w || X.c.height !== h) { X.c.width = w; X.c.height = h; } g.viewport(0, 0, w, h); g.useProgram(U.P);
  if (X.tx !== o.tx) { g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, g.RGBA, g.UNSIGNED_BYTE, o.tx); X.tx = o.tx; }
  g.uniformMatrix3fv(U.M, false, new Float32Array(o.r[0].concat(o.r[1], o.r[2]))); g.uniform1f(U.A, o.fine ? 2 : 1); g.uniform1f(U.N, o.night ? 1 : 0); g.uniform2f(U.R, w, h);
  if (o.who === 12) { g.uniform1f(U.S, w * 2.677); g.uniform2f(U.O, 0, bare ? 0 : w * .158); g.uniform1f(U.G, o.lit == null ? 1 : o.lit); g.uniform1f(U.F, bare ? 0 : 1); if (!bare) charm(g, U, o.h, o.r); }
  g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); g.drawArrays(g.TRIANGLES, 0, 3); return X.c;
}
function rgb(s, d) { var m = String(s).match(/[\d.]+/g); return m && m.length > 2 ? [m[0] / 255, m[1] / 255, m[2] / 255] : d; }

function make(box) {
  if (box.querySelector('.pgv')) return; css();
  var ms = parse(box), who = box.classList.contains('p12') ? 12 : 3; if (!ms.length) return;
  var hold = D.createElement('div'); hold.className = 'pgl'; while (box.firstChild) hold.appendChild(box.firstChild); box.appendChild(hold);
  var v = D.createElement('div'); v.className = 'pgv' + (who === 12 ? ' p12' : ''); v.innerHTML = '<canvas tabindex="0" role="button"></canvas><p class="cp" aria-live="polite"></p>' + (ms.length > 1 ? '<div class="ct"><button type="button" data-d="-1" aria-label="앞 숫자"><svg viewBox="0 0 11 18" aria-hidden="true"><path d="M9.500 1.500L2 9l7.500 7.500"/></svg></button><span></span><button type="button" data-d="1" aria-label="다음 숫자"><svg viewBox="0 0 11 18" aria-hidden="true"><path d="M1.500 1.500L9 9l-7.500 7.500"/></svg></button></div>' : ''); box.appendChild(v);
  var X = gl(), able = X.ok; if (able) try { prog(X, who); } catch (e) { able = 0; window.console && console.warn('rq-pager', e); } if (!able) { v.remove(); hold.style.display = 'block'; hold.innerHTML = ms.map(function (m) { return '<p>' + esc(m.n + (m.k ? ' — ' + m.k : '')) + '</p>'; }).join(''); return; }
  var cv = v.querySelector('canvas'), c2 = cv.getContext('2d'), i = 0, tx = lcd(ms[0], who), hang = null, ry = -.42, rx = .16, vy = 0, vx = 0, buzz = 0, raf = 0, last = 0, aim = null, seen = 0, mq = 1, slow = 0;
  function cap() { v.querySelector('.cp').textContent = ms[i].k; var t = v.querySelector('.ct span'); if (t) t.textContent = (i + 1) + ' / ' + ms.length; cv.setAttribute('aria-label', '삐삐: ' + ms[i].n + (ms[i].k ? ', ' + ms[i].k : '') + (ms.length > 1 ? '. 누르면 다음 숫자' : '')); }
  function draw(now, fine) {
    var dp = Math.min(window.devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * dp * (fine ? 1 : mq)), h = Math.round(w * ratio(who)); if (!w) return;
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    var r = mat(ry, rx, shake(now)), ink = rgb(getComputedStyle(v.querySelector('.cp')).color, [.07, .07, .07]); if (who === 12 && !hang) hang = chain(r, ry);
    var c = paint({ who: who, tx: tx, r: r, night: ink[0] > .5, fine: fine, h: hang, lit: 1 - .45 * buzz }, w); if (!c) return; c2.clearRect(0, 0, w, h); c2.drawImage(c, 0, 0);
  }
  function shake(now) { return buzz > 0 ? Math.sin(now * .09) * .010 * buzz : 0; }
  function tick(now) {
    raf = 0; if (last) { /* 느린 기기: 움직이는 동안만 덜 곱게 */ slow = now - last > 32 ? slow + 1 : Math.max(0, slow - 1); if (slow > 5 && mq > .65) { mq = mq > .85 ? .8 : .65; slow = 0; } } var dt = Math.min(40, now - (last || now)) / 16.7 || 1; last = now; var go = 0;
    if (drag) go = drag.mv; else {
      if (aim) { ry += (aim[0] - ry) * (1 - Math.pow(.92, dt)); rx += (aim[1] - rx) * (1 - Math.pow(.92, dt)); if (Math.abs(aim[0] - ry) + Math.abs(aim[1] - rx) < .004) { ry = aim[0]; rx = aim[1]; aim = null; } go = 1; }
      if (Math.abs(vy) + Math.abs(vx) > .0015) { ry += vy * dt; rx = tilt(rx + vx * dt); var f = Math.pow(.84, dt); vy *= f; vx *= f; go = 1; }
    }
    if (buzz > 0) { buzz = Math.max(0, buzz - .035 * dt); go = 1; }
    if (hang && swing(hang, mat(ry, rx, shake(now)), ry, dt * 16.7)) go = 1;
    draw(now, !go); if (go) kick(); else last = 0;
  }
  function kick() { if (!raf) raf = requestAnimationFrame(tick); }
  function tilt(a) { return Math.max(-.30, Math.min(.62, a)); }   /* 위아래는 조금만 */
  function next(d) { i = (i + (d || 1) + ms.length) % ms.length; tx = lcd(ms[i], who); cap(); buzz = calm ? 0 : 1; var k = Math.round(ry / 6.2832) * 6.2832; aim = [k + .2, .14]; vx = vy = 0; kick(); }
  var nav = v.querySelector('.ct'); if (nav) nav.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) { e.preventDefault(); e.stopPropagation(); next(+b.dataset.d); } });
  var drag = null, calm = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  cv.addEventListener('pointerdown', function (e) { if (e.button) return; drag = { id: e.pointerId, x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, t: e.timeStamp, mv: 0 }; aim = null; vx = vy = 0; try { cv.setPointerCapture(e.pointerId); } catch (x) {} });
  cv.addEventListener('pointermove', function (e) { if (!drag || e.pointerId !== drag.id) return; var dx = e.clientX - drag.x, dy = e.clientY - drag.y, dt = Math.max(8, e.timeStamp - drag.t); if (!drag.mv && Math.hypot(e.clientX - drag.x0, e.clientY - drag.y0) < 5) return; drag.mv = 1; drag.x = e.clientX; drag.y = e.clientY; drag.t = e.timeStamp; ry += dx * .0085; rx = tilt(rx + dy * .0065); vy = Math.max(-.09, Math.min(.09, vy * .4 + dx * .0085 / dt * 16.7 * .6)); vx = 0; kick(); });
  function up(e) { if (!drag || e.pointerId !== drag.id) return; var d = drag; drag = null; if (e.type === 'pointerup' && !d.mv) return next(); if (e.timeStamp - d.t > 90 || calm) vx = vy = 0; kick(); }
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  cv.addEventListener('keydown', function (e) { var k = e.key, s = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }[k]; if (s) { aim = [(aim || [ry])[0] + s[0], tilt((aim || [0, rx])[1] + s[1] * .4)]; e.preventDefault(); kick(); } else if (k === 'Enter' || k === ' ') { e.preventDefault(); next(); } });
  cv.addEventListener('dragstart', function (e) { e.preventDefault(); });
  if (window.ResizeObserver) new ResizeObserver(kick).observe(cv);
  new MutationObserver(kick).observe(H, { attributes: true, attributeFilter: ['class'] });
  D.addEventListener('visibilitychange', function () { if (!D.hidden) kick(); });
  /* 처음 화면에 들어올 때 반 바퀴쯤 돌며 앞을 봄 */
  if (!calm && window.IntersectionObserver) { ry = -.35; var io = new IntersectionObserver(function (es) { if (es[0].isIntersecting && !seen) { seen = 1; io.disconnect(); aim = [.34, .16]; kick(); } }, { threshold: .4 }); io.observe(cv); } else { ry = .34; rx = .16; }
  cap(); kick();
}
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
/* 한 줄 = 시간|숫자|뜻 (시간·뜻은 없어도 됨) */
function lines(t) { return String(t).split('\n').map(function (l) { var a = l.split('|').map(function (s) { return s.trim(); }); if (a.length === 1 || !/^\d{0,2}:?\d{0,2}$/.test(a[0]) || !/[:]|^$/.test(a[0])) a.unshift(''); return { t: a[0], n: (a[1] || '').replace(/[^0-9:*# -]/g, ''), k: a.slice(2).join('|') }; }).filter(function (m) { return m.n; }); }
function parse(b) { var h = b.querySelector('.pgl') || b, p = [].slice.call(h.querySelectorAll('p')); return lines(p.length ? p.map(function (x) { return x.textContent; }).join('\n') : h.textContent); }
function run(sc) { [].forEach.call((sc || D).querySelectorAll('.article .rq-pgr'), make); }

/* ---------- 글쓰기: 삐삐 넣기 · 고치기 창 ---------- */
var ECSS = '.rqa-ed .rq-pgr.rq-pgr{position:relative;margin:12px 0;padding:26px 10px 8px;border:1px dashed currentColor;border-radius:0;cursor:pointer;text-align:center}.rqa-ed .rq-pgr.rq-pgr::before{content:"삐삐 · 눌러서 고치기 · 옮기기";position:absolute;left:8px;top:4px;font:11px sans-serif;color:inherit;opacity:.6}.rqa-ed .rq-pgr.rq-pgr.p12::before{content:"로잘리 삐삐 · 눌러서 고치기 · 옮기기"}.rqa-ed .rq-pgr p{margin:0!important;font-size:14px!important;line-height:1.7!important}.rqpg{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:14px;box-sizing:border-box}.rqpg .bx{box-sizing:border-box;width:100%;max-width:420px;max-height:100%;overflow:auto;padding:16px 18px 18px;background:var(--pap,#f7f7f5);color:var(--ink,#111);font:14px/1.6 var(--kr,"Nanum Myeongjo",serif)}.rqpg b.h{display:block;font-size:18px;margin-bottom:2px}.rqpg .s{margin:0 0 10px;font-size:12.5px;opacity:.65}.rqpg .wh{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:0 0 12px}.rqpg .wh button{display:flex;flex-direction:column;justify-content:space-between;padding:6px 6px 8px;border:1px solid color-mix(in srgb,currentColor 28%,transparent)}.rqpg .wh button.on{border-color:currentColor;outline:1.5px solid currentColor;outline-offset:-1px}.rqpg .wh i{display:flex;align-items:center;justify-content:center;height:124px}.rqpg .wh canvas{display:block;max-width:100%;max-height:124px}.rqpg .wh .on span{font-weight:700}.rqpg .r{display:grid;grid-template-columns:62px 92px 1fr 30px;gap:8px;align-items:center;margin-bottom:8px}.rqpg input{box-sizing:border-box;width:100%;height:40px;margin:0;padding:0 2px;border:0;border-bottom:1px solid currentColor;border-radius:0;background:none;color:inherit;font:16px var(--kr,"Nanum Myeongjo",serif);outline:0}.rqpg input:focus{border-bottom-width:2px}.rqpg input::placeholder{color:inherit;opacity:.35}.rqpg button{all:unset;box-sizing:border-box;cursor:pointer;text-align:center;-webkit-tap-highlight-color:transparent}.rqpg button:focus-visible{outline:2px solid var(--ink,#111);outline-offset:-2px}.rqpg .x{height:40px;line-height:40px;opacity:.6}.rqpg .ad{display:block;width:100%;height:42px;line-height:40px;border:1px dashed currentColor}.rqpg .er{min-height:20px;margin:6px 0;font-size:12.5px}.rqpg .f{display:flex;gap:8px}.rqpg .f button{flex:1;height:46px;line-height:44px;border:1px solid currentColor}.rqpg .f .ok{flex:2;background:var(--ink,#111);color:var(--pap,#f7f7f5);font-weight:700}';
/* 티팟 글의 <ChatLogWidget … title="PAGER LOG" liveLog="you|22:14|486(사랑해)…"> 에서 숫자 줄만 뽑기 */
function fromLog(ed) {
  var w = ed.querySelector('chatlogwidget'), L = w ? w.getAttribute('livelog') || '' : ((ed.innerText || ed.textContent).match(/<ChatLogWidget[\s\S]*?liveLog=["“”]([\s\S]*?)["“”]\s*(?:room|\/>)/i) || [])[1] || '';
  return L.split(/\n|(?=(?:you|me|sys|date)\|)/).map(function (l) { var m = l.trim().match(/^(?:you|me)\|(\d{1,2}:\d{2})\|\s*([0-9][0-9 *#-]*)\s*(?:\(([^)]*)\))?/i); return m && { t: m[1], n: m[2].trim(), k: (m[3] || '').split('/').pop().trim() }; }).filter(Boolean);
}
/* 고르기 칸에 쓸 멈춘 그림 */
function still(who, m, w, night) { var r = mat(.3, .12, 0), c = paint({ who: who, tx: lcd(m, who), r: r, night: night, fine: 1, h: who === 12 ? chain(r, .3) : null }, w), t = D.createElement('canvas'); if (!c) return null; t.width = c.width; t.height = c.height; t.getContext('2d').drawImage(c, 0, 0); return t; }
function edit(o, ed, blk, put) {
  var who = blk ? (blk.classList.contains('p12') ? 12 : 3) : 3; if (!blk) try { if (localStorage.getItem('rq-pgr-who') === '12') who = 12; } catch (e) {}
  var ms = blk ? parse(blk) : fromLog(ed), got = !blk && ms.length; if (!ms.length) ms = [{ t: '', n: '', k: '' }];
  var w = D.createElement('div'); w.className = 'rqpg'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', '삐삐 넣기');
  w.innerHTML = '<div class="bx"><b class="h">삐삐</b><p class="s">' + (got ? '글에 있던 삐삐 기록에서 숫자를 가져왔어요. ' : '') + '글에서는 옆으로 돌려 볼 수 있고, 삐삐 밑 화살표로 숫자를 넘겨요.</p><div class="wh"><button type="button" data-w="3"><i></i><span>3 알테어</span></button><button type="button" data-w="12"><i></i><span>12 로잘리</span></button></div><div class="ls"></div><button type="button" class="ad">＋ 숫자 더하기</button>' + (blk ? '<button type="button" class="ad mv" style="margin-top:8px;border-style:solid">↕ 자리 옮기기</button>' : '') + '<p class="er" role="alert"></p><div class="f"><button type="button" class="no">취소</button>' + (blk ? '<button type="button" class="dl">빼기</button>' : '') + '<button type="button" class="ok">' + (blk ? '고치기' : '넣기') + '</button></div></div>';
  var ls = w.querySelector('.ls'), er = w.querySelector('.er');
  function row(m) { var d = D.createElement('div'); d.className = 'r'; d.innerHTML = '<input class="t" maxlength="5" placeholder="22:14" aria-label="시간" autocomplete="off"><input class="n" maxlength="15" inputmode="tel" placeholder="8282" aria-label="숫자" autocomplete="off"><input class="k" maxlength="60" placeholder="빨리빨리" aria-label="뜻" autocomplete="off"><button type="button" class="x" aria-label="이 줄 빼기">✕</button>'; d.querySelector('.t').value = m.t; d.querySelector('.n').value = m.n; d.querySelector('.k').value = m.k; ls.appendChild(d); return d; }
  ms.forEach(row);
  function mark() { [].forEach.call(w.querySelectorAll('[data-w]'), function (b) { var y = +b.dataset.w === who; b.classList.toggle('on', y); b.setAttribute('aria-pressed', y); }); }
  function thumbs() { var m = { t: ls.querySelector('.t').value.trim(), n: ls.querySelector('.n').value.replace(/[^0-9:*# -]/g, '') || '8282' }, nt = rgb(getComputedStyle(w.querySelector('.bx')).color, [0, 0, 0])[0] > .5; if (!/^\d{1,2}:\d{2}$/.test(m.t)) m.t = ''; [].forEach.call(w.querySelectorAll('[data-w]'), function (b) { var c = still(+b.dataset.w, m, 300, nt); if (c) b.firstChild.replaceChildren(c); }); }
  var tt = 0; w.addEventListener('input', function () { clearTimeout(tt); tt = setTimeout(function () { if (w.isConnected) thumbs(); }, 350); }); mark(); setTimeout(function () { if (w.isConnected) thumbs(); }, 30);
  function close() { w.remove(); }
  w.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) { if (e.target === w) close(); return; }
    if (b.dataset.w) { who = +b.dataset.w; mark(); return; }
    if (b.className === 'x') { b.parentNode.remove(); if (!ls.children.length) row({ t: '', n: '', k: '' }); }
    else if (b.className === 'ad') row({ t: '', n: '', k: '' }).querySelector('.n').focus();
    else if (b.className === 'no') close();
    else if (b.className === 'dl') { if (b.dataset.y) { close(); put(null); } else { b.dataset.y = 1; b.textContent = '정말 빼기'; } }
    else if (b.className === 'ok' || b.className === 'ad mv') {
      var bad = '', out = [].map.call(ls.children, function (d) { var g = function (c) { return d.querySelector(c).value.replace(/\|/g, ' ').trim(); }, t = g('.t').replace(/：/g, ':'), n = g('.n'), k = g('.k'); if (!t && !n && !k) return null; if (!/^[0-9:*# -]+$/.test(n)) bad = n ? '숫자 칸에는 숫자만 넣어 주세요: ' + n : '숫자 칸이 비었어요.'; if (t && !/^\d{1,2}:\d{2}$/.test(t)) bad = '시간은 22:14 처럼 적어 주세요.'; return { t: t, n: n, k: k }; }).filter(Boolean);
      if (!out.length) bad = '숫자를 하나는 넣어 주세요.'; if (bad) { er.textContent = bad; return; }
      close(); put(out.map(function (m) { return '<p>' + esc(m.t + '|' + m.n + '|' + m.k) + '</p>'; }).join(''), b.className === 'ad mv', who); try { localStorage.setItem('rq-pgr-who', who); } catch (e) {}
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
