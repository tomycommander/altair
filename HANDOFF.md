# altairwith.me 작업 이어가기 — 새 Claude 대화방용 안내

새 대화방에서 "GitHub 저장소 tomycommander/altair 연결하고 HANDOFF.md 먼저 읽어"라고 하면 돼요.

## 다른 Claude 계정에서 이어 할 때 (연결 방법)
1. 그 계정의 claude.ai 설정 → 커넥터에서 GitHub 연결(로그인 tomycommander).
2. 처음 저장소를 열 때 "올리기 권한이 없다"고 나오면 github.com/apps/claude/installations/select_target 에서 tomycommander 고르고 저장소 선택(All repositories 권장) → Install. 이메일 본인 확인이 나오면 Verify via email.
3. 이미 설치돼 있으면 github.com/settings/installations → Claude → Configure 에서 저장소만 추가.
4. 새 대화방에서: "tomycommander/altair 저장소 연결(push)하고 HANDOFF.md 읽고 이어서 해".
이 저장소는 공개라서 이 파일도 누구나 볼 수 있어요. 비밀번호·비밀 키는 절대 적지 말 것.

## 작업하는 방식 (꼭 지키기)
- 답은 항상 한국어로. 사용자는 아이폰·아이패드만 씀(컴퓨터 없음). 모든 기능은 폰에서 작동해야 함.
- 이미 정한 것(배치·기능 위치·파일 연결)은 다시 묻거나 뒤집지 말기. 기존 코드에 있는 건 먼저 확인하고 말하기.
- 설명을 달라고 하면 파일 만들기 전에 글로 먼저 설명.
- 참고 사진은 내용을 베끼지 말고 쓰인 기법(효과)만 가져오기.
- 고친 파일은 zip으로 보내지 말고 Claude가 GitHub main에 직접 올림(Claude GitHub 앱 설치됨). 올리기 전에 한 번 "올릴까요?" 확인.
- 실제 상표 글씨·로고 넣지 않기.
- 결과는 직접 띄워서 확인한 뒤 보여 주기(폰 390x844 기준).

## 사이트 구조
- GitHub Pages 저장소 tomycommander/altair → 도메인 altairwith.me. 티스토리 흔적은 2026-12-20에 전부 뺌.
- 백엔드 Supabase: URL `https://mqjkgnstfjcbtcjhuthh.supabase.co`, 공개 키 `sb_publishable_pOaXzRhf4EoUJBsfWonSwg_NNi2AAB2`, blog 'reliquary', 사진은 storage `photos/site/`.
- `index.html`/`404.html` = 라우터. `t-home / t-post / t-list / t-notice / t-guestbook.html` 템플릿을 불러와 Supabase RPC(list_posts_home, get_post_blog)로 채움.
- 템플릿 5개는 공통 코드(십자가 화면·책·플레이리스트 등)가 같이 들어 있어서, 공통 부분을 고치면 5개 모두 똑같이 고쳐야 함.
- `rq-content.css` = 글 본문 기본 모양(옛 티스토리 편집기 글용).
- 관리자: 사이트 ✠ 문 → 로그인 → 내 글 / 새 글 / 사진 정리(옛 서버에 남은 사진을 Supabase로 옮기기).

## 화면별 정리
- `nox.html` = 첫 화면 "그날 밤" 섬(레이마칭 WebGL, 눈 내림이 기본). 성당 건물 어디를 눌러도 들어감. 데스크톱 꺼짐 방지로 타일 나눠 그리기.
  - 섬 위 군용 단말기를 누르면 카메라가 날아가 붙고 → 로잘리(12)의 폰 메시지를 제3자가 보는 화면(2080.06.25, 2080.07.01 대화). 번역은 괄호 없이 작게.
- 십자가 화면(템플릿 안) 왼쪽 위 "✠ nox illa / 섬으로 돌아가기" 버튼.
- 책(liber vitae) = 16번 Q's sekai 글을 여는 곳. `/16` 주소는 지금 다른 글("수정")이라 쓰지 말 것.
  - 3 칸 채팅 → `/aftermess-3.html`, 12 칸 채팅 → `/aftermess-12.html`(문구 "아, 알테어… 들리시나요."), 3×12 → `/intercept.html`(무전).
  - 채팅에서 돌아가기를 누르면 섬을 건너뛰고 책이 다시 열림(sessionStorage 'rq-back-liber', 30분).
  - 16번 글은 제목·작성일자·분류 숨기고 `qs.css` 꾸밈 그대로.
