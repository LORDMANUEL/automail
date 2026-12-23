
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path'),crypto=require('node:crypto');
const root=path.resolve(__dirname,'..'),store={},actions={},sent=[];
const now=new Date(2026,11,23,10,0,0),base=now.getTime();
class Clock extends Date{constructor(...args){super(...(args.length?args:[base]))} static now(){return base}}
const books=[{id:'company',name:'Company',readOnly:false},{id:'collected',name:'Collected',readOnly:false},{id:'other',name:'Other',readOnly:false}];
const cards={company:[],collected:[{id:'weak',vCard:'BEGIN:VCARD\nVERSION:4.0\nEMAIL:p0@example.invalid\nEND:VCARD'}],other:[{id:'out',vCard:'BEGIN:VCARD\nVERSION:4.0\nFN:Outside\nEMAIL:outside@example.invalid\nBDAY:1990-12-23\nEND:VCARD'}]};
let tabs=0,ctx;
const listener=n=>({addListener:f=>actions[n]=f});
const api={addressBooks:{async list(){return books},contacts:{async list(id){return cards[id]},async create(id,vCard){const key='id'+cards[id].length;cards[id].push({id:key,vCard});return key}},mailingLists:{async list(){return []}}},accounts:{async list(){return[{id:'a',identities:[{id:'sender',email:'sender@example.invalid'}]}]}},runtime:{getURL:x=>x,onMessage:listener('message'),onStartup:listener('startup'),onInstalled:listener('installed'),async sendMessage(){}},action:{onClicked:listener('click')},alarms:{onAlarm:listener('alarm'),async create(){}},storage:{local:{async get(k){if(typeof k==='string')return {[k]:structuredClone(store[k])};return Object.fromEntries(k.map(x=>[x,structuredClone(store[x])]));},async set(v){Object.assign(store,structuredClone(v))}}},notifications:{async create(){}},tabs:{async create(){}},compose:{byTab:new Map(),async beginNew(d){this.byTab.set(++tabs,d);return {id:tabs}},async sendMessage(id){sent.push(this.byTab.get(id));return {mode:'sendNow',headerMessageId:'qa-'+id}},async addAttachment(){}}};
function boot(){ctx={console,File,Date:Clock,Uint8Array,atob,crypto:crypto.webcrypto,Promise,setTimeout,messenger:api};ctx.globalThis=ctx;ctx.CC_DEFAULT_TEMPLATES=[{id:'builtin-birthday',category:'birthday',name:'Cumple',subject:'Feliz {{nombre}}',html:'<p>{{nombre}}</p>'},{id:'builtin-aurora-anniversary',category:'anniversary',name:'Work',subject:'Aniversario {{nombre}} {{anios}}',html:'<p>{{anios}} años</p>'},{id:'builtin-notice',category:'notice',name:'Festivo',subject:'Fiesta {{empresa}}',html:'<p>{{mensaje}}</p>'}];ctx.CCEmailCSS={compile:h=>h,analyze:()=>({})};ctx.PhotoDB={get:async()=>null};ctx.CCPoster={render:async()=>null};vm.createContext(ctx);for(const f of ['contact-profile.js','background.js'])vm.runInContext(fs.readFileSync(path.join(root,f),'utf8'),ctx);}
const call=(type,data={})=>actions.message({type,...data});
const employee=i=>({code:String(i).padStart(5,'0'),name:'Colaborador '+i,email:'p'+i+'@example.invalid',birthday:i===0||i===999?'1990-12-23':'1990-12-24',position:'QA',branch:'QA',hireDate:i===0?'2021-12-23':i===999?'2026-12-23':''});
(async()=>{
 boot();await actions.installed();
 let rows=Array.from({length:1000},(_,i)=>employee(i));
 assert.equal((await call('importNativeEmployees',{bookId:'company',rows:rows.slice(0,500)})).created,500);
 assert.equal((await call('importNativeEmployees',{bookId:'company',rows:rows.slice(500)})).created,500);
 assert.equal((await call('importNativeEmployees',{bookId:'company',rows:rows.slice(0,500)})).skipped,500);
 await assert.rejects(call('importNativeEmployees',{bookId:'company',rows}));
 const directory=await call('contactDirectory');assert.equal(directory.contacts.length,1001);assert.equal(directory.groups.find(x=>x.id==='book:company').resolvedCount,1000);
 assert.equal(directory.contacts.find(c=>c.email==='p0@example.invalid').birthday,'1990-12-23');
 assert.equal(sent.length,0);
 let settings={company:'QA',defaultIdentityId:'sender',defaultTemplateId:'builtin-birthday',defaultTime:'09:00',autoNativeBirthday:true,birthdayScopeGroupId:'book:company',birthdayCopyMode:'none'};
 await assert.rejects(call('saveSettings',{settings:{...settings,birthdayScopeGroupId:''}}));
 await call('saveSettings',{settings});await call('sendDueNow');assert.equal(sent.length,2);assert(sent.every(s=>!s.to.includes('outside@example.invalid')));
 await call('sendDueNow');assert.equal(sent.length,2);
 let event={title:'Festivo',date:'2026-12-23',annual:true,time:'09:00',identityId:'sender',groupId:'book:other',templateId:'builtin-notice',message:'Saludos',enabled:true};
 await assert.rejects(call('saveEvent',{celebration:{...event,groupId:'book:company'}})); // CCO cap remains explicit
 await call('saveEvent',{celebration:event});await call('sendDueNow');assert.equal(sent.length,3);assert.equal(sent.at(-1).bcc[0],'outside@example.invalid');
 await call('sendDueNow');assert.equal(sent.length,3);
 await call('saveSettings',{settings:{...settings,autoAnniversary:true,anniversaryTemplateId:'builtin-aurora-anniversary'}});
 await call('sendDueNow');assert.equal(sent.length,4);assert.equal(sent.at(-1).subject,'Aniversario Colaborador 0 5');
 await call('sendDueNow');assert.equal(sent.length,4);
 boot();await actions.installed();assert.equal(sent.length,4);
 // 1000 jobs in 10 explicit batches, testing storage and throttle. Future jobs must not send.
 for(let i=0;i<10;i++)await call('createBatch',{jobs:Array.from({length:100},(_,n)=>({identityId:'sender',to:'load'+(i*100+n)+'@example.invalid',subject:'QA carga '+(i*100+n),html:'<p>QA</p>',at:base+3600000,personName:'QA'}))});
 assert.equal((await call('list')).length,1004);assert.equal(sent.length,4);
 const list=await call('list');assert.equal(new Set(list.map(j=>j.id)).size,1004);
 await call('cancel',{id:list.find(j=>j.status==='pending').id});assert.equal((await call('list')).filter(j=>j.status==='cancelled').length,1);
 boot();await actions.installed();assert.equal((await call('list')).length,1004);assert.equal(sent.length,4);
 const dash=fs.readFileSync(path.join(root,'dashboard.js'),'utf8');const a=dash.indexOf('function parseCsv(raw)'),z=dash.indexOf('async function importCSV(file)',a);const parser=vm.runInNewContext(dash.slice(a,z)+';parseCsv');assert.equal(JSON.stringify(parser('codigo;nombre\n0001;"Ana; María"\n')),JSON.stringify([['codigo','nombre'],['0001','Ana; María']]));assert.throws(()=>parser('a,b\n"bad'));
 console.log('PASS: 1000 employee imports, 500 duplicates skipped, 1000 jobs, 4 unique simulated sends incl. work anniversary, scoped birthdays, annual holiday, 2 restarts, cancellation, CSV quoted delimiter.');
})().catch(e=>{console.error(e);process.exitCode=1});

