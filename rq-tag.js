/* 군번줄 3D (WebGL 레이마칭, 라이브러리 없음) */
(function(){'use strict';
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=`precision highp float;uniform vec2 R;uniform vec2 Y,X,Z0;uniform float N,A,M,L;uniform vec4 C;uniform vec2 G;uniform sampler2D T;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float W,yw,xr,zr,c0,c1,cg;const vec2 HS=vec2(.60,1.02);const float RD=.44;const float HY=.80;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
/* 화면 → 인식표 좌표 (구멍을 축으로 매달림) */
float ofs(float y,float a,float b,float g){float t=clamp((y-.80)/L,0.,1.),u=t/g,v=(1.-t)/(1.-g),h=max(.16-abs(u-v),0.)/.16;return a*(1.-t)+b*(min(u,v)-h*h*.04);}
vec3 loc(vec3 p){p.y-=HY;p.xy=r2(zr)*p.xy;p.yz=r2(xr)*p.yz;p.xz=r2(yw)*p.xz;p.y+=HY;return p;}
float s2(vec2 p){vec2 q=abs(p)-HS+RD;return length(max(q,0.))+min(max(q.x,q.y),0.)-RD;}
float tag(vec3 p){float d=s2(p.xy),ho=length(p.xy-vec2(0.,HY))-.085;vec2 w=vec2(d+.02,abs(p.z)-.020);
 float pl=min(max(w.x,w.y),0.)+length(max(w,0.))-.006;float rim=length(vec2(d+.036,p.z))-.044;
 float e=min(pl,rim);float k=clamp(.5+.5*(pl-rim)/.03,0.,1.);e=mix(pl,rim,k)-.03*k*(1.-k);
 float hr=length(vec2(ho-.016,p.z))-.027;e=min(e,hr);return max(e,-max(ho,-1.));}
/* 구슬 줄: 두 가닥 */
float strand(vec3 p,vec3 a,vec3 b){vec3 u=b-a;float L=length(u);u/=L;float t=dot(p-a,u),s=.098;float c=clamp(t,0.,L);float i=clamp(floor(c/s)+.5,.5,floor(L/s)-.5)*s;vec3 q=p-a-u*i;return min(length(q)-.040,max(length(p-a-u*c)-.0125,0.)+.0);}
float chain(vec3 p){p.x-=ofs(p.y,c0,c1,cg);vec3 h=vec3(0.,HY+.02,0.);p-=h;float d=strand(p,vec3(-.012,.03,.085),vec3(-.40,9.,.10));d=min(d,strand(p,vec3(.012,.03,-.085),vec3(.40,9.,-.10)));
 return min(d,min(length(p-vec3(0.,-.03,.045))-.040,length(p-vec3(0.,-.03,-.045))-.040));}
vec2 map(vec3 p){float a=tag(loc(p-vec3(c0,0.,0.))),b=p.y>HY-.2?chain(p):9.;return a<b?vec2(a,0.):vec2(b,1.);}
float soft(float a,float b,float x){return smoothstep(a,b,x);}
float env(vec3 d,float r){float y=d.y,x=d.x;float e=.62+.34*soft(-1.,1.,y);
 e+=1.15*soft(.10-r,.34+r,y)*(1.-soft(.62-r,.95+r,y))*soft(-.95-r,-.45+r,x)*(1.-soft(.05-r,.45+r,x));
 e+=.9*soft(.50-r,.70+r,x)*(1.-soft(.86-r,1.+r,x))*soft(-.7,.1,y);
 e*=1.-.72*soft(-.02-r,.18+r,-y)*(1.-soft(.42-r,.72+r,-y));e*=1.-.30*soft(.6,.97,d.z)*(1.-r);return e;}
vec2 H(vec2 p,float s){vec2 q=vec2(s>0.?p.x:-p.x,p.y);vec2 u=vec2((clamp(q.x/HS.x*.5+.5,.002,.998)+(W>0.?1.:0.)+(s<0.?2.:0.))*.25,.5-q.y/HS.y*.5);return texture2D(T,u).rg;}
float hz(vec2 h){return h.x-h.y*.62;}
vec4 shade(vec2 f){float h0=M*384./366.;vec2 q=(f-.5*vec2(R.x,h0))/h0*2.;float asp=M/h0;float wy=.18+q.y*1.42,oa=ofs(wy,C.x,C.y,G.x),ob=ofs(wy,C.z,C.w,G.y);float ml=(max(0.,.80-wy)*(sin(Z0.x)+sin(Z0.y))*.5+(oa+ob)*.5)/1.42+.21*(abs(cos(Y.x))-abs(cos(Y.y)))*step(wy,.80);W=q.x<ml?-1.:1.;q.x-=W*asp*.5;c0=W<0.?C.x:C.z;c1=W<0.?C.y:C.w;cg=W<0.?G.x:G.y;yw=W<0.?Y.x:Y.y;xr=W<0.?X.x:X.y;zr=W<0.?Z0.x:Z0.y;
 float qo=abs(q.x-(W<0.?oa:ob)/1.42);if(wy>1.25&&qo>.24||qo>.90)return vec4(0.);vec3 ro=vec3(0.,.18,9.),rd=vec3(q*1.42,-9.);float ln=length(rd)/9.;rd=normalize(rd);float hd=min(1.5,.20+.62*abs(sin(yw))+1.1*abs(sin(xr))),t=(9.-hd)*ln,te=(9.+hd)*ln,px=2.84/h0,mn=9.,tm=t,al=1.;vec2 m=vec2(1.);
 for(int i=0;i<96;i++){m=map(ro+rd*t);if(m.x<mn){mn=m.x;tm=t;}if(m.x<.0008||t>te)break;t+=m.x*.82;}
 if(m.x>=.0008){if(mn>px)return vec4(0.);t=tm;m=map(ro+rd*t);al=clamp(1.-(mn-.0008)/px,0.,1.);}vec3 p=ro+rd*t;vec2 e=vec2(.0012,0.);vec3 n=normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));
 float c,ao=1.;
 if(m.y<.5){vec3 l=loc(p-vec3(c0,0.,0.)),nl=loc(n+vec3(0.,HY,0.))-vec3(0.,HY,0.);float d=s2(l.xy),s=sign(nl.z),fl=smoothstep(.75,.97,abs(nl.z));
  vec2 g=vec2(.0058,0.);vec2 h2=H(l.xy,s);float hh=h2.x,cu=h2.y;vec2 dh=vec2(hz(H(l.xy+g.xy,s))-hz(H(l.xy-g.xy,s)),hz(H(l.xy+g.yx,s))-hz(H(l.xy-g.yx,s)));
  float br=ns(l.xy*vec2(7.,260.))-.5,b2=ns(l.xy*vec2(22.,700.))-.5;float sc=smoothstep(.985,1.,ns(r2(.7)*l.xy*vec2(3.,160.)))+smoothstep(.988,1.,ns(r2(-.5)*l.xy*vec2(2.5,140.)));
  nl.xy+=fl*(-dh*1.15+vec2(.0,br*.016+b2*.012)+vec2(.06,.0)*sc+.05*(vec2(ns(l.xy*3.1),ns(l.xy*2.7+9.))-.5));nl=normalize(nl);
  vec3 a=nl;a.xz=a.xz*r2(yw);a.yz=a.yz*r2(xr);a.xy=a.xy*r2(zr);n=a;float ds=length(dh);
  ao=1.-.42*smoothstep(.02,.5,ds)*fl;ao*=1.-.38*smoothstep(-.115,-.075,d)*(1.-smoothstep(-.074,-.06,d))*fl;ao*=.86+.28*ns(l.xy*2.3+4.);
  vec3 r=reflect(rd,n);c=env(r,.26)*.72+env(normalize(r+vec3(0.,br*.25,0.)),.08)*.26;c=c*ao*1.10+.06*hh*fl;c=mix(c,.50*c+.52+.18*(ns(l.xy*vec2(150.,40.))-.5),smoothstep(.18,.62,cu)*fl*.88);float fr=pow(1.-max(dot(-rd,n),0.),4.);c+=fr*.35;
 }else{vec3 r=reflect(rd,n);c=env(r,.06)*.86+.04;float k=map(p+n*.07).x/.07;c=(c-.30)*1.05*(.5+.5*clamp(k,0.,1.))+.10;}
 float sh=clamp(chain(p+vec3(-.10,.13,.12))/.06+.3,0.,1.);if(m.y<.5)c*=mix(.62,1.,sh);
 c=c/(1.+c*.38)*1.16;c=mix(c,c*.92,N);return vec4(vec3(c)*vec3(1.,.998,.99),1.)*al;}
void main(){vec4 s=vec4(0.);if(A>1.5){for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.)*.5-.25,floor(float(i)*.5)*.5-.25);s+=shade(gl_FragCoord.xy+o);}s*=.25;}else s=shade(gl_FragCoord.xy);gl_FragColor=s;}`;
function gl(cv,im){var g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return null;var P=g.createProgram();[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]].forEach(function(s){var o=g.createShader(s[0]);g.shaderSource(o,s[1]);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(P,o)});g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error('link');g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,im);[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(p){g.texParameteri(g.TEXTURE_2D,p[0],p[1])});
 var U={};['R','Y','X','Z0','N','A','M','L','C','G'].forEach(function(n){U[n]=g.getUniformLocation(P,n)});
 return function(s,n,aa){g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.Y,s[0].y,s[1].y);g.uniform2f(U.X,s[0].x,s[1].x);g.uniform2f(U.Z0,s[0].z,s[1].z);g.uniform1f(U.N,n);var mm=cv._m||cv.width;g.uniform1f(U.M,mm);g.uniform1f(U.L,cv._l=.18+1.42*(2*cv.height/(mm*384/366)-1)-.2);g.uniform4f(U.C,s[0].c||0,s[0].b||0,s[1].c||0,s[1].b||0);g.uniform2f(U.G,s[0].g||.5,s[1].g||.5);g.uniform1f(U.A,aa);g.drawArrays(g.TRIANGLES,0,3)}}
