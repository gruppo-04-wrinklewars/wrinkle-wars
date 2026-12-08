// Run only on a fresh isolated Compose project. Keep the four clients alive until all recovery tests finish.
import assert from 'node:assert/strict';
import {randomUUID, randomBytes} from 'node:crypto';
import {networkInterfaces} from 'node:os';
import {setTimeout as delay} from 'node:timers/promises';
const direct='http://backend:8080', proxy='http://frontend';
const phase=process.argv[2];
assert(['a','b','support'].includes(phase));
const route=process.argv[3];
if(phase!=='support')assert(['DIRECT','PROXY'].includes(route));
const remember='WW_REMEMBER_ME';
function client(){
 const jar=new Map();let csrf='';
 async function request(base,path,method='GET',body,extra={}){
  const headers={Accept:'application/json',...extra};
  if(jar.size) headers.Cookie=[...jar].map(([k,v])=>`${k}=${v}`).join('; ');
  if(method!=='GET') {headers['Content-Type']='application/json';headers['X-CSRF-TOKEN']=csrf;}
  const r=await fetch(base+path,{method,headers,body:body===undefined?undefined:JSON.stringify(body),redirect:'manual',signal:AbortSignal.timeout(15000)});
  for(const cookie of r.headers.getSetCookie()) {const pair=cookie.split(';')[0],i=pair.indexOf('=');if(i>0){const k=pair.slice(0,i),v=pair.slice(i+1);if(v)jar.set(k,v);else jar.delete(k);}}
  const text=await r.text();let data=null;try{data=JSON.parse(text);}catch{}
  return {status:r.status,data};
 }
 return {jar,request,refresh:async(base=proxy)=>{const r=await request(base,'/api/auth/csrf');assert.equal(r.status,200,'CSRF status');assert(r.data?.token,'CSRF token missing');csrf=r.data.token;}};
}
function expect(r,code,label){assert.equal(r.status,code,label);return r;}
async function probe(base,path){const r=await fetch(base+path,{signal:AbortSignal.timeout(5000)});assert.equal(r.status,200);return r.json();}
async function ready(){const end=Date.now()+300000;let last='not ready';while(Date.now()<end){try{
 const pubs=await probe(direct,'/api/public/publications');assert.equal(pubs.filter(p=>p.kind==='faq').length,228);
 const a=await probe(direct,'/api/cards'),b=await probe(proxy,'/api/cards');assert.equal(a.length,80);assert.deepEqual([...a].sort((x,y)=>x.id-y.id),[...b].sort((x,y)=>x.id-y.id));
 const packs=await probe(proxy,'/api/packs');assert(['MEMORIES','MEDALS','RELICS'].every(code=>packs.some(p=>p.code===code&&p.enabled===true)));
 assert.equal((await probe(proxy,'/api/public/maintenance')).active,false);
 assert.equal((await fetch('http://mailpit:8025/api/v1/messages',{signal:AbortSignal.timeout(5000)})).status,200);
 const home=await fetch(proxy+'/',{signal:AbortSignal.timeout(5000)}),resetPage=await fetch(proxy+'/nuova-password',{signal:AbortSignal.timeout(5000)});assert.equal(home.status,200);assert.equal(resetPage.status,200);assert.equal(await home.text(),await resetPage.text());
 console.log('READY: 228 FAQs, 80 matching cards, 3 Base packs, Mailpit');return;
 }catch(e){last=e.message;await delay(2000);}}throw new Error('Readiness: '+last);}
