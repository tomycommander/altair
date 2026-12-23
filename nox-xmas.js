/* nox-xmas.js — 크리스마스 주간(한국 시간 12/18 ~ 12/31)에만 섬에 트리·눈사람·순록·눈 덮인 소나무를 놓아요.
   이 파일(nox-xmas.js)을 지우면 섬은 원래대로 돌아가요 (nox.html은 이 파일이 없으면 그냥 넘어가요).
   미리 보기: 섬 주소 끝에 ?xmas */
(function () {
  var q = location.search; try { q += top.location.search } catch (e) {}
  var k = new Date(Date.now() + 9 * 3600e3);
  var on = /[?&]xmas\b/.test(q) || (k.getUTCFullYear() === 2026 && k.getUTCMonth() === 11 && k.getUTCDate() >= 18);
  if (!on) return;

  var FN = [
'/* ── 크리스마스 (xmas.js) ── 낮은 폴리곤처럼 각진 면 */',
'float xOct(vec2 q){float a=atan(q.y,q.x);float s=6.2831853/8.;a=mod(a+s*.5,s)-s*.5;return length(q)*cos(a);}',
'float xFac(vec3 q,float r){return max(length(q)-r,max(max(abs(q.x),abs(q.y)),abs(q.z))*.97-r*.86)*.95;}',
'float xFac2(vec3 q,float r){return max(xFac(q,r),(abs(q.x)+abs(q.y)+abs(q.z))*.6-r*.98);}',
'float xStar(vec2 q,float r){float a=atan(q.x,q.y);float s=6.2831853/5.;a=mod(a+s*.5,s)-s*.5;q=length(q)*vec2(abs(sin(a)),cos(a));vec2 e=vec2(sin(.6283),cos(.6283))*r;vec2 b=vec2(0.,r*.42);vec2 ba=e-b;vec2 pa=q-b;float h=clamp(dot(pa,ba)/dot(ba,ba),0.,1.);float d=length(pa-ba*h);return d*sign(pa.x*ba.y-pa.y*ba.x)*-1.;}',
'vec2 xTree(vec3 p,float S){p/=S;vec2 r=vec2(box(p-vec3(0.,.09,0.),vec3(.07,.1,.07))*S,28.);',
' for(int i=0;i<4;i++){float fi=float(i);float y0=.12+fi*.27,h=.44,rad=.52-fi*.11;float y=p.y-y0;',
'  float sk=.03*sin(atan(p.z,p.x)*8.)*(1.-y/h);float c=max(xOct(p.xz)-(rad+sk)*(1.-y/h),max(-y,y-h))*.72;r=U(r,vec2(c*S,20.));',
'  float rb=xOct(p.xz)-(rad*(1.-.1/h))+.005;float band=max(abs(rb)-.022,abs(y-.1+.03*sin(atan(p.z,p.x)*2.+fi))-.018);r=U(r,vec2(band*S*.8,22.));',
'  float a=atan(p.z,p.x)+fi*.4;float sa=6.2831853/7.;float ai=floor(a/sa+.5);float aa=ai*sa;vec3 bp=vec3(cos(aa-fi*.4)*rad*.86,y0+.07,sin(aa-fi*.4)*rad*.86);',
'  r=U(r,vec2(xFac(p-bp,.038)*S,mod(ai+fi,2.)<.5?21.:22.));}',
' vec3 sp=p-vec3(0.,1.36,0.);r=U(r,vec2(max(xStar(sp.xy,.13),abs(sp.z)-.025)*S*.9,29.));',
' return r;}',
'vec2 xPine(vec3 p,float S){p/=S;vec2 r=vec2(box(p-vec3(0.,.06,0.),vec3(.05,.07,.05))*S,28.);',
' for(int i=0;i<3;i++){float fi=float(i);float y0=.08+fi*.22,h=.38,rad=.36-fi*.08;float y=p.y-y0;float c=max(xOct(p.xz)-rad*(1.-y/h),max(-y,y-h))*.72;r=U(r,vec2(c*S,20.));}',
' return r;}',
'vec2 xSnowman(vec3 p){vec2 r=vec2(xFac2(p-vec3(0.,.19,0.),.21),27.);r=U(r,vec2(xFac2(p-vec3(0.,.48,0.),.155),27.));',
' vec3 h=p-vec3(0.,.72,.0);r=U(r,vec2(xFac2(h,.115),27.));',
' vec3 n=h-vec3(0.,0.,.1);float ca=max(length(n.xy)-.022*(1.-n.z/.13),max(-n.z,n.z-.13))*.8;r=U(r,vec2(ca,23.));',
' vec3 ex=vec3(abs(h.x)-.042,h.y-.03,h.z-.1);r=U(r,vec2(box(ex,vec3(.016,.014,.012)),24.));',
' vec3 br=vec3(abs(h.x)-.042,h.y-.065,h.z-.095);br.xy=rot(sign(h.x)*-.45)*br.xy;r=U(r,vec2(box(br,vec3(.026,.006,.008)),24.));',
' r=U(r,vec2(box(vec3(h.x,h.y+.05,h.z-.105),vec3(.016,.005,.008)),24.));',
' for(int i=0;i<3;i++){float fi=float(i);r=U(r,vec2(box(p-vec3(0.,.4+fi*.09,.14+.012*fi*(2.-fi)-.02*fi),vec3(.016,.016,.012)),24.));}',
' vec3 ht=h-vec3(.0,.1,-.01);ht.xy=rot(-.18)*ht.xy;float hat=max(xOct(ht.xz)-.1*(1.-ht.y/.2),max(-ht.y,ht.y-.2))*.75;r=U(r,vec2(hat,23.));',
' r=U(r,vec2(max(xOct(ht.xz)-.11,abs(ht.y-.015)-.022),27.));',
' vec3 ap=vec3(abs(p.x),p.y,p.z);r=U(r,vec2(cap(ap,vec3(.13,.5,0.),vec3(.36,.62,.05),.014),28.));r=U(r,vec2(cap(ap,vec3(.3,.59,.04),vec3(.34,.68,.02),.01),28.));',
' return r;}',
'vec2 xDeer(vec3 p){/* 복셀 순록: 상자만 */',
' vec2 r=vec2(box(p-vec3(0.,.34,0.),vec3(.085,.075,.17)),25.);vec3 lg=vec3(abs(p.x)-.055,p.y-.14,abs(p.z)-.12);r=U(r,vec2(box(lg,vec3(.028,.14,.028)),25.));',
' r=U(r,vec2(box(vec3(abs(p.x)-.055,p.y-.012,abs(p.z)-.12),vec3(.03,.014,.03)),24.));',
' r=U(r,vec2(box(p-vec3(0.,.47,.15),vec3(.05,.1,.045)),25.));r=U(r,vec2(box(p-vec3(0.,.58,.2),vec3(.065,.06,.07)),25.));',
' r=U(r,vec2(box(p-vec3(0.,.56,.29),vec3(.045,.035,.035)),26.));r=U(r,vec2(box(p-vec3(0.,.575,.33),vec3(.022,.018,.012)),21.));',
' r=U(r,vec2(box(vec3(abs(p.x)-.035,p.y-.6,p.z-.27),vec3(.012,.01,.004)),24.));',
' vec3 ea=vec3(abs(p.x)-.085,p.y-.63,p.z-.18);r=U(r,vec2(box(ea,vec3(.03,.015,.012)),25.));',
' vec3 an=vec3(abs(p.x),p.y,p.z-.17);float at=box(an-vec3(.05,.71,0.),vec3(.012,.07,.012));at=min(at,box(an-vec3(.1,.77,0.),vec3(.05,.012,.012)));at=min(at,box(an-vec3(.11,.82,0.),vec3(.012,.05,.012)));at=min(at,box(an-vec3(.15,.84,0.),vec3(.012,.07,.012)));at=min(at,box(an-vec3(.07,.82,0.),vec3(.012,.04,.012)));r=U(r,vec2(at,26.));',
' r=U(r,vec2(box(p-vec3(0.,.41,.13),vec3(.07,.015,.06)),21.));',
' vec3 bl=vec3(abs(p.x)-.04,p.y-.38,p.z-.19);r=U(r,vec2(xFac(bl,.026),22.));r=U(r,vec2(xFac(p-vec3(0.,.37,.205),.026),22.));',
' r=U(r,vec2(box(p-vec3(0.,.38,0.),vec3(.088,.08,.02)),21.));',
' r=U(r,vec2(box(p-vec3(0.,.44,-.19),vec3(.025,.035,.03)),26.));',
' return r;}',
'vec2 xGift(vec3 q,vec3 b,float mt){float bx=box(q,b);vec2 r=vec2(bx,mt);float rb=max(bx-.004,min(abs(q.x)-.012,abs(q.z)-.012));r=U(r,vec2(rb,mt<21.5?22.:21.));return r;}',
'vec2 xmasMap(vec3 p){vec2 r=vec2(1e3,0.);',
' /* 왼쪽 앞 빈 눈밭에 작은 숲처럼: 큰 트리 + 선물 + 소나무 둘, 오른쪽에 눈사람, 앞에 순록 */',
' {vec3 c=p-vec3(-1.2,0.,1.85);float b=length(c-vec3(0.,.95,0.))-1.12;if(b>.1)r=U(r,vec2(b,-1.));else{r=U(r,xTree(c,1.3));',
'  vec3 g=c-vec3(.42,.07,.38);g.xz=rot(.5)*g.xz;r=U(r,xGift(g,vec3(.09,.07,.08),21.));',
'  g=c-vec3(-.38,.05,.45);g.xz=rot(-.3)*g.xz;r=U(r,xGift(g,vec3(.07,.05,.07),22.));',
'  g=c-vec3(.05,.06,.62);g.xz=rot(.15)*g.xz;r=U(r,xGift(g,vec3(.11,.06,.07),24.));',
'  g=c-vec3(.2,.17,.58);g.xz=rot(-.6)*g.xz;r=U(r,xGift(g,vec3(.05,.05,.05),21.));}}',
' {vec3 c=p-vec3(-2.05,0.,1.25);float b=length(c-vec3(0.,.4,0.))-.5;if(b>.1)r=U(r,vec2(b,-1.));else r=U(r,xPine(c,.95));}',
' {vec3 c=p-vec3(-.35,0.,1.3);float b=length(c-vec3(0.,.3,0.))-.4;if(b>.1)r=U(r,vec2(b,-1.));else r=U(r,xPine(c,.72));}',
' {vec3 c=p-vec3(-.05,0.,2.35);c.xz=rot(-.35)*c.xz;float b=length(c-vec3(0.,.45,0.))-.55;if(b>.1)r=U(r,vec2(b,-1.));else r=U(r,xSnowman(c));}',
' {vec3 c=p-vec3(-1.25,0.,3.15);c.xz=rot(-.2)*c.xz;float b=length(c-vec3(0.,.45,.05))-.55;if(b>.1)r=U(r,vec2(b,-1.));else r=U(r,xDeer(c));}',
' return r;}'
  ].join('\n');

  var ALB = [
'if(m<20.5){alb=vec3(.07,.2,.09)*(.75+.4*fbm(p*9.));float sn=smoothstep(.6,.85,n.y+(fbm(p*7.)-.5)*.6)*smoothstep(.42,.62,fbm(p*4.+3.));alb=mix(alb,vec3(.82,.85,.95),sn);}',
'else if(m<21.5){alb=vec3(.62,.03,.04);spec=.8;rough=70.;}',
'else if(m<22.5){alb=vec3(.8,.58,.16);spec=1.4;rough=60.;}',
'else if(m<23.5){alb=vec3(.78,.2,.04);}',
'else if(m<24.5){alb=vec3(.02,.02,.025);spec=.4;}',
'else if(m<25.5){float v=h1(floor(p*48.));alb=mix(vec3(.42,.24,.12),vec3(.62,.4,.22),v);alb=mix(alb,vec3(.33,.17,.09),step(.8,v));}',
'else if(m<26.5){alb=mix(vec3(.82,.74,.52),vec3(.95,.88,.66),h1(floor(p*48.)));}',
'else if(m<27.5){alb=vec3(.82,.86,.96)*(.9+.1*vn(p*30.));}',
'else if(m<28.5){alb=vec3(.22,.12,.06);}',
'else alb=vec3(1.);'
  ].join('\n');

  var EMIS = [
'if(m>28.5)col=vec3(1.,.82,.38)*2.4;',
'if(m>19.5&&m<20.5){vec3 fc=floor(p*30.);float fh=h1(fc+7.);if(fh>.9){float tw=.5+.5*sin(uT*3.+fh*40.);vec3 lc=fh>.97?vec3(1.,.25,.2):(fh>.94?vec3(1.,.8,.35):vec3(.5,.8,1.));col+=lc*tw*1.6*step(length(fract(p*30.)-.5),.32);}}'
  ].join('\n');

  /* ── 트리 오르골: 트리를 누르면 지금 곡 제목 한 줄, 그 줄을 누르면 곡 목록·멈추기 ── */
  (function () {
    var SONGS = [['/music/xmas/1-veni-emmanuel.mp3', 'Veni, veni Emmanuel'], ['/music/xmas/2-o-magnum-mysterium.mp3', 'O magnum mysterium'], ['/music/xmas/3-coventry-carol.mp3', 'Coventry Carol']];
    var TREE = [-1.2, 0, 1.85], TOP = 1.95, R = .75;
    /* 블로그 노래(바깥 창의 오디오)가 있으면 그걸로 같이 틀어요 → 다른 화면으로 가도 이어져요. 섬만 따로 열면 여기 오디오로 */
    function host() { var w = window; try { for (var i = 0; i < 6; i++) { if (w.RQ_MP_AUDIO && w.RQ_XMP) return { a: w.RQ_MP_AUDIO, x: w.RQ_XMP }; if (w.parent === w) break; w = w.parent } } catch (e) {} return null }
    var own = null, ownCur = -1;
    function A() { var h = host(); if (h) return h.a; if (!own) { own = new Audio(); own.preload = 'none'; own.addEventListener('ended', function () { playI((ownCur + 1) % SONGS.length) }) } return own }
    function curI() { var h = host(); if (h) return h.x.idx(h.a); return own && ownCur }
    function playing() { var a = A(); return a && !a.paused && curI() > -1 }
    var box, pill;
    function ui() {
      if (box) return box;
      var st = document.createElement('style');
      st.textContent = '#mpill{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 64px);transform:translate(-50%,6px);z-index:60;padding:7px 14px;border-radius:20px;background:rgba(10,8,8,.72);color:#efe4d2;font:italic 14px/1.2 "IM Fell English","Cormorant Garamond",Georgia,serif;white-space:nowrap;cursor:pointer;opacity:0;pointer-events:none;transition:opacity .35s,transform .35s;border:0}#mpill.on{opacity:1;pointer-events:auto;transform:translate(-50%,0)}' +
        '#mbox{position:fixed;left:50%;bottom:calc(env(safe-area-inset-bottom) + 112px);transform:translate(-50%,8px);z-index:60;width:min(250px,80vw);padding:4px 4px 6px;border-radius:14px;background:rgba(12,10,10,.82);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);color:#efe4d2;font:italic 14px/1.2 "IM Fell English","Cormorant Garamond",Georgia,serif;opacity:0;pointer-events:none;transition:opacity .3s,transform .3s;box-shadow:0 10px 30px rgba(0,0,0,.5)}' +
        '#mbox.on{opacity:1;pointer-events:auto;transform:translate(-50%,0)}' +
        '#mbox .h{display:flex;justify-content:flex-end;height:0}' +
        '#mbox .h button{position:relative;z-index:1;appearance:none;border:0;background:none;color:#8d7f6e;font:13px/1 serif;width:30px;height:30px;cursor:pointer}' +
        '#mbox ol{list-style:none;margin:0;padding:0}' +
        '#mbox li{display:flex;align-items:center;gap:8px;min-height:34px;padding:0 30px 0 10px;border-radius:9px;cursor:pointer}' +
        '#mbox li i{width:14px;font-style:normal;color:#8d7f6e;font-size:12px;text-align:center}' +
        '#mbox li.on{background:rgba(239,228,210,.1);color:#f3c36a}#mbox li.on i{color:#f3c36a}' +
        '#mbox .st{display:block;margin:4px auto 0;appearance:none;border:0;border-radius:12px;background:rgba(239,228,210,.1);color:#efe4d2;font:13px/1 "IM Fell English",Georgia,serif;padding:7px 16px;cursor:pointer}' +
        '#mbox .st:disabled{opacity:.35}';
      document.head.appendChild(st);
      box = document.createElement('div'); box.id = 'mbox'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-label', '오르골');
      box.innerHTML = '<div class="h"><button type="button" class="x" aria-label="닫기">✕</button></div><ol>' +
        SONGS.map(function (s, i) { return '<li data-i="' + i + '"><i>' + (i + 1) + '</i><span>' + s[1] + '</span></li>' }).join('') +
        '</ol><button type="button" class="st">■ 멈추기</button>';
      box.addEventListener('click', function (e) {
        e.stopPropagation();
        var li = e.target.closest('li'); if (li) { playI(+li.getAttribute('data-i')); return }
        if (e.target.closest('.st')) { playI(-1); return }
        if (e.target.closest('.x')) box.classList.remove('on');
      });
      document.body.appendChild(box);
      pill = document.createElement('button'); pill.type = 'button'; pill.id = 'mpill'; pill.onclick = function (e) { e.stopPropagation(); clearTimeout(pill._t); upd(); box.classList.add('on'); pill.classList.remove('on') }; document.body.appendChild(pill);
      return box;
    }
    function upd() { if (!box) return; var c = curI(); if (!playing()) c = -1; box.querySelectorAll('li').forEach(function (li, k) { li.classList.toggle('on', k === c); li.querySelector('i').textContent = k === c ? '♪' : (k + 1) }); box.querySelector('.st').disabled = c < 0 }
    function playI(i) {
      var h = host();
      if (i < 0) { A().pause(); upd(); return }
      if (h) h.x.play(h.a, i); else { ownCur = i; own.src = SONGS[i][0]; var p = own.play(); if (p && p.catch) p.catch(function () {}) }
      setTimeout(upd, 200);
    }
    /* 트리를 누르면: 지금 나오는 노래 제목 한 줄 → 그 줄을 누르면 곡 목록 */
    function tap() { ui(); if (box.classList.contains('on')) { box.classList.remove('on'); return } var c = curI(); pill.textContent = playing() ? '♪ ' + SONGS[c][1] : '♪ 오르골 · 눌러서 고르기'; pill.classList.add('on'); clearTimeout(pill._t); pill._t = setTimeout(function () { pill.classList.remove('on') }, 4000) }
    var btn;
    function mk() {
      btn = document.createElement('button'); btn.type = 'button'; btn.setAttribute('aria-label', '크리스마스 트리 오르골');
      btn.style.cssText = 'position:fixed;z-index:5;background:none;border:0;padding:0;margin:0;cursor:pointer;-webkit-tap-highlight-color:transparent';
      btn.onclick = function (e) { e.stopPropagation(); tap() };
      document.body.appendChild(btn);
      /* 트리 위로 작은 음표가 피어올라요 → 눌러 보면 노래가 나온다는 표시 */
      var ns = document.createElement('style');
      ns.textContent = '#mnotes{position:fixed;z-index:4;width:60px;height:70px;margin-left:-30px;pointer-events:none}' +
        '#mnotes i{position:absolute;bottom:0;left:50%;font:normal 21px/1 "IM Fell English",Georgia,serif;color:#ffe3a0;text-shadow:0 0 8px rgba(255,200,110,.95),0 1px 2px rgba(0,0,0,.9);opacity:0;animation:mnUp 3.6s ease-out infinite}' +
        '#mnotes i:nth-child(2){animation-delay:.9s;font-size:17px}#mnotes i:nth-child(3){animation-delay:1.8s;font-size:19px}#mnotes i:nth-child(4){animation-delay:2.7s;font-size:16px}' +
        '#mnotes.play i{animation-duration:2.6s}' +
        '@keyframes mnUp{0%{opacity:0;transform:translate(-50%,0) rotate(-8deg)}12%{opacity:1}60%{transform:translate(calc(-50% + 10px),-38px) rotate(8deg)}100%{opacity:0;transform:translate(calc(-50% - 8px),-66px) rotate(-6deg)}}';
      document.head.appendChild(ns);
      var notes = document.createElement('div'); notes.id = 'mnotes'; notes.setAttribute('aria-hidden', 'true'); notes.innerHTML = '<i>♪</i><i>♫</i><i>♪</i><i>♬</i>';
      document.body.appendChild(notes); btn._notes = notes;
      (function loop() {
        try {
          var P = window.__noxProj, b = window.__noxBusy && window.__noxBusy();
          if (P && !b) { var a = P(TREE), t = P([TREE[0], TOP, TREE[2]]), s = P([TREE[0] + R, 0, TREE[2]]); var w = Math.max(44, Math.abs(s[0] - a[0]) * 2), h = Math.max(44, a[1] - t[1]); btn.style.left = (a[0] - w / 2) + 'px'; btn.style.top = t[1] + 'px'; btn.style.width = w + 'px'; btn.style.height = h + 'px'; btn.style.display = ''; var nt = btn._notes; if (nt) { nt.style.left = t[0] + 'px'; nt.style.top = (t[1] - 74) + 'px'; nt.style.display = ''; nt.classList.toggle('play', playing()) } }
          else { btn.style.display = 'none'; if (btn._notes) btn._notes.style.display = 'none' }
        } catch (e) {}
        requestAnimationFrame(loop);
      })();
    }
    if (document.body) mk(); else document.addEventListener('DOMContentLoaded', mk);
    addEventListener('pagehide', function () { try { own && own.pause() } catch (e) {} });
  })();

  window.RQ_XMAS = {
    on: true,
    patch: function (fs) {
      var a = fs.indexOf('vec2 map(vec3 p){');
      if (a < 0) return fs;
      var e = fs.indexOf('\n return r;}', a);
      if (e < 0) return fs;
      var out = fs.slice(0, a) + FN + '\n' + fs.slice(a, e) + '\n r=U(r,xmasMap(p));' + fs.slice(e);
      out = out.replace('  if(m<1.5)alb=stoneC(p,n,1.);', '  if(m>19.5){' + ALB + '}\n  else if(m<1.5)alb=stoneC(p,n,1.);');
      out = out.replace('  if(m>5.5&&m<6.5)col=vec3(1.,.72,.38)*1.6;', '  if(m>5.5&&m<6.5)col=vec3(1.,.72,.38)*1.6;\n' + EMIS);
      return out;
    }
  };
})();
