/* Explicit preview QA harness; normal pages do not import it. */
import {defaults,iso,demoBooked} from './model.mjs';
const result=[];const check=(name,condition)=>result.push({name,pass:!!condition});
const wait=ms=>new Promise(r=>setTimeout(r,ms));
const path=location.pathname;
async function run(){
 await wait(500);
 check('viewport: no page overflow',document.documentElement.scrollWidth<=innerWidth+1);
 await Promise.all(Array.from(document.images,im=>im.decode().catch(()=>{})));
 check('images loaded',Array.from(document.images).every(im=>im.complete&&im.naturalWidth>0));
 if(path==='/'){
 const tabs=[...document.querySelectorAll('[data-room-tab]')];tabs[1].click();check('room tab switches',document.querySelector('#panel-sunset').hidden===false&&document.querySelector('#panel-sea').hidden===true);
 tabs[1].dispatchEvent(new KeyboardEvent('keydown',{key:'ArrowRight',bubbles:true,cancelable:true}));check('room keyboard navigation',document.querySelector('#panel-garden').hidden===false);
 document.querySelector('[data-time=evening]').click();check('daytime interaction',document.querySelector('#time-title').textContent.includes('저녁'));
 const mobile=document.querySelector('.menu-button');if(innerWidth<=800){mobile.click();check('mobile navigation opens',!document.querySelector('#mobile-nav').hidden);document.dispatchEvent(new KeyboardEvent('keydown',{key:'Escape',bubbles:true}));check('mobile navigation closes',document.querySelector('#mobile-nav').hidden)}
 }
 if(path.startsWith('/rooms/')&&document.querySelector('.gallery-next')){const next=document.querySelector('.gallery-next'),main=document.querySelector('.main-photo'),old=main.getAttribute('src');next.click();check('gallery next',old!==main.getAttribute('src'));document.querySelector('.gallery-expand').click();check('gallery dialog opens',document.querySelector('.photo-dialog').open);document.querySelector('.photo-close').click();check('gallery dialog closes',!document.querySelector('.photo-dialog').open)}
 if(path==='/compare/'){const guests=document.querySelector('#compare-guests'),view=document.querySelector('#compare-view');check('query parameters preselect',new URLSearchParams(location.search).get('guests')===guests.value);guests.value='4';view.value='all';guests.dispatchEvent(new Event('change'));check('capacity filter',Array.from(document.querySelectorAll('[data-compare-room]:not([hidden])')).map(e=>e.dataset.compareRoom).join(',')==='sunset')}
 if(path==='/reservation/'){const room=document.querySelector('#room'),s=document.querySelector('#start'),e=document.querySelector('#end'),g=document.querySelector('#guests');room.value='sea';room.dispatchEvent(new Event('change'));const d=new Date();do{d.setDate(d.getDate()+1)}while(demoBooked('sea',iso(d)));s.value=iso(d);s.dispatchEvent(new Event('change'));d.setDate(d.getDate()+1);e.value=iso(d);e.dispatchEvent(new Event('change'));check('local quote shows amount',document.querySelector('#demo-result').textContent.includes('예시 합계'));check('room guest count',g.options.length===3);document.querySelector('#server-quote').click();for(let i=0;i<20&&document.querySelector('#server-quote').disabled;i++)await wait(150);check('server quote response',document.querySelector('#server-result').textContent.includes('모의 결과'))}
 if(path==='/studio/'){
 const previous=await fetch('/api/workspace',{cache:'no-store'}).then(r=>r.json());check('API available',previous.demo===true);
 if(!previous.workspace){let created=false;try{const settings={rooms:defaults().rooms.map(({id,rate,weekend,status})=>({id,rate,weekend,status})),blocks:{}};settings.rooms[0].rate=345000;const request=async(method,body)=>{const r=await fetch('/api/workspace',{method,cache:'no-store',...(body?{headers:{'Content-Type':'application/json'},body:JSON.stringify(body)}:{})});return {status:r.status,data:await r.json()}};const save=await request('POST',{settings,revision:0});created=save.status===201;check('actual API creates workspace',created&&save.data.revision===1);const read=await request('GET');check('server retrieves saved settings',read.data.settings?.rooms[0]?.rate===345000);const conflict=await request('POST',{settings,revision:0});check('stale write rejected',conflict.status===409);const invalid=await request('POST',{settings:{...settings,content:{bad:'test'}},revision:1});check('unapproved text rejected',invalid.status===400);if(created){const del=await request('DELETE');created=del.status!==200;check('API reset deletes workspace',del.status===200&&!(await request('GET')).data.workspace)}}finally{if(created)await fetch('/api/workspace',{method:'DELETE'})}}
 else check('fresh test browser required',false);
 document.querySelector('[data-tab=calendar]').click();check('calendar opens',!!document.querySelector('.calendar-scroll'));document.querySelector('[data-tab=rates]').click();check('rate fields render',document.querySelectorAll('[data-rate-room]').length===3);document.querySelector('[data-tab=content]').click();check('CMS fields render',!!document.querySelector('#cms-tagline'));document.querySelector('[data-tab=overview]').click();check('dashboard returns',!!document.querySelector('.metric-grid'));
 }
}
try{await run()}catch(e){result.push({name:'runtime exception',pass:false,error:String(e)})}
const report=document.createElement('pre');report.id='qa-result';report.textContent=JSON.stringify({path,width:innerWidth,passed:result.filter(x=>x.pass).length,total:result.length,checks:result});document.body.append(report);