const forged={'X-WW-Client-IP':'198.51.100.76','X-Forwarded-For':'198.51.100.77','X-Real-IP':'198.51.100.78','Forwarded':'for=198.51.100.79'};
const forgot='/api/auth/forgot-password', reset='/api/auth/reset-password';
function payload(path){return path===forgot?{email:`unknown-${randomUUID()}@example.org`}:{token:randomBytes(32).toString('base64url'),newPassword:'SyntheticPassword123!'};}
async function rate(){
 const ips=Object.values(networkInterfaces()).flat().filter(x=>x&&!x.internal&&x.family==='IPv4').map(x=>x.address);
 assert.equal(ips.length,1,'Expected one isolated network interface');console.log(`CLIENT ${route} ${phase.toUpperCase()} IP: ${ips[0]}`);
 if(phase==='a'&&route==='DIRECT')await ready();
 for(const [label,base] of [[route,route==='DIRECT'?direct:proxy]]){
  const c=client();await c.refresh(base);
  for(const [kind,path,limit,normal] of [['FORGOT',forgot,5,202],['RESET',reset,20,400]]){
   if(phase==='a'){
    const statuses=[];for(let i=0;i<limit;i++)statuses.push(expect(await c.request(base,path,'POST',payload(path)),normal,`${label} ${kind} request ${i+1}`).status);
    const extra=expect(await c.request(base,path,'POST',payload(path)),429,`${label} ${kind} limit`).status;
    const spoof=expect(await c.request(base,path,'POST',payload(path),forged),429,`${label} ${kind} spoof`).status;
    const other=base===direct?proxy:direct;const cross=client();await cross.refresh(other);
    const crossRoute=expect(await cross.request(other,path,'POST',payload(path),forged),429,`${label} ${kind} cross-route same client`).status;
    console.log(JSON.stringify({client:phase,route:label,kind,initial:statuses,extra,spoof,crossRoute}));
   }else{
    const first=expect(await c.request(base,path,'POST',payload(path)),normal,`${label} ${kind} distinct client`).status;
    const spoof=expect(await c.request(base,path,'POST',payload(path),forged),normal,`${label} ${kind} distinct client with spoof`).status;
    console.log(JSON.stringify({client:phase,route:label,kind,first,spoof}));
   }
  }
 }
 console.log(`BE-98 RATE ${route} CLIENT ${phase.toUpperCase()} COMPLETE`);
}
const support='/api/support/messages';
const body=(subject,fields={})=>({type:'SUPPORT',subject:`BE98 ${subject}`,message:'Synthetic diagnostic support message.',...fields});
function guestFields(label){return {name:'Synthetic Guest',email:`be98-${label}@example.org`};}
async function newPlayer(label){
 const c=client();await c.refresh();const key=`be98_${label}_${randomUUID().replaceAll('-','').slice(0,12)}`;
 const email=key+'@example.org',password='Synthetic123!';
 const r=expect(await c.request(proxy,'/api/auth/register','POST',{email,displayName:key,password}),200,'Register player');
 assert(Number.isInteger(r.data?.id));return {c,id:r.data.id,email,password,key};
}
async function loginRemember(p){const c=client();await c.refresh();expect(await c.request(proxy,'/api/auth/login','POST',{email:p.email,password:p.password,rememberMe:true}),200,'Remembered login');assert(c.jar.get(remember),'Missing remembered cookie');c.jar.delete('JSESSIONID');await c.refresh();assert(c.jar.get(remember),'Missing cookie after CSRF');return c;}
async function mine(c){const r=expect(await c.request(proxy,support),200,'Own tickets');assert(Array.isArray(r.data));return r.data.map(x=>x.id);}
function ticket(r){if(r.status===200){assert(Number.isInteger(r.data?.ticketId),'Missing ticket ID');return r.data.ticketId;}return null;}
async function supportTests(){
 await ready();
 const p=await newPlayer('owner');await p.c.refresh();
 const owned=expect(await p.c.request(proxy,support,'POST',body('authenticated',guestFields('spoof'))),200,'Authenticated support');assert((await mine(p.c)).includes(ticket(owned)));
 console.log(JSON.stringify({case:'authenticated',accountId:p.id,ticketId:ticket(owned),visible:true}));
 const guest=client();await guest.refresh();const anonymous=expect(await guest.request(proxy,support,'POST',body('guest',guestFields('guest'))),200,'Guest support');
 expect(await guest.request(proxy,'/api/auth/me'),401,'Guest remains anonymous');console.log(JSON.stringify({case:'guest',ticketId:ticket(anonymous)}));
 const missing=await loginRemember(p);
 const r1=await missing.request(proxy,support,'POST',body('remembered without fields'));expect(r1,200,'Remembered support without fields');
 const me1=expect(await missing.request(proxy,'/api/auth/me'),200,'Remembered credential works after support request');assert.equal(me1.data.id,p.id);const list1=await mine(missing);assert(list1.includes(ticket(r1)),'Remembered ticket missing from owner history');
 console.log(JSON.stringify({case:'remembered_without_fields',accountId:p.id,status:r1.status,ticketId:ticket(r1),visible:ticket(r1)!==null&&list1.includes(ticket(r1))}));
 const withFields=await loginRemember(p);
 const r2=await withFields.request(proxy,support,'POST',body('remembered with fields',guestFields('remembered')));expect(r2,200,'Remembered support with fields');
 const me2=expect(await withFields.request(proxy,'/api/auth/me'),200,'Remembered credential still works');assert.equal(me2.data.id,p.id);const list2=await mine(withFields);assert(list2.includes(ticket(r2)),'Remembered ticket with fields missing from owner history');
 console.log(JSON.stringify({case:'remembered_with_fields',accountId:p.id,status:r2.status,ticketId:ticket(r2),visible:ticket(r2)!==null&&list2.includes(ticket(r2))}));
 const restored=await loginRemember(p);expect(await restored.request(proxy,'/api/auth/me'),200,'Restore first');await restored.refresh();
 const after=expect(await restored.request(proxy,support,'POST',body('restored first')),200,'Support after restoration');assert((await mine(restored)).includes(ticket(after)));
 console.log(JSON.stringify({case:'restored_first',accountId:p.id,ticketId:ticket(after),visible:true}));
 const revoked=await loginRemember(p);const stale=revoked.jar.get(remember);expect(await revoked.request(proxy,'/api/auth/logout','POST',{}),204,'Cookie-only logout');
 const replay=client();replay.jar.set(remember,stale);await replay.refresh();const rr=await replay.request(proxy,support,'POST',body('revoked cookie',guestFields('revoked')));expect(rr,200,'Revoked cookie support remains anonymous');expect(await replay.request(proxy,'/api/auth/me'),401,'Revoked cookie cannot authenticate');
 console.log(JSON.stringify({case:'revoked_cookie',status:rr.status,ticketId:ticket(rr),authenticated:false}));
 const other=await newPlayer('other');const foreign=await mine(other.c);assert(!foreign.includes(ticket(owned))&&!foreign.includes(ticket(after)));expect(await other.c.request(proxy,`${support}/${ticket(owned)}/replies`),403,'Foreign ticket denied');
 console.log('BE-98B SUPPORT HTTP SUCCESS');
}
(phase==='support'?supportTests():rate()).catch(e=>{console.error('BE-98 INTEGRATION FAILED: '+e.message);process.exitCode=1;});
