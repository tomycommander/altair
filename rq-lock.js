/* ✠ 사이트 잠금 — 관리자 [사이트 잠금] 창 + 관리자는 비번 없이 통과 (서버: set_site_lock / site_lock_status / admin_site_token)
   비밀번호는 서버에 암호로만 저장돼요. 이 파일에는 절대 적지 말 것. */
(function () {
'use strict';
if (window.RQ_SITELOCK) return;
function keep(t) { try { t ? localStorage.setItem('rq-site-token', t) : localStorage.removeItem('rq-site-token'); } catch (e) {} }
/* 잠긴 화면인데 관리자로 들어와 있으면 열쇠를 받아서 바로 열기 */
function admit(rpc, blog) {
  if (!window.RQ_LOCK) return;
  try { if (Date.now() - (+sessionStorage.getItem('rq-admit') || 0) < 15000) return; } catch (e) {}
  rpc('admin_site_token', { p_blog: blog }).then(function (t) { if (!t) return; try { sessionStorage.setItem('rq-admit', Date.now()); } catch (e) {} keep(t); location.reload(); }).catch(function () {});
}
function panel(rpc, blog, overlay) {
  var o = overlay('<div class="rqa-k">CLAUSURA</div><h2 class="rqa-h">사이트 잠금</h2><p class="lk-s" style="margin:0 0 16px;color:#8a7f78">…</p>' +
    '<div class="lk-b" style="display:none"><label>비밀번호 (숫자 4~12자리)</label><input type="text" class="lk-p" inputmode="numeric" pattern="[0-9]*" maxlength="12" autocomplete="off">' +
    '<label>힌트 (잠금 화면에 보여요)</label><input type="text" class="lk-h" maxlength="60" autocomplete="off">' +
    '<div class="rqa-row"><button class="rqa-btn lk-t" type="button"></button><button class="rqa-btn g lk-v" type="button">비번·힌트만 저장</button></div></div><p class="rqa-msg"></p>');
  var q = function (s) { return o.querySelector(s); }, msg = q('.rqa-msg'), on = false, has = false;
  function draw(note) {
    q('.lk-s').innerHTML = '지금은 <b style="color:' + (on ? '#d9534f' : '#ece4d6') + ';font-weight:400">' + (on ? '잠겨 있어요' : '열려 있어요') + '</b>';
    q('.lk-t').textContent = on ? '잠금 끄기' : '✠ 잠금 켜기'; q('.lk-p').value = ''; q('.lk-p').placeholder = has ? '비워 두면 지금 비번 그대로' : '새 비밀번호'; q('.lk-b').style.display = ''; msg.style.color = '#8a7f78'; msg.textContent = note || '';
  }
  function err(t) { msg.style.color = ''; msg.textContent = t; }
  function load(note) { return rpc('site_lock_status', { p_blog: blog }).then(function (r) { r = r && r[0]; if (!r) { err('잠금 설정을 찾지 못했어요'); return; } on = !!r.lock_on; has = r.len > 0; q('.lk-h').value = r.hint || ''; draw(note); }); }
  function put(next, note) {
    var p = q('.lk-p').value.trim(); if (p && !/^\d{4,12}$/.test(p)) return err('비밀번호는 숫자 4~12자리로 적어 주세요');
    if (next && !has && !p) return err('비밀번호를 먼저 정해 주세요');
    var bs = o.querySelectorAll('.lk-t,.lk-v'); bs.forEach(function (b) { b.disabled = true; }); msg.style.color = '#8a7f78'; msg.textContent = '저장하는 중…';
    rpc('set_site_lock', { p_blog: blog, p_on: next, p_pw: p || null, p_hint: q('.lk-h').value.trim() })
      .then(function () { return next ? rpc('admin_site_token', { p_blog: blog }).then(keep) : null; })
      .then(function () { return load(note + (p ? ' 비밀번호도 바꿨어요.' : '')); })
      .catch(function (e) { err(e.message === 'login' || e.message === 'not_admin' ? '다시 로그인해 주세요' : '저장하지 못했어요: ' + e.message); })
      .then(function () { bs.forEach(function (b) { b.disabled = false; }); });
  }
  q('.lk-t').onclick = function () { put(!on, on ? '잠금을 껐어요.' : '잠갔어요. 이 기기는 비번 없이 들어와요.'); };
  q('.lk-v').onclick = function () { put(on, '저장했어요.'); };
  load().catch(function (e) { err(e.message === 'login' ? '다시 로그인해 주세요' : '불러오지 못했어요: ' + e.message); });
}
window.RQ_SITELOCK = { panel: panel, admit: admit };
})();
