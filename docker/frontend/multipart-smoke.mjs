// Run only on a fresh isolated Compose project with synthetic staff credentials.
import { readFileSync } from 'node:fs';
import { randomBytes, randomUUID, createHash } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import { setTimeout as delay } from 'node:timers/promises';
import assert from 'node:assert/strict';
const direct='http://backend:8080', proxy='http://frontend';
const mode=process.argv[2];
assert(['baseline','fixed'].includes(mode),'Expected baseline or fixed');
const MiB=1024*1024;
const credentials=Object.fromEntries(readFileSync('/staff.txt','utf8').split(/\r?\n/).filter(x=>x.includes('=')).map(x=>[x.slice(0,x.indexOf('=')),x.slice(x.indexOf('=')+1)]));
const email=credentials.DEVELOPER_EMAIL, oldPassword=credentials.DEVELOPER_PASSWORD;
assert(email?.endsWith('@example.org') && /^[a-f0-9]{32}A1$/.test(oldPassword),'Use the synthetic Compose fixture only');
const newPassword='New-'+oldPassword;
function client(){
 const jar=new Map();let csrf='';
 async function request(base,path,method='GET',body,extra={},withCsrf=true){
  const headers={...extra};
  if(jar.size)headers.Cookie=[...jar].map(([k,v])=>`${k}=${v}`).join('; ');
  if(method!=='GET'&&withCsrf)headers['X-CSRF-TOKEN']=csrf;
  if(body!==undefined&&!(body instanceof FormData)){headers['Content-Type']='application/json';body=JSON.stringify(body);}
  const r=await fetch(base+path,{method,headers,body,redirect:'manual',signal:AbortSignal.timeout(60000)});
  for(const cookie of r.headers.getSetCookie()){const pair=cookie.split(';')[0],i=pair.indexOf('=');if(i>0){const k=pair.slice(0,i),v=pair.slice(i+1);if(v)jar.set(k,v);else jar.delete(k);}}
  const bytes=Buffer.from(await r.arrayBuffer());let data;try{data=JSON.parse(bytes.toString('utf8'));}catch{}
  return {status:r.status,headers:r.headers,bytes,data};
 }
 return {request,refresh:async(base=proxy)=>{const r=await request(base,'/api/auth/csrf');assert.equal(r.status,200,'CSRF status');assert(r.data?.token,'CSRF missing');csrf=r.data.token;}};
}
function expect(r,code,label,problem=false){
 assert.equal(r.status,code,label);
 if(problem){assert.match(r.headers.get('content-type')||'',/^application\/problem\+json\b/,label);assert.equal(r.data?.status,code,label);}
 console.log(`PASS: ${label} (HTTP ${code})`);return r;
}
async function probe(base,path){const r=await fetch(base+path,{signal:AbortSignal.timeout(5000)});assert.equal(r.status,200,path);return r;}
async function ready(){
 const until=Date.now()+300000;let last='not ready';
 while(Date.now()<until){try{
  const pubs=await (await probe(direct,'/api/public/publications')).json();assert.equal(pubs.filter(p=>p.kind==='faq').length,228);
  const a=await (await probe(direct,'/api/cards')).json(),b=await (await probe(proxy,'/api/cards')).json();assert.equal(a.length,80);assert.deepEqual([...a].sort((x,y)=>x.id-y.id),[...b].sort((x,y)=>x.id-y.id));
  const packs=await (await probe(proxy,'/api/packs')).json();assert(['MEMORIES','MEDALS','RELICS'].every(code=>packs.some(p=>p.code===code&&p.enabled===true)));
  assert.equal((await (await probe(proxy,'/api/public/maintenance')).json()).active,false);
  const html=await (await probe(proxy,'/')).text();assert.equal(await (await probe(proxy,'/accesso')).text(),html);
  const assets=[...html.matchAll(/(?:src|href)="(\/assets\/[^\"]+)"/g)].map(m=>m[1]);assert(assets.some(x=>x.endsWith('.js')));
  for(const asset of assets)assert((await (await probe(proxy,asset)).arrayBuffer()).byteLength>0);
  console.log('READY: 228 FAQs, 80 matching cards, 3 Base packs, SPA route and assets');return packs.find(p=>p.code==='MEMORIES').id;
 }catch(e){last=e.message;await delay(2000);}}
 throw new Error('Isolated Compose readiness failed: '+last);
}
// Construct actual RGB PNGs with valid chunk CRCs, not arbitrary padding after IEND.
const table=Uint32Array.from({length:256},(_,i)=>{let c=i;for(let k=0;k<8;k++)c=(c&1)?(0xedb88320^(c>>>1)):(c>>>1);return c>>>0;});
function chunk(type,data){const tag=Buffer.from(type,'ascii'),len=Buffer.alloc(4),crc=Buffer.alloc(4);len.writeUInt32BE(data.length);let c=0xffffffff;for(const b of tag)c=table[(c^b)&255]^(c>>>8);for(const b of data)c=table[(c^b)&255]^(c>>>8);crc.writeUInt32BE((c^0xffffffff)>>>0);return Buffer.concat([len,tag,data,crc]);}
function png(w,h){const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=2;const row=w*3,raw=Buffer.alloc((row+1)*h),pixels=randomBytes(row*h);for(let y=0;y<h;y++)pixels.copy(raw,y*(row+1)+1,y*row,(y+1)*row);return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',deflateSync(raw)),chunk('IEND',Buffer.alloc(0))]);}
function form(name,bytes,type='image/png'){const f=new FormData();f.append(name,new Blob([bytes],{type}),'synthetic.png');return f;}
const digest=b=>createHash('sha256').update(b).digest('hex');
async function main(){
 const id=await ready();assert(Number.isInteger(id));
 const path=`/api/backoffice/packs/${id}/image`,publicPath=`/api/images/packs/${id}`;
 const staff=client();await staff.refresh();
 let login=await staff.request(proxy,'/api/auth/login','POST',{email,password:oldPassword});
 if(mode==='fixed'&&login.status===401)login=await staff.request(proxy,'/api/auth/login','POST',{email,password:newPassword});
 expect(login,200,'Synthetic developer login');await staff.refresh();
 if(login.data.staffSetupRequired){expect(await staff.request(proxy,'/api/auth/staff/activate','POST',{name:'Test',surname:'Developer',email,currentPassword:oldPassword,newPassword}),200,'Staff onboarding');await staff.refresh();}
 expect(await staff.request(proxy,'/api/backoffice/me'),200,'Completed staff permissions');
 const large=png(1200,1200),small=png(32,32);assert(large.length>3*MiB&&large.length<10*MiB);console.log(`Fixture: valid PNG ${large.length} bytes`);
 const upload=(base,bytes,type='image/png',who=staff,csrf=true)=>who.request(base,path,'PUT',form('image',bytes,type),{},csrf);
 if(mode==='baseline'){
  expect(await upload(direct,large),204,'Direct backend accepts valid PNG above 3 MiB');
  const blocked=expect(await upload(proxy,large),413,'Original Nginx rejects same valid PNG');assert.match(blocked.headers.get('content-type')||'',/^text\/html\b/);
  const read=expect(await staff.request(proxy,publicPath),200,'Baseline image remains intact');assert.equal(digest(read.bytes),digest(large));
  console.log('BE-97 BASELINE SUCCESS');return;
 }
 expect(await upload(proxy,large),204,'Fixed proxy accepts valid PNG above 3 MiB');
 const read=expect(await staff.request(proxy,publicPath),200,'Read back stored PNG through proxy');assert.equal(digest(read.bytes),digest(large));assert.match(read.headers.get('content-type')||'',/^image\/png/);const etag=read.headers.get('etag');assert(etag);
 expect(await staff.request(proxy,publicPath,'GET',undefined,{'If-None-Match':etag}),304,'Conditional GET');
 const big=Buffer.alloc(10*MiB+1,0x41);
 expect(await upload(proxy,big),413,'Backend file limit above 10 MiB remains enforced',true);
 // Use two sub-10 MiB parts for the aggregate boundary, so no single-file violation masks the total limit.
 function total(){const f=form('image',large);f.append('extra',new Blob([Buffer.alloc(8*MiB)],{type:'application/octet-stream'}),'extra.bin');return f;}
 expect(await staff.request(direct,path,'PUT',total()),413,'Backend rejects aggregate multipart body above 12 MiB',true);
 const blocked=expect(await staff.request(proxy,path,'PUT',total()),413,'Nginx rejects aggregate body above 12 MiB');assert.match(blocked.headers.get('content-type')||'',/^text\/html\b/);
 expect(await upload(proxy,small,'image/jpeg'),415,'Declared format mismatch rejected',true);
 expect(await upload(proxy,png(15,32)),400,'Invalid dimensions rejected',true);
 expect(await upload(proxy,small,'image/png',staff,false),403,'Missing CSRF rejected',true);
 const player=client();await player.refresh();const k='be97_'+randomUUID().replaceAll('-','');
 expect(await player.request(proxy,'/api/auth/register','POST',{email:k+'@example.org',displayName:k,password:'Synthetic123!'}),200,'Synthetic player registration');await player.refresh();
 expect(await upload(proxy,large,'image/png',player),403,'Ordinary player cannot change catalog image',true);
 const avatar='/api/profile/avatar',oversizeAvatar=png(900,900);assert(oversizeAvatar.length>2*MiB&&oversizeAvatar.length<3*MiB);
 expect(await player.request(proxy,avatar,'POST',form('avatar',small)),200,'Valid avatar accepted');
 expect(await player.request(proxy,avatar,'POST',form('avatar',oversizeAvatar)),400,'Avatar limit above 2 MiB remains enforced',true);
 const unchanged=expect(await staff.request(proxy,publicPath),200,'Rejected requests leave catalog image unchanged');assert.equal(digest(unchanged.bytes),digest(large));assert.equal(unchanged.headers.get('etag'),etag);
 console.log('BE-97 MULTIPART SMOKE SUCCESS');
}
main().catch(e=>{console.error('BE-97 FAILED: '+e.message);process.exitCode=1;});