/* 움직임: 구멍을 축으로 흔들리고, 둘이 닿으면 튕겨요. 돌려주는 값 = 부딪친 세기 */
var RY=[.30,-.24],RZ=[.03,-.022],LN=1.45;
function gap(S){return LN*(Math.sin(S[0].z)-Math.sin(S[1].z))+.6*(Math.abs(Math.cos(S[0].y))+Math.abs(Math.cos(S[1].y)))-1.315+(S[0].c||0)-(S[1].c||0)}
/* 줄: c 는 군번줄이 매달린 자리의 옆 움직임, b 는 잡은 자리(g)의 휨, X 는 손이 잡아당긴 만큼. L 은 줄 길이 */
function rope(s,dt,L){if(s.c==null)s.c=s.b=s.cv=s.bv=0;if(s.g==null)s.g=.5;var to=s.X==null?0:s.X;s.cv+=(to-s.c)*(s.X==null?.0062:.014)*dt;s.cv*=Math.pow(s.X==null?.968:.94,dt);s.c+=s.cv*dt;s.c=Math.max(-1.1,Math.min(1.1,s.c));
 if(s.X!=null){var n=s.X-s.c*(1-s.g);s.bv=(n-s.b)*.6;s.b+=(n-s.b)*Math.min(1,.5*dt)}else{s.bv-=s.b*.055*dt;s.bv*=Math.pow(.925,dt);s.b+=s.bv*dt}return Math.atan((s.c-s.b/s.g)/L)*.9}
