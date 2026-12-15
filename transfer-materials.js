/* 환승 설계실의 원래 표·조건·발문을 학생 화면과 공유한다. */
const handoutRoot = new URL('.',location.href);
const lessonNames = ['승객 경로 안내','환승 경계 찾기','승객 설명회'];
function transferMaterials(n, routes, data) {
  const position = step+1;
  const chapter = n+'차시 '+lessonNames[n-1];
  const id = 'transfer-'+n+'-'+position;
  const url = new URL('transfer-slides.html',handoutRoot);
  url.searchParams.set('lesson',n);
  url.searchParams.set('module-stage',position);
  url.searchParams.set('w',n);
  const practice = 'timetable.html?w='+n;
  const links = [
    ['같은 시각표 · '+chapter+' 학습지 3장 묶음','transfer-sheets.html#lesson'+n],
    ['시간표에서 직접 선택하기',practice+['','#boundary','#briefing'][n-1]],
    ['응용 · '+n+'차시 PC 파일 과제',practice+'#'+['assignment-1','assignment-2','brief-assignment'][n-1]],
    ['응용 · 차시 유인물','handout/transfer-w0'+n+'.html'],
    ['응용 · 교사 시범과 짝 실습','handout/class-transfer-w0'+n+'.html#practice'],
    ['응용 · 보충 학습지','handout/transfer-plus.html'],
    ['응용 · 다른 승객 연습',practice+'#practice-w'+n]
  ].map(([label,path])=>({label,url:new URL(path,handoutRoot).href}));
  get('packet').href=links[0].url;
  get('assessment').href='transfer-review.html?lesson='+n+'&from='+position;
  get('path').innerHTML='<svg viewBox="0 0 680 64" role="img" aria-label="새봄역에서 출발해 경유역에서 갈아타고 물결역에 도착"><path stroke="#397899" stroke-width="6" d="M95 19H335"/><path stroke="#087362" stroke-width="6" d="M335 19H585"/><path fill="#397899" d="M212 9l16 10-16 10z"/><path fill="#087362" d="M460 9l16 10-16 10z"/>'+['새봄역 출발',routes.length===1?routes[0][0]+' 환승':'경유역 환승','물결역 도착'].map((s,i)=>'<circle cx="'+[95,335,585][i]+'" cy="19" r="10" fill="white" stroke="#144556" stroke-width="5"/><text x="'+[95,335,585][i]+'" y="56" text-anchor="middle" font-size="19" font-weight="700" fill="#164657">'+s+'</text>').join('')+'</svg>';
  get('activity').hidden=true;
  get('review').setAttribute('aria-expanded','false');
  get('review').onclick=()=>{
    get('activity').hidden=!get('activity').hidden;
    get('review').setAttribute('aria-expanded',String(!get('activity').hidden));
  };
  document.querySelector('.slide-activity-nav')?.remove();
  const query=new URLSearchParams(location.search);
  const pane=query.get('activity');
  const cfg={
    title:data[0],course:'철도 환승 설계실',unit:chapter,
    source:[get('position'),get('request'),get('path'),get('schedule')],
    questions:[data[2],'판단의 근거가 된 역 이름과 두 시각, 두 시각의 차이나 승객 조건을 적으세요.'],
    items:links,key:id,url:url.href,current:true,anchor:get('flow'),where:'afterend'
  };
  if(!window.SlideActivity) return;
  window.SlideActivity.mount(cfg);
  if(pane!=='pc')return;
  const record=get('slide-activity-record');
  const answer=get('class-response-0');
  const evidence=get('class-response-1');
  const options=document.createElement('section');
  options.className='transfer-pick';
  const make=(tag,text)=>{const node=document.createElement(tag);node.textContent=text;return node};
  options.append(make('strong',n===2?'첫 열차 도착을 1분씩 늦춰 보세요.':'안내자가 추천할 역을 고르세요.'));
  function entry(field,text){
    field.value=text;
    field.dispatchEvent(new Event('input',{bubbles:true}));
  }
  if(n===2){
    const r=routes[0];
    const minute=t=>Number(t.split(':')[1]);
    let m=minute(r[2]);
    const out=make('p','');
    const redraw=()=>{
      out.textContent=r[0]+' 도착 09:'+String(m).padStart(2,'0')+' · 다음 출발 '+r[3]+' · 남은 시간 '+(minute(r[3])-m)+'분';
      earlier.disabled=m<=minute(r[2]);later.disabled=m>=minute(r[3]);
    };
    function control(text,fn){const b=make('button',text);b.type='button';b.onclick=fn;options.append(b);return b}
    const earlier=control('1분 앞당기기',()=>{m--;redraw()});
    const later=control('1분 늦추기',()=>{m++;redraw()});
    options.append(out);redraw();
    control('이 시각을 기록',()=>entry(answer,(answer.value?answer.value+' / ':'')+out.textContent));
  }else{
    const row=make('div','');
    for(const r of routes){
      const pick=make('button',r[0]);pick.type='button';pick.setAttribute('aria-pressed','false');
      pick.onclick=()=>{
        for(const b of row.children)b.setAttribute('aria-pressed',String(b===pick));
        entry(answer,r[0]+' 경유');evidence.focus();
      };
      row.append(pick);
    }
    options.append(row);
  }
  answer.closest('.record').before(options);
  const status=record.querySelector('[role=status]');
  const swap=make('a',position===3?'역할 바꾸고 첫 조건 다시 풀기':'역할 바꾸고 다음 조건 풀기');
  swap.hidden=true;
  url.searchParams.set('module-stage',position===3?1:position+1);
  url.searchParams.set('activity','pc');
  swap.href=window.WorksheetSubmit?.carry(url)||url.href;
  record.querySelectorAll('button').forEach(b=>{
    if(b.textContent==='짝이 답과 근거 확인')b.addEventListener('click',()=>{swap.hidden=!(answer.value.trim()&&evidence.value.trim())});
  });
  for(const field of [answer,evidence])field.addEventListener('input',()=>{swap.hidden=true});
  status.after(swap);
}
