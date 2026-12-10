'use strict';

window.railTasks = window.railTasks || {};
window.railTasks[2] = {
  title: '환승 경계 찾기',
  render(container, finish) {
    const answers = [];
    container.innerHTML = `
      <p class="kicker" data-boundary-progress></p>
      <h3 tabindex="-1" data-boundary-station></h3>
      <p data-boundary-condition></p>
      <p>첫 열차의 도착을 1분씩 바꿔 보세요. 환승이 가능한 마지막 시각과 그다음 처음 불가능한 시각을 각각 기록하세요.</p>
      <div class="intro-steps" aria-live="polite">
        <span>첫 열차 도착 <time data-boundary-clock></time></span>
        <span data-boundary-gap></span>
      </div>
      <div class="actions">
        <button type="button" class="secondary" data-boundary-action="earlier">1분 앞당기기</button>
        <button type="button" data-boundary-action="later">1분 늦추기</button>
      </div>
      <div class="actions">
        <button type="button" class="secondary" data-boundary-action="last">마지막 가능 시각으로 기록</button>
        <button type="button" class="secondary" data-boundary-action="first">처음 불가능한 시각으로 기록</button>
      </div>
      <p class="feedback" data-boundary-record aria-live="polite"></p>
      <p class="note">확정 전에는 시각을 다시 기록할 수 있습니다.</p>
      <div class="actions"><button type="button" data-boundary-action="confirm">이 역의 답안 확정</button></div>`;

    const field = name => container.querySelector('[data-boundary-' + name + ']');
    const action = name => container.querySelector('[data-boundary-action="' + name + '"]');
    let arrival, last, first;

    function update() {
      const {route} = experiments[answers.length];
      const remaining = minutes(route.outbound) - arrival;
      field('clock').textContent = hhmm(arrival);
      field('gap').textContent = '다음 열차 출발까지 ' + remaining + '분';
      action('earlier').disabled = arrival <= minutes(route.inbound);
      action('later').disabled = remaining <= 0;
      field('record').textContent = '마지막 가능 ' + (last ?? '미기록') + ' / 처음 불가능 ' + (first ?? '미기록');
      action('confirm').disabled = last === null || first === null;
    }

    function showStation() {
      const {route, need} = experiments[answers.length];
      arrival = minutes(route.inbound);
      last = first = null;
      field('progress').textContent = '환승역 ' + (answers.length + 1) + ' / ' + experiments.length;
      field('station').textContent = route.via + '에서 갈아타기';
      field('condition').textContent = '다음 열차 출발 ' + route.outbound + ' · 필요한 환승 시간 ' + need + '분';
      update();
      field('station').focus();
    }

    action('earlier').onclick = () => { arrival--; update(); };
    action('later').onclick = () => { arrival++; update(); };
    action('last').onclick = () => { last = hhmm(arrival); update(); };
    action('first').onclick = () => { first = hhmm(arrival); update(); };
    action('confirm').onclick = () => {
      const {route, need} = experiments[answers.length];
      answers.push(route.via + ' · 다음 열차 출발 ' + route.outbound + ' · 필요한 환승 시간 ' + need +
        '분 / 마지막 가능 ' + last + ' / 처음 불가능 ' + first);
      if (answers.length === experiments.length) {
        container.replaceChildren();
        finish(answers);
      } else {
        showStation();
      }
    };
    showStation();
  }
};