function step(S,h,dt,L){L=L||3;S.forEach(function(s,i){var lean=rope(s,dt,L);if(h===i)s.to=null;else{if(s.to==null)s.to=RY[i]+Math.round((s.y+s.vy*9-RY[i])/6.2832)*6.2832;s.vy+=(s.to-s.y)*.0036*dt;s.vy*=Math.pow(.89,dt);s.y+=s.vy*dt}
  s.vz+=(RZ[i]+lean-s.z)*.012*dt;s.vz*=Math.pow(.979,dt);s.z+=s.vz*dt;if(Math.abs(s.z)>.42){s.z=s.z>0?.42:-.42;s.vz*=-.3}});
 var p=gap(S),q=S.p==null?p:S.p,v=0;if(p>0){v=Math.max(0,(p-q)/dt);var j=v>.014?v*.72/LN:v*.5/LN;S[0].vz-=j;S[1].vz+=j;S[0].z-=p*.25/LN;S[1].z+=p*.25/LN;S[0].c-=p*.25;S[1].c+=p*.25;S[0].cv-=v*.08;S[1].cv+=v*.08;if(h!==0)S[0].vy+=v*.5;if(h!==1)S[1].vy-=v*.4;p=gap(S)}S.p=p;return v}
/* 짤랑: 얇은 쇠 두 장이 닿는 소리를 그 자리에서 만들어요 (소리 파일 없음) */
var SB=null,SR=0;
function bank(r){if(SB&&SR===r)return SB;SR=r;var sd=7,rn=function(){sd=(sd*16807)%2147483647;return sd/2147483647};SB=[];
 for(var k=0;k<5;k++){var n=Math.round(r*.62),o=new Float32Array(n),f0=2050+rn()*700;
  var hit=function(t,v,f,d){[1,1.53,2.27,3.12,4.35].forEach(function(m,i){var fr=f*m*(1+(rn()-.5)*.02);if(fr>r*.45)return;var a=v*[1,.75,.6,.42,.25][i],w=6.28318*fr/r,c=2*Math.cos(w),y1=Math.sin(-w),y2=Math.sin(-2*w),dc=Math.exp(-(1+i*.55)/(d*r)),e=a;for(var x=Math.round(t*r);x<n;x++){var y=c*y1-y2;y2=y1;y1=y;o[x]+=y*e;e*=dc}})};
  hit(0,.30,f0,.11);hit(.004+rn()*.006,.22,f0*1.13,.09);for(var g=0,t=.03;g<5;g++){t+=.018+rn()*.05;hit(t,.13*(1-g*.16)*(.5+rn()*.5),3300+rn()*2400,.035)}
  for(var x=0;x<n;x++){var u=x/r;if(u<.0006)o[x]*=u/.0006;if(x>n-600)o[x]*=(n-x)/600}SB.push(o)}return SB}
