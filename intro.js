/* 들어올 때 한 번(탭마다): 까만 화면에 조립된 총 → 누르면 총소리와 함께 총구 불꽃이 별 모양으로 열리며 첫 화면 → 총이 십자가로 풀림.
   아이폰은 누르기 전엔 소리를 막아서, 누르는 순간 쏴요. 7초 동안 안 누르면 소리 없이 저절로. 쏜 뒤 한 번 더 누르면 바로 넘어감.
   index.html 의 draw·P·to·smoke·play 를 같이 써요. 다시 보기: 주소 끝 ?intro */
(()=>{const R=document.documentElement;if(!R.classList.contains('in0'))return;
const $=i=>document.getElementById(i),D=document,wd=()=>D.body.classList.contains('wide'),art=$('X').closest('svg').parentNode,NT=$('NT'),TC=D.querySelector('meta[name=theme-color]'),cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),st=D.createElement('style'),ko='"Apple SD Gothic Neo","Noto Sans CJK KR",sans-serif';
st.textContent='.ih,.ih *{visibility:hidden!important}#IL{position:fixed;inset:0;z-index:70;cursor:pointer;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent;border:0;padding:0;background:none;outline:0;width:100%;height:100%}#IL span{position:absolute;left:0;right:0;bottom:max(7vh,calc(env(safe-area-inset-bottom) + 34px));display:flex;flex-direction:column;align-items:center;gap:7px;color:#f3f3f1;opacity:0;transition:opacity .5s}#IL.w span{opacity:1}@media(min-aspect-ratio:112/100){#IL span{left:46%}}#IL b{font:600 11px/1 '+ko+';background:#f3f3f1;color:#0c0c0e;padding:5px 6px 4px}#IL u{font:27px/1 NM,serif;text-decoration:none}';D.head.appendChild(st);
const L=D.createElement('button');L.id='IL';L.type='button';L.setAttribute('aria-label','눌러서 들어가기');L.innerHTML='<span><b>누르기</b><u>Feu</u></span>';D.body.appendChild(L);
let E=[],raf=0,end=0,hot=0,AC=null,buf=null,to0=0;const AN=[],an=(e,k,o)=>{const a=e.animate(k,o);AN.push(a);return a};
const parts=()=>[...$(wd()?'WPG':'PG').children,...(wd()?$('WA').children:[])].filter(e=>e.id!=='WA'&&e!==art&&e.id!=='SM');
const hide=()=>{D.querySelectorAll('.ih').forEach(e=>e.classList.remove('ih'));parts().forEach(e=>e.classList.add('ih'))};
hide();addEventListener('resize',rs);function rs(){if(!hot&&!end)setTimeout(()=>{if(!hot&&!end)hide()},60)}
to=0;P=1;draw(1);NT.style.display='block';NT.style.clipPath='none';art.style.opacity=0;if(TC)TC.content='#000000';R.classList.remove('in0');
function fin(){if(end)return;end=1;clearTimeout(to0);cancelAnimationFrame(raf);removeEventListener('resize',rs);AN.forEach(a=>a.cancel());D.querySelectorAll('.ih').forEach(e=>e.classList.remove('ih'));art.style.opacity='';NT.style.clipPath='circle(0px at 50% 50%)';NT.style.display='none';if(TC)TC.content='#f3f3f1';P=to=0;draw(0);L.remove();st.remove()}
/* 총소리 */
const snd=fetch('/shot.mp3?v=2').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).catch(()=>null);
function bang(){try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}try{AC=new(window.AudioContext||window.webkitAudioContext)();AC.resume&&AC.resume();const t0=performance.now();snd.then(b=>b&&new Promise((ok,no)=>{const p=AC.decodeAudioData(b,ok,no);p&&p.catch&&p.catch(no)})).then(b=>{if(!b||performance.now()-t0>600)return;const s=AC.createBufferSource(),g=AC.createGain();g.gain.value=.9;s.buffer=b;s.connect(g);g.connect(AC.destination);const d=b.getChannelData(0);let i=0;while(i<d.length&&Math.abs(d[i])<.03)i++;s.start(0,Math.max(0,i/b.sampleRate-.002));s.onended=()=>AC.close&&AC.close()}).catch(()=>{})}catch(e){}}
function fire(user){if(hot||end)return;hot=1;clearTimeout(to0);L.classList.remove('w');try{sessionStorage.setItem('rq-intro','1')}catch(e){}
 if(user){bang();setTimeout(()=>{try{if(!seen)play()}catch(e){}},0)}
 const W=innerWidth,H=innerHeight,q=art.querySelector('canvas').getBoundingClientRect(),mx=q.x+q.width*.112,my=q.y+q.height*.1,RR=Math.hypot(Math.max(mx,W-mx),Math.max(my,H-my));
 E=parts().map(e=>{const r=(e.id==='BAR'?e.querySelector('img')||e:e).getBoundingClientRect();return{e,x:r.x+r.width/2,y:r.y+r.height/2,b:r.width>W*.6&&r.height>H*.5,on:0}});
 const show=o=>{if(o.on)return;o.on=1;o.e.classList.remove('ih');const d=Math.hypot(o.x-mx,o.y-my)||1;an(o.e,o.b?[{opacity:0},{}]:[{opacity:0,translate:`${(mx-o.x)/d*26}px ${(my-o.y)/d*26}px`},{}],{duration:o.b?700:480,easing:'cubic-bezier(.15,.8,.25,1)'})},
 star=r=>{let s=`M0 0H${W}V${H}H0Z`;for(let i=0;i<16;i++){const a=i*Math.PI/8-Math.PI/2,k=i%2?.42:i%4?.74:1;s+=(i?'L':'M')+(mx+Math.cos(a)*r*k).toFixed(1)+' '+(my+Math.sin(a)*r*k).toFixed(1)}return`path(evenodd,"${s}Z")`};
 cancelAnimationFrame(raf);art.style.opacity='';smoke(1);an(art,[{translate:'0 0'},{translate:'11px 19px',offset:.14},{translate:'0 0'}],{duration:620,easing:'cubic-bezier(.2,.7,.3,1)'});
 const T0=performance.now();let l=T0;NT.style.clipPath=star(26);(function f(n){const t=n-T0,u=cl(t/720),e=u<.12?u*.6:.072+.928*Math.pow((u-.12)/.88,2.1),r=26+Math.max(0,e)*RR*2.6;NT.style.clipPath=u<1?star(r):'circle(0px at 50% 50%)';if(u>.6&&TC)TC.content='#f3f3f1';
  for(const o of E)if(!o.on&&(u>=1||(o.b?r*.42>RR*.55:Math.hypot(o.x-mx,o.y-my)<r*.46)))show(o);
  if(t>620){P=cl(P-Math.max(0,Math.min(60,n-l))/1500);draw(P);if(P<=0&&t>2300)return fin()}l=n;raf=requestAnimationFrame(f)})(T0)}
L.addEventListener('click',e=>{e.stopPropagation();e.preventDefault();hot?fin():fire(1)});
/* 그림이 오면 총이 서서히 떠오름 (4초 안에 못 받으면 그냥 첫 화면) */
const w0=performance.now();(function wait(){if(end||hot)return;const vis=R.style.visibility!=='hidden';if(!(window.RQ_FR&&RQ_FR[44])||!vis){if(vis&&performance.now()-w0>4000)return fin();return setTimeout(wait,60)}
 const T=performance.now();draw(1);setTimeout(()=>L.classList.add('w'),750);to0=setTimeout(()=>fire(0),7000);(function f(n){if(hot||end)return;const t=n-T,a=cl(t/900);art.style.opacity=(.82*a*a*(3-2*a)+.14*a*Math.sin(Math.max(0,t-900)/520)).toFixed(3);raf=requestAnimationFrame(f)})(T)})();
})();
