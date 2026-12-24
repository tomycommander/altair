/* 사이트가 잠겨 있으면 따로 있는 화면(섬·성유물함·게임 등)도 첫 화면의 잠금으로 보내요 */
(function(){try{if(window.top!==window||localStorage.getItem('rq-site-token'))return}catch(e){}
fetch('https://mqjkgnstfjcbtcjhuthh.supabase.co/rest/v1/rpc/site_lock_status',{method:'POST',headers:{apikey:'sb_publishable_pOaXzRhf4EoUJBsfWonSwg_NNi2AAB2','Content-Type':'application/json'},body:'{"p_blog":"reliquary"}'}).then(function(r){return r.json()}).then(function(r){if(r&&r[0]&&r[0].lock_on)location.replace('/')}).catch(function(){})})();
