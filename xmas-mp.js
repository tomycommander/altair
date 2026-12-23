/* xmas-mp.js — 크리스마스 주간(한국 시간 2026-12-18 ~ 12-31)에는 블로그 첫 손길에 크리스마스 노래(트리 오르골 3곡)가 먼저 나와요.
   기존 플리는 아래 플레이어 목록이나 성가대에서 직접 고르면 나오고, 그 뒤로는 그 플리가 이어져요.
   이 파일을 지우면 원래대로 (템플릿의 press() 안 걸쇠는 RQ_XMP 가 없으면 그냥 넘어가요). 미리 보기: ?xmas */
(function () {
  var q = location.search; try { q += top.location.search } catch (e) {}
  var k = new Date(Date.now() + 9 * 3600e3);
  if (!(/[?&]xmas\b/.test(q) || (k.getUTCFullYear() === 2026 && k.getUTCMonth() === 11 && k.getUTCDate() >= 18))) return;

  var S = [['/music/xmas/1-veni-emmanuel.mp3', 'Veni, veni Emmanuel'], ['/music/xmas/2-o-magnum-mysterium.mp3', 'O magnum mysterium'], ['/music/xmas/3-coventry-carol.mp3', 'Coventry Carol']];
  function idxOf(a) { var s = ''; try { s = decodeURIComponent(a.currentSrc || a.src || '') } catch (e) { s = a.src || '' } for (var i = 0; i < S.length; i++) if (s.indexOf(S[i][0]) > -1) return i; return -1 }
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, v) } catch (e) {} }
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); v === null ? localStorage.removeItem(k) : localStorage.setItem(k, v) } catch (e) {} }
  var bound = [];
  function title(i) { try { var t = document.getElementById('mpTitle'), n = document.getElementById('mpNow'); if (t) t.textContent = '♪ ' + S[i][1]; if (n) n.textContent = S[i][1] } catch (e) {} }
  function bind(a) {
    if (bound.indexOf(a) > -1) return; bound.push(a);
    a.addEventListener('timeupdate', function () {
      var i = idxOf(a); if (i < 0) return;
      if (isFinite(a.duration) && a.duration - a.currentTime < 1.2) a.__rqAdv = Date.now();   /* 원래 플레이어가 다음 곡(기존 플리)으로 못 넘기게 */
      ls('xmp-resume', JSON.stringify({ i: i, t: a.currentTime || 0, at: Date.now() }));
    });
    a.addEventListener('ended', function () { var i = idxOf(a); if (i < 0) return; a.__rqAdv = Date.now(); play(a, (i + 1) % S.length, 0) });
    a.addEventListener('play', function () { var i = idxOf(a); if (i < 0) ss('xmp-reg', '1'); else { ss('xmp-reg', null); title(i) } });   /* 기존 곡을 직접 틀면 그 뒤로는 기존 플리 */
    a.addEventListener('loadstart', function () { var i = idxOf(a); if (i > -1) setTimeout(function () { title(i) }, 0) });
  }
  function play(a, i, t) {
    bind(a); a.src = S[i][0];
    if (t) { var sk = function () { a.removeEventListener('loadedmetadata', sk); try { if (t < a.duration - 2) a.currentTime = t } catch (e) {} }; a.addEventListener('loadedmetadata', sk) }
    var p = a.play(); if (p && p.catch) p.catch(function () {}); title(i);
  }
  window.RQ_XMP = {
    songs: S,
    /* 템플릿 press() 에서 불러요: 처리했으면 true */
    press: function (a) { return false; /* 2026-12-24: 첫 재생은 원래 플리로 (크리스마스 곡은 트리 오르골에서만) */
      if (!a || ss('xmp-reg') === '1') return false;
      var r = null; try { r = JSON.parse(ls('xmp-resume') || 'null') } catch (e) {}
      var i = 0, t = 0; if (r && Date.now() - r.at < 30 * 60 * 1000 && r.i >= 0 && r.i < S.length) { i = r.i; t = r.t }
      try { a.volume = 0 } catch (e) {}
      play(a, i, t); try { ls('mp-off', null) } catch (e) {}
      var v = 0, iv = setInterval(function () { v = Math.min(1, v + .05); try { a.volume = v } catch (e) {} if (v >= 1) clearInterval(iv) }, 100);
      return true;
    },
    play: function (a, i) { ss('xmp-reg', null); play(a, i, 0) },
    idx: idxOf,
    bind: bind
  };
  /* 이미 크리스마스 노래가 나오고 있는 오디오(다른 화면에서 이어진 것)도 붙잡아요 */
  var tries = 0, iv = setInterval(function () { var a = window.RQ_MP_AUDIO; if (a) { bind(a); if (idxOf(a) > -1) title(idxOf(a)); clearInterval(iv) } else if (++tries > 40) clearInterval(iv) }, 250);
})();
