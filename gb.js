/* ✠ 개인홈 방명록 — 티스토리 방명록과 같은 모양(tt-*)으로 Supabase 방명록을 그려요.
   스킨의 '고해' 효과(MEA CULPA), Sœur / MON PÈRE 이름표가 그대로 붙어요. */
(function () {
  var C = window.RQH_CFG || {}, U = (C.url || '').replace(/\/+$/, ''), K = C.key, BLOG = C.blog || 'reliquary';
  var art = document.querySelector('article.guestbook');
  if (!art || !U) return;
  var PRIEST = 'Sang du Christ !';   /* 냥이(관리자)로 쓰면 이 이름으로 올라가서 — MON PÈRE — 로 보여요 */
  var SK = 'rqh-sess-' + U;

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function dt(d) {
    var p = new Intl.DateTimeFormat('ko-KR', { timeZone: 'Asia/Seoul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date(d)), o = {};
    p.forEach(function (x) { o[x.type] = x.value; });
    return o.year + '.' + o.month + '.' + o.day + ' ' + o.hour + ':' + o.minute;
  }
  /* 관리자 로그인(✠ scriptorium)이 되어 있으면 그 열쇠로 보내요 */
  function bearer() {
    var s = null; try { s = JSON.parse(localStorage.getItem(SK) || 'null'); } catch (e) {}
    if (!s) return Promise.resolve(null);
    if (Date.now() < s.exp) return Promise.resolve(s.at);
    return fetch(U + '/auth/v1/token?grant_type=refresh_token', { method: 'POST', headers: { apikey: K, 'Content-Type': 'application/json' }, body: JSON.stringify({ refresh_token: s.rt }) })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (j) {
        if (!j || !j.access_token) { try { localStorage.removeItem(SK); } catch (e) {} return null; }
        try { localStorage.setItem(SK, JSON.stringify({ at: j.access_token, rt: j.refresh_token, exp: Date.now() + (j.expires_in || 3600) * 1000 - 60000 })); } catch (e) {}
        return j.access_token;
      }).catch(function () { return null; });
  }
  function rpc(fn, body) {
    return bearer().then(function (t) {
      return fetch(U + '/rest/v1/rpc/' + fn, { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + (t || K), 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
        .then(function (r) { return r.text().then(function (x) { if (!r.ok) throw new Error(x || String(r.status)); return x ? JSON.parse(x) : null; }); });
    });
  }
  var ADMIN = false;

  var LOCK = '<svg viewBox="0 0 24 24" class="secret-icon" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="5" y="11" width="14" height="9" rx="1"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>';
  function form(reply) {
    return '<div class="rp-form"><div class="tt-area-write">' +
      (ADMIN ? '<div class="tt-box-account"><input type="text" class="rqg-n" value="' + esc(PRIEST) + '" readonly></div>'
             : '<div class="tt-box-account"><input type="text" class="rqg-n" placeholder="Sœur — 이름" maxlength="30"><input type="password" class="rqg-p" placeholder="비밀번호" maxlength="30" autocomplete="new-password"></div>') +
      '<div class="tt-box-textarea"><div class="tt-inner-g"><textarea class="tt-cmt rqg-t" maxlength="3000" placeholder="' + (reply ? '답글을 써 주세요' : 'Bénissez-moi, mon Père, car j\'ai péché…') + '"></textarea></div></div>' +
      '<div class="tt-box-write"><label class="tt-xe-label"><input type="checkbox" class="rqg-s" style="display:none"><span class="secret-btn">' + LOCK + '비밀글</span></label>' +
      (reply ? '<button type="button" class="tt-btn-cancel rqg-x">취소</button>' : '') +
      '<button type="button" class="tt-btn_register rqg-go">등록</button></div>' +
      '<p class="rqg-msg" style="display:none;margin:8px 0 0;font:12px \'Nanum Myeongjo\',serif;color:#c43"></p></div></div>';
  }
  function item(g, kids) {
    var body = g.body == null ? '<span style="font-style:italic;opacity:.6">— secretum — 비밀글이에요</span>' : esc(g.body).replace(/\n/g, '<br>');
    return '<li class="tt-item-reply" data-id="' + g.id + '"><div class="tt-wrap-cmt">' +
      '<div class="tt-box-thumb"><span class="tt-thumbnail"></span></div>' +
      '<div class="tt-wrap-info"><a class="tt-link-user">' + esc(g.name) + '</a>' + (g.is_secret ? ' <span class="rqg-sec" title="비밀글">' + LOCK.replace('class="secret-icon"', 'style="width:11px;height:11px;vertical-align:-1px;opacity:.6"') + '</span>' : '') + '</div>' +
      '<div class="tt-wrap-desc"><p class="tt_desc">' + body + '</p></div>' +
      '<div class="tt_wrap_write"><span class="tt_date">' + dt(g.created_at) + '</span>' +
      (g.parent_id ? '' : ' <a href="#" class="tt-link-comment rqg-re"><span class="tt_txt_g">답글</span></a>') +
      ' <a href="#" class="tt-link-comment rqg-del"><span class="tt_txt_g">지우기</span></a></div>' +
      '<div class="rqg-slot"></div></div>' +
      (kids && kids.length ? '<ul class="tt-list-reply-comment">' + kids.map(function (k) { return item(k); }).join('') + '</ul>' : '') + '</li>';
  }
  function bindForm(box, parent) {
    var go = box.querySelector('.rqg-go'), msg = box.querySelector('.rqg-msg'), lab = box.querySelector('.tt-xe-label'), cb = box.querySelector('.rqg-s');
    function say(s) { msg.textContent = s; msg.style.display = s ? 'block' : 'none'; }
    lab.addEventListener('click', function (e) { e.preventDefault(); cb.checked = !cb.checked; lab.classList.toggle('checked', cb.checked); });
    var x = box.querySelector('.rqg-x'); if (x) x.onclick = function () { box.remove(); };
    go.onclick = function () {
      var n = box.querySelector('.rqg-n').value.trim(), t = box.querySelector('.rqg-t').value.trim(), p = box.querySelector('.rqg-p');
      if (!n || !t || (p && !p.value)) { say(p ? '이름·비밀번호·내용을 모두 써 주세요' : '내용을 써 주세요'); return; }
      go.disabled = true; say('');
      rpc('add_guestbook', { p_blog: BLOG, p_name: n, p_body: t, p_secret: cb.checked, p_pw: p ? p.value : null, p_parent: parent || null, p_token: window.RQ_TOKEN || null })
        .then(function () { setTimeout(load, parent ? 0 : 7600); if (parent) return; box.querySelector('.rqg-t').value = ''; go.disabled = false; })
        .catch(function (e) {
          go.disabled = false; try { sessionStorage.removeItem('rq-cf-go'); } catch (er) {}
          var m = String(e.message);
          say(/too_many/.test(m) ? '너무 많이 썼어요. 잠시 뒤에 다시 해 주세요' : /too_long/.test(m) ? '글이 너무 길어요' : /locked/.test(m) ? '블로그가 잠겨 있어요' : '등록이 안 됐어요. 다시 눌러 주세요');
        });
    };
  }
  function load() {
    rpc('list_guestbook', { p_blog: BLOG, p_token: window.RQ_TOKEN || null }).then(function (rows) { draw(rows || []); })
      .catch(function () { art.innerHTML = '<p style="text-align:center;padding:30px 0;color:#8a7f78">방명록을 불러오지 못했어요. 새로고침 해 주세요</p>'; });
  }
  function draw(rows) {
    var tops = rows.filter(function (r) { return !r.parent_id; }).reverse();
    var kids = {}; rows.forEach(function (r) { if (r.parent_id) (kids[r.parent_id] = kids[r.parent_id] || []).push(r); });
    art.innerHTML = '<div class="tt-comment-cont"><div class="tt-box-total"><span class="tt_txt_g">방명록</span><span class="tt_num_g">' + tops.length + '</span></div>' +
      form(false) +
      '<div class="tt-area-reply"><ul class="tt-list-reply">' + tops.map(function (g) { return item(g, kids[g.id]); }).join('') + '</ul></div></div>';
    bindForm(art.querySelector('.rp-form'), null);
  }
  art.addEventListener('click', function (e) {
    var a = e.target.closest('.rqg-re, .rqg-del, .rqg-delgo'); if (!a) return;
    e.preventDefault();
    var li = a.closest('.tt-item-reply'), id = +li.getAttribute('data-id'), slot = li.querySelector('.rqg-slot');
    if (a.classList.contains('rqg-re')) {
      if (slot.querySelector('.rp-form')) { slot.innerHTML = ''; return; }
      slot.innerHTML = form(true); bindForm(slot.querySelector('.rp-form'), id); return;
    }
    if (a.classList.contains('rqg-del')) {
      if (ADMIN) { if (a.dataset.sure) del(id, null, a); else { a.dataset.sure = 1; a.querySelector('span').textContent = '정말 지울까요? 한 번 더 누르기'; } return; }
      if (slot.querySelector('.rqg-dbox')) { slot.innerHTML = ''; return; }
      slot.innerHTML = '<div class="rqg-dbox tt-area-write" style="margin-top:8px"><div class="tt-box-account"><input type="password" class="rqg-dp" placeholder="쓸 때 넣은 비밀번호" maxlength="30"></div><div class="tt-box-write"><button type="button" class="tt-btn_register rqg-delgo" style="font-size:12px!important">지우기</button></div><p class="rqg-msg" style="display:none;margin:6px 0 0;font:12px \'Nanum Myeongjo\',serif;color:#c43"></p></div>';
      return;
    }
    del(id, slot.querySelector('.rqg-dp').value, a);
  });
  function del(id, pw, btn) {
    rpc('delete_guestbook', { p_id: id, p_pw: pw }).then(function (ok) {
      if (ok) { load(); return; }
      var m = btn.closest('.tt-item-reply').querySelector('.rqg-msg'); if (m) { m.textContent = '비밀번호가 맞지 않아요'; m.style.display = 'block'; }
    });
  }
  /* 고해하기 버튼 → PS2 고해실(confess.html) 안에서 쓰기 */
  var cfr = null;
  function cfClose() { if (!cfr) return; cfr.remove(); cfr = null; document.documentElement.style.overflow = ''; }
  function cfOpen() {
    if (cfr) return;
    cfr = document.createElement('iframe');
    cfr.src = '/confess.html'; cfr.title = '고해실';
    cfr.setAttribute('allow', 'autoplay');
    cfr.style.cssText = 'position:fixed;left:0;top:0;width:100%;height:100%;border:0;z-index:2147483600;background:#000';
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(cfr);
  }
  window.addEventListener('message', function (e) {
    var d = e.data || {}; if (!cfr || e.source !== cfr.contentWindow) return;
    if (d.rq === 'confess-ready') { cfr.contentWindow.postMessage({ rq: 'confess-init', admin: ADMIN }, '*'); return; }
    if (d.rq === 'confess-close') { cfClose(); return; }
    if (d.rq === 'confess-send') {
      var box = art.querySelector('.rp-form'); cfClose(); if (!box) return;
      var n = box.querySelector('.rqg-n'), p = box.querySelector('.rqg-p'), t = box.querySelector('.rqg-t'), cb = box.querySelector('.rqg-s'), lab = box.querySelector('.tt-xe-label');
      if (!ADMIN) n.value = d.name || ''; if (p) p.value = d.pw || ''; t.value = d.body || '';
      cb.checked = !!d.secret; lab.classList.toggle('checked', cb.checked);
      t.scrollIntoView({ block: 'center' });
      setTimeout(function () { box.querySelector('.rqg-go').click(); }, 60);
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.guest-write-btn')) return;
    e.preventDefault(); cfOpen();
  });
  art.innerHTML = '<p style="text-align:center;padding:30px 0;color:#6f655f;font:italic 13px \'Cormorant Garamond\',serif;letter-spacing:.2em">— lectio —</p>';
  bearer().then(function (t) {
    if (!t) return false;
    return fetch(U + '/rest/v1/rpc/is_admin', { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: '{}' }).then(function (r) { return r.ok ? r.json() : false; });
  }).catch(function () { return false; }).then(function (a) { ADMIN = a === true; load(); });
})();
