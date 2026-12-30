/* ✠ 방문 기록: 어디서 왔는지(사이트 이름), 어느 화면을 봤는지, 폰인지 컴퓨터인지만 남겨요.
   IP·기기 정보·방문자 번호는 안 보내요. 관리자로 로그인한 적 있는 기기는 안 세요. 보는 곳: 내 글 → 방문 기록 (rq-keep.js)
   링크 끝에 ?from=kakao 처럼 붙이면 그 이름으로 세요. Supabase rq_visits · rq_hit · rq_visit_stats */
(function () {
if (window.RQ_HIT) return; window.RQ_HIT = 1;
var U = 'https://mqjkgnstfjcbtcjhuthh.supabase.co', K = 'sb_publishable_pOaXzRhf4EoUJBsfWonSwg_NNi2AAB2', ua = navigator.userAgent || '';
try {
  if (localStorage.getItem('rqh-sess-' + U)) localStorage.setItem('rq-me', '1');
  if (localStorage.getItem('rq-me') || navigator.webdriver || /bot|crawl|spider|slurp|preview|facebookexternalhit|headless/i.test(ua)) return;
} catch (e) { return; }
function src(q, r) {
  var f = (q.match(/[?&]from=([\w.-]{1,24})/) || [])[1]; if (f) return f.toLowerCase();
  var h = ''; try { h = r ? new URL(r).hostname.replace(/^(www|m|l|lm|out|mobile)\./, '') : ''; } catch (e) {}
  if (h === location.hostname.replace(/^www\./, '')) h = '';
  var M = [[/^(t\.co|x\.com|twitter\.com)$/, 'twitter'], [/(^|\.)google\./, 'google'], [/(^|\.)naver\.(com|me)$/, 'naver'], [/(^|\.)daum\.net$/, 'daum'], [/(^|\.)bing\.com$/, 'bing'], [/(^|\.)instagram\.com$/, 'instagram'], [/(^|\.)kakao\.com$/, 'kakao'], [/(^|\.)discord(app)?\.com$/, 'discord'], [/(^|\.)teapotchat\.com$/, 'teapotchat']], i;
  for (i = 0; i < M.length; i++) if (M[i][0].test(h)) return M[i][1];
  if (h) return h.slice(0, 60);
  /* 주소를 안 알려 주는 앱은 앱 안 브라우저 이름으로 */
  return /KAKAOTALK/i.test(ua) ? 'kakao' : /Twitter/i.test(ua) ? 'twitter' : /Instagram/i.test(ua) ? 'instagram' : /NAVER\(inapp/i.test(ua) ? 'naver' : /\bLine\//i.test(ua) ? 'line' : '';
}
try {
  var W = window, S = sessionStorage; try { while (W.parent !== W && W.parent.document) W = W.parent; } catch (e) {}
  var p = location.pathname.replace(/\/+$/, '') || '/', first = !S.getItem('rq-in'), seen = {}, now = Date.now();
  p = /^\/\d+$/.test(p) ? p : p.indexOf('/category') === 0 ? '/category' : p.slice(0, 60);
  if (window.RQ_PATH) p = String(window.RQ_PATH).slice(0, 60);   /* 안쪽 화면(p.html)이 알려 준 이름 */
  try { seen = JSON.parse(S.getItem('rq-seen') || '{}'); } catch (e) {}
  if (now - (seen[p] || 0) < 18e5) return; seen[p] = now; S.setItem('rq-seen', JSON.stringify(seen)); S.setItem('rq-in', '1');   /* 같은 화면은 30분에 한 번만 */
  var ref = W.RQ_REF != null ? W.RQ_REF : W.document.referrer;
  fetch(U + '/rest/v1/rpc/rq_hit', { method: 'POST', keepalive: true, headers: { apikey: K, 'Content-Type': 'application/json' }, body: JSON.stringify({ p_path: p, p_src: first ? src(W.RQ_Q != null ? W.RQ_Q : W.location.search, ref) : null, p_first: first, p_phone: /Mobi|Android|iPhone|iPad/i.test(ua) || navigator.maxTouchPoints > 1 }) }).catch(function () {});
} catch (e) {}
})();
