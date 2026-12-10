'use strict';
for (const [lesson, task] of Object.entries(window.railTasks)) {
  const section = document.getElementById('assignment-' + lesson);
  section.append(document.getElementById('rail-file-task').content.cloneNode(true));
  const work = section.querySelector('.task-work');
  const form = section.querySelector('.task-download');
  const start = section.querySelector('.task-start');
  const reset = form.querySelector('.task-reset');
  const status = form.querySelector('[role=status]');
  const type = 'rail-lesson-' + lesson + '-v1';
  const key = type + ':' + location.pathname;
  let record;

  section.querySelector('.task-instruction').textContent = (lesson === '1'
    ? '세 승객에게 경로를 추천하고 시간표를 근거로 이유를 적으세요.'
    : '세 환승역에서 마지막 가능 시각과 처음 불가능한 시각을 기록하세요.')
    + ' 마지막에 답안 파일을 내려받아 선생님께 전달하세요.';

  function persist() {
    try { sessionStorage.setItem(key, JSON.stringify(record)); } catch {}
  }
  function review() {
    work.replaceChildren();
    start.hidden = true;
    form.hidden = false;
    form.querySelector('ol').replaceChildren(...record.answers.map(text => {
      const li = document.createElement('li');
      li.textContent = text;
      return li;
    }));
    form.elements.cls.value = record.cls || '';
    form.elements.num.value = record.num || '';
    form.elements.student.value = record.name || '';
    reset.hidden = !record.downloaded;
  }
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (saved?.type === type && typeof saved.id === 'string' && saved.answers?.length === 3 && Array.isArray(saved.answers) && saved.answers.every(a => typeof a === 'string')) {
      record = saved;
      review();
    }
  } catch {}
  start.onclick = () => {
    start.hidden = true;
    task.render(work, answers => {
      record = {type, id:crypto.randomUUID(), answers:answers.slice()};
      persist();
      review();
      form.querySelector('h3').focus();
    });
  };
  form.onsubmit = event => {
    event.preventDefault();
    for (const field of [form.elements.cls, form.elements.student]) field.value = field.value.trim();
    if (!form.reportValidity()) return;
    const answer = {type, id:record.id, answers:record.answers, cls:form.elements.cls.value, num:form.elements.num.value, name:form.elements.student.value};
    const url = URL.createObjectURL(new Blob([JSON.stringify(answer, null, 2)], {type:'application/json'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = '철도-' + lesson + '차시-' + answer.num + '번-' + answer.id.slice(0, 8) + '.json';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    record = {...answer, downloaded:true};
    persist();
    reset.hidden = false;
    status.textContent = '내려받은 답안 파일을 선생님께 전달하세요.';
  };
  reset.onclick = () => {
    if (!confirm('이 기기의 이번 차시 답안을 닫고 다음 학생이 시작할까요?')) return;
    record = null;
    persist();
    form.reset();
    form.hidden = true;
    status.textContent = '';
    start.hidden = false;
    start.focus();
  };
  if (location.hash === '#' + section.id) section.open = true;
}
