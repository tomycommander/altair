/* five paces 를 누르면: 총구 앞에서 로잘리 이름까지 잉크 발자국 다섯 개. 한 번 누르면 저절로 끝나고, 도중에 누르면 바로 돌아와요 */
(()=>{const B=(document.currentScript&&document.currentScript.src||'').replace(/[^/]*$/,''),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ez=q=>q*q*(3-2*q);
/* 길: 총구 → 로잘리 (폰 430×836 / 패드 1300×880 자리), 발자국 키, 좌우 벌어짐 */
const WAY={PG:{p:[158,111,238,184,283,91],h:37,g:6.5},WPG:{p:[596,84,785,425,850,118],h:66,g:13}};
const T0=620,ST=520,RED=T0+ST*5+120,END=RED+1900,OUT=650;
const src=new Image();src.src=B+'fs.webp';let S=null;
function shut(){if(S&&!S.out)S.out=performance.now()}
function next(){if(S)return;S={out:0};(src.decode?src.decode().catch(()=>{}):Promise.resolve()).then(run)}
function run(){const id=document.body.classList.contains('wide')?'WPG':'PG',X=document.getElementById(id),w=WAY[id],[ax,ay,bx,by,cx,cy]=w.p,add=(t,c)=>{const e=document.createElement(t);e.style.cssText=c;X.appendChild(e);return e};
 const pt=u=>[(1-u)*(1-u)*ax+2*u*(1-u)*bx+u*u*cx,(1-u)*(1-u)*ay+2*u*(1-u)*by+u*u*cy],L=[];let s=0,q=pt(0);for(let i=0;i<=200;i++){const n=pt(i/200);s+=Math.hypot(n[0]-q[0],n[1]-q[1]);L.push(s);q=n}
 const at=k=>{const i=L.findIndex(v=>v>=k*s-1e-6);return Math.max(0,i)/200};
 /* 종이 한 겹: 다른 글자가 연해짐 */
 const v=add('div','position:absolute;left:-1500px;top:-1500px;width:4300px;height:3880px;z-index:7;background:#f3f3f1 url('+B+'paper.webp) 0 0/150px;opacity:0'),tp=add('div','position:absolute;left:-1500px;top:-1500px;width:4300px;height:3880px;z-index:10;cursor:pointer');tp.onclick=e=>{e.stopPropagation();shut()};
 const art=document.getElementById('X').closest('svg').parentNode,keep=[art,...[...X.querySelectorAll('.a')].filter(e=>/^(Rosalie|12|（十二）)$/.test(e.textContent.trim()))].map(e=>{const z=e.style.zIndex;e.style.zIndex=8;return[e,z]});
 const red=[...X.querySelectorAll('.rd')].find(e=>/five paces/.test(e.textContent)),rc=red&&red.cloneNode(true);if(rc){rc.style.zIndex=9;rc.style.translate=rc.style.rotate='';rc.style.opacity=0;rc.style.webkitTextStroke='.45px currentColor';rc.style.pointerEvents='none';
  rc.innerHTML=rc.innerHTML.split(/<br\s*\/?>/i).map(t=>'<span style="display:block;padding:0 6px 4px 0;margin-bottom:-4px">'+t+'</span>').join('');X.appendChild(rc)}
 const ln=rc?[...rc.children]:[];
 const F=[0,1,2,3,4].map(i=>{const u=at(i/4),p=pt(u),a=pt(Math.max(0,u-.02)),b=pt(Math.min(1,u+.02)),A=Math.atan2(b[1]-a[1],b[0]-a[0]),sd=i%2?1:-1,f=add('img','position:absolute;left:0;top:0;max-width:none;transform-origin:50% 50%;z-index:8;pointer-events:none;opacity:0;width:'+w.h*180/420+'px;height:'+w.h+'px');f.src=src.src;f.alt='';
  return{f,x:p[0]-Math.sin(A)*w.g*sd-w.h*90/420,y:p[1]+Math.cos(A)*w.g*sd-w.h/2,r:A*57.29578+90+sd*7,m:sd}});
 const t0=performance.now();
 (function f(n){const t=n-t0;if(!S.out&&t>END)S.out=n;const o=S.out?cl((n-S.out)/OUT):0;
  v.style.opacity=.9*ez(cl(t/480))*(1-ez(o));
  F.forEach((e,i)=>{const a=t-T0-i*ST,k=cl(a/110);e.f.style.opacity=a<0?0:k*(1-ez(cl(o*1.9-i*.2)));e.f.style.transform=`translate(${e.x}px,${e.y}px) rotate(${e.r}deg) scale(${e.m*(1.32-.32*k)},${1.32-.32*k})`});
  if(rc){rc.style.opacity=t<RED?0:1-ez(o);ln.forEach((e,i)=>e.style.clipPath=`inset(-20% ${(100-104*cl((t-RED)/420-i*.95)).toFixed(1)}% -20% -8%)`)}
  if(o<1)return requestAnimationFrame(f);
  v.remove();tp.remove();rc&&rc.remove();F.forEach(e=>e.f.remove());keep.forEach(([e,z])=>e.style.zIndex=z);S=null})(t0)}
addEventListener('keydown',e=>{if(e.key==='Escape')shut()});
window.RQFP={next,shut}})();
