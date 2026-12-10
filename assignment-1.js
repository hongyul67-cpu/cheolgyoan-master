'use strict';

window.railTasks = window.railTasks || {};
window.railTasks[1] = {
  title: '승객 경로 안내',
  render(container, finish) {
    const responses = passengers.map(() => ({ route: null, reason: '' }));
    let current = 0;
    container.innerHTML = `
      <form id="rail-one-form">
        <p class="kicker" id="rail-one-round"></p>
        <h3 id="rail-one-request" tabindex="-1"></h3>
        <p>첫 열차를 탈 수 있고 환승 시간이 충분한 경로 중 물결역에 가장 일찍 도착하는 길을 고르세요.</p>
        <div class="board">
          <h3 id="rail-one-board">새봄역 → 물결역 · 추천 경로 선택</h3>
          <table aria-labelledby="rail-one-board"><thead><tr><th scope="col">경유할 환승역</th>
            ${labels.map(label => `<th scope="col">${label}</th>`).join('')}
          </tr></thead><tbody>
            ${routes.map((route, i) => `<tr><th scope="row"><label>
              <input type="radio" name="rail-one-route" value="${i}" required>${route.via}
              </label></th>${[route.leave, route.inbound, route.outbound, route.arrive].map((time, j) =>
                `<td><span class="mobile-label" aria-hidden="true">${labels[j]}</span><time>${time}</time></td>`
              ).join('')}</tr>`).join('')}
          </tbody></table>
        </div>
        <label for="rail-one-reason"><b>추천 근거</b></label>
        <p id="rail-one-hint">표에서 확인한 시각을 들어, 이 승객이 왜 그 길로 가면 좋은지 설명하세요.</p>
        <textarea id="rail-one-reason" rows="3" maxlength="400" required aria-describedby="rail-one-hint"
          style="width:100%;font:inherit;padding:.5rem"></textarea>
        <div class="actions">
          <button type="button" class="secondary" id="rail-one-back">이전 승객</button>
          <button type="submit" id="rail-one-next"></button>
        </div>
      </form>`;

    const form = container.querySelector('form');
    const radios = Array.from(form.querySelectorAll('input[type="radio"]'));
    const reason = form.querySelector('textarea');
    const request = form.querySelector('#rail-one-request');
    const back = form.querySelector('#rail-one-back');
    const next = form.querySelector('#rail-one-next');
    function showPassenger() {
      const passenger = passengers[current];
      form.querySelector('#rail-one-round').textContent = `승객 ${current + 1} / ${passengers.length}`;
      request.textContent = `“새봄역에서 ${passenger.ready}부터 출발할 수 있어요. 환승에는 최소 ${passenger.min}분이 필요해요.”`;
      radios.forEach((radio, index) => { radio.checked = responses[current].route === index; });
      reason.value = responses[current].reason;
      reason.setCustomValidity('');
      back.disabled = current === 0;
      next.textContent = current === passengers.length - 1 ? '세 승객 답안 확인' : '다음 승객';
      request.focus();
    }
    function rememberResponse() {
      const selected = radios.findIndex(radio => radio.checked);
      responses[current] = { route: selected < 0 ? null : selected, reason: reason.value.trim() };
    }
    reason.oninput = () => reason.setCustomValidity('');
    back.onclick = () => {
      rememberResponse();
      current--;
      showPassenger();
    };
    form.onsubmit = event => {
      event.preventDefault();
      if (!reason.value.trim()) {
        reason.setCustomValidity('추천 근거를 적어 주세요.');
        reason.reportValidity();
        return;
      }
      rememberResponse();
      if (current < passengers.length - 1) {
        current++;
        showPassenger();
        return;
      }
      finish(responses.map((answer, index) => {
        const passenger = passengers[index];
        return `승객 ${index + 1} · 새봄역 ${passenger.ready}부터 출발, 최소 환승 ${passenger.min}분 / 추천 ${routes[answer.route].via} 경유 / 추천 근거 · ${answer.reason}`;
      }));
    };
    showPassenger();
  }
};
