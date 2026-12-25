/* 메타데이터 지우기 (관리자)
   ① 홈에 이미 올라가 있는 사진·영상을 전부 찾아서 숨은 정보(위치·날짜·기기·프롬프트)만 떼고 같은 자리에 도로 넣어요. 주소는 그대로라 글은 안 고쳐도 돼요.
   ② 앞으로 올리는 파일은 올리기 직전에 저절로 지워요 (템플릿 upload()).
   그림은 다시 그리지 않고 파일에서 정보 조각만 잘라 내서 화질이 그대로예요. 사진 방향(돌아감)과 색 정보(ICC)는 남겨요. */
(function () {
'use strict';
if (window.RQ_META) return;
function str(u, a, n) { var s = ''; for (var i = a; i < a + n && i < u.length; i++) s += String.fromCharCode(u[i]); return s; }
function join(L) { var n = 0, o; L.forEach(function (x) { n += x.length; }); o = new Uint8Array(n); n = 0; L.forEach(function (x) { o.set(x, n); n += x.length; }); return o; }
/* EXIF 안: 방향, 위치가 있었는지 */
function exif(u, a, end) {
  var r = { o: 1, gps: false }; try {
    var le = str(u, a, 2) === 'II', d = new DataView(u.buffer, u.byteOffset + a, end - a), p = d.getUint32(4, le), n = d.getUint16(p, le);
    for (var i = 0; i < n; i++) { var q = p + 2 + i * 12, t = d.getUint16(q, le); if (t === 0x112) r.o = d.getUint16(q + 8, le); if (t === 0x8825) { var g = d.getUint32(q + 8, le); r.gps = d.getUint16(g, le) > 1; } }
  } catch (e) {} if (!(r.o >= 1 && r.o <= 8)) r.o = 1; return r;
}
function orient(o) { return new Uint8Array([255, 225, 0, 34, 69, 120, 105, 102, 0, 0, 77, 77, 0, 42, 0, 0, 0, 8, 0, 1, 1, 18, 0, 3, 0, 0, 0, 1, 0, o, 0, 0, 0, 0, 0, 0]); }
function jpeg(u) {
  var L = [u.subarray(0, 2)], p = 2, info = { gps: false }, o = 1, cut = 0;
  while (p < u.length - 1) {
    if (u[p] !== 255) return null; var m = u[p + 1]; if (m === 255) { p++; continue; }
    if (m === 0xD9) { L.push(u.subarray(p, p + 2)); p += 2; if (p < u.length) cut += u.length - p; p = -1; break; }
    var n = u[p + 2] * 256 + u[p + 3], end = p + 2 + n; if (n < 2 || end > u.length) return null;
    if (m === 0xDA) { var q = end; while (q < u.length - 1 && !(u[q] === 255 && u[q + 1] !== 0 && !(u[q + 1] >= 0xD0 && u[q + 1] <= 0xD7))) q++; if (q >= u.length - 1) q = u.length; L.push(u.subarray(p, q)); p = q; continue; }
    var h = str(u, p + 4, 12), drop = false;
    if (m === 0xE1) { drop = true; if (h.slice(0, 4) === 'Exif') { var e = exif(u, p + 10, end); o = e.o; info.gps = info.gps || e.gps; if (n === 34 && o > 1) drop = false; } }   /* 방향만 든 것은 우리가 넣은 것 */
    else if (m === 0xE2) drop = h.slice(0, 11) !== 'ICC_PROFILE'; else if (m === 0xFE || (m >= 0xE3 && m <= 0xED) || m === 0xEF) drop = true;
    if (drop) { cut += n + 2; if (h.slice(0, 4) === 'Exif' && o > 1) L.push(orient(o)); } else L.push(u.subarray(p, end)); p = end;
  }
  return cut ? { u: join(L), i: info } : { same: 1 };
}
function png(u) {
  var L = [u.subarray(0, 8)], p = 8, cut = 0, info = { gps: false, txt: false }; while (p + 12 <= u.length) {
    var n = ((u[p] << 24) | (u[p + 1] << 16) | (u[p + 2] << 8) | u[p + 3]) >>> 0, t = str(u, p + 4, 4), end = p + 12 + n; if (end > u.length) return null;
    if (/^(tEXt|zTXt|iTXt|eXIf|tIME)$/.test(t)) { cut += end - p; if (t === 'eXIf') info.gps = exif(u, p + 8, end - 4).gps; else if (t !== 'tIME') info.txt = true; } else L.push(u.subarray(p, end)); p = end; if (t === 'IEND') { if (p < u.length) cut += u.length - p; break; } }
  return cut ? { u: join(L), i: info } : { same: 1 };
}
function webp(u) {
  var d = new DataView(u.buffer, u.byteOffset, u.length), L = [], p = 12, cut = 0, info = { gps: false }; while (p + 8 <= u.length) {
    var t = str(u, p, 4), n = d.getUint32(p + 4, true), end = Math.min(u.length, p + 8 + n + (n & 1));
    if (t === 'EXIF' || t === 'XMP ') { cut += end - p; if (t === 'EXIF') { var a = p + 8 + (str(u, p + 8, 4) === 'Exif' ? 6 : 0); info.gps = exif(u, a, end).gps; } } else { var c = u.slice(p, end); if (t === 'VP8X') c[8] &= ~0x0C; L.push(c); } p = end; }
  if (!cut) return { same: 1 }; var b = join(L), h = u.slice(0, 12); new DataView(h.buffer).setUint32(4, b.length + 4, true); return { u: join([h, b]), i: info };
}
/* 영상: 정보 상자 이름만 'free'(빈 칸)로 바꾸고 내용을 0으로 — 크기가 안 변해서 재생에 영향이 없어요 */
function video(u0) {
  var u = u0.slice(), d = new DataView(u.buffer), hit = 0, info = { gps: false };
  function wipe(p, end) { if (/xyz|location|loci/i.test(str(u, p, Math.min(end - p, 60000)))) info.gps = true; u.set([102, 114, 101, 101], p + 4); u.fill(0, p + 8, end); hit++; }
  (function walk(a, z, top) { var p = a; while (p + 8 <= z) { var n = d.getUint32(p), t = str(u, p + 4, 4), hd = 8; if (n === 1) { n = Number(d.getBigUint64(p + 8)); hd = 16; } if (n === 0) n = z - p; if (n < hd || p + n > z) return; var end = p + n;
    if (hd === 8 && (t === 'udta' || t === 'meta' || t === 'uuid')) wipe(p, end); else if (t === 'moov' || t === 'trak' || t === 'mdia') walk(p + hd, end);
    else if (/^(mvhd|tkhd|mdhd)$/.test(t)) { var w = u[p + 8] === 1 ? 16 : 8, i, on = 0; for (i = 0; i < w; i++) { if (u[p + 12 + i]) on = 1; u[p + 12 + i] = 0; } if (on) hit++; } p = end; } })(0, u.length);
  return hit ? { u: u, i: info } : { same: 1 };
}
function strip(u) {
  if (u[0] === 255 && u[1] === 0xD8) return jpeg(u); if (str(u, 1, 3) === 'PNG') return png(u); if (str(u, 0, 4) === 'RIFF' && str(u, 8, 4) === 'WEBP') return webp(u);
  if (str(u, 4, 4) === 'ftyp') return /hei|mif1|avif/.test(str(u, 8, 4)) ? null : video(u); return null;
}
function size(b) { return new Promise(function (ok, no) { var i = new Image(), s = URL.createObjectURL(b); i.onload = function () { ok(i.naturalWidth + 'x' + i.naturalHeight); URL.revokeObjectURL(s); }; i.onerror = function () { URL.revokeObjectURL(s); no(new Error('그림')); }; i.src = s; }); }
/* 파일 하나: 바뀐 게 없으면 same. 지운 뒤에도 똑같은 크기로 열리는지 본 것만 돌려줘요 */
function one(b) { return b.arrayBuffer().then(function (a) { var r = strip(new Uint8Array(a)); if (!r) return { skip: 1 }; if (r.same) return r; var n = new Blob([r.u], { type: b.type }); if (/^video/.test(b.type)) return { b: n, i: r.i }; return Promise.all([size(b), size(n)]).then(function (s) { if (s[0] !== s[1]) throw new Error('크기'); return { b: n, i: r.i }; }); }); }
function blob(b) { return one(b).then(function (r) { return r.b || b; }, function () { return b; }); }   /* 올리기 직전 */

function panel(x) {   /* x: { overlay, token, url, key, blog } */
  var o = x.overlay('<div class="rqa-k">PURGATIO</div><h2 class="rqa-h">메타데이터 지우기</h2><p style="margin:0 0 14px;font:14px/1.8 \'Nanum Myeongjo\',serif;color:#b9aea1">홈에 올라가 있는 사진·영상을 전부 살펴서 찍은 위치·날짜·기기 같은 숨은 정보를 지워요. 화질과 주소는 그대로예요.</p><button class="rqa-btn go" type="button" style="width:100%">✠ 전부 지우기</button><div style="height:2px;margin:18px 0 10px;background:rgba(236,228,214,.12)"><i style="display:block;width:0;height:100%;background:#b02a2a"></i></div><p class="st" style="margin:0;font:13px/1.8 \'Nanum Myeongjo\',serif;color:#8a7f78">앞으로 올리는 사진은 올릴 때 저절로 지워져요</p><div class="rqa-list"></div>');
  var B = o.querySelector('.go'), bar = o.querySelector('i'), S = o.querySelector('.st'), L = o.querySelector('.rqa-list'), base = x.url + '/storage/v1/object/';
  function call(u, opt) { return x.token().then(function (t) { opt.headers = Object.assign({ apikey: x.key, Authorization: 'Bearer ' + t }, opt.headers || {}); return fetch(u, opt); }); }
  function list(pre) {
    var all = []; function page(off) { return call(base + 'list/photos', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ prefix: pre, limit: 1000, offset: off, sortBy: { column: 'name', order: 'asc' } }) }).then(function (r) { if (!r.ok) throw new Error('목록'); return r.json(); }).then(function (a) {
      return a.reduce(function (p, f) { return p.then(function () { if (f.id) { all.push({ p: pre + f.name, t: (f.metadata || {}).mimetype || '' }); return; } return list(pre + f.name + '/').then(function (s) { all = all.concat(s); }); }); }, Promise.resolve()).then(function () { return a.length === 1000 ? page(off + 1000) : all; }); }); } return page(0);
  }
  function enc(p) { return p.split('/').map(encodeURIComponent).join('/'); }
  B.onclick = function () {
    B.disabled = true; B.textContent = '지우는 중…'; L.innerHTML = ''; S.textContent = '홈에 있는 파일을 찾는 중…'; var n = 0, gone = 0, gps = 0, bad = 0, F;
    Promise.all([list(x.blog + '/'), list('site/')]).then(function (a) {
      F = a[0].concat(a[1]).filter(function (f) { return /^(image\/(jpeg|png|webp)|video\/)/.test(f.t); });
      return F.reduce(function (p, f) { return p.then(function () {
        if (!o.isConnected) throw new Error('stop'); S.textContent = (n + 1) + ' / ' + F.length + ' 살펴보는 중 · 지운 것 ' + gone + '개. 끝날 때까지 이 창을 열어 두세요';
        return fetch(base + 'public/photos/' + enc(f.p) + '?m=' + Date.now(), { cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('열기'); return r.blob(); }).then(function (b) { return one(b.type === f.t ? b : new Blob([b], { type: f.t })); }).then(function (r) {
          if (!r.b) return; return call(base + 'photos/' + enc(f.p), { method: 'PUT', headers: { 'Content-Type': f.t, 'x-upsert': 'true', 'cache-control': 'max-age=3600' }, body: r.b }).then(function (q) { if (!q.ok) throw new Error('넣기'); gone++; if (r.i.gps) gps++; });
        }).catch(function () { bad++; var e = document.createElement('p'); e.style.cssText = 'margin:6px 0;font-size:12px;color:#d0534a;word-break:break-all'; e.textContent = '못 지움: ' + f.p; L.appendChild(e); }).then(function () { n++; bar.style.width = (n / F.length * 100) + '%'; });
      }); }, Promise.resolve());
    }).then(function () { S.style.color = '#ece4d6'; S.textContent = '✠ 다 했어요. ' + F.length + '개를 살펴보고 ' + (gone ? gone + '개에서 숨은 정보를 지웠어요' + (gps ? ' (찍은 위치가 들어 있던 것 ' + gps + '개)' : '') : '지울 게 없었어요. 전부 깨끗해요') + (bad ? '. ' + bad + '개는 못 지웠으니 다시 눌러 주세요' : ''); B.disabled = false; B.textContent = '✠ 다시 살펴보기'; },
      function (e) { if (e.message === 'stop') return; B.disabled = false; B.textContent = '✠ 전부 지우기'; S.style.color = '#d0534a'; S.textContent = e.message === 'login' ? '로그인이 풀렸어요. 다시 로그인해 주세요' : '파일 목록을 못 불러왔어요. 다시 눌러 주세요'; });
  };
}
window.RQ_META = { blob: blob, one: one, strip: strip, panel: panel };
})();
