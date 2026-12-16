'use strict';
/* 철도교통안전관리자 수업 세 화면(qualification-case · safety-engineering · mock-review)에 주차 자료를 잇는다(railway-weeks.js 다음에 부른다. 드론 drone-weeks-view.js 를 본뜸).
   - 주가 시작하는 장 머리글에 「N주」가 없으면 붙인다 → 작업표·이동 띠의 ?w=N 이 그 장을 연다.
   - 슬라이드 아래에 지금 장의 주 시범(유인물의 받는 자료와 풀이 예제)과 그 주 유인물·확인 연습·보충지·파일 과제 단추.
   - 세 수업 모두 #practice 가 없어 주마다 두 문항을 만든다. 한 번 고르면 채점하고 다시 고를 수 없다.
   - qualification-case 는 장 하나(#heading)를 바꿔 그리는 화면이라 머리글의 「N주」로 지금 주를 안다. */
(() => {
  const W = window.railwayWeeks;
  const box = document.getElementById('slides');
  const MOD = W && W.mods[location.pathname.split('/').pop()];
  if (!W || !MOD || !box) return;
  const HB = W.base + 'handout/', has = !!document.getElementById('practice');
  const [m, a, b] = MOD, pad = w => String(w).padStart(2, '0'), weeks = [];
  for (let w = a; w <= b; w++) weeks.push(w);
  const slides = [...box.querySelectorAll('article, section.slide')];
  const params = new URLSearchParams(location.search);
  slides.forEach(s => s.classList.add('slide'));
  const head1 = slides.length === 1 ? document.getElementById('heading') : null;

  const css = document.createElement('style');
  css.textContent = '.wk-rec{border-left:4px solid #599279;padding:.3rem .7rem;margin:.5rem 0}@media print{.wk-ref .hd-cap,.wk-ref p{margin:.5mm 0}.wk-ref section{padding:0!important;margin:1mm 0!important;border:0!important}body.slide-activity-page main>section{padding:2mm 3mm!important;margin:2mm 0!important}}.wk-ref{margin:.8rem 0}.wk-ref figure,.wk-demo figure{max-width:100%}.wk-demo{margin:1rem 0;padding:.8rem;border:1px solid #c8d2da;border-radius:.5rem;background:#fbfcfd}.wk-demo h3{margin:.2rem 0 .4rem}'
    + ':is(.wk-demo,.wk-ref) figure{margin:.4rem auto!important}:is(.wk-demo,.wk-ref) svg{max-width:100%;height:auto;display:block}:is(.wk-demo,.wk-ref) table{border-collapse:collapse;width:100%;margin:.4rem 0}'
    + ':is(.wk-demo,.wk-ref) :is(th,td){border:1px solid #9aa7b2;padding:.25rem .4rem;text-align:left}:is(.wk-demo,.wk-ref) :is(td,th).c{text-align:center}:is(.wk-demo,.wk-ref) .hd-two{display:grid;gap:.7rem;align-items:start}:is(.wk-demo,.wk-ref) :is(.hd-two>*,figure){min-width:0}'
    + ':is(.wk-demo,.wk-ref) .hd-cap{font-weight:700;margin:.2rem 0}.wk-demo .hd-n{display:inline-block;min-width:1.4em;font-weight:700}.wk-demo .hd-kind{font-style:normal;font-size:.85em;border:1px solid #9aa7b2;border-radius:.3rem;padding:0 .3rem;margin-left:.3rem}'
    + '.wk-demo h2{font-size:1rem;margin:.5rem 0 .2rem}.wk-links{display:flex;flex-wrap:wrap;gap:.5rem;margin:.7rem 0}.wk-links a{padding:.3rem .6rem;border:1px solid #9aa7b2;border-radius:.4rem;text-decoration:none}'
    + '#practice{margin:1rem 0}#practice .wk-q{border-top:1px solid #c8d2da;padding-top:.6rem;margin-top:.6rem}#practice .wk-q.now{background:#f0f5f8;border-radius:.4rem;padding:.6rem}'
    + '#practice .row{display:flex;flex-wrap:wrap;gap:.4rem;margin:.3rem 0}#practice button{padding:.4rem .7rem}#practice button.ok{background:#1d6b3a;color:#fff;border-color:#1d6b3a;opacity:1}#practice button.no{background:#a33;color:#fff;border-color:#a33;opacity:1}'
    + '.wk-sheets{margin:.4rem 0}@media (max-width:820px){:is(.wk-demo,.wk-ref) .hd-two{grid-template-columns:1fr!important}:is(.wk-demo,.wk-ref) figure{width:auto!important}}'
    + '@media print{#practice,.wk-links,.wk-demo,.wk-sheets{display:none!important}}';
  css.textContent += '#slides .wk-review{display:block;margin:1rem 0 .4rem;border:1px solid #0b6359;border-radius:.45rem;background:#0b6359;color:#fff;padding:.55rem .95rem;font:inherit;font-weight:700;cursor:pointer}#slides .wk-review[aria-expanded="false"] + .wk-question{display:none}#slides .wk-question{display:block;padding:.65rem .8rem;margin:.45rem 0;border-left:4px solid #0b6359;background:#edf8f4;color:#14352f;overflow-wrap:anywhere}@media print{#slides .wk-review{display:none}#slides .wk-review[aria-expanded="false"] + .wk-question{display:block}}';
  document.head.append(css);

  /* 주가 시작하는 장 머리글에 「N주 · 」 */
  if (!head1) for (const w of weeks) {
    const s = slides[(W.start[w] || 1) - 1]; if (!s) continue;
    const h = s.querySelector('small') || s.querySelector('h3,h4');
    if (h && !/\d+\s*주/.test(h.textContent)) h.textContent = w + '주 · ' + h.textContent;
  }

  const strip = document.createElement('nav'); strip.className = 'wk-links'; strip.setAttribute('aria-label', '이번 주 자료');
  const demo = document.createElement('section'); demo.className = 'wk-demo'; demo.setAttribute('aria-label', '이번 주 시범');
  box.after(strip, demo);

  /* 주차 확인 연습 */
  const sec = document.createElement('section'); sec.id = 'practice';
  sec.innerHTML = '<h2>주차별 확인 연습</h2><p>주마다 두 문항입니다. 한 번 고르면 바로 채점되고 다시 고를 수 없습니다. 틀린 문항은 해설을 읽고 그 주 유인물로 돌아가세요.</p>';
  const groups = {};
  if (!has) for (const w of weeks) {
    const g = document.createElement('div'); g.className = 'wk-q'; g.id = 'practice-w' + w; groups[w] = g;
    const h = document.createElement('h3'); h.textContent = w + '주 확인 연습'; g.append(h);
    const go = document.createElement('p');
    go.innerHTML = `<a href="${HB}w${pad(w)}.html">${w}주 유인물</a> · <a href="${HB}m${m}-plus.html">보충지 ${m}</a>`; g.append(go);
    (W.practice[w] || []).forEach((p, i) => {
      const item = document.createElement('div');
      const q = document.createElement('p'); const qb = document.createElement('b'); qb.textContent = (i + 1) + '. ' + p.q; q.append(qb); item.append(q);
      const row = document.createElement('div'); row.className = 'row'; item.append(row);
      const out = document.createElement('p'); out.setAttribute('role', 'status');
      p.o.forEach((o, k) => {
        const btn = document.createElement('button'); btn.type = 'button'; btn.textContent = o;
        btn.onclick = () => {
          row.querySelectorAll('button').forEach((x, j) => { x.disabled = true; if (j === p.k) x.classList.add('ok'); });
          if (k !== p.k) btn.classList.add('no');
          out.textContent = (k === p.k ? '맞았습니다. ' : '아쉬워요. 정답은 「' + p.o[p.k] + '」. ') + p.why;
        };
        row.append(btn);
      });
      item.append(out); g.append(item);
    });
    sec.append(g);
  }
  if (!has) (document.getElementById('worksheet') || document.getElementById('assignment') || demo).before(sec);
  const nav = document.querySelector('main > header nav') || document.querySelector('header nav') || document.querySelector('main > header, body > header');
  if (nav) {
    if (!has) { const pr = document.createElement('a'); pr.href = '#practice'; pr.textContent = '주차 확인 연습'; nav.append(pr); }
    const extra = '';
    const hw = document.createElement('p'); hw.className = 'wk-sheets';
    hw.innerHTML = '<b>주차 유인물(A4)</b> ' + weeks.map(w => `<a href="${HB}w${pad(w)}.html">${w}주</a>`).join(' · ') + ` · <a href="${HB}m${m}-plus.html">보충지 ${m}</a>` + extra;
    nav.after(hw);
  }

  const weekOf = i => { let w = a; for (const x of weeks) if ((W.start[x] || 1) - 1 <= i) w = x; return w; };
  let shown = 0;
  function setWeek(w) {
    if (w === shown) return; shown = w;
    strip.innerHTML = `<a href="${HB}w${pad(w)}.html">${w}주 유인물</a><a href="${has ? '#practice' : '#practice-w' + w}">${w}주 확인 연습</a><a href="${HB}m${m}-plus.html">보충지 ${m}</a><a href="#assignment">파일 과제</a>`;
    const d = W.demo[w];
    demo.innerHTML = '';
    if (d) {
      const h = document.createElement('h3'); h.textContent = d.h;
      const p = document.createElement('p'); p.textContent = d.p;
      const body = document.createElement('div'); body.innerHTML = d.html;
      /* 좁은 화면에서는 그림을 줄이지 않고 옆으로 밀어 본다 */
      body.querySelectorAll('figure').forEach(f => { f.style.overflowX = 'auto'; const g = f.querySelector('svg'); if (g) g.style.minWidth = Math.min(560, Math.round(g.viewBox.baseVal.width)) + 'px'; });
      /* 받는 자료(표 · 그림)는 설명 장 안에 처음부터 띄운다 → 시범 칸에는 풀이 예제만 남긴다 */
      const ref = body.querySelector('.hd-ref');
      if (ref) {
        const cell = document.createElement('div'); cell.className = 'wk-ref';
        cell.setAttribute('aria-label', w + '주 받는 자료'); cell.append(ref);
        /* 3 · 5 · 6주는 조문 표만 있어 발문이 가리키는 기록(A · B)을 같은 자리에 함께 둔다 */
        const rec = head1 && { 3: ['A', typeof recordA === 'string' && recordA], 5: ['B', typeof recordB === 'string' && recordB], 6: ['B', typeof recordB === 'string' && recordB] }[w];
        if (rec && rec[1]) {
          const line = document.createElement('p'), b1 = document.createElement('b'); line.className = 'wk-rec';
          b1.textContent = '기록 ' + rec[0] + ' · '; line.append(b1, rec[1]); cell.prepend(line);
        }
        /* 14 · 15주는 13주 기록표의 문항과 풀이 메모를 다시 쓰는 주다 — 종이를 옆에 펴지 않아도 같은 표를 본다 */
        if ((w === 14 || w === 15) && W.demo[13]) {
          const prev = document.createElement('div'); prev.innerHTML = W.demo[13].html;
          const r13 = prev.querySelector('.hd-ref'); if (r13) { [...r13.children].slice([...r13.children].findIndex(n => n.matches('table') || n.querySelector('table')) + 1).forEach(n => n.remove()); cell.append(r13); }
        }
        const at = head1 ? [slides[0]] : slides.filter((s, i) => weekOf(i) === w);
        for (const s of at) { s.querySelectorAll(':scope > .wk-ref').forEach(x => x.remove()); const nav1 = s.querySelector(':scope > .slide-activity-nav'), c2 = cell.cloneNode(true); if (nav1) nav1.before(c2); else s.append(c2); }
      }
      demo.append(h, p, body);
    }
    for (const k in groups) groups[k].classList.toggle('now', +k === w);
  }
  function sync() {
    if (head1) { const mm = head1.textContent.match(/^(\d+)\s*주/); if (mm && +mm[1] >= a && +mm[1] <= b) setWeek(+mm[1]); return; }
    const i = slides.findIndex(s => !s.hidden);
    if (i < 0) return;
    let w = a;
    for (const x of weeks) if ((W.start[x] || 1) - 1 <= i) w = x;
    setWeek(w);
  }
  if (head1) new MutationObserver(sync).observe(head1, {childList: true, characterData: true, subtree: true});
  else new MutationObserver(sync).observe(box, {attributes: true, subtree: true, attributeFilter: ['hidden']});
  const qw = parseInt(params.get('w'), 10);
  if (qw >= a && qw <= b) setWeek(qw); else sync();

  /* ── 설명 장마다 「이 장의 PC 활동지 · A4 활동지 · 관련 자료」(2026-12-15, links/slide-activity.js)
     활동지는 지금 장의 설명 글 · 받는 자료(표 · 그림) · 발문을 그대로 쓴다.
     ?slide=N#slides 로 N번째 장을 바로 열고, 활동지에서 돌아올 때도 그 장으로 온다 ── */
  const $1 = s => box.querySelector(s);
  const total = head1 ? b - a + 1 : slides.length;
  const now = () => head1 ? shown - a : slides.findIndex(s => !s.hidden);
  function openAt(n) {
    sync();
    for (let guard = 0; guard < 30 && now() !== n; guard++) {
      const before = now(), btn = $1(before < n ? '#next' : '#prev');
      if (!btn || btn.disabled) return;
      btn.click();
      if (head1) sync();
      if (now() === before) return;
    }
  }
  /* 주마다 먼저 짚는 교재 수업 슬라이드 장(slide-materials.js 머리글과 같은 표) */
  const CH = { 1: [2, '합격 기준 — 두 조건을 동시에'], 2: [8, '목적과 용어'], 3: [15, '운행안전 — 관제 · 영상기록 · 음주'], 4: [9, '사고 · 준사고 · 운행장애'],
    5: [17, '사고 보고와 벌칙'], 6: [17, '사고 보고와 벌칙'], 7: [25, '누가 하는가'], 8: [24, '금액과 수치'], 9: [33, '철도 안전관리의 특성과 실무'],
    10: [26, '안전관리의 기본 낱말'], 11: [38, '건축한계와 궤도중심간격'], 12: [38, '건축한계와 궤도중심간격'], 13: [42, '신호 · 전호 · 표지'],
    14: [46, '전기이론 — 직류와 교류'], 15: [50, '도시철도운전규칙과 운전 계산'], 16: [46, '전기이론 — 직류와 교류'], 17: [50, '도시철도운전규칙과 운전 계산'] };
  function mount() {
    if (!window.SlideActivity || !box.isConnected) return;
    sync();
    const i = now(), s = head1 ? slides[0] : slides[i];
    if (!s) return;
    const w = head1 ? shown : weekOf(i), title = (head1 || s.querySelector('h3')).textContent.trim();
    const old = s.querySelector(':scope > .slide-activity-nav');
    if (old) { if (old.dataset.slideActivityTitle === title) return; old.remove(); }
    const texts = [...s.querySelectorAll(':scope > p, :scope > b')].filter(n => !(n.tagName === 'B' && /주 · /.test(n.textContent)));
    const asks = texts.map(n => n.textContent.trim()), ask = asks[asks.length - 1];
    // 그림과 설명을 먼저 본 뒤 같은 발문을 활동지로 옮긴다.
    const question = texts[texts.length - 1];
    if (question && ask) {
      const previous = s.querySelector(':scope > .wk-review');
      if (previous) previous.remove();
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'wk-review'; btn.textContent = '같이 복습하자';
      question.classList.add('wk-question');
      if (!question.id) question.id = 'wk-question-' + (i + 1);
      btn.setAttribute('aria-controls', question.id);
      btn.setAttribute('aria-expanded','false');
      btn.addEventListener('click', () => {
        const shown = btn.getAttribute('aria-expanded') === 'true';
        btn.setAttribute('aria-expanded', String(!shown));
        btn.textContent = shown ? '같이 복습하자' : '복습 질문 접기';
      });
      s.append(btn, question);
    }
    const url = new URL(location.pathname, location.href);
    url.searchParams.set('slide', String(i + 1)); url.hash = 'slides';
    const book = CH[w], items = [];
    if (book) items.push({ label: '설명 근거 · 교재 수업 슬라이드 ' + book[0] + '장 「' + book[1] + '」', url: 'index.html?bp-slide=rail-book-' + book[0] });
    items.push({ label: w + '주 유인물 · 같은 자료로 이어 풀기', url: 'handout/w' + pad(w) + '.html' },
      { label: w + '주 시범과 짝 PC 실습', url: 'handout/class-w' + pad(w) + '.html#practice' },
      { label: '보충지 ' + m + ' · 쉬운 단계와 심화', url: 'handout/m' + m + '-plus.html' });
    window.SlideActivity.mount({
      title, source: [...s.children].filter(n => !n.matches('h3,.slide-activity-nav,.slide-related,.wk-review,.wk-question') && !(n.tagName === 'B' && /주 · /.test(n.textContent)) && n.textContent.trim() !== ask),
      questions: [ask, '짝이 같은 자료에서 다시 찾을 수 있게, 근거가 된 줄·칸의 이름이나 값을 적으세요.'],
      items: items.map(it => ({ label: it.label, url: new URL(it.url, location.href).href })),
      url: url.href, key: 'railway/' + location.pathname.split('/').pop() + '/' + (i + 1),
      current: params.get('slide') === String(i + 1), anchor: s, where: 'beforeend'
    });
  }
  /* 느린 교실 PC에서 다른 주의 활동지가 열리지 않게, 주소의 장 · 주를 활동지 도구를 기다리지 않고 바로 연다 */
  const asked = Number(params.get('slide'));
  if (Number.isInteger(asked) && asked >= 1 && asked <= total) openAt(asked - 1);
  else if (qw >= a && qw <= b) openAt(head1 ? qw - a : slides.findIndex((s, i) => weekOf(i) === qw));
  function startMount() {
    mount();
    for (const btn of [$1('#prev'), $1('#next')]) if (btn) btn.addEventListener('click', () => setTimeout(mount, 0));
    new MutationObserver(mount).observe(head1 || box, head1 ? {childList: true, characterData: true, subtree: true} : {attributes: true, subtree: true, attributeFilter: ['hidden']});
  }
  if (window.SlideActivity) startMount();
  else {
    const sc = document.createElement('script');
    sc.src = (location.protocol === 'file:' ? '../links/' : 'https://hongyul67-cpu.github.io/links/') + 'slide-activity.js';
    sc.onload = startMount; document.head.append(sc);
  }
})();
