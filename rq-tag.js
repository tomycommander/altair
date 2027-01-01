/* 군번줄 3D (WebGL 레이마칭, 라이브러리 없음) */
(function(){'use strict';
var VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
var FS=`precision highp float;uniform vec2 R;uniform vec2 Y,X,Z0;uniform float N,A;uniform sampler2D T;
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float W,yw,xr,zr;const vec2 HS=vec2(.60,1.02);const float RD=.44;const float HY=.80;
mat2 r2(float a){float c=cos(a),s=sin(a);return mat2(c,-s,s,c);}
/* 화면 → 인식표 좌표 (구멍을 축으로 매달림) */
vec3 loc(vec3 p){p.y-=HY;p.xy=r2(zr)*p.xy;p.yz=r2(xr)*p.yz;p.xz=r2(yw)*p.xz;p.y+=HY;return p;}
float s2(vec2 p){vec2 q=abs(p)-HS+RD;return length(max(q,0.))+min(max(q.x,q.y),0.)-RD;}
float tag(vec3 p){float d=s2(p.xy),ho=length(p.xy-vec2(0.,HY))-.085;vec2 w=vec2(d+.02,abs(p.z)-.020);
 float pl=min(max(w.x,w.y),0.)+length(max(w,0.))-.006;float rim=length(vec2(d+.036,p.z))-.044;
 float e=min(pl,rim);float k=clamp(.5+.5*(pl-rim)/.03,0.,1.);e=mix(pl,rim,k)-.03*k*(1.-k);
 float hr=length(vec2(ho-.016,p.z))-.027;e=min(e,hr);return max(e,-max(ho,-1.));}
/* 구슬 줄: 두 가닥 */
float strand(vec3 p,vec3 a,vec3 b){vec3 u=b-a;float L=length(u);u/=L;float t=dot(p-a,u),s=.098;float c=clamp(t,0.,L);float i=clamp(floor(c/s)+.5,.5,floor(L/s)-.5)*s;vec3 q=p-a-u*i;return min(length(q)-.040,max(length(p-a-u*c)-.0125,0.)+.0);}
float chain(vec3 p){vec3 h=vec3(0.,HY+.02,0.);p-=h;float d=strand(p,vec3(-.012,.03,.085),vec3(-.40,9.,.10));d=min(d,strand(p,vec3(.012,.03,-.085),vec3(.40,9.,-.10)));
 return min(d,min(length(p-vec3(0.,-.03,.045))-.040,length(p-vec3(0.,-.03,-.045))-.040));}
vec2 map(vec3 p){float a=tag(loc(p)),b=p.y>HY-.2?chain(p):9.;return a<b?vec2(a,0.):vec2(b,1.);}
float soft(float a,float b,float x){return smoothstep(a,b,x);}
float env(vec3 d,float r){float y=d.y,x=d.x;float e=.62+.34*soft(-1.,1.,y);
 e+=1.15*soft(.10-r,.34+r,y)*(1.-soft(.62-r,.95+r,y))*soft(-.95-r,-.45+r,x)*(1.-soft(.05-r,.45+r,x));
 e+=.9*soft(.50-r,.70+r,x)*(1.-soft(.86-r,1.+r,x))*soft(-.7,.1,y);
 e*=1.-.72*soft(-.02-r,.18+r,-y)*(1.-soft(.42-r,.72+r,-y));e*=1.-.30*soft(.6,.97,d.z)*(1.-r);return e;}
float H(vec2 p,float s){vec2 q=vec2(s>0.?p.x:-p.x,p.y);vec2 u=vec2((q.x/HS.x*.5+.5)*.5+(W>0.?.5:0.),.5-q.y/HS.y*.5);if(s<0.)return 0.;return texture2D(T,u).r;}
vec4 shade(vec2 f){float h0=R.x*384./366.;vec2 q=(f-.5*vec2(R.x,h0))/h0*2.;float asp=R.x/h0;W=q.x<0.?-1.:1.;q.x-=W*asp*.5;yw=W<0.?Y.x:Y.y;xr=W<0.?X.x:X.y;zr=W<0.?Z0.x:Z0.y;
 if(q.y>1.05&&abs(q.x)>.36)return vec4(0.);vec3 ro=vec3(0.,.18,9.),rd=vec3(q*1.42,-9.);float ln=length(rd)/9.;rd=normalize(rd);float t=7.4*ln;vec2 m=vec2(1.);
 for(int i=0;i<84;i++){m=map(ro+rd*t);if(m.x<.0008||t>11.*ln)break;t+=m.x*.9;}
 if(m.x>.006)return vec4(0.);vec3 p=ro+rd*t;vec2 e=vec2(.0012,0.);vec3 n=normalize(vec3(map(p+e.xyy).x-map(p-e.xyy).x,map(p+e.yxy).x-map(p-e.yxy).x,map(p+e.yyx).x-map(p-e.yyx).x));
 float c,ao=1.;
 if(m.y<.5){vec3 l=loc(p),nl=loc(n+vec3(0.,HY,0.))-vec3(0.,HY,0.);float d=s2(l.xy),s=sign(nl.z),fl=smoothstep(.75,.97,abs(nl.z));
  vec2 g=vec2(.0062,0.);float hh=H(l.xy,s);vec2 dh=vec2(H(l.xy+g.xy,s)-H(l.xy-g.xy,s),H(l.xy+g.yx,s)-H(l.xy-g.yx,s));
  float br=ns(l.xy*vec2(7.,260.))-.5,b2=ns(l.xy*vec2(22.,700.))-.5;float sc=smoothstep(.985,1.,ns(r2(.7)*l.xy*vec2(3.,160.)))+smoothstep(.988,1.,ns(r2(-.5)*l.xy*vec2(2.5,140.)));
  nl.xy+=fl*(-dh*1.15+vec2(.0,br*.060+b2*.035)+vec2(.06,.0)*sc+.05*(vec2(ns(l.xy*3.1),ns(l.xy*2.7+9.))-.5));nl=normalize(nl);
  vec3 a=nl;a.xz=a.xz*r2(yw);a.yz=a.yz*r2(xr);a.xy=a.xy*r2(zr);n=a;float ds=length(dh);
  ao=1.-.42*smoothstep(.02,.5,ds)*fl;ao*=1.-.38*smoothstep(-.115,-.075,d)*(1.-smoothstep(-.074,-.06,d))*fl;ao*=.86+.28*ns(l.xy*2.3+4.);
  vec3 r=reflect(rd,n);c=env(r,.20)*.62+env(normalize(r+vec3(0.,br*.5,0.)),.05)*.30;c=c*ao*.92+.10*hh*fl;float fr=pow(1.-max(dot(-rd,n),0.),4.);c+=fr*.35;
 }else{vec3 r=reflect(rd,n);c=env(r,.06)*.86+.04;float k=map(p+n*.07).x/.07;c=(c-.30)*1.05*(.5+.5*clamp(k,0.,1.))+.10;}
 float sh=clamp(chain(p+vec3(-.10,.13,.12))/.06+.3,0.,1.);if(m.y<.5)c*=mix(.62,1.,sh);
 c=c/(1.+c*.38)*1.16;c=mix(c,c*.92,N);return vec4(vec3(c)*vec3(1.,.998,.99),1.);}
void main(){vec4 s=vec4(0.);if(A>1.5){for(int i=0;i<4;i++){vec2 o=vec2(mod(float(i),2.)*.5-.25,floor(float(i)*.5)*.5-.25);s+=shade(gl_FragCoord.xy+o);}s*=.25;}else s=shade(gl_FragCoord.xy);gl_FragColor=s;}`;
function tex(){var c=document.createElement('canvas'),x=c.getContext('2d'),w=1024,h=870;c.width=w*1;c.height=h;x.fillStyle='#000';x.fillRect(0,0,c.width,h);
 [['3','ALTAIR','LAGOES'],['12','ROSALIE','BEAUMONT']].forEach(function(t,i){var X=i*512+256;x.fillStyle='#fff';x.textAlign='center';x.shadowColor='#fff';x.shadowBlur=4;x.strokeStyle='#fff';x.lineJoin='round';
  x.font='400 250px IS,Georgia,serif';x.fillText(t[0],X,455);x.lineWidth=5;x.strokeText(t[0],X,455);x.fillRect(X-118,512,236,5);x.font='600 50px Helvetica,Arial,"Liberation Sans",sans-serif';
  [1,2].forEach(function(k){var s=t[k],W=s.length*43,l=X-W/2+21.5;s.split('').forEach(function(ch,j){x.fillText(ch,l+j*43,532+k*66)})});
  x.fillRect(X-4,716,8,58);x.fillRect(X-20,732,40,8)});return c}
function gl(cv){var g=cv.getContext('webgl',{alpha:true,premultipliedAlpha:true,antialias:false});if(!g)return null;var P=g.createProgram();[[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]].forEach(function(s){var o=g.createShader(s[0]);g.shaderSource(o,s[1]);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(o));g.attachShader(P,o)});g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))throw Error('link');g.useProgram(P);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);var a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,tex());[[g.TEXTURE_MIN_FILTER,g.LINEAR],[g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE],[g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE]].forEach(function(p){g.texParameteri(g.TEXTURE_2D,p[0],p[1])});
 var U={};['R','Y','X','Z0','N','A'].forEach(function(n){U[n]=g.getUniformLocation(P,n)});
 return function(s,n,aa){g.viewport(0,0,cv.width,cv.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT);g.uniform2f(U.R,cv.width,cv.height);g.uniform2f(U.Y,s[0].y,s[1].y);g.uniform2f(U.X,s[0].x,s[1].x);g.uniform2f(U.Z0,s[0].z,s[1].z);g.uniform1f(U.N,n);g.uniform1f(U.A,aa);g.drawArrays(g.TRIANGLES,0,3)}}
