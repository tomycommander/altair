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
    if (window.RQH_TOKEN) return window.RQH_TOKEN().catch(function () { return null; });   /* 글쓰기 쪽과 같은 열쇠 받기를 같이 써요 */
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
        .then(function () { setTimeout(load, parent ? 0 : 7600); if (parent) return; box.querySelector('.rqg-t').value = ''; go.disabled = false; cfTell({ rq: 'confess-ok' }); })
        .catch(function (e) {
          go.disabled = false; try { sessionStorage.removeItem('rq-cf-go'); } catch (er) {}
          var m = String(e.message), why = /too_many/.test(m) ? '너무 많이 썼어요. 잠시 뒤에 다시 해 주세요' : /too_long/.test(m) ? '글이 너무 길어요' : /locked/.test(m) ? '블로그가 잠겨 있어요' : '등록이 안 됐어요. 다시 눌러 주세요';
          if (!parent) cfTell({ rq: 'confess-err', msg: why });   /* 고해실 화면 안에 빨간 글씨로 */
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
  /* ===== 방명록 맨 위 = PS1 고해실 화면(confess.html?inline)이 바로 떠 있어요 =====
     고해실에서 confiteor → 숨겨 둔 글쓰기 칸에 채워서 등록(MEA CULPA 효과 그대로) → 결과를 고해실에 알려 줘요 */
  var cfr = null, cfin = null;
  function cfTell(m) { [cfin, cfr].forEach(function (f) { try { if (f && f.contentWindow) f.contentWindow.postMessage(m, '*'); } catch (e) {} }); }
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
  function cfMount() {
    if (cfin || !art.parentNode) return;
    var w = document.createElement('div'); w.className = 'rqcf-screen';
    cfin = document.createElement('iframe'); cfin.src = '/confess.html?inline'; cfin.title = '고해실'; cfin.setAttribute('allow', 'autoplay');
    w.appendChild(cfin); art.parentNode.insertBefore(w, art);
  }
  window.addEventListener('message', function (e) {
    var d = e.data || {}, src = cfin && e.source === cfin.contentWindow ? cfin : (cfr && e.source === cfr.contentWindow ? cfr : null);
    if (!src) return;
    if (d.rq === 'confess-ready') { src.contentWindow.postMessage({ rq: 'confess-init', admin: ADMIN }, '*'); return; }
    if (d.rq === 'confess-close') { if (src === cfr) cfClose(); return; }
    if (d.rq === 'confess-down') { var tb = art.querySelector('.tt-box-total') || art; window.scrollTo({ top: tb.getBoundingClientRect().top + window.pageYOffset - 90, behavior: 'smooth' }); return; }
    if (d.rq === 'confess-send') {
      var box = art.querySelector('.tt-comment-cont > .rp-form');
      if (src === cfr) cfClose();
      if (!box) { cfTell({ rq: 'confess-err', msg: '방명록을 아직 불러오는 중이에요. 잠시 뒤 다시 눌러 주세요' }); return; }
      var n = box.querySelector('.rqg-n'), p = box.querySelector('.rqg-p'), t = box.querySelector('.rqg-t'), cb = box.querySelector('.rqg-s'), lab = box.querySelector('.tt-xe-label');
      if (!ADMIN) n.value = d.name || ''; if (p) p.value = d.pw || ''; t.value = d.body || '';
      cb.checked = !!d.secret; lab.classList.toggle('checked', cb.checked);
      setTimeout(function () { box.querySelector('.rqg-go').click(); }, 60);
    }
  });
  document.addEventListener('click', function (e) {
    if (!e.target.closest || !e.target.closest('.guest-write-btn')) return;
    e.preventDefault(); cfOpen();
  });
  /* 도트 글씨(Galmuri) + 방명록 글을 PS1 대화창처럼 */
  if (!document.getElementById('rqGalmuri')) { var gl = document.createElement('link'); gl.id = 'rqGalmuri'; gl.rel = 'stylesheet'; gl.href = 'https://cdn.jsdelivr.net/npm/galmuri@latest/dist/galmuri.css'; document.head.appendChild(gl); }
  art.classList.add('rqps');
  /* 방명록 화면은 확대되지 않게 (칸을 눌렀을 때 자동 확대 · 두 손가락 확대) */
  document.querySelectorAll('meta[name=viewport]').forEach(function (m) { m.setAttribute('content', 'width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no, viewport-fit=cover'); });
  ['gesturestart', 'gesturechange'].forEach(function (ev) { document.addEventListener(ev, function (e) { e.preventDefault(); }, { passive: false }); });
  (function () {
    var P = 'html body#tt-body-guestbook article.guestbook.rqps.rqps.rqps ', F = '"Galmuri11","DotGothic16",monospace', F9 = '"Galmuri9","Galmuri11",monospace';
    var BV = 'border:3px solid!important;border-color:#d8d0c0 #4a4058 #4a4058 #d8d0c0!important;', IN = 'border:2px solid!important;border-color:#4a4058 #d8d0c0 #d8d0c0 #4a4058!important;border-radius:0!important;';
    var css = [
      'html body#tt-body-guestbook .rqcf-screen{position:relative;box-sizing:border-box;width:100%;max-width:720px;margin:40px auto 34px;height:min(660px,calc(100vh - 140px));height:min(660px,calc(100svh - 140px));min-height:540px;' + BV + 'box-shadow:0 0 0 2px #000,6px 6px 0 rgba(0,0,0,.85);background:#000}',
      'html body#tt-body-guestbook .rqcf-screen iframe{display:block;width:100%;height:100%;border:0;background:#000}',
      P + '.tt-comment-cont > .rp-form{display:none!important}',
      P + '.tt-box-total{display:inline-flex!important;align-items:center!important;gap:10px!important;width:auto!important;margin:0 0 24px!important;padding:7px 12px 6px!important;border:2px solid!important;border-color:#d8d0c0 #4a4058 #4a4058 #d8d0c0!important;background:#14101c!important;box-shadow:0 0 0 2px #000!important;font:12px/1 ' + F + '!important;letter-spacing:.2em!important;color:#c8a060!important;-webkit-font-smoothing:none}',
      P + '.tt-box-total::before{content:"\\2720";color:#d0303a;letter-spacing:0}',
      P + '.tt-box-total .tt_num_g{color:#fff6e0!important}',
      P + '.tt-list-reply,' + P + '.tt-list-reply-comment{list-style:none!important}',
      P + '.tt-item-reply{margin:0 0 28px!important;padding:0!important;border:0!important;background:none!important;list-style:none!important}',
      P + '.tt-wrap-cmt{position:relative!important;display:block!important;margin:0!important;padding:22px 14px 8px!important;' + BV + 'border-radius:0!important;background:repeating-linear-gradient(0deg,#0a0812 0 2px,#0d0a18 2px 4px)!important;box-shadow:0 0 0 2px #000,inset 0 0 0 2px #000,inset 0 0 0 3px #6a2030,5px 5px 0 rgba(0,0,0,.8)!important;min-height:0!important;-webkit-font-smoothing:none}',
      P + '.tt-wrap-cmt .tt-box-thumb{display:none!important}',
      P + '.tt-wrap-info{position:absolute!important;left:10px!important;top:-15px!important;display:block!important;max-width:calc(100% - 34px)!important;margin:0!important;padding:5px 10px 4px!important;background:#2a0c14!important;border:2px solid!important;border-color:#d8d0c0 #4a4058 #4a4058 #d8d0c0!important;box-shadow:0 0 0 2px #000!important;line-height:1!important;white-space:nowrap!important;overflow:hidden!important;text-overflow:ellipsis!important}',
      P + '.tt-link-user,' + P + '.tt-link-user::before{font:12px/1 ' + F + '!important;letter-spacing:.08em!important;color:#f0e0b0!important;font-style:normal!important;text-decoration:none!important;text-shadow:1px 1px 0 #000!important}',
      P + '.tt-link-user.rq-pere{font-size:0!important}',
      P + '.tt-link-user.rq-pere::before{content:"MON P\\00C8RE"!important;color:#ffb0a0!important;letter-spacing:.2em!important}',
      P + '.rqg-sec{display:inline-block;margin-left:6px;color:#f0d080;opacity:.9}',
      P + '.tt-wrap-desc{margin:2px 0 0!important;padding:0!important}',
      P + '.tt_desc{margin:0!important;font:13px/1.8 ' + F + '!important;color:#fff6e0!important;text-shadow:1px 1px 0 #000!important;word-break:keep-all!important;overflow-wrap:anywhere!important}',
      P + '.tt_wrap_write{display:flex!important;flex-wrap:wrap!important;align-items:center!important;gap:0 2px!important;margin:8px 0 0!important;padding:4px 0 0!important;border:0!important;border-top:1px dashed #3a3048!important}',
      P + '.tt_date{margin-right:auto!important;font:10px/1 ' + F9 + '!important;letter-spacing:.06em!important;color:#8a7a68!important}',
      P + '.tt-link-comment{position:relative!important;display:inline-flex!important;align-items:center!important;min-height:32px!important;padding:0 6px 0 18px!important;font:11px/1 ' + F + '!important;color:#e6d6bb!important;text-decoration:none!important;text-shadow:1px 1px 0 #000!important;-webkit-tap-highlight-color:transparent}',
      P + '.tt-link-comment *{font:inherit!important;color:inherit!important;text-decoration:none!important}',
      P + '.tt-link-comment::before{content:"\\25B6";position:absolute;left:4px;top:50%;margin-top:-6px;font:10px/12px ' + F + ';color:#f0d080;opacity:0}',
      P + '.tt-link-comment:hover::before,' + P + '.tt-link-comment:active::before,' + P + '.tt-link-comment:focus::before{opacity:1;animation:rqpsH .4s steps(2) infinite alternate}',
      P + '.tt-link-comment:active{color:#fff!important}',
      '@keyframes rqpsH{to{transform:translateX(-3px)}}',
      P + '.tt-list-reply-comment{margin:18px 0 0 18px!important;padding:0!important;border:0!important;background:none!important}',
      P + '.tt-list-reply-comment .tt-item-reply{margin:0 0 6px!important}',
      P + '.tt-list-reply-comment .tt-wrap-cmt{padding:20px 12px 6px!important;background:repeating-linear-gradient(0deg,#120608 0 2px,#17080c 2px 4px)!important;box-shadow:0 0 0 2px #000,inset 0 0 0 2px #000,inset 0 0 0 3px #a88a55,4px 4px 0 rgba(0,0,0,.8)!important}',
      P + '.tt-list-reply-comment .tt-wrap-info{background:#3a0a10!important}',
      P + '.tt-list-reply-comment .tt_desc{font-style:normal!important;color:#f4e2d0!important}',
      P + '.rqg-slot .tt-area-write{display:block!important;margin:12px 0 4px!important;padding:12px!important;' + IN + 'background:#000!important;box-shadow:none!important}',
      P + '.rqg-slot .tt-area-write::before{display:none!important;content:none!important}',
      P + '.rqg-slot .tt-box-account{display:flex!important;gap:8px!important;margin:0 0 8px!important;padding:0!important}',
      P + '.rqg-slot .tt-box-textarea,' + P + '.rqg-slot .tt-inner-g{display:block!important;margin:0!important;padding:0!important;border:0!important;background:none!important}',
      P + '.rqg-slot input[type=text],' + P + '.rqg-slot input[type=password],' + P + '.rqg-slot textarea{display:block!important;flex:1 1 0!important;min-width:0!important;width:100%!important;box-sizing:border-box!important;height:38px!important;min-height:0!important;margin:0!important;padding:6px 8px!important;' + IN + 'background:#0a0a0a!important;color:#f4ecdf!important;font:16px/1.5 ' + F + '!important;box-shadow:none!important;-webkit-appearance:none!important;outline:none!important}',
      P + '.rqg-slot textarea{height:84px!important;resize:none!important}',
      P + '.rqg-slot input:focus,' + P + '.rqg-slot textarea:focus{border-color:#806040 #f0d080 #f0d080 #806040!important}',
      P + '.rqg-slot input::placeholder,' + P + '.rqg-slot textarea::placeholder{color:#7a6a58!important;font-style:normal!important}',
      P + '.rqg-slot .tt-box-write{display:flex!important;align-items:center!important;justify-content:flex-end!important;gap:4px!important;margin:8px 0 0!important;padding:0!important;border:0!important}',
      P + '.rqg-slot .tt-xe-label{display:flex!important;align-items:center!important;gap:5px!important;margin:0 auto 0 0!important;transform:none!important;font:11px ' + F + '!important;color:#e6d6bb!important}',
      P + '.rqg-slot .tt-xe-label svg{width:13px!important;height:13px!important}',
      P + '.rqg-slot .tt-xe-label.checked{color:#f0d080!important}',
      P + '.rqg-slot .tt-btn_register,' + P + '.rqg-slot .tt-btn-cancel{position:relative!important;flex:none!important;width:auto!important;min-width:0!important;height:auto!important;min-height:34px!important;margin:0!important;padding:0 6px 0 18px!important;border:0!important;border-radius:0!important;background:none!important;box-shadow:none!important;color:#f4ecdf!important;font:14px/1 ' + F + '!important;letter-spacing:.06em!important;text-shadow:1px 1px 0 #000!important;-webkit-appearance:none!important;cursor:pointer}',
      P + '.rqg-slot .tt-btn_register::after{content:"\\B4F1\\B85D"!important;font:14px/1 ' + F + '!important;letter-spacing:.06em!important}',
      P + '.rqg-slot .tt-btn_register:not(.rqg-delgo){font-size:0!important}',
      P + '.rqg-slot .tt-btn_register.rqg-delgo{font-size:14px!important}',
      P + '.rqg-slot .tt-btn_register.rqg-delgo::after{content:none!important}',
      P + '.rqg-slot .tt-btn_register::before{content:"\\25B6";position:absolute;left:3px;top:50%;margin-top:-6px;font:10px/12px ' + F + ';color:#f0d080;animation:rqpsH .4s steps(2) infinite alternate}',
      P + '.rqg-msg{font:11px/1.5 ' + F + '!important;color:#ff8f80!important}',
      /* 자막 띠(C): 상자 없이 검은 띠 + 위아래 금줄, 이름은 빨간 대사 이름 */
      P + '.tt-item-reply{margin:0 0 14px!important}',
      P + '.tt-wrap-cmt{padding:10px 14px 6px!important;border:0!important;border-top:1px solid #a88a55!important;border-bottom:1px solid #a88a55!important;border-radius:0!important;background:linear-gradient(90deg,rgba(0,0,0,0),rgba(0,0,0,.92) 12%,rgba(0,0,0,.92) 88%,rgba(0,0,0,0))!important;box-shadow:none!important}',
      P + '.tt-wrap-info{position:static!important;display:inline-block!important;max-width:100%!important;margin:0 0 4px!important;padding:0!important;background:none!important;border:0!important;box-shadow:none!important}',
      P + '.tt-link-user,' + P + '.tt-link-user::before{color:#ff5a5a!important;letter-spacing:.06em!important}',
      P + '.tt-wrap-info::after{content:" :";font:12px ' + F + ';color:#ff5a5a}',
      P + '.tt_desc{color:#fff!important;text-shadow:2px 2px 0 #000!important}',
      P + '.tt_wrap_write{border-top:0!important;margin-top:2px!important}',
      P + '.tt-list-reply-comment{margin:8px 0 0 26px!important}',
      P + '.tt-list-reply-comment .tt-wrap-cmt{padding:10px 14px 6px!important;border-top:1px solid #6a2030!important;border-bottom:1px solid #6a2030!important;background:linear-gradient(90deg,rgba(40,0,6,0),rgba(40,0,6,.9) 12%,rgba(40,0,6,.9) 88%,rgba(40,0,6,0))!important;box-shadow:none!important}',
      P + '.tt-list-reply-comment .tt-wrap-info{background:none!important}',
      P + '.tt-list-reply-comment .tt-link-user.rq-pere::before,' + P + '.tt-list-reply-comment .tt-link-user.rq-pere ~ *,' + P + '.tt-list-reply-comment .tt-wrap-info::after{color:#f0d080!important}'
    ].join('\n');
    var st = document.createElement('style'); st.id = 'rqps-css'; st.textContent = css; document.head.appendChild(st);
  })();
  cfMount();
  /* 방명록 맨 아래 배너칸 */
  (function () { var sb = document.createElement('script'); sb.src = '/rq-banner.js?v=1'; document.head.appendChild(sb); })();
  art.innerHTML = '<p style="text-align:center;padding:30px 0;color:#6f655f;font:italic 13px \'Cormorant Garamond\',serif;letter-spacing:.2em">— lectio —</p>';
  bearer().then(function (t) {
    if (!t) return false;
    return fetch(U + '/rest/v1/rpc/is_admin', { method: 'POST', headers: { apikey: K, Authorization: 'Bearer ' + t, 'Content-Type': 'application/json' }, body: '{}' }).then(function (r) { return r.ok ? r.json() : false; });
  }).catch(function () { return false; }).then(function (a) { ADMIN = a === true; cfTell({ rq: 'confess-init', admin: ADMIN }); load(); });
})();