var TW=window;try{if(parent.document)TW=parent}catch(e){}
function wake(){try{var C=TW.AudioContext||TW.webkitAudioContext;if(!C)return;var a=TW.RQ_AC;if(!a||a.state==='closed')a=TW.RQ_AC=new C();if(a.state!=='running'){var p=a.resume();p&&p.catch&&p.catch(function(){})}}catch(e){}}
var lt=0,li=-1,lc=0;
function clink(v){var a=TW.RQ_AC,n=performance.now();var ct=n-lc;lc=n;if(!a||a.state!=='running'||n-lt<80||v<(ct<220?.03:.006))return;lt=n;try{var b=bank(a.sampleRate),i;do{i=Math.random()*b.length|0}while(i===li);li=i;var f=a.createBuffer(1,b[i].length,a.sampleRate);f.getChannelData(0).set(b[i]);var s=a.createBufferSource(),g=a.createGain();s.buffer=f;s.playbackRate.value=.94+Math.random()*.14;g.gain.value=Math.min(.6,.10+v*9);s.connect(g);g.connect(a.destination);s.start();TW.RQ_CL=(TW.RQ_CL||0)+1}catch(e){}}
/* box 안에 군번줄 둘을 걸고, 누르면 pick(0|1). 손으로 옆으로 밀면 돌아가요. 멈추면 안 그려요 */
var rt=0;
function rattle(v){var a=TW.RQ_AC,n=performance.now();if(!a||a.state!=='running'||v<.012||n-rt<75)return;rt=n;try{var b=bank(a.sampleRate),d=b[Math.random()*b.length|0],f=a.createBuffer(1,d.length,a.sampleRate);f.getChannelData(0).set(d);var s=a.createBufferSource(),g=a.createGain(),t=a.currentTime;s.buffer=f;s.playbackRate.value=1.9+Math.random()*.7;g.gain.setValueAtTime(Math.min(.09,.012+v*.9),t);g.gain.exponentialRampToValueAtTime(.0005,t+.09);s.connect(g);g.connect(a.destination);s.start(t,.03+Math.random()*.05,.1)}catch(e){}}
/* warm: 안 보이는 동안 한 장만 그려 두고 쉬어요. go() 부르면 그때 흔들리며 시작 */
window.RQ_TAGS=function(box,night,pick,warm){var idle=!!warm,lost=0;
 var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');box.appendChild(cv);var dr=null,im=new Image(),no=function(e){console.warn('rq-tag',e);dr=null;if(cv.tagName==='IMG')return;cv.remove();cv=new Image();cv.alt='';cv.src='/tag.webp?v=3';cv.className='st';box.appendChild(cv)};im.onload=function(){try{dr=gl(cv,im);if(!dr)no('webgl');else{last=performance.now();kick()}}catch(e){no(e)}};im.onerror=no;im.src='/tag-t.png?v=2';cv.addEventListener('webglcontextlost',function(){lost=1;no('lost')});
 var S=[0,1].map(function(i){return{y:RY[i]+(i?-.5:.5),vy:0,z:RZ[i]+(i?.10:-.11),vz:0,x:.02,to:RY[i]}}),raf=0,last=0,mq=1,slow=0,hold=null,nt=night()?1:0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 function rest(){S.forEach(function(s,i){s.y=calm?RY[i]:RY[i]+(i?-.5:.5);s.z=calm?RZ[i]:RZ[i]+(i?.10:-.11);s.vy=s.vz=s.c=s.b=s.cv=s.bv=0;s.X=null;s.to=RY[i]});delete S.p}if(calm)rest();
 function size(k){var d=Math.min(window.devicePixelRatio||1,3)*k,E=Math.max(0,box.offsetTop),w=Math.round(box.clientWidth*d),h=Math.round((box.clientHeight+E)*d),m=Math.round(w*.42);cv._m=w;w+=m*2;cv.style.left=-m/d+'px';cv.style.width=w/d+'px';cv.style.top=-E+'px';cv.style.height=box.clientHeight+E+'px';if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}return w}
 function tick(t){raf=0;if(!box.isConnected||!dr)return;var rw=t-last||16,ms=Math.min(50,rw),dt=ms/16.7,go=0;last=t;
  var hi=hold?hold.i:-1,m=Math.ceil(dt),v=0;for(var k=0;k<m;k++)v=Math.max(v,step(S,hi,dt/m,cv._l));if(v)clink(v);rattle(Math.max(Math.abs(S[0].cv)+Math.abs(S[0].bv)*.5,Math.abs(S[1].cv)+Math.abs(S[1].bv)*.5)*(S[0].X!=null||S[1].X!=null||Math.abs(S[0].bv)+Math.abs(S[1].bv)>.03?1:0));
  S.forEach(function(s,i){if(hi===i||s.to==null||Math.abs(s.vy)>.0006||Math.abs(s.to-s.y)>.003||Math.abs(s.vz)>.00012||Math.abs(RZ[i]-s.z)>.0012||s.X!=null||Math.abs(s.cv||0)>.0002||Math.abs(s.c||0)>.002||Math.abs(s.b||0)>.002)go=1});
  if(go){if(rw>46&&rw<400)slow++;else slow=Math.max(0,slow-.4);if(slow>7&&mq>.7){mq-=.1;slow=0}}
  if(dr&&size(go?mq:1))dr(S,nt,go?1:2);if(go&&!idle)kick()}
 function kick(){if(!raf)raf=requestAnimationFrame(tick)}
 ['3 알테어','12 로잘리'].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+' 프롬프트 보기');box.appendChild(b);var mv=0;
  b.addEventListener('pointerdown',function(e){wake();mv=0;hold={i:i,x:e.clientX,t:performance.now()};S[i].vy=0;try{b.setPointerCapture(e.pointerId)}catch(z){}kick()});
  b.addEventListener('pointermove',function(e){if(!hold||hold.i!==i)return;var n=performance.now(),d=(e.clientX-hold.x);mv+=Math.abs(d);S[i].y+=d*.012;S[i].vy=S[i].vy*.5+Math.max(-.16,Math.min(.16,d*.012/Math.max(8,n-hold.t)*16.7))*.5;S[i].vz+=Math.max(-.02,Math.min(.02,d*.0009));S[i].cv=(S[i].cv||0)+Math.max(-.012,Math.min(.012,d*.0008));hold.x=e.clientX;hold.t=n;kick()});
  function up(){if(hold&&hold.i===i){if(performance.now()-hold.t>90)S[i].vy=0;if(mv>20)S[i].vz+=i?-.012:.012;hold=null;kick()}}b.addEventListener('pointerup',function(){wake();up()});b.addEventListener('touchend',wake,{passive:true});b.addEventListener('pointercancel',up);
  b.addEventListener('click',function(){if(mv>9)return;if(!calm){S[i].to=RY[i]+Math.round((S[i].y-RY[i])/6.2832)*6.2832+(i?-6.2832:6.2832);S[i].vz+=i?-.019:.019}[].forEach.call(box.querySelectorAll('button'),function(q){q.setAttribute('aria-pressed',q===b)});kick();pick(i)})});
 /* 줄 잡기: 줄 위를 잡고 옆으로 당겼다 놓기 */
 if(!calm)[0,1].forEach(function(i){var c=document.createElement('span');c.className='ch';c.setAttribute('aria-hidden','true');box.appendChild(c);var x0=0,c0=0,id=null;
  function W(e){return(e.clientX-x0)/box.clientHeight*2.84}
  c.addEventListener('pointerdown',function(e){if(id!=null||!dr)return;wake();id=e.pointerId;var r=box.getBoundingClientRect(),wy=.18+1.42*((r.bottom-e.clientY)/r.height*2-1),s=S[i],L=cv._l||3;s.g=Math.max(.12,Math.min(.88,(wy-.8)/L));x0=e.clientX;c0=(s.c||0)*(1-s.g)+(s.b||0);s.X=c0;try{c.setPointerCapture(id)}catch(z){}e.preventDefault();kick()});
  c.addEventListener('pointermove',function(e){if(e.pointerId!==id)return;var s=S[i],o=s.X;s.X=Math.max(-1,Math.min(1,c0+W(e)));if(performance.now()-rt>90)rattle(Math.abs(s.X-o));kick()});
  function end(e){if(e.pointerId!==id)return;id=null;S[i].X=null;wake();kick()}c.addEventListener('pointerup',end);c.addEventListener('pointercancel',end);c.addEventListener('touchend',wake,{passive:true});c.addEventListener('click',function(e){e.stopPropagation();var s=S[i];if(Math.abs(e.clientX-x0)<4){s.bv=(s.bv||0)+(i?-.10:.10);kick()}})});
 new ResizeObserver(kick).observe(box);addEventListener('resize',function(){setTimeout(kick,80)});var iv=setInterval(function(){if(!box.isConnected)return clearInterval(iv);var n=night()?1:0;if(n!==nt){nt=n;kick()}},400);kick();return{ok:function(){return!lost},go:function(){idle=false;hold=null;rest();[].forEach.call(box.querySelectorAll('button'),function(q){q.removeAttribute('aria-pressed')});last=performance.now();kick()}}};
})();