/* box 안에 군번줄 둘을 걸고, 누르면 pick(0|1). 손으로 옆으로 밀면 돌아가요. 멈추면 안 그려요 */
window.RQ_TAGS=function(box,night,pick){
 var cv=document.createElement('canvas');cv.setAttribute('aria-hidden','true');box.appendChild(cv);var dr=null;try{dr=gl(cv)}catch(e){console.warn('rq-tag',e)}if(!dr){cv.remove();cv=new Image();cv.alt='';cv.src='/tag.webp';cv.className='st';box.appendChild(cv)}
 var RY=[.30,-.24],RZ=[.03,-.022],S=[0,1].map(function(i){return{y:RY[i]+(i?-.5:.5),vy:0,z:RZ[i]+(i?-.10:.12),vz:0,x:.02,to:RY[i]}}),raf=0,last=0,mq=1,slow=0,hold=null,nt=night()?1:0,calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
 if(calm)S.forEach(function(s,i){s.y=RY[i];s.z=RZ[i]});
 function size(k){var d=Math.min(window.devicePixelRatio||1,2.5)*k,E=Math.max(0,box.offsetTop),w=Math.round(box.clientWidth*d),h=Math.round((box.clientHeight+E)*d);cv.style.top=-E+'px';cv.style.height=box.clientHeight+E+'px';if(w&&(cv.width!==w||cv.height!==h)){cv.width=w;cv.height=h}return w}
 function tick(t){raf=0;if(!box.isConnected)return;var ms=Math.min(50,t-last||16),dt=ms/16.7,go=0;last=t;
  S.forEach(function(s,i){if(hold&&hold.i===i){s.to=null}else{if(s.to==null)s.to=RY[i]+Math.round((s.y+s.vy*9-RY[i])/6.2832)*6.2832;s.vy+=(s.to-s.y)*.0036*dt;s.vy*=Math.pow(.89,dt);s.y+=s.vy*dt}
   s.vz+=(RZ[i]-s.z)*.012*dt;s.vz*=Math.pow(.962,dt);s.z+=s.vz*dt;if(hold&&hold.i===i||Math.abs(s.vy)>.0006||Math.abs(s.to-s.y)>.003||Math.abs(s.vz)>.00012||Math.abs(RZ[i]-s.z)>.0012)go=1});
  if(go){if(ms>36)slow++;else slow=Math.max(0,slow-.3);if(slow>5&&mq>.55){mq-=.15;slow=0}}
  if(dr&&size(go?Math.min(mq,.8):1))dr(S,nt,go?1:2);if(go)kick()}
 function kick(){if(!raf)raf=requestAnimationFrame(tick)}
 ['3 알테어','12 로잘리'].forEach(function(n,i){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+' 프롬프트 보기');box.appendChild(b);var mv=0;
  b.addEventListener('pointerdown',function(e){mv=0;hold={i:i,x:e.clientX,t:performance.now()};S[i].vy=0;try{b.setPointerCapture(e.pointerId)}catch(z){}kick()});
  b.addEventListener('pointermove',function(e){if(!hold||hold.i!==i)return;var n=performance.now(),d=(e.clientX-hold.x);mv+=Math.abs(d);S[i].y+=d*.012;S[i].vy=S[i].vy*.5+Math.max(-.16,Math.min(.16,d*.012/Math.max(8,n-hold.t)*16.7))*.5;S[i].vz+=d*.00022;hold.x=e.clientX;hold.t=n;kick()});
  function up(){if(hold&&hold.i===i){if(performance.now()-hold.t>90)S[i].vy=0;hold=null;kick()}}b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up);
  b.addEventListener('click',function(){if(mv>9)return;if(!calm){S[i].to=RY[i]+Math.round((S[i].y-RY[i])/6.2832)*6.2832+(i?-6.2832:6.2832);S[i].vz+=i?-.006:.006}[].forEach.call(box.querySelectorAll('button'),function(q){q.setAttribute('aria-pressed',q===b)});kick();pick(i)})});
 new ResizeObserver(kick).observe(box);addEventListener('resize',function(){setTimeout(kick,80)});var iv=setInterval(function(){if(!box.isConnected)return clearInterval(iv);var n=night()?1:0;if(n!==nt){nt=n;kick()}},400);kick();return{ok:!!dr}};
})();
