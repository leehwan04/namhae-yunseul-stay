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