- `aftermess-3.html` / `aftermess-12.html` = 사용자가 직접 꾸민 채팅 페이지. 편집 막대는 방문자에게 절대 안 보이게(주소 끝 ?edit 일 때만). 열면 WORLD 탭 먼저, Secret 닫힘.
- `relic.html` = 성유물함(PS2 인벤토리). 물건 가운데, ◀▶ 넘기기, 둥둥 뜨는 연출, 폰에서는 가방 패널 사이에 물건, 동그라미 프로필은 얼굴 맞춤. 360도 회전은 하지 않기로 함.
- 플레이리스트(#ant, 수녀 합창): 지금 디자인 그대로 쓰기로 함(바꾸지 말 것). 곡이 끝날 때마다 그 곡 수녀가 쓰러지고, 마지막 곡(v)이 끝나면 도끼에 피.
  - 가사는 재생 바 위치를 따라감. `/lyrics/1.lrc ~ 5.lrc`가 있으면 그 시간표대로.
  - i~iii(Miserere, De Profundis, O vis aeternitatis)은 저작권이 끝난 노래 → 정확한 .lrc를 만들려면 사용자가 mp3를 첨부해야 함(아직 안 받음). iv·v는 저작권 있는 곡이라 가사 넣지 않음.
- 글 속 프롬프트(:: 나 쉼표 많은 문단)에는 복사 버튼이 자동으로 붙음.
- 메뉴 Hôtel-Dieu는 병원 블로그(tomycommander.tistory.com)로 감 — 그대로 둠.

## 2026-12-20 바뀐 것
- relic.html 제단: 가로 화면에서 밀어서 둘러보기(좌우·위아래), 두 손가락/휠로 확대(oZ .5~1.15). 폰 세로는 밀면 좌우 가방 쪽 전환(원래대로).
- 개인홈 노래: 섬·십자가·어디든 첫 손길(click/touchend)에 플레이어가 조용히 커지며 재생(window.__rqPress). 플레이어 일시정지 누르면 localStorage 'mp-off'로 다음부터 자동재생 안 함.
- 노래 나오는 중 화면 이동은 바깥 창(셸) 안쪽 iframe으로 열리고, 넘어갈 때 살짝 어두워졌다 펴짐(#rqShell.rq-on).
- 플레이리스트 가사: LYL 배열(i Miserere 시편51 전체, ii De profundis 시편130, iii O vis aeternitatis 힐데가르트 전체). 줄 길이 비율로 재생 위치에 맞춤(실제 타이밍 아님). /lyrics/N.lrc 있으면 그걸 우선. iv·v는 저작권 곡이라 가사 없음.
- 플레이리스트 악보(SATB): 실제 mp3를 Range로 512KB씩 받아 디코드→FFT로 성부별 음높이를 계산(FEAT, localStorage 'rq-feat2-파일명'에 캐시). 빨간 세로줄=현재 위치, 오른쪽에서 왼쪽으로 흐름. 실패하면 옛 합성음 방식.
- 가사 칸이 두 줄이면 자동으로 늘어남(.lyr.lns).
- 성당(#complies) 들어갈 때 뜨던 'VI « leurs femmes … »' 구절 글씨는 숨김. 대신 섬 화면(nox.html)에 들어올 때마다(처음·돌아올 때 모두) 3초 뜨고 사라짐.
- 묵주(전체 글) PS2 시도: 도트 구슬+금색 커서 → 사용자가 '구려'해서 되돌림. 다음 후보: 구슬은 매끈하게 두고 화면만 PS2 렌더링(번짐·줄무늬·안개·결) — 예시 이미지만 보여 줬고 아직 안 올림(세기 조절 대기). 묵주 원래 색: 구슬·줄 빨강, 십자가·Mysterium 테두리만 금색.
- '처방전 플레이리스트'는 이 사이트가 아니라 병원 블로그(tomycommander.tistory.com, LOVE DENTAL) 이야기 — 섞지 말 것.

- 악보(SATB)는 실제 노래를 음표 단위로 묶어 그림(같은 높이 이어지면 한 음, 짧은 흔들림 무시). 아이폰에서 중간 조각이 안 읽혀 음표가 끊기던 문제 → 조각을 MP3 프레임 시작점(mp3Sync)부터 잘라 읽게 함. realStaff 오류가 나도 가사·나머지는 계속 돌게 try/catch.
- 글 화면: 큰 첫 글자(목판, .bp-ini)는 첫 문단에만(첫 글자가 *·따옴표면 안 붙음). 복사 버튼은 '::' 있는 문단(또는 프롬프트 글의 따옴표 없는 쉼표 많은 문단)에만.
- 글쓰기(scriptorium) 툴바에 'HTML 칸' 추가: 글 일부만 HTML로 넣는 블록(div.rq-html). 누르면 그 칸 HTML만 고치는 창. 책장 꾸밈·복사 버튼은 HTML 칸 안을 건드리지 않음.
- 고해실(confess.html, 방명록 † 고해하기): PS1 느낌으로 — 176줄 저해상도, 15단계 색+디더링, 카메라 칸칸이 떨림, 각진 계단식 테두리 대화창, 도트 글씨(Galmuri, jsdelivr).

- 악보 실제 노래 분석은 아이폰에서 안 돼서(빈 악보) 되돌림: 지금은 예전 합성 가락 방식(if(true)V.forEach…). 분석 코드(FEAT·realStaff)는 남아 있지만 안 씀.
- 노래 안 끊기게: 섬(nox)의 성유물함 링크, 책(Q's sekai)의 3·12 채팅·무전 링크, 성유물함/채팅/무전 화면 안의 링크가 전부 바깥 창 셸(__rqGo) 안에서 열림. relic·aftermess-3·aftermess-12·intercept 맨 위에 셸 알림 스크립트(H.ping) 추가. 셸 안에서도 '/'로 가면 섬이 뜸. 셸 안쪽 창에서 target=_top 같은 사이트 링크도 안쪽에서 열림.

- 악보 위치는 노래 재생 바(MA.currentTime)를 따라감 — 바를 옮기면 그 구간 음을 성가 가락(MEL)대로 미리 채워 그림(staffFill).
- 새로고침 빨라지게: index/404가 첫 화면(home)은 localStorage 'rq-boot-home'에 받아 둔 글 목록으로 바로 그리고 새 목록은 뒤에서 받아 둠. 십자가 화면(stage)은 스킨 스크립트·글꼴을 안 기다리고 바로 시작.

- 방명록(/guestbook): 맨 위에 PS1 고해실(confess.html?inline)이 바로 박혀 뜸(고해하기 단추 없음). confiteor → 숨긴 글쓰기 칸으로 등록(MEA CULPA 효과 그대로) → 고해실에 confess-ok/err 알림, 화면은 안 꺼지고 다음 고해 대기. sortir 자리는 lire(아래 글로 내려감).
- 방명록 글 칸 = '자막 띠'(C안): 검은 띠 위아래 금줄, 이름 빨강 "Sœur 이름 :", 냥이 답글은 붉은 띠·금색 이름. 도트 글씨 Galmuri. CSS는 gb.js 안(rqps-css)에 있음.
- ✎ scriptorium 단추가 rosarium 목록 단추와 겹치던 것: 목록 단추 옆에 붙고, 자리가 없으면 retour 아래 줄로(5개 템플릿 공통).

- 방명록 글 올린 뒤 사죄 화면(absolve, 5개 템플릿 공통): PS1 버전. 뒤 배경 = confess.html?absolve(대화창 없이 장면만, 격자창으로 비스듬히 다가가며 붉어지고 3.4초부터 위 십자가를 올려다봄) + 빨간 섬광 + 'Le Père' 계단식 대화창에 한 글자씩(Ego te absolvo → 성경 구절 → 빨간 Allez en paix). 7.4초 뒤 닫힘, 누르면 바로 닫힘. 예전 MEA CULPA 글자비는 뺌(사용자가 필요 없다고 함). '성수반' 시안은 안 쓰기로 함.

- 고해실(confess.html) 신부: 분홍 덩어리처럼 보이던 것 → 고개 숙인 옆얼굴 검은 실루엣(늘 검정), 고해 뒤엔 신부 뒤 방의 빛이 붉어짐.
- 방명록·고해실 확대 막음: viewport maximum-scale=1,user-scalable=no + gesturestart 막기, 고해실 입력칸 16px(아이폰 자동 확대 방지).

- 글쓰기(scriptorium) 더하기: rq-edx.js — 발췌 사이트(viper.html)에서 가져온 기능을 원래 도구줄 아래 한 줄로(⇄ 바꾸기·글꼴·가−/크기/가＋·밑줄·취소선·굵기·글자색·형광펜·▒ 가리기 11종·정렬·인용·서식 지우기·되돌리기/다시). 5개 템플릿이 쓰기 창 열 때 /rq-edx.js를 불러 RQ_EDX(o, ed) 호출. 가리기(.cz) 글 화면 모양과 새 글꼴 @import는 rq-content.css에. 책장(양피지) 글은 원래 모든 글씨를 잉크색으로 고정 → 새 A(글자색) 단추로 고른 색만 data-rqc 표시가 붙어 보임(예전 글 색·원래 빨강 단추는 그대로 잉크색). 바꾸기 목록은 이 기기 localStorage(rq-rep, rq-repopt).

- 글쓰기 폰 편의(rq-edx.js): 도구줄 두 줄 + [▾ 접기 · 임시저장 · ✠ 올리기 · ✕]를 위에 붙어 따라오는 묶음(.rqx-dock)으로, 폰에선 줄마다 옆으로 밀기. 쓰는 동안 화면 확대 막기(viewport) · 떠 있는 사이트 단추(nox illa 등) 숨김 · 본문/HTML 칸 글씨 16px. HTML 칸: 'HTML 칸' 단추는 커서 없어도 쓰던 자리(없으면 맨 아래)에 칸을 넣고 바로 HTML 창을 엶. 고치는 창의 '↕ 자리 옮기기' → 위에 붙은 단추 묶음 안에 [▲위로 ▼아래로 다 됐어요] (아이폰에서 화면 아래 고정 막대는 안 보여서 묶음 안으로 옮김). 폰에서 단추는 옆으로 밀지 않고 여러 줄로 다 보임.

- 관리자 번호(PIN) 로그인: rq-pin.js. 이메일·비밀번호로 처음 들어오면 '다음부터 번호만 눌러서 들어갈까요?'(4~6자리, 두 번 확인) → 이메일·비번을 그 번호로 암호화(PBKDF2+AES-GCM)해 이 기기 localStorage(rq-pin)에만 보관. 다음부터 관리자 창 = 번호판. 5번 틀리면 지움, 비번이 바뀌면 지우고 이메일로. '이메일로 들어가기' 링크도 있음.
- 로그아웃이 잦던 원인 고침: 열쇠(토큰) 새로 받기를 글쓰기·방명록(gb.js)이 동시에 하면 Supabase가 열쇠를 막아 로그아웃됨 → window.RQH_TOKEN 하나로 같이 쓰고 한 번만 받음, 인터넷 끊김으로는 로그아웃 안 함.

- 글 HTML 칸의 <statuswidget episodeno episodetitle date time location objective npcname npcoutfit pcoutfit anonq npca> → rq-widgets.js가 글 화면에서 티팟(teapotchat) 상태창과 같은 검정 패널로 그림: 접힌 머리줄(빨간 십자 · EPISODE n · 제목 · ● ONLINE · [+]) → 누르면 STATUS 현재 상황(DATE|TIME|LOCATION, 빨간 줄 OBJECTIVE) · OUTFIT 의상착의(NPC|PC) · Q&A 랜덤 Q&A(빨간 Q RANDOM / 테두리 A npcname). 책장 잉크색 고정은 data-rqc로 빠져나감. 글쓰기 창 안에선 안 그림. HTML 칸 안 <script>도 글 화면에서 실행.
- *지문*: 글 화면에서 별표로 감싼 글은 별표만 지우고 본문과 같은 검정 글씨(.rq-nar, color:inherit)로. HTML 칸·인용·표 안은 안 건드림. 글 원문(DB)은 그대로.
- "대사"(번역): 글 화면에서 따옴표 대사 뒤 괄호 속 한국어는 괄호를 지우고 아래 줄에 작게(.rq-tr). 상태창 A 답도 같은 방식. 상태창 표는 grid(아이폰 사파리에서 flex로 칸이 길게 늘어나던 버그 고침).
- 글 아래 댓글 없앰(댓글 칸·댓글 단추·목록 불러오기 모두). rq-content.css에도 숨김.

- 3(알테어) 사격 게임 두 개: cover.html = COUVERTURE(엄호 사격 — 로잘리가 회랑을 달리고 종탑에서 엄호, 시작할 때 '스코프 고정'/'넓게 보다가 확대' 고름, 하트 3개·금 가는 화면), shoot.html = NICE SHOT(밤 묘지 사격장, 막 쏘기, 60초). 섬(nox.html) 비석 두 개(Hic iacet → cover, Requiescat → shoot)를 누르면 글 + 단추, 단추를 누르면 비석으로 확대되며 들어감.
- 배너칸(rq-banner.js, 방명록 아래)은 만들다 보류 — 아직 안 올림. 디자인 시안(봉헌판 벽·묵주·스테인드글라스)만 보여 줌.

- 섬에서 성당 문으로 들어가면 문 너머로 성당 내부가 보이고(바깥을 그린 뒤 문 안쪽 픽셀에만 내부 셰이더 FS2를 겹쳐 그림, toNave()로 좌표 변환), 문을 지나면 끊김 없이 통로를 따라 제단 쪽으로 약 6초 걸어 들어간 뒤 블로그로 넘어가요(화면을 누르면 바로 넘어감). 내부: 체크 바닥·기둥과 뾰족 아치·장의자(몇 개 쓰러짐)·쓰러진 수녀 셋·제단포 덮인 몸·제단 촛불·십자가·장미창·달빛 기둥·핏자국.

- 성가대 플레이리스트 7곡: i~iii 수녀, iv 'I loved thee once, Atthis'(Bantock, Sappho II) = 배교한 로잘리(은발·목에 밧줄·끊어진 묵주·거꾸로 된 십자가), v 'Qu'on sauve Jonathas'(Charpentier, David et Jonathas V-4) = 난간에 걸린 베일+묵주·군번줄, vi 도끼, vii 라이플. 새 곡 파일은 깃허브 /music/ (sappho-atthis.mp3, david-jonathas.mp3), 가사 시간표는 /lyrics/4.lrc·5.lrc(대략 맞춘 것, 어긋나면 시간만 고치면 됨). 곡이 끝나면: 수녀 쓰러짐, 로잘리 무릎 꿇고 초 떨어뜨림, 베일은 곡 60%부터 불붙어 끝나면 다 탐, 도끼 피, 라이플 탕!(합성음+섬광). 다섯 템플릿에 같은 코드.

## 보류·안 하기로 한 것
- 공지 페이지 새 디자인: 시안 6개 만들었지만 고르지 않음.
- 사이트 전체 PS1 스타일, 플레이리스트 PS2·캠코더·중세 시안: 사용자가 별로라고 해서 안 함.
- 단말기 비밀번호(PIN) 단계: 정하지 않음.

## 남은 일
- 사용자가 실제 사이트에서 확인할 것: 책 ✕ 버튼, 채팅→돌아가기, 성당 누르기, 사진 정리 결과(남은 사진 0이면 티스토리 삭제 가능).
- 노래 mp3 받으면 1~3번 .lrc 만들기(정확한 가사 타이밍).
- 사용자 확인 대기: 악보가 실제 노래 따라 움직이는지(빨간 세로줄 뜨는지), 자동 재생, 화면 넘김.
- 묵주 PS2 렌더링 효과 세기 정해서 올리기.

## 2026-12-21 (추가)
- rq-widgets.js 를 템플릿 5개에서 `?v=숫자` 로 불러옴 → rq-widgets.js 고치면 이 숫자도 바꿔야 아이폰 캐시가 안 남음.
- 상태창 칸: height/min-height/flex 강제 초기화(!important) 추가.
- 십자가 화면 눈: FS_WOOD·FS_LACE 에 vn()(부드러운 잡음) 추가. 나무 위 눈은 군데군데 뭉치고 가장자리 부드럽게+아래 살짝 그늘, 천 위 눈은 위 향한 주름에만 얇게 얼룩지게.

## 2026-12-22 (다른 방에서 한 것 정리 — 커밋 기록 기준)
- 섬 비석 두 개 → COUVERTURE(cover.html, 엄호 사격)·NICE SHOT(shoot.html, 사격장). 누르면 비석으로 확대되며 들어감. 두 게임 대사 말풍선은 없앰.
- 섬 성당 문: 누르기 쉽게(범위 넓힘), 누르면 플레이리스트 음악 시작. 문 너머 성당 내부 보이고 통로로 걸어 들어감. 그래픽 부담 줄임(문 밖 픽셀 안 그림·해상도 낮춤).
- 성당 장면: 날짜 2077, 들어갈 때 피 대신 브라운관 꺼지는 연출. 요원(사체) 누른 뒤엔 새로고침 없이 십자가 화면으로.
- 성가대 7곡(iv Sappho II·v David et Jonathas 추가, /music/, /lyrics/4·5.lrc). 다음 곡 두 번 넘어가던 것 고침. 악보는 곡 가락 따라 성부별 선.
- 쿠프랭 Leçons de ténèbres 넣었다가 되돌림(Revert).
- 책(liber vitae): 아이패드에서 ✕ 안 보이던 것 고침(맨 위 층 + 책 안쪽 닫기 하나 더).
- 방명록 맨 아래 배너칸(rq-banner.js) 올림 — 심플, 이웃 배너 세로 한 줄. (위 "보류" 메모는 옛날 것)
- 글 안 `<chatlogwidget …>` → 폰 메신저 화면(rq-chatlog.js?v=1). 속성: devicetime, title, npcname, livename/livestatus/livelog, roomN…(chat|radio). 대화 줄 "me|23:14|영어(한국어)"·"you|…"·"date|…". ‹ 누르면 대화방 목록. 이것도 고치면 ?v= 숫자 올리기.
- 글쓰기에 성경 책장 스킨 켜기/끄기.

## 2026-12-22 성당 안 수녀
- nox.html FS2: 기도하는 수녀 추가 — 의자에 앉아 고개 숙인 수녀 6(sitAt), 제단 앞 무릎 꿇은 수녀 2(kneelAt). nunUp/nunSit/nunKneel = 둥근 모서리 없는 상자만(PS1), 감은 눈·입 조각, 손 모음+금 십자가.
- PS1 느낌: 수녀 재질(4·5·6)은 법선을 각지게 맞춰(면이 딱딱 끊김) + 굵은 텍셀 얼룩. 쓰러진 수녀도 rbox0(모서리 안 둥글게).
- 수녀마다 경계 구(반지름 1.05)로 거리 계산을 건너뜀 → 그래픽 부담 적게.

## 2026-12-22 성가대 v곡 베일 불타기
- 템플릿 5개 choir FS: uTm(시간) 추가, bf()/bn() 잡음으로 타는 경계가 들쭉날쭉 + 그을린 갈색 → 숯 → 깜박이는 불씨 줄 → 구멍, 숯 위 불티 점.
- 불꽃 9개(크기·높이·기울기 제각각, 바깥 주황/안쪽 노란 심) + 불티 12개 위로 날림 + 은은한 빛무리, 모두 더하기 섞기(BLEND ONE,ONE).
- 타는 동안 촛불 빛(uCI)이 세지고 일렁여서 주변(로잘리·촛대)이 불빛을 받음.

## 2026-12-23 섬 크리스마스 · 자정 미사
- `nox-xmas.js` (왼쪽 앞 빈 눈밭: 큰 트리(1.3배)+선물 4개, 트리 뒤 소나무 2, 오른쪽 앞 눈사람, 왼쪽 앞 순록 — 피 자국 쪽과 좌우 균형) (★ xmas.js 와 다른 파일! xmas.js 는 템플릿 5개의 성탄 덧씌우기라 건드리지 말 것): 섬 셰이더에 트리(별·금 띠·빨강/금 구슬·반짝이 전구)·작은 소나무 2·눈사람·복셀 순록을 끼워 넣음. 한국 시간 2026-12-18 ~ 12-31 에만, 미리보기 ?xmas.
  - nox.html 이 `<script src="/nox-xmas.js">` 를 읽고 RQ_XMAS.patch(FS) 로 셰이더를 바꿈(컴파일 실패하면 원래 셰이더). 파일이 없으면 그냥 넘어감.
  - 2027-01-01 에 예약 작업이 nox-xmas.js 와 그 script 줄을 지우고 올림.
- 자정 미사(nox.html, uMass): 한국 시간 12/24 18시 ~ 12/25 끝, 미리보기 ?mass. 섬 성당 옆벽 스테인드글라스 창 불빛·문 안 촛불빛, 성당 안 장의자 끝 초 22개 + 무릎 꿇은 수녀 앞 초 2개와 빛무리. (자정 종소리·라틴어 한 줄은 아직 안 넣음)

## 2026-12-23 크리스마스 플리 (NATIVITAS)
- `nat-pl.js` + `/music/xmas/` (1-veni-emmanuel, 2-o-magnum-mysterium, 3-coventry-carol). 한국 시간 2026-12-18 ~ 12-31 에만 성가대 화면 곡 목록 위에 ORDO / NATIVITAS 버튼. 고르면 localStorage 'rq-pl'='nat' 저장 후 새로고침, 성가대 다시 열림.
- 템플릿 5개에 걸쇠: `<script src="/nat-pl.js?v=1">`, T/FILES/LYL 배열을 RQ_NAT 것으로 바꿈(십자가 화면 안쪽 틀은 parent.RQ_NAT), MP_LIST 바꿈, 크리스마스 플리일 땐 C3.down/finale/bang/prog 꺼서 수녀 쓰러짐·베일 불타기 없음, play() 에서 cur 를 곡 수 안으로.
- 1월 1일 예약 작업이 nat-pl.js·music/xmas·script 줄을 지움. 걸쇠 코드는 RQ_NAT 가 없으면 아무 일도 안 하니 그대로 둬도 됨.

## 2026-12-23 성가대 화면 디자인 (낡은 성가집)
- 템플릿 5개 `<style id="rqHymnal">` (#ant 접두로 기존 규칙 덮어씀) + .pg2 안 장식 묵주 svg(.hy-ros) + 캔버스 앞 .hy-card(장미 넝쿨 모서리).
- 성가집 종이(얼룩·가장자리 그늘), 제목 첫 글자 UnifrakturMaguntia, 수녀 화면은 끼워 둔 성화 카드(둥근 모서리·분홍 이중 테두리·세피아·살짝 기울임), 곡 목록은 성화 카드 뒷면(분홍 카드·금 십자가·Pinyon Script·밑줄, 2칸), 악보 세피아 잉크, 재생 바는 나무 묵주(지난 알 진하게·손잡이 나무 십자가), 버튼 나무색.
- 크리스마스 플리 화면은 애플 뮤직 플레이리스트처럼 단순하게(nat-pl.js am(): 흰 시트에 곡 제목 줄 3개 + 아래 미니 플레이어만, 이미지 없음). 기존 성가대 버튼(#nm5·#pPlay·#pNext·#antX)을 숨겨 두고 눌러서 움직임. 기존 플리(ORDO)는 성가집 디자인 그대로.

## 2026-12-23 크리스마스 노래 → 트리 오르골 (플리 화면 없앰)
- nat-pl.js 와 템플릿의 script 태그 지움(크리스마스 플리 화면 안 씀). 템플릿 안 RQ_NAT 걸쇠 코드는 남아 있지만 RQ_NAT 가 없으면 아무 일도 안 함.
- nox-xmas.js 에 트리 오르골: 섬 트리 위 투명 버튼(nox.html 이 내보낸 window.__noxProj/__noxBusy 로 위치). 누르면 위에 작은 오르골 창(#mbox: 곡 3개 목록·■ 멈추기·✕)이 열리고 닫힘. 곡을 누르면 재생, 곡 끝나면 다음 곡. 그동안 개인홈 노래(공유 오디오)는 멈춤.
- 오르골 창은 화면 아래(nox illa 글씨 바로 위)에 작게: 곡 3줄 + ■ 멈추기 + 작은 ✕. nox.html 은 `/nox-xmas.js?v=3` 로 읽음(아이폰 캐시 방지, 고치면 숫자 올리기).

## 2026-12-23 사진 백업(Le Reliquaire) 썸네일
- 글쓰기 창(템플릿 5개)에 "썸네일" 칸: 카테고리가 Le Reliquaire(하위 Vitraux·Ex-voto 포함)일 때만 보임. 고른 사진은 올린 뒤 본문 맨 앞 `<p><img class="rq-thumb" src=…></p>` 로 저장(save_post 에 썸네일 칸이 없어서). 고칠 때 열면 그 img 를 빼서 썸네일 칸으로 되돌림.
- 글에서는 rq-content.css 가 img.rq-thumb(와 그 문단)을 숨김.
- 사진 백업 목록(buildReliquary): 목록 썸네일(p.thumb, 옛 글은 있음)이 없으면 get_post_blog 로 본문을 받아 img.rq-thumb → 없으면 첫 사진을 씀.

## 2026-12-23 글쓰기: 영상·유튜브
- 템플릿 5개 글쓰기 도구줄에 "영상"(input.vf, 50MB까지, 줄이지 않고 storage photos/ 에 그대로 올려 `<p><video controls playsinline preload=metadata>` 넣음)·"유튜브"(링크 → `<div class="rq-yt" data-yt=ID><iframe youtube-nocookie embed>`) 단추. 보이는 모양은 rq-content.css.
- 예약 발행은 save_post 에 날짜 칸이 없어 Supabase 쪽(SQL)을 바꿔야 함 — 아직 안 함.

## 2026-12-23 예약 발행 (Supabase 바꿈)
- Supabase 마이그레이션 `scheduled_publish`: save_post 에 `p_publish_at timestamptz default null` 추가(옛 9칸 함수는 지우고 새로 만듦, 권한은 그대로 authenticated 만). 주면 created_at 을 그 시간으로. get_post_blog·get_post·list_posts·list_posts_blog·list_posts_home 에 `p.created_at <= now()` 조건 → 미래 시간 글은 그때까지 안 보임.
- 글쓰기 창(템플릿 5개): 공개 범위 아래 "예약 발행"(datetime-local, 한국 시간)+비우기. 예약 저장하면 창은 그대로 두고 "예약했어요 ✠ 날짜 에 올라가요". 예약된 글을 고칠 때 칸이 채워져 있고, 비우고 올리면 바로 발행. 관리자 글 목록에 "예약 · 날짜" 표시.

## 2026-12-23 크리스마스 노래 먼저 (xmas-mp.js) · 트리 = 제목 한 줄 → 목록
- `xmas-mp.js` (템플릿 5개 head 에서 `?v=1` 로 읽음, 12/31까지): 블로그 첫 손길 자동 재생(press())에서 RQ_XMP.press(a) 가 먼저 크리스마스 3곡을 공유 오디오로 틀고(30분 안 이어 듣기 xmp-resume), 곡 끝나면 다음 크리스마스 곡(원래 플레이어가 기존 곡으로 넘기지 못하게 __rqAdv). 기존 곡을 직접 틀면 sessionStorage xmp-reg=1 → 그 뒤엔 기존 플리.
- nox-xmas.js(?v=4) 트리: 누르면 지금 곡 제목 한 줄(#mpill, 4초) → 그 줄을 누르면 곡 목록(#mbox, ■ 멈추기). 블로그 안이면 바깥 창 공유 오디오로 틀어서 화면을 옮겨도 이어짐.
- 트리 별 위로 금빛 음표(♪♫♬, #mnotes)가 계속 피어오르다 사라짐(노래 나오는 곳 표시, 재생 중엔 더 빨리). nox.html 은 nox-xmas.js?v=5.

## 2026-12-23 성당 안 핏자국 더함 (nox.html FS2)
- bloodF: 입구(z -2.4)에서 쓰러진 수녀 쪽(z -15)까지 통로를 따라 끌려간 핏자국 + 좌우 번갈아 피 묻은 발자국(안쪽으로 갈수록 옅게).
- naveWall(): 양쪽 벽에 튄 피 9군데(덩어리·튄 점·아래로 흘러내린 줄기).
- pewSmear(): 통로 쪽 장의자 끝 등받이에 피 손자국과 아래로 끌린 자국(줄마다 반쯤).
- (화면 위에서 피가 흘러내리는 덧씌우기는 만들었다가 뺌)
- 글쓰기 도구줄 맨 앞 "3 |"·"12 |" 단추: 누르면 커서 자리에 `3 | ""`(또는 12) 넣고 따옴표 사이에 커서.
- ★ 성당 들어갈 때 화면 멈춤 고침: 지웠던 화면 피 효과(bloodRun) 부르는 줄이 남아 있어서 통로 걷기가 오류로 멈췄음 → 줄 지움. 같이: 성당 안 셰이더를 섬 열고 1.8초 뒤 미리 준비(KHR_parallel_shader_compile 이면 다 될 때까지 기다렸다 들어감), 벽 핏자국은 가장 가까운 자국 하나만 계산하게 가볍게.
- 템플릿이 섬을 `/nox.html?v=20261223b` 로 불러옴(폰이 옛 nox.html 을 기억해 멈추던 것 방지). nox.html 고치면 이 숫자도 바꾸기.

## 2026-12-23 메타데이터 지우기 (clean.html)
- /clean.html "purgatio": 사진 골라서 위치·날짜·기기(EXIF) 보여주고 canvas로 다시 그려 깨끗한 사진(-clean.jpg/png)으로. 기기 안에서만 처리, 업로드 없음. 아이폰은 "사진에 저장 / 공유"(navigator.share)로 사진앱 저장.
- 관리자 화면 "사진 정리" 옆 "메타데이터 지우기" 버튼(5개 템플릿) → rq-clean.js의 RQ_CLEAN(): 누르면 사진 고르기 → 자동으로 지우고 바로 저장/공유 창. 아이폰에서 자동 공유가 막히면 아래 토스트 "저장" 한 번. clean.html도 단추 하나로 바꿈.
- 참고: 글쓰기에서 올리는 사진은 원래부터 shrink()가 canvas로 다시 그려서 메타데이터가 안 남음.
- 2026-12-23 배너칸 접기: 방명록 맨 아래는 "✠ BANNER +" 단추만 보이고, 누르면 배너칸(내 배너·코드 복사·이웃·고치기)이 펼쳐짐. rq-banner.js?v=2, gb.js?v=2.
- 2026-12-24 배너칸 열기 단추를 가는 가로선 + 가운데 ✠ 하나(A안)로 바꿈. 누르면 ✠가 돌고 배너칸이 스르륵 나타남. rq-banner.js?v=3, gb.js?v=3.
- 2026-12-24 글쓰기: "가리기" 단추(고른 글자를 <span class="rq-spo">로 — 글에서 누르면 보였다 숨었다, 편집기에선 빨간 점선으로 보임), 구분선 단추는 "✠ 구분선"으로 <hr class="rq-x"> (가는 선 가운데 ✠, 배너칸 선과 같은 모양; 예전 <hr>은 그대로). 접은글은 원래 있음. 누르기 스크립트 id=rqSpoTap(5개 템플릿 맨 끝), CSS는 rq-content.css?v=2.
- 2026-12-24 rosarium 목록이 늘 "아직 글이 없어요"로 뜨던 오류 고침: 예전엔 카테고리 페이지 HTML을 fetch해서 .list-item을 읽었는데 지금 라우터 페이지엔 글이 없음 → Supabase list_posts_home을 바로 불러 카테고리로 거름(5개 템플릿). 목록 열렸을 때 ✎ scriptorium 단추 숨김(✕와 겹쳤음). 404.html에도 __banners 거르기 맞춤.
- 2026-12-24 사용자 요청: 첫 재생은 원래 플리로. xmas-mp.js press()가 항상 false(크리스마스 곡은 트리 오르골에서 고를 때만). xmas-mp.js?v=2.
- 2026-12-24 사용자 요청: 성가대(플리) 화면을 원래 디자인으로 되돌림 — rqHymnal 스타일·hy-card·hy-ros 걷어냄(5e2ee01 되돌리기).
- 2026-12-24 글쓰기 화면 오른쪽 아래 떠 있는 ✎ 단추(rq-edx.js .rqx-fab): 누르면 도구줄 묶음(.rqx-dock)이 단추 바로 위로 쫘라락 펼쳐짐(visualViewport 기준, 아이폰 키보드 올라와도), ✕ 누르면 제자리. rq-edx.js?v=9.
- 2026-12-24 성유물함(relic.html) 알테어 총: 펌프액션 산탄총 → HK417 모양으로 rifle() 새로 만듦(소염기·쿼드레일·접이식 가늠자/가늠쇠·곧은 탄창(탄 보임)·권총손잡이·E형 개머리). 설명도 "소총 · 손에 익은 HK417…"로.
- 2026-12-24 글 검색: rosarium 목록 창 카테고리 줄 아래 검색칸(.rn-q) → Supabase search_posts(p_blog,p_q,p_token) (제목은 공개+보호글, 본문은 공개글만, 50개, 조각글 표시). 각주: 글쓰기 "각주" 단추 → <sup class="rq-fn" data-fn="…">† (글에서 †1,†2… 번호, 누르면 밑에 설명 칸 .rq-fnb). 스크립트 id=rqFnTap, rq-content.css?v=3.
- 2026-12-25 배너 고치기: 내 배너 그림을 올리면 바로 자동 저장(+ "배너를 저장했어요" 알림). 저장할 때 새 이웃 배너 칸에 올려 둔 그림도 [목록에 넣기] 안 눌렀어도 같이 넣음. (원인: 그림은 올라갔는데 저장된 글엔 빈 칸이었음) 사용자가 올린 그림 photos/reliquary/banner/my1qsed2yrrig.jpeg(700×140)을 내 배너로 DB(posts id 46)에 직접 넣음. rq-banner.js?v=4, gb.js?v=4.
- 2026-12-25 정정: 그 그림은 이웃 배너였음 → 내 배너는 원래(img/banner.jpg)로 되돌리고 그 그림은 NEIGHBORS 목록에 넣음(주소 없음, 사용자가 배너 고치기에서 넣으면 됨).
- 2026-12-25 사용자 요청으로 크리스마스 꾸밈을 미리 걷어냄: nox-xmas.js(섬 트리·눈사람·순록·오르골), xmas-mp.js, music/xmas/ 삭제, 스크립트 태그 제거. xmas.js(원래 있던 것)는 그대로. 1/1 예약 작업은 할 게 없어짐.
- 2026-12-25 아이폰에서 성당(핏자국) 화면 들어갈 때 기존 플리랑 다른 노래가 겹쳐 나오던 문제: 모든 템플릿·nox.html <head> 맨 앞에 #rqSolo — HTMLMediaElement.play를 감싸서, 새로 틀면 top 창 목록(__rqSolo)에 있는 다른 소리는 다 멈춤(같은 출처 iframe끼리 공유). nox.html?v=20261225b.
- 2026-12-25 섬 화면 왼쪽 위 작은 글씨 "✠ D+N" (#rqDday, 2026-11-07 = 1일, 한국 시간 자정에 바뀜). nox.html?v=20261225c.
- 2026-12-25 글쓰기 카테고리: 추천 목록이 하위 이름만("Vitraux") 넣어서 사진 백업 칸에 안 뜨던 오류 고침. cats()는 부모/하위 전체 이름, fixCat()이 하위 이름만 적어도 전체 이름으로 바로잡음(고를 때+저장할 때). posts id 47 카테고리도 Le Reliquaire/Vitraux로 고침.
- 2026-12-25 글쓰기 "노래" 단추(rq-song.js, RQ_SONG): 애플뮤직·유튜브(뮤직) 링크 → <div class="rq-song" data-k data-id> 카드(커버·제목·가수). 편집기에서 [커버 끄기/켜기](class nocv)·[✕]; 저장할 때 clean()이 RQ_SONG.strip으로 단추 뺌. 글에서 누르면 공식 플레이어 iframe이 아래에 열리고 블로그 노래는 hush()로 멈춤. 정보: iTunes lookup(JSONP, kr은 비어서 us·jp로) → 애플 oEmbed / 유튜브 oEmbed → noembed.
- 2026-12-25 글쓰기 카테고리 칸: 직접 적기 → <select class="c"> 고르기(없음 / Les Confessions / Notes en marge / Le Reliquaire (사진 백업) / └ Vitraux / └ Ex-voto). 새 카테고리는 cats()의 out 목록과 index.html·404.html CATS에 같이 넣어야 함. rq-content.css?v=5.
- 2026-12-25 사이트 전체 잠금(켜고 끄기): ✠ 관리자 → 내 글 → 사이트 잠금 (rq-lock.js · Supabase set_site_lock). 잠기면 모든 글·목록·방명록과 섬·성유물함·게임(rq-gate.js)이 첫 화면 잠금으로. 잠긴 동안 십자가 화면·섬은 안 만들고, ✠ 단추와 로그인 창은 살려 둠. 관리자 기기는 admin_site_token 으로 자동 통과. AFTERMESS·clean.html 은 일부러 안 잠금.
- 2026-12-25 글쓰기 도구를 글자·문단·대사·넣기·편집으로 나눔 (rq-edx.js v10, .rqx-gs). 단추는 옮기기만 하고 하는 일은 clickA/clickB 그대로. 펼친 도구줄은 화면에 안 붙고, 쓰는 중엔 ✎ 단추로 부름.
- 2026-12-25 잠금 화면: 3D 문은 구리다고 해서 삭제. 예전 Clausura 화면에서 제목·비번 칸·힌트·숫자만 남김 (rq-content.css 맨 아래, v6).
- 2026-12-25 공지 고치기: ✠ 관리자 → 내 글 → 공지 고치기 (A.notice, A.write(id,true)). /notice 화면에도 로그인하면 [✎ 고치기]. Supabase admin_notices · set_notice (관리자만). 공지는 posts.is_notice=true.
- 2026-12-25 공지 화면을 미사 경본 모양으로 (t-notice.html 의 RQ_MISSAL + CSS). '(1)'→붉은 로마 숫자, '# '→붉은 줄, 더보기 앞 ℟. 보이는 것만 바꾸고 DB 글은 그대로.
- 2026-12-25 공지 비번 칸은 숫자패드만 (index/404 의 RQ_NOTICE_LOCK, inputmode=numeric). 공지 비번은 숫자로만.
- 2026-12-25 공지 접은글: 첫 줄이 '# 제목'이면 '더보기' 대신 그 제목이 뜸 (RQ_MISSAL).
- 2026-12-25 글쓰기 '글씨 줄이기/키우기' (rq-edx.js v11): 글자 줄 맨 앞, 고른 글자가 없으면 커서 있는 줄 전체. 여러 줄 골랐을 때 한 번만 바뀌던 버그 고침.
- 2026-12-25 접은글: 저장할 때 펼친 상태(open)는 빼고, 공지는 들어오면 늘 접혀 있음.
- 2026-12-25 통짜 HTML 넣기 (rq-page.js): [HTML 파일] 단추·HTML 칸·HTML 보기·붙여넣기 모두. 원본은 .rq-page[data-h=base64], 보여 줄 땐 sandbox iframe. 창에서 '적용' 안 눌러도 올릴 때 담김, 본문이 비면 못 올라감 (Phone 글이 빈 채로 저장된 일 때문에). 이런 글은 책장 꾸밈 자동으로 끔.
- 2026-12-25 HTML 글도 '📖 책장 켬/끔' 됨: 처음 넣을 때만 자동으로 끔(data-rq-noskin), 단추로 켤 수 있음.
- 2026-12-25 안쪽 화면 위 단추 줄 (rq-bar.js): retour·rosarium·scriptorium 을 40→28px 로 줄여 한 줄(#rqBar)로, 글 목록에서만 [✝ 십자가](/?nonox, 섬 건너뛰고 십자가 화면), 어디서나 ♪ 노래 켜기/끄기(#rqMute, mp-off 기억).
- 2026-12-26 로그인하면 위 단추 줄에 [❞ 발췌](#rqExc, rq-bar.js v2), 내 글 맨 위에 [❞ 발췌 사이트] — viper.html 새 탭. iframe 으로 넣지 말 것(사파리에서 보관함이 안 보임).
- 2026-12-26 발췌 사이트 → 개인홈: viper.html [홈으로]에서 어느 홈(altairwith.me / viper.kr)으로 보낼지 고름. 여기는 `/category#rqx=1…`(접은 글)을 rq-recv.js 가 받아 로그인 확인 → 새 글/이어붙일 글 고르기 → A.write(id, 공지, add) 로 글쓰기 창에 넣음(올리기는 직접). 글꼴·가리기 11종·각주(rq-fn)·구분선(rq-x)·AA(HTML 칸)는 그대로 옮겨짐, 사진·심전도·부서지기는 빠짐. rq-recv.js 고치면 템플릿 5개의 ?v= 숫자도 올리기.
- 2026-12-26 글쓰기 사진 크기·자리 + 아스키 (rq-img.js v1, viper.kr love-home-v3.js 1226-3 의 imPick/ascBox 와 같은 동작·같은 저장 모양): 사진을 누르면 아래 칸(20~100%, 왼쪽/가운데/오른쪽/빼기/완료). figure.imageblock.lh-sz(.lh-l/.lh-r) + style --pw:45%. 보는 모양은 rq-content.css 맨 아래. ↶ 는 사진 일만 따로 기억(브라우저 되돌리기와 순서 맞춤). [data-imsel] 표시는 저장 때 지움. 묶음·영상·HTML 칸은 안 건드림. 아스키는 tomycommander.github.io/ascii.js?v=2 를 불러 씀.
- 2026-12-26 글쓰기 ✎ 단추가 화면을 안 따라오던 것 고침: .rqa-ov 의 backdrop-filter 때문에 안쪽 fixed 가 같이 스크롤됨 → html.rqx-on 일 때 끔 (rq-edx.js v14). .rqa-ov 에 filter/transform 넣지 말 것.
- 2026-12-26 홈 → 발췌 (rq-send.js v1): 글쓰기 편집 줄 [❞ 발췌로] = 쓰던 글을 viper.html#rqin= 로 새 글로 엶(저장 안 함). 발췌의 [홈으로 › 이 홈의 글 불러오기] = /category#rqpick → 관리자 글 고르기 → 같은 창으로 돌아감. 글·글꼴·가리기·각주·AA·사진(크기·자리)은 옮겨지고 노래·영상·HTML 칸은 빠짐. rq-send.js 고치면 템플릿 5개의 ?v= 올리기.
- 2026-12-26 첫 화면(html.rq-stage-on)에서 글쓰기를 열면 사진 조절 칸·아스키 창·색/글꼴 창이 안 보이던 것 고침. 첫 화면은 body>* 를 visibility:hidden 하므로 글쓰기 관련 뜨는 칸은 body 말고 document.documentElement 에 붙일 것. 시험은 꼭 /?nonox 에서도.
- 2026-12-26 글쓰기 3 | · 12 | 단추: 따옴표("") 없이 "3 | " 만 넣음.
- 2026-12-26 메타데이터 지우기 다시 만듦 (rq-meta.js v1): ✠ 관리자 → 내 글 → 메타데이터 지우기 = 홈 저장소(photos/reliquary, photos/site)의 사진·영상을 전부 살펴 EXIF·위치·프롬프트만 떼고 같은 주소에 덮어씀(다시 그리지 않아 화질 그대로, 방향·ICC 는 남김). upload() 도 올리기 직전에 저절로 지움. 예전 '사진 골라서 지우기'(rq-clean.js, clean.html)는 단추에서 뺌.
- 2026-12-26 발췌(viper.html) 기본 스킨 '3 ✠ 12 · 먹색'(HX312) 추가. 코드 첫머리에 '카드 폭에 맞춰 저절로 커져요'가 있으면 hxVars 가 여백도 카드 폭 비율로 계산함(400px 기준 값). 예전에 불러온 3 ✠ 12 스킨은 S.v312 로 한 번만 지움.
- 2026-12-27 글쓰기 렉 고침 (rq-calm.js v1, 템플릿 5개): 관리자 창(html>.rqa-ov)이 떠 있으면 뒤의 3D 화면(안쪽 틀·바깥 창까지)의 requestAnimationFrame 되풀이와 CSS 움직임을 멈추고, 창을 닫으면 이어 감. 전체 화면 흐림(backdrop-filter)도 뺌. 노래는 그대로. 새 3D 화면을 만들어도 저절로 적용됨.
- 2026-12-27 사진 백업 글: 제목과 첫 사진 사이 여백 줄임 (t-post.html 맨 끝 #rqCatGap — 맨 앞 빈 줄 숨기고 위 간격 0).
- 2026-12-27 글 지키기 (rq-keep.js v1): ① 쓰던 글 자동 저장 — 3초마다 + 화면 떠날 때 이 기기 localStorage 'rq-au:…' (비번은 안 담음, 30일·10개까지). 다시 열면 "이어서 쓸까요?", 내 글 맨 위에도 '쓰다 만 글'. ② 휴지통 (아직 안 켬 — Supabase rq_trash 를 넣은 뒤 켤 것. 지금 삭제는 바로 지워짐) — 켜면 삭제는 delete_post 대신 rq_trash_post, 내 글 → 휴지통에서 되돌리기(번호·주소·댓글 그대로). 30일 지난 건 휴지통을 쓸 때 지워짐. Supabase rq_trash 표 · rq_trash_post · rq_trash_list · rq_trash_restore · rq_trash_purge (posts_trash · trash_* 는 병원 블로그 lovedental 것이니 섞지 말 것). ③ 내 글 → 글 백업 — 글.json + 읽기용 html + 사진을 zip 하나로, 기기 안에서 묶음.
- 2026-12-27 읽던 자리 (rq-read.js v1, t-post 만): 긴 글만, localStorage 'rq-pos' 에 문단 번호로. 끝까지 읽으면 지움.
- 2026-12-27 index/404: 글을 못 불러오면 '글이 없어요' 대신 '연결이 안 돼서 못 불러왔어요 · 다시 열기'(FAILED), 실패한 빈 목록은 기억 안 함. 첫 화면은 새 목록을 0.7초 기다려 보고 늦으면 지난 목록 먼저 → 오면 바꿔 끼움.
- 2026-12-27 섬 D+N 옆 기념일 한 줄: 100일마다 '함께한 지 N일', 11/7 마다 '함께한 지 N년'. 미리보기 /nox.html?dday=100. nox.html?v=20261227a.
- 2026-12-27 글 스킨 '3 ✠ 12 · 먹색' (rq-skin.js v1 + rq-skin312.css v1, t-post): 글쓰기 묶음의 [스킨: …] 단추를 누르면 책장 → 3 ✠ 12 → 없음. 글 안에 <span data-rq-noskin data-rq-skin="312"> 로 남음. 글 길이만큼 늘어나고, 고른 글자색은 살리되 밝은 색만 먹색으로. '구절 …' '시 …' 줄도 됨. rq-skin312.css 를 고치면 rq-skin.js 안의 ?v= 도 올리기.
- 2026-12-27 여백·정돈: 책장 글 왼쪽 맞춤, 수정·삭제 단추(#rqaPost.dock)는 읽는 동안 떠 있다가 글 끝에서 구분선 위 제자리에, 사진 글 맨 위 빈칸 절반, 십자가 화면은 그리스어 둘째 줄 빼고 ✠ 단추 30px.
- 2026-12-27 12 채팅(aftermess-12) DEADZONE 원판: 노래를 Miserere mei, Deus(site/somg1.mp3.mp3)로, 위 구절은 'Libera me de sanguinibus, Deus'(시편 50편). 원판을 틀면 뒤에 틀어 둔 노래는 멈춤. aftermess-edit.html 은 안 바꿈.
- 2026-12-27 3·12 채팅 캐릭터 탭 크기를 티팟 화면에 맞춤 (두 파일 끝쪽 <style id="tp-size">, 휴대폰만): 말풍선·+ 표시 약 20% 작게, 큰 숫자 51.5px, 빨간 별·작은 라벨 조금 크게. 말풍선은 왼쪽 점이면 오른쪽으로, 오른쪽 점이면 왼쪽으로 펼쳐짐. 둘을 항상 똑같이 고칠 것.
- 2026-12-27 12 채팅 'God left…' 말풍선은 + 위로 열림 (.qp 에 data-up="1"; 다른 점도 이 표시만 붙이면 됨. 코드는 3·12 둘 다 있음).
- 2026-12-27 12 채팅 소개 두 문단 새로 씀 (소제목 '신을 베고 온 어린양.'은 그대로, 끝 대사 없앰). 사용자가 문장 하나하나 고른 글이니 바꾸지 말 것.
- 2026-12-27 글 "What's in my bag"(Notes en marge): 글 본문은 HTML 창 하나, 내용은 /bag.js (글자는 D 안 t·s·d) + img/bag-3.webp·bag-12.webp. 물건 글은 사용자가 준 그대로.
- 2026-12-27 방문 기록: 남기는 쪽 rq-hit.js, 보는 쪽 내 글 → 방문 기록(rq-keep.js ④). Supabase rq_visits · rq_hit · rq_visit_stats (병원 블로그 visits · log_visit · visit_stats 와는 별개). IP·방문자 번호는 안 남김, 관리자로 로그인한 적 있는 기기(rq-me)는 안 셈, 90일 뒤 지움. 링크 끝 ?from=이름 으로 구분.
- 2026-12-28 시리즈: 글쓰기 창에 시리즈 칸, 글 위 편 목록·글 끝 이전/다음 편, 묵주 목록 편 번호 (rq-series.js, index/404 의 serOf·serBoot → RQ_SER). 저장은 posts.tags 의 'series:이름|번호' (표·함수 추가 없음, tags 를 고칠 땐 이 값을 지우지 말 것). 새 글을 올린 뒤 보던 글이 다시 뜨던 것 고침(?rqp= 글을 먼저 띄움).
- 2026-12-28 사용자 요청: 새 첫 화면 임시 사이트 `/new/` (기존 첫 화면·템플릿은 안 건드림, 어디에도 링크 안 됨, noindex, rq-gate.js 로 사이트 잠금은 따름). 십자가/총 누르면 도끼로 변하고 총이 조립돼 별+연기, 다시 누르면 되돌아감. 한 화면 고정(430×836을 화면에 맞춰 확대/축소). 맨 아래 플리: 원래 7곡, 성가대·곡 제목 누르면 목록이 아래에서 올라옴. 마음에 들면 이걸로 t-home 교체 예정.
- 2026-12-28 임시 사이트 `/new/`: 가로 화면(패드 가로·컴퓨터) 배치 추가(wide 클래스, 가로/세로 비 1.12 넘으면). 맨 아래 「전체 글」 누르면 카테고리 목록(하위 Vitraux·Ex-voto 포함, 글 수는 list_posts_home 으로) 이 올라옴. 카테고리를 새로 만들면 index.html/404 의 CATS 와 /new/ 의 .ct 줄 둘 다 고칠 것.
- 2026-12-29 `/new/` 가로 화면 배치 다시: five paces 크게 십자가 뒤로, 제목·3/12 키우고 플리는 오른쪽 아래.
- 2026-12-29 `/new/` 임시 첫 화면: 십자가·도끼·총을 입체 판화 그림으로 바꿈(a.webp·z.webp·m.bin), 고해·여백을 「글」 하나로 묶어 펼치기, 罪를 누르면 Q's sekai(liber.html, t-home 의 책 부분을 떼어 온 것이라 그쪽을 고치면 여기도 다시 떼야 함), 프롬프트 메뉴 추가, 누르면 밤 화면. 진짜 첫 화면(t-home)은 안 건드림. 관리자 단추·방문 기록은 아직 없음
- 2026-12-29 `/new/` 맨 아래 「성가대」「전체 글」 단추 뺌 (노래 목록은 노래 제목·작은 십자가를 누르면 열림)
- 2026-12-29 `/new/` 폰 화면 빈자리 채움: 낡은 과녁(tg.webp), 글자 십자가, 별, 짧은 문장·한자 (누르는 것 아님)
- 2026-12-29 `/new/` 글자 십자가를 사용자가 보내 준 그림(ac.webp)으로 바꿈
- 2026-12-29 `/new/` 「five paces」를 누르면 다섯 걸음(발자국)과 조준경이 번갈아 뜸 (fp.js. 로잘리 그림은 aftermess-12 의 뒷모습을 판화 질감으로 바꾼 것)
- 2026-12-29 `/new/` 안쪽 화면 새로 (p.html · p.css · p.js · livre.js): ?c=카테고리 목록 · ?n=번호 글 · ?g 방명록. 첫 화면 위에 iframe(#SB)으로 겹쳐 열려서 노래·밤 화면이 이어짐 (index 의 RQ_HOMELINK, 주소는 /new/#c=…). 목록: 폰은 줄 목록(10개씩), 패드·컴퓨터는 묵주(7개씩, 옆으로 당겨짐), 시리즈는 한 줄/한 알로 묶음, 글이 많을 때만 찾기 칸. 달별로 묶지 말 것(사용자가 싫다고 함). 16번·3번·공지·Le Reliquaire 는 목록에서 뺌. 글: 책장 규칙은 livre.js(t-post.html 에서 떼어 온 것 — 그쪽을 고치면 여기도 다시 떼기), 스킨·HTML 칸·노래 카드·상태창은 원래 rq-*.js 를 그대로 부름. 방명록: 폰 한 줄, 패드 두 칸, 글을 누르면 지우기(관리자는 답글도), 배너칸은 rq-banner.js. 성유물·공지·프롬프트는 아직 옛 화면으로 감. 진짜 첫 화면·옛 화면은 안 건드림
- 2026-12-29 `/new/` five paces: 까만 화면(다섯 걸음·조준경)을 빼고 종이 위 잉크 발자국 다섯 개로 바꿈 (fp.js · fs.webp)
- 2026-12-29 `/new/` 첫 화면: 공지·프롬프트·방명록이 한 칸에 몰려 있어서 흩음. 폰 — 공지=왼쪽 가운데(총에 선으로 연결), 프롬프트=오른쪽 위 글 칸 안, 방명록=오른쪽 아래 혼자. 패드 — 공지를 12 아래 총열 옆으로 옮김. 다시 한 칸에 모으지 말 것
- 2026-12-29 `/new/` 십자가 USB(.ub, usb.webp): 누르면 까만 단자에 꽂힘 → 메모리 카드 도트 화면 → Attention 경고 → 끝기도 뒤의 성당(complies.html, t-home.html 의 rqChapelTpl 을 build.py 가 떼어 옴 — 그쪽을 고치면 다시 떼기). 섬(nox.html)이 아님! 돌아가기 세 번째는 못 나가고 들어감. 나가기: 기도 끝 / 오른쪽 위 ✕ / 뒤로 가기. 노래는 parent.__RQ_CAC·__RQ_LBUF·__RQ_LBS 로 이어받음. 자리: 글자 십자가(ac.webp) 위에 겹침(프롬프트 옆·Altair 옆은 별로라고 함)
- 2026-12-29: /new/ 십자가 USB → 폐허 방(손전등·피 묻은 컴퓨터, pc-*.webp + index.html 안 '십자가 USB' 블록). 모니터 안 = complies.html, 상자 = relic.html(나가기 링크는 책상으로 가로챔), 주의창은 캔버스 도트. 예전 슬롯/메모리카드 화면은 없앰.
- 2026-12-29: /new/ 주의 문구를 작은 도트 글씨로, 노래 겹침 고침(첫 클릭이 USB일 때 배경 노래, 책상 드나들 때 성당 노래).
- 2026-12-29: /new/ 폐허 방 모니터 가까이 화면을 크게(폰은 세로로 긴 모니터, 패드는 당김).
- 2026-12-29: /new/ 첫 화면 3·12 → 채팅 대신 책(liber.html)의 #qs-3·#qs-12 페이지가 먹물 번지듯 열림(채팅은 책 페이지 안 '채팅 시작하기'로). 罪 → 둘의 무전(intercept.html)이 획 속에서 열림, '3 × 12 페이지로'는 책의 둘 페이지. 책을 닫았다 다시 열면 깨지던 것 고침(lib.py).
- 2026-12-29: /new/ 첫 화면 3·12 → 인물 파일 f3.html·f12.html (cf.py 가 aftermess-3·12 에서 캐릭터 탭 + 맨 아래 Secret 만 남겨 만듦, 그림은 new/cf/). WORLD·W.W·코멘트·테스트 모델·대화시작은 숨김. aftermess-*.html 을 고치면 build.py 다시 돌리기. 책(liber.html)은 罪→무전→'3 × 12 페이지로'.
- 2026-12-29: /new/ f3·f12 Personnel 밑 바코드 뺌(사용자 요청), Secret 간격 맞춤 (cf.py).
- 2026-12-29: /new/ f3 Personnel 의 12번 실루엣을 원본 그림에서 다시 땀 (cf/s12-*.webp). aftermess-3.html 원본 채팅 화면은 예전 그림 그대로.
- 2026-12-29: /new/ f12 Personnel 의 12번 칸을 f3 의 03번 칸과 같은 톤·형식으로 (grade.py → k12_on/off.png). 안 눌렀을 때 = 3 페이지에 있는 12 증사(얼굴은 그림자), 눌렀을 때 = V 사진 회색톤, 글자는 Female / 163cm · FRA / Pointman.
- 2026-12-29: /new/ f12 의 12번 칸 바로잡음: 안 눌렀을 때 = V 사진(얼굴 까맣게), 눌렀을 때 = 증사. (바로 위 줄은 거꾸로였음)
- 2026-12-29: /new/ 닫기 ✕ 를 전부 십자가로 (3·12, 무전, 책, 폐허 방, 노래 목록). ✕ 로 되돌리지 말 것.
- 2026-12-29: /new/ 방 안 성유물함의 '책상으로' 단추를 도트 십자가로 (pc.js 가 relic.html 에 덧입힘, relic.html 원본은 그대로). 패드 조사 화면에서만 왼쪽 위.
- 2026-12-29: /new/ 방명록 글씨 줄임(폰 본문 18→14.5, 패드 21→16). 적는 칸 글씨는 16px 밑으로 내리지 말 것(아이폰이 화면을 확대함). p.css·p.js 는 ?v=해시로 바로 갱신됨.
- 2026-12-29: /new/ 사진 백업(Le Reliquaire·Vitraux·Ex-voto) 옮김 (p.js gal·galHd·galVs, p.css .rq*, verses.js). 사용자가 '기존 그대로 살려 색만 바꿔'라고 해서 원래 rq-list 와 크기·간격 같게 함 — 창문·액자 시안은 버림, 다시 제안하지 말 것. 글 끝 구절은 RQ_GV(책장용 RQ_VERSES 와 다름). 남은 옛 화면: 공지·프롬프트.
- 2026-12-30: /new/ 첫 화면 새 모습 — 로고 Άσυλο(그림 길 svg), 메뉴 블랙레터(N-mc), 과녁·낙서 선·필기체 등 덜어냄, five paces 는 뒤에 깔린 회색 글씨(누르면 발자국 그대로). 罪 옆 蝕骨之愛 / Σ' αγαπώ 옆 相濡以沫 를 누르면 대화창(#DG). 대사는 new/dial.js 만 고치면 됨(지금 12 대사는 임시). 안쪽 화면은 로고만 바꿈.
- 2026-12-30: 한자 대화창에 냥이가 고친 글 두 편 넣음(new/dial.js: n 지문, s/t/k 대사·번역).
- 2026-12-30: 3·12 페이지 사진 저장/끌기/복사 막기(cf.py photolock), 올리기 전 사진 메타데이터 제거(v6/scrub.py)
- 2026-12-30 글 스킨 추가 '3 ✠ 12 레이스' (data-rq-skin="312l", rq-skin312l.css): 원래 '3 ✠ 12'(먹색)는 그대로 두고 따로 고름. [스킨: …] 단추 순서는 책장 → 3 ✠ 12 → 3 ✠ 12 레이스 → 없음. 같은 틀(F['312'])에 .lace 만 붙음.
- 2026-12-30: 12 페이지 맨 위 사진을 냥이가 '사진 맞추기'(claude.ai/artifact/St8HhHFjXdeVVj2hULRUbV)에서 고른 4번 사진·위치로 바꿈 (cf/h12t·h12p, v6/hero12.py)
- 2026-12-30: 12 시크릿 사진을 냥이가 고른 새 사진(sec12.png)으로 바꿈, 3 시크릿은 원래 사진 그대로 위치만 눈이 보이게 내림(cf.py 시크릿 사진 부분, 값은 '사진 맞추기' 저장값)
