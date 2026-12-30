/* 사이트 잠금: 열쇠(rq-site-token)가 없거나 못 쓰게 됐으면 lock.html 로 보내고, 열면 보던 곳으로 돌아와요.
   방문 기록용으로 '처음 어디서 왔는지'도 여기서 한 번 적어 둬요 (주소를 갈아타도 안 잃어버리게) */
(function(){
try{if(window.top!==window)return}catch(e){return}
var S=null,T=null,D=document.documentElement;try{S=sessionStorage;T=localStorage.getItem('rq-site-token')}catch(e){}
try{if(S.getItem('rq-ref0')==null){S.setItem('rq-ref0',document.referrer);S.setItem('rq-q0',location.search)}window.RQ_REF=S.getItem('rq-ref0');window.RQ_Q=S.getItem('rq-q0')}catch(e){}
if(/\/p\.html$/.test(location.pathname)&&/^\?(adm|x)\b/.test(location.search)){if(!T)window.RQ_LOCK={};return}   /* 관리자 로그인·발췌에서 온 글은 잠겨 있어도 열려요 */
var U='https://mqjkgnstfjcbtcjhuthh.supabase.co/rest/v1/rpc/',K='sb_publishable_pOaXzRhf4EoUJBsfWonSwg_NNi2AAB2';
function rpc(f,b){return fetch(U+f,{method:'POST',headers:{apikey:K,Authorization:'Bearer '+K,'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){if(!r.ok)throw 0;return r.json()})}
function show(){D.style.visibility=''}
function lock(){try{S.setItem('rq-to',location.pathname+location.search+location.hash)}catch(e){}location.replace('/lock.html')}
var to=0;if(!T){D.style.visibility='hidden';to=setTimeout(show,5000)}
rpc('site_lock_status',{p_blog:'reliquary'}).then(function(r){
  if(!(r&&r[0]&&r[0].lock_on)){clearTimeout(to);return show()}
  if(!T){clearTimeout(to);return lock()}
  var ok=0;try{ok=S.getItem('rq-tk')===T}catch(e){}if(ok)return;
  return rpc('list_posts_home',{p_blog:'reliquary',p_token:T}).then(function(a){   /* 30일이 지난 열쇠는 빈 목록이 와요 */
    if(a&&a.length){try{S.setItem('rq-tk',T)}catch(e){}return}
    try{localStorage.removeItem('rq-site-token')}catch(e){}lock()})
}).catch(function(){clearTimeout(to);show()});
})();
