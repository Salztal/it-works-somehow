import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import crypto from 'node:crypto';
import {lessons,missions,flow,units,reactPath,labs} from '../src/content/react/course.ts';
import {sources} from '../src/content/react/sources.ts';
import {referenceTrace,orderTrace,raceTrace,boundaryTrace} from '../src/lib/react-model.ts';
import {validate,empty,grade} from '../src/lib/progress.ts';
import {searchIndex} from '../src/lib/search.ts';
import {unzipStore} from '../upstream/java/scripts/lib.mjs';
const root=path.resolve(import.meta.dirname,'..'),base=process.env.BASE_PATH||'/';
const read=p=>fs.readFileSync(path.join(root,p),'utf8'),hash=s=>crypto.createHash('sha256').update(s).digest('hex');
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#39;',"'");
const index=JSON.parse(read('dist/search.json')),fixture=JSON.parse(read('scripts/fixtures/react-regression.json'));
for(const [file,expected] of Object.entries(fixture.sourceHashes))assert.equal(hash(fs.readFileSync(path.join(root,file))),expected,'Existing source changed '+file);
const legacy=index.filter(e=>e.area!=='react');assert.equal(legacy.length,Object.keys(fixture.searchHashes).length,'Legacy search count');
for(const e of legacy){assert.equal(hash(JSON.stringify({...e,url:'/'+e.url.slice(base.length),text:e.area==='java'?e.text.replaceAll(']('+base,'](/'):e.text})),fixture.searchHashes[e.key],'Existing search payload '+e.key);}
assert.equal(units.length,14);assert.equal(lessons.length,92);assert.equal(missions.length,14);assert.equal(new Set(flow.map(x=>x.id)).size,flow.length);
let branches=0;const prompts=new Set();
for(const [i,l] of lessons.entries()){
 assert.ok(['BASIC','ADVANCED','TROUBLESHOOTING'].includes(l.level));assert.ok(/^rf-[a-z0-9-]+$/.test(l.id));
 for(const key of ['title','goal','opening','text','file','code','output','reason','pitfall','practice'])assert.ok(l[key]?.length>0,l.id+' missing '+key);
 assert.ok(l.text.length+l.reason.length>=100,'Thin explanation '+l.id);
 for(const key of l.prerequisites)assert.ok(lessons.findIndex(x=>x.id===key)>=0&&lessons.findIndex(x=>x.id===key)<i,'Forward prerequisite '+l.id);
 assert.ok(sources[l.source]);
 const html=decode(read('dist'+reactPath(l.id)+'index.html')),doc=index.find(x=>x.key==='react:'+l.id);
 assert.equal(doc?.url,base+reactPath(l.id).slice(1));
 for(const key of ['opening','text','code','output','reason','pitfall','practice'])assert.ok(html.includes(l[key]),'Missing body '+l.id+' '+key);
 for(const anchor of ['goals','question','mechanism','code','pitfalls','practice','quiz','sources'])assert.ok(html.includes(`id="${anchor}"`),l.id+' anchor '+anchor);
 assert.ok(html.includes(`data-note="react:${l.id}"`));assert.ok(html.includes(`data-recall="${l.id}:prediction"`));assert.ok(html.includes(`data-recall="${l.id}:prediction-phase122"`));
 for(const q of l.quiz){assert.ok(!prompts.has(l.id+q.question));prompts.add(l.id+q.question);assert.equal(q.choices.length,q.explanations.length);assert.ok(q.explanations.every(x=>x.length>8));for(let n=0;n<q.choices.length;n++){assert.equal(grade(n,q.correct,q.choices.length),n===q.correct);branches++;}}
}
for(let unit=1;unit<=units.length;unit++){const list=flow.filter(l=>l.unit===unit);assert.equal(list.at(-1).id,missions[unit-1].id);for(const id of missions[unit-1].prerequisites)assert.ok(list.some(x=>x.id===id));}
const state=empty();state.completed['webforms:wf01']=true;state.completed['react:rf-queue']=true;state.answers['wf01:0']=2;state.answers['rf-queue:0']=1;state.notes['webforms:wf01']='旧メモ';state.notes['react:rf-queue']='新メモ';state.recall['rf-queue:prediction']='3';state.last='webforms:wf01';
const keys=new Set(['webforms:wf01',...flow.map(x=>'react:'+x.id)]);assert.deepEqual(validate(JSON.parse(JSON.stringify(state)),keys),state,'v1 roundtrip without migration');
assert.deepEqual(referenceTrace(false),{a:[1,2],b:[1,2],same:true});assert.deepEqual(referenceTrace(true),{a:[1],b:[1,2],same:false});assert.deepEqual(orderTrace(),['A','B','P','T']);
assert.equal(raceTrace(false,'B-first').screen,'A');assert.equal(raceTrace(true,'B-first').screen,'B');assert.equal(raceTrace(false,'A-first').screen,'B');assert.equal(raceTrace(true,'A-first').screen,'B');
let boundaries=0;for(const cross of [false,true])for(const allowed of [false,true])for(const auth of [false,true])for(const csrf of [false,true]){
 const result=boundaryTrace(cross,allowed,auth,csrf).at(-1);assert.ok(result.includes(cross&&!allowed?'CORS':!auth?'401':!csrf?'403':'201'));boundaries++;}
