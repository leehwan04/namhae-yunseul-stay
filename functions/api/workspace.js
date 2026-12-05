
import {settingsOnly,serverQuote,cookieToken} from '../../src/server-model.mjs';
const ttl=86400;const key='__Host-yunseul_demo';
const headers={'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store, private','X-Content-Type-Options':'nosniff','X-Robots-Tag':'noindex, nofollow','Referrer-Policy':'no-referrer'};
const json=(body,status=200,cookie)=>new Response(JSON.stringify(body),{status,headers:{...headers,...(cookie?{'Set-Cookie':cookie}:{})}});
const cookie=(token,seconds=ttl)=>key+'='+token+'; Max-Age='+seconds+'; Path=/; Secure; HttpOnly; SameSite=Strict';
const now=()=>Math.floor(Date.now()/1000);
const digest=async token=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(token))),x=>x.toString(16).padStart(2,'0')).join('');
const token=()=>Array.from(crypto.getRandomValues(new Uint8Array(32)),x=>x.toString(16).padStart(2,'0')).join('');
const row=async(db,id,t)=>id?db.prepare('SELECT settings, revision, expires_at, updated_at FROM demo_workspace WHERE id=? AND expires_at>?').bind(id,t).first():null;
export async function onRequest({request,env}){
 const db=env.DEMO_DB;if(!db)return json({error:'DEMO_UNAVAILABLE'},503);
 const u=new URL(request.url),method=request.method,t=now();if(!['GET','POST','DELETE'].includes(method))return json({error:'METHOD_NOT_ALLOWED'},405);
 if(method!=='GET'&&(request.headers.get('Origin')!==u.origin||request.headers.get('Sec-Fetch-Site')==='cross-site'))return json({error:'ORIGIN_DENIED'},403);
 const old=cookieToken(request.headers.get('Cookie')),id=old?await digest(old):null;
 try{
  const existing=await row(db,id,t);
  if(method==='GET'){
   if(u.searchParams.get('action')==='quote'){const args={room:u.searchParams.get('room'),start:u.searchParams.get('start'),end:u.searchParams.get('end'),guests:Number(u.searchParams.get('guests'))};return json({demo:true,workspace:!!existing,quote:serverQuote(existing?JSON.parse(existing.settings):null,args)})}
   return json({demo:true,workspace:!!existing,settings:existing?JSON.parse(existing.settings):null,revision:existing?.revision||0,expiresAt:existing?.expires_at||null});
  }
  if(method==='DELETE'){if(id)await db.prepare('DELETE FROM demo_workspace WHERE id=?').bind(id).run();return json({demo:true,deleted:true},200,cookie('',0))}
  if(!request.headers.get('Content-Type')?.toLowerCase().startsWith('application/json'))return json({error:'JSON_REQUIRED'},415);
  const reader=request.body?.getReader();if(!reader)return json({error:'BODY_REQUIRED'},400);let size=0;const chunks=[];while(true){const part=await reader.read();if(part.done)break;size+=part.value.byteLength;if(size>8192){await reader.cancel();return json({error:'BODY_TOO_LARGE'},413)}chunks.push(part.value)}const bytes=new Uint8Array(size);let p=0;for(const c of chunks){bytes.set(c,p);p+=c.byteLength}
  let data,settings;try{data=JSON.parse(new TextDecoder().decode(bytes));if(!data||Object.keys(data).some(k=>!['settings','revision'].includes(k))||!Number.isInteger(data.revision)||data.revision<0)throw Error();settings=settingsOnly(data.settings)}catch{return json({error:'INVALID_SETTINGS'},400)}
  const serialized=JSON.stringify(settings);
  if(existing){if(data.revision!==existing.revision)return json({error:'REVISION_CONFLICT'},409);if(t-existing.updated_at<2)return json({error:'TOO_FAST'},429);const r=await db.prepare('UPDATE demo_workspace SET settings=?,expires_at=?,updated_at=?,revision=revision+1 WHERE id=? AND revision=? AND expires_at>?').bind(serialized,t+ttl,t,id,data.revision,t).run();if(r.meta.changes!==1)return json({error:'REVISION_CONFLICT'},409);return json({demo:true,revision:data.revision+1,expiresAt:t+ttl},200,cookie(old))}
  if(data.revision!==0)return json({error:'WORKSPACE_EXPIRED'},409);
  await db.prepare('DELETE FROM demo_workspace WHERE expires_at<=?').bind(t).run();
  const fresh=token(),hashed=await digest(fresh);
  const r=await db.prepare('INSERT INTO demo_workspace(id,settings,expires_at,updated_at,revision) SELECT ?,?,?,?,1 WHERE (SELECT COUNT(*) FROM demo_workspace WHERE expires_at>?)<300').bind(hashed,serialized,t+ttl,t,t).run();
  if(r.meta.changes!==1)return json({error:'DEMO_CAPACITY'},429);
  return json({demo:true,revision:1,expiresAt:t+ttl},201,cookie(fresh));
 }catch{return json({error:'DEMO_UNAVAILABLE'},503)}
}
