// Run only on a fresh isolated Compose project. No credentials or cookies are printed.
import assert from 'node:assert/strict';
import {randomUUID} from 'node:crypto';
const proxy='http://frontend', direct='http://backend:8080', remember='WW_REMEMBER_ME';
function client(){
 const jar=new Map();let csrf='';
 async function request(path,method='GET',body,expected=200,base=proxy){
  const headers={Accept:'application/json'};
  if(jar.size)headers.Cookie=[...jar].map(([k,v])=>`${k}=${v}`).join('; ');
  if(method!=='GET'){headers['Content-Type']='application/json';headers['X-CSRF-TOKEN']=csrf;}
  const r=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),redirect:'manual',signal:AbortSignal.timeout(20000)});
  assert.equal(r.status,expected,`${method} ${path}`);
  for(const header of r.headers.getSetCookie()){
   const pair=header.split(';',1)[0],i=pair.indexOf('=');
   if(i>0){const k=pair.slice(0,i),v=pair.slice(i+1);if(v)jar.set(k,v);else jar.delete(k);}
  }
  const text=await r.text();return text?JSON.parse(text):null;
 }
 return {jar,request,refresh:async()=>{csrf=(await request('/api/auth/csrf')).token;assert(csrf,'CSRF token missing');}};
}
function iso(date){return date.toISOString().slice(0,10);}
function validate(d,id){
 assert.equal(d.user.id,id);assert.equal(d.streak,1);assert.equal(d.bestStreak,1);
 assert.equal(d.credits,0);assert.equal(d.dailyCredits,0);assert.equal(d.unopenedPacks,3);
 const w=d.weeklyAccess;assert(w,'Missing weeklyAccess');assert.match(w.today,/^\d{4}-\d{2}-\d{2}$/);
 const rome=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Rome',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
 assert.equal(w.today,rome,'Rome calendar date');
 const current=new Date(w.today+'T00:00:00Z'), monday=new Date(current);
 monday.setUTCDate(current.getUTCDate()-(current.getUTCDay()+6)%7);
 assert.equal(w.weekStart,iso(monday));assert.equal(w.days.length,7);
 for(let i=0;i<7;i++){
  const date=new Date(monday);date.setUTCDate(monday.getUTCDate()+i);
  assert.deepEqual(w.days[i],{date:iso(date),accessed:iso(date)===w.today});
 }
 return w;
}
async function main(){
 const c=client(), key='be99_smoke_'+randomUUID().replaceAll('-',''), email=key+'@example.org',password='Test'+randomUUID()+'A1';
 await c.refresh();const user=await c.request('/api/auth/register','POST',{email,displayName:key,password});
 assert(Number.isInteger(user.id));assert(c.jar.has('JSESSIONID'));assert(!c.jar.has(remember));
 const first=validate(await c.request('/api/dashboard'),user.id);
 const directWeek=validate(await c.request('/api/dashboard','GET',undefined,200,direct),user.id);
 assert.deepEqual(directWeek,first);assert.deepEqual(await c.request('/api/streak'),{streak:1});
 const p=client();await p.refresh();await p.request('/api/auth/login','POST',{email,password,rememberMe:true});
 const bearer=p.jar.get(remember);assert(bearer,'Missing remembered cookie');p.jar.delete('JSESSIONID');
 assert.deepEqual(validate(await p.request('/api/dashboard'),user.id),first);
 assert(p.jar.has('JSESSIONID'),'Missing restored session');
 await p.refresh();await p.request('/api/auth/logout','POST',{},204);assert(!p.jar.has(remember));
 const guest=client();await guest.request('/api/dashboard','GET',undefined,401);
 console.log('BE-99 COMPOSE HTTP SUCCESS: private weekly calendar, direct/proxy parity, same-day deduplication and remembered restoration');
}
main().catch(e=>{console.error('BE-99 COMPOSE HTTP FAILED: '+e.message);process.exitCode=1;});
