const room=document.querySelector('#room');
if(room){
 const data=JSON.parse(document.querySelector('#room-data').textContent);const start=document.querySelector('#start'),end=document.querySelector('#end'),guests=document.querySelector('#guests'),error=document.querySelector('#error');
 const selected=new URLSearchParams(location.search).get('room');if(Object.hasOwn(data,selected))room.value=selected;
 const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;const next=s=>{const d=new Date(s+'T12:00:00');d.setDate(d.getDate()+1);return iso(d)};start.min=iso(new Date());end.min=next(start.min);
 function update(){const r=data[room.value];const prev=Number(guests.value)||r.base;guests.replaceChildren(...Array.from({length:r.max},(_,i)=>new Option(`${i+1}명`,i+1)));guests.value=Math.min(prev,r.max);document.querySelector('#preview-img').src=`/assets/${r.image}.jpg`;document.querySelector('#preview-img').alt=`${r.name} 객실 참고 이미지`;document.querySelector('#preview-name').textContent=r.name+' 객실';document.querySelector('#preview-spec').textContent=`${r.view} · 기준 ${r.base}명 / 최대 ${r.max}명`;showDates()}
 function showDates(){error.textContent='';if(start.value){end.min=next(start.value);if(end.value&&end.value<end.min){end.value='';error.textContent='퇴실일은 입실일 이후로 선택해 주세요.'}}else end.min=next(start.min);document.querySelector('#preview-dates').textContent=start.value&&end.value?`${start.value} ~ ${end.value}`:'날짜를 선택해 주세요.';document.querySelector('#preview-guests').textContent=`인원 ${guests.value}명`}
 room.addEventListener('change',update);[start,end,guests].forEach(e=>e.addEventListener('change',showDates));update();
}

const menuButton=document.querySelector('.menu-button'), mobileNav=document.querySelector('#mobile-nav');
if(menuButton&&mobileNav){
 const close=()=>{menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','메뉴 열기');mobileNav.hidden=true;};
 menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')==='true';if(open)close();else{menuButton.setAttribute('aria-expanded','true');menuButton.setAttribute('aria-label','메뉴 닫기');mobileNav.hidden=false;}});
 mobileNav.querySelectorAll('a').forEach(a=>a.addEventListener('click',close));
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!mobileNav.hidden){close();menuButton.focus();}});
 document.addEventListener('click',e=>{if(!mobileNav.hidden&&!mobileNav.contains(e.target)&&!menuButton.contains(e.target))close();});
}
const stage=document.querySelector('.photo-stage'), thumbs=Array.from(document.querySelectorAll('.gallery-thumb'));
if(stage&&thumbs.length){
 let current=0;const main=stage.querySelector('.main-photo'), count=stage.querySelector('.photo-count');
 const show=index=>{current=(index+thumbs.length)%thumbs.length;const selected=thumbs[current];main.src=selected.dataset.src;main.alt=selected.dataset.alt;thumbs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));count.textContent=String(current+1).padStart(2,'0')+' / '+String(thumbs.length).padStart(2,'0');};
 thumbs.forEach((b,i)=>b.addEventListener('click',()=>show(i)));
 stage.querySelector('.gallery-prev').addEventListener('click',()=>show(current-1));
 stage.querySelector('.gallery-next').addEventListener('click',()=>show(current+1));
 stage.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();show(current+(e.key==='ArrowLeft'?-1:1));}});
}

