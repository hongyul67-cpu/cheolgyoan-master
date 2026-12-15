/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 교재 수업 슬라이드 50장에서 자료 열기 (2026-12-15)

   ▸ 선생님이 띄우는 장(lesson.js)마다 공용 뷰어의 「이 장의 활동지」가 생긴다.
     그 활동지는 같은 장의 그림 · 요점 · 「같이 복습하자」 발문을 그대로 쓰는 학생 PC 화면이고,
     같은 화면에서 A4 로 인쇄한다(links/board-pro.js).
   ▸ 여기서는 장마다 고정 주소(materialId = rail-book-번호)와 관련 자료(materials)만 붙인다.
     주차 유인물은 가람역 · 새봄역 · 선로 종단 모형 같은 가상 사례라 이름 앞에 「응용」을 붙인다.
   ▸ 주소
       index.html?bp-slide=rail-book-9   → 선생님 · 9장(사고 · 준사고 · 운행장애)을 바로 연다
       index.html?bp-sheet=rail-book-9   → 학생 · 9장의 PC 활동지를 바로 연다(같은 화면에서 A4 인쇄)
       index.html?bp-order=1             → 50장 한 화면 목차
       law.html?learn=13                 → 배우기 카드 13번(보충 설명)을 바로 연다(core.js)
   ▸ 17주 편성 예시에서 먼저 짚는 교재 장
       1주 2장 · 2주 8장 · 3주 15장 · 4주 9장 · 5주 17장 · 6주 17장 · 7주 25장 · 8주 24장
       9주 33장 · 10주 26장 · 11주 38장 · 12주 38장 · 13주 42장 · 14주 46장 · 15주 50장 · 16주 46장 · 17주 50장
   ▸ 주차 사례가 없는 장은 배우기 카드(보충 설명)만 잇는다.
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  /* 예전에 공유한 자동 식별자(s-…) 주소는 원래 방식으로 찾게 장 주소를 덮어쓰지 않는다 */
  var q0 = new URLSearchParams(location.search);
  var legacyLink = /^s-/.test(q0.get('bp-slide') || q0.get('bp-sheet') || '');

  var H = 'handout/';
  var R = {
    w01: '시험 구조를 표 한 장으로 확인하기', w02: '가람역 기록에서 주체 이름표 붙이기',
    w03: '조문을 주체·조건·행위로 나누기', w04: '기록 두 장을 사실 단위로 읽기',
    w05: '기록 B의 보고 흐름도 그리기', w06: '의무보고와 자율보고의 끝말 비교',
    w07: '주체를 바꾼 사례로 권한 주체표 만들기', w08: '틀린 판단을 조문 근거로 다시 풀기',
    w09: '새봄역 기록을 시각 순서로 복원하기', w10: '세 요인을 확인 질문으로 바꾸기',
    w11: '선로 모형에서 계산에 쓸 값 읽기', w12: '천분율 기울기 계산과 거꾸로 검산',
    w13: '정답 수가 같아도 다른 복습 계획', w14: '정오와 확신을 두 칸에 나누어 놓기',
    w15: '오답 원인을 셋으로 나눠 다시 풀기', w16: '전제를 바꾼 질문에 답이 바뀌나',
    w17: '첫 답을 남긴 뒤 원자료와 대조하기'
  };
  var X = {
    m1: ['보충지 1 · 조문 네 칸과 다솔역 사례(쉬운 단계와 심화)', H + 'm1-plus.html'],
    m2: ['보충지 2 · 천분율 식 카드와 두 구간 모형(쉬운 단계와 심화)', H + 'm2-plus.html'],
    m3: ['보충지 3 · 하람 기록과 전제 바꾸기(쉬운 단계와 심화)', H + 'm3-plus.html'],
    qc: ['응용 실습 파일 · 자격 구조와 교통법규를 사례로 정리하기', 'qualification-case.html#assignment'],
    se: ['응용 실습 파일 · 안전관리론과 철도공학 적용하기', 'safety-engineering.html#assignment'],
    mr: ['응용 실습 파일 · 선택과목과 모의시험 약점 보완하기', 'mock-review.html#assignment'],
    veh: ['응용 · 전동차 탐구실(속도와 제동거리)', 'vehicle-lab.html'],
    cards: ['보충 · 핵심 개념 카드', 'review-cards.html']
  };
  var BOOK = { law: '교통법규', mgmt: '교통안전관리론', raileng: '철도공학', elective: '선택과목' };

  /* 장 번호(1부터) : [장 제목, '배우기 쪽:카드 번호 …', 관련 자료 키 …] — 장 제목은 lesson.js 와 대조해 둔다 */
  var ROWS = {
    1: ['철교안이란', 'law:1', 'w01 qc'],
    2: ['합격 기준 — 두 조건을 동시에', 'law:2', 'w01 qc'],
    3: ['점검과 진단을 가른다', 'law:6', ''],
    4: ['계획은 5년, 시행은 매년', 'law:4', ''],
    5: ['교통안전관리규정 (제21조)', 'law:5', ''],
    6: ['자격과 담당자 — 주는 사람, 뺏는 사람', 'law:8 law:9', 'w07'],
    7: ['운행기록장치·교통문화지수·벌칙', 'law:11', ''],
    8: ['목적과 용어', 'law:12', 'w02 w03'],
    9: ['사고 · 준사고 · 운행장애', 'law:13', 'w04 w05'],
    10: ['종합계획과 안전관리체계', 'law:14', ''],
    11: ['운전면허 ① 결격과 검사', 'law:15', ''],
    12: ['운전면허 ② 갱신과 취소', 'law:16', ''],
    13: ['관제자격증명과 종사자 관리', 'law:17', 'w02'],
    14: ['형식승인부터 정밀안전진단까지', 'law:18', ''],
    15: ['운행안전 — 관제 · 영상기록 · 음주', 'law:19', 'w03 w02 m1'],
    16: ['철도 보호 — 보호지구와 위험물', 'law:20', ''],
    17: ['사고 보고와 벌칙', 'law:21 law:23', 'w05 w06 w04 m1 qc'],
    18: ['목적 · 적용범위 · 정의', 'law:24', ''],
    19: ['기본계획과 철도산업위원회', 'law:25', ''],
    20: ['구조개혁 — 시설과 운영을 나눈다', 'law:26', ''],
    21: ['철도시설관리권과 사용료', 'law:27', ''],
    22: ['공익서비스비용 · 노선폐지 · 비상사태', 'law:28', ''],
    23: ['기간과 주기', 'law:29', 'cards'],
    24: ['금액과 수치', 'law:30', 'w08 cards'],
    25: ['누가 하는가', 'law:31', 'w07 w08 m1 cards'],
    26: ['안전관리의 기본 낱말', 'mgmt:1 mgmt:2', 'w10 se'],
    27: ['하인리히 — 도미노와 1:29:300', 'mgmt:3', 'w10'],
    28: ['버드 · 아담스 · 웨버 · 자베타키스', 'mgmt:4', 'w09'],
    29: ['인간 오류와 신뢰도', 'mgmt:5', 'w10'],
    30: ['욕구·동기와 교육', 'mgmt:6 mgmt:7', ''],
    31: ['현장 기법 — KYT · TBM · 브레인스토밍', 'mgmt:7', 'w10'],
    32: ['위험분석과 재해통계', 'mgmt:8 mgmt:9', ''],
    33: ['철도 안전관리의 특성과 실무', 'mgmt:10 mgmt:11', 'w09 w10 se'],
    34: ['선로와 궤도의 구성', 'raileng:1', ''],
    35: ['레일 — 이음매와 장대레일', 'raileng:2', ''],
    36: ['침목과 도상, 노반', 'raileng:3 raileng:12', ''],
    37: ['곡선 — 캔트와 슬랙', 'raileng:4 raileng:5', ''],
    38: ['건축한계와 궤도중심간격', 'raileng:6 raileng:5', 'w11 w12 m2 se'],
    39: ['분기기와 정거장', 'raileng:7 raileng:8', ''],
    40: ['차량과 제동', 'raileng:9 elective:16', 'veh'],
    41: ['궤도틀림과 유지보수', 'raileng:13 raileng:11', ''],
    42: ['신호 · 전호 · 표지', 'elective:1 elective:2', 'w13 mr'],
    43: ['신호 현시와 다현시', 'elective:3', 'w17'],
    44: ['폐색 — 열차 간격을 지키는 원리', 'elective:4', ''],
    45: ['궤도회로 · 연동장치 · 열차제어장치', 'elective:5 elective:6', ''],
    46: ['전기이론 — 직류와 교류', 'elective:7 elective:8', 'w14 w16 m3 mr'],
    47: ['전기이론 — 전자기와 기기', 'elective:9', ''],
    48: ['철도차량운전규칙 ① 조성과 운전', 'elective:10 elective:11', ''],
    49: ['철도차량운전규칙 ② 폐색과 신호', 'elective:12', ''],
    50: ['도시철도운전규칙과 운전 계산', 'elective:13 elective:15', 'w15 w17 w12 mr']
  };

  function items(row) {
    var out = row[1].split(' ').map(function (k) {
      var a = k.split(':');
      return { label: '보충 설명 · 배우기 「' + BOOK[a[0]] + '」 카드 ' + a[1], url: a[0] + '.html?learn=' + a[1] };
    });
    row[2].split(' ').filter(Boolean).forEach(function (k) {
      if (X[k]) { out.push({ label: X[k][0], url: X[k][1] }); return; }
      var w = Number(k.slice(1));
      out.push({ label: '응용 · ' + R[k] + ' (' + w + '주 유인물)', url: H + k + '.html' });
      out.push({ label: '응용 · ' + w + '주 시범과 짝 PC 실습', url: H + 'class-' + k + '.html#practice' });
    });
    return out;
  }

  L.forEach(function (s, i) {
    var row = ROWS[i + 1];
    if (!row || row[0] !== s.t) {           /* 원고의 장이 바뀌면 엉뚱한 자료를 붙이지 않는다 */
      if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + s.t);
      return;
    }
    if (!legacyLink) s.materialId = 'rail-book-' + (i + 1);
    s.materials = items(row);
  });

  /* 장 주소 · 목차 주소로 들어오면 그 화면을 바로 연다(index.html 의 cgOpenBoard) */
  function boot() {
    var q = new URLSearchParams(location.search);
    if ((q.has('bp-slide') || q.has('bp-sheet') || q.get('bp-order') === '1') &&
        typeof W.cgOpenBoard === 'function' && W.BoardPro) W.cgOpenBoard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