// Execute the beginner JS fragments against fixed, independently specified outputs.
const expected={values:[['3','21']],comparison:[['true'],['false'],['true']],branch:[['在庫なし']],loop:[['0'],['1'],['2'],['海'],['山']],nullish:[['10'],['0'],['未取得']],functions:[['1000'],['900']],arrows:[['1000'],['1000'],['6','6']],objects:[['海'],['1']],destructure:[['海','海'],['山','山','海']],collections:[['[2,4,6]'],['[2,3]'],['2']],references:[['[1,2]','[1,2,3]','true','false']]};
for(const [slug,output] of Object.entries(expected)){const logs=[];vm.runInNewContext(lessons.find(l=>l.slug===slug).code,{console:{log:(...a)=>logs.push(a.map(x=>Array.isArray(x)?JSON.stringify(x):String(x)))}});assert.deepEqual(logs,output,slug);}
const archive=unzipStore(fs.readFileSync(path.join(root,'dist/downloads/react-bookshop.zip')));assert.ok(archive.has('react-bookshop/README.md'));assert.ok(archive.has('react-bookshop/frontend/package-lock.json'));
for(const name of archive.keys())assert.ok(!/node_modules|\/target\/|\/dist\/|\.env|\.class$|\.jar$|\.exe$/i.test(name)&&!name.includes('..'),'Unsafe sample '+name);
assert.ok(searchIndex(index,'更新キュー').some(x=>x.key==='react:rf-queue'));assert.ok(searchIndex(index,'CSRF').some(x=>x.area==='react'));
assert.equal(index.filter(x=>x.area==='react').length,flow.length+labs.length+2);
const result={status:'PASS',base,units:units.length,lessons:lessons.length,questions:prompts.size,answerBranches:branches,exercises:missions.length,conceptLabs:labs.length,runtimeLabs:6,troubleshooting:lessons.filter(x=>x.level==='TROUBLESHOOTING').length,levels:Object.fromEntries(['BASIC','ADVANCED','TROUBLESHOOTING'].map(level=>[level,lessons.filter(x=>x.level===level).length])),legacySources:Object.keys(fixture.sourceHashes).length,legacySearch:legacy.length,javascriptExamples:Object.keys(expected).length,boundaryCombinations:boundaries,sampleFiles:archive.size,scope:'Structure, manuscript rendering, fixed model expectations, JS execution and legacy/v1 regression. Runtime and browser results are separate.'};
fs.mkdirSync(path.join(root,'.local/phase12'),{recursive:true});fs.writeFileSync(path.join(root,'.local/phase12/react-result.json'),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