/* Local-only content preview. No customer or reservation information is persisted. */
try{const draft=JSON.parse(localStorage.getItem('yunseul.studio.v1')||'null');for(const el of document.querySelectorAll('[data-cms]')){const v=draft?.content?.[el.dataset.cms];if(typeof v==='string'&&v.length<=250&&v.trim())el.textContent=v}}catch{}
const comparisonControls=document.querySelector('#compare-guests');
if(comparisonControls){const view=document.querySelector('#compare-view');const show=()=>{let count=0;for(const el of document.querySelectorAll('[data-compare-room]')){const match=Number(el.dataset.capacity)>=Number(comparisonControls.value)&&(view.value==='all'||el.dataset.view===view.value);el.hidden=!match;if(match)count++}document.querySelector('#compare-message').textContent=count?count+'개 객실이 조건에 맞습니다.':'조건에 맞는 객실이 없습니다. 인원이나 전망을 변경해 주세요.'};comparisonControls.addEventListener('change',show);view.addEventListener('change',show);show()}
if(stage){const dlg=document.querySelector('.photo-dialog');const exp=stage.querySelector('.gallery-expand');if(dlg&&exp){exp.addEventListener('click',()=>{const src=stage.querySelector('.main-photo');dlg.querySelector('img').src=src.src;dlg.querySelector('img').alt=src.alt;dlg.showModal()});dlg.querySelector('.photo-close').addEventListener('click',()=>dlg.close());dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()})}}
if(room){const data=JSON.parse(document.querySelector('#room-data').textContent),guests=document.querySelector('#guests'),start=document.querySelector('#start'),end=document.querySelector('#end'),target=document.querySelector('#reservation-matches');function matches(){const n=Number(guests.value);target.replaceChildren();const h=document.createElement('h3');h.textContent='인원 조건에 맞는 객실';target.append(h);for(const [id,r] of Object.entries(data)){if(r.max<n)continue;const button=document.createElement('button');button.type='button';button.textContent=r.name+' · '+r.view;button.setAttribute('aria-pressed',String(room.value===id));button.addEventListener('click',()=>{room.value=id;room.dispatchEvent(new Event('change'))});target.append(button)}const p=document.createElement('p');p.className='caption';p.textContent='실제 잔여 객실이나 요금이 아닌 인원 기준 비교입니다.';target.append(p);if(start.value&&end.value){const nights=Math.round((Date.parse(end.value)-Date.parse(start.value))/86400000);if(nights>0)document.querySelector('#preview-dates').textContent+=' · '+nights+'박'}}[room,guests,start,end].forEach(e=>e.addEventListener('change',matches));matches()}

const roomTabs=Array.from(document.querySelectorAll('[data-room-tab]'));
if(roomTabs.length){const selectRoom=i=>{roomTabs.forEach((button,j)=>{const active=i===j;button.setAttribute('aria-selected',String(active));button.tabIndex=active?0:-1;const panel=document.getElementById(button.getAttribute('aria-controls'));panel.hidden=!active})};roomTabs.forEach((button,i)=>{button.addEventListener('click',()=>selectRoom(i));button.addEventListener('keydown',e=>{let n=i;if(e.key==='ArrowRight')n=(i+1)%roomTabs.length;else if(e.key==='ArrowLeft')n=(i+roomTabs.length-1)%roomTabs.length;else if(e.key==='Home')n=0;else if(e.key==='End')n=roomTabs.length-1;else return;e.preventDefault();selectRoom(n);roomTabs[n].focus()})})}
const timeTabs=Array.from(document.querySelectorAll('[data-time]'));
if(timeTabs.length){const frames={morning:['sea-living','07:30','MORNING LIGHT','바다가 밝아오는 아침','창 너머의 푸른 빛과 함께 천천히 눈을 뜨는 시간.'],afternoon:['sea-terrace','14:00','AFTERNOON PAUSE','햇살이 머무는 오후','테라스에 앉아 커피를 마시며 아무것도 하지 않아도 좋은 시간.'],evening:['sunset-living','17:30','EVENING GLOW','저녁빛으로 물드는 공간','따뜻한 빛이 사라지기 전, 좋아하는 사람과 저녁을 나눕니다.']};for(const button of timeTabs)button.addEventListener('click',()=>{const frame=frames[button.dataset.time];if(!frame)return;const image=document.querySelector('.time-image');image.src='/assets/'+frame[0]+'.jpg';image.alt=frame[3]+' 참고 이미지';document.querySelector('.time-number').textContent=frame[1];document.querySelector('#time-label').textContent=frame[2];document.querySelector('#time-title').textContent=frame[3];document.querySelector('#time-desc').textContent=frame[4];timeTabs.forEach(b=>b.setAttribute('aria-pressed',String(b===button)))})}
