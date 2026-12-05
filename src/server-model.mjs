
import {normalize,defaults,quote} from './model.mjs';
const ids=['sea','sunset','garden'];
export function settingsOnly(raw){
 if(!raw||typeof raw!=='object'||Array.isArray(raw)||Object.keys(raw).some(k=>!['rooms','blocks'].includes(k))||!Array.isArray(raw.rooms)||raw.rooms.length!==3||!raw.blocks||typeof raw.blocks!=='object'||Array.isArray(raw.blocks))throw Error('INVALID_SETTINGS');
 const rooms=ids.map(id=>{const r=raw.rooms.find(x=>x?.id===id);if(!r||Object.keys(r).some(k=>!['id','rate','weekend','status'].includes(k))||!['운영','중지'].includes(r.status)||!['rate','weekend'].every(k=>Number.isInteger(r[k])&&r[k]>=0&&r[k]<=10000000))throw Error('INVALID_ROOM');return {id,rate:r.rate,weekend:r.weekend,status:r.status}});
 const blocks={};const entries=Object.entries(raw.blocks);if(entries.length>180)throw Error('TOO_MANY_BLOCKS');
 for(const [k,v]of entries){const m=/^(sea|sunset|garden)\|(\d{4}-\d{2}-\d{2})$/.exec(k);if(!m||v!==true)throw Error('INVALID_BLOCK');const date=new Date(m[2]+'T00:00:00Z');if(!Number.isFinite(date.valueOf())||date.toISOString().slice(0,10)!==m[2])throw Error('INVALID_DATE');blocks[k]=true}
 return {rooms,blocks};
}
export function mergeSettings(raw,content){const s=normalize(raw);if(content)s.content=normalize({content}).content;return s}
export function serverQuote(raw,args,today){return quote(normalize(raw||defaults()),args.room,args.start,args.end,args.guests,today)}
export function cookieToken(header){const match=/(?:^|;\s*)__Host-yunseul_demo=([a-f0-9]{64})(?:;|$)/.exec(header||'');return match?.[1]||null}
