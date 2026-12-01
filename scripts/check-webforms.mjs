import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {legacyLessons as webformsLessons,legacyMissions as webformsMissions} from '../src/content/webforms/legacy.ts';

import {labs} from '../src/content/webforms/labs.ts';
import {sources} from '../src/content/webforms/sources.ts';
import {trace,defaultConfig} from '../src/lib/webforms-model.ts';
import {grade,empty,validate} from '../src/lib/progress.ts';
import {searchIndex} from '../src/lib/search.ts';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8'),base=process.env.BASE_PATH||'/';
const index=JSON.parse(read('dist/search.json')),all=[...webformsLessons,...webformsMissions];
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&#39;',"'").replaceAll('&quot;','"');
assert.equal(webformsLessons.length,15);assert.equal(webformsMissions.length,5);assert.equal(labs.length,5);
assert.deepEqual([1,2,3,4,5].map(u=>webformsLessons.filter(l=>l.unit===u).length),[3,3,3,3,3]);
assert.equal(new Set(all.map(x=>x.id)).size,20);
const answerKey=[[2,1,0,3],[1,2,0,3],[2,0,1,3],[1,0,3,2],[0,2,3,1],[2,0,3,1],[1,3,0,2],[0,2,3,1],[3,0,2,1],[2,1,0,3],[1,3,0,2],[0,2,1,3],[3,1,0,2],[2,0,3,1],[1,3,0,2]];
let questions=0,branches=0;const unique=new Set();
for(const [i,l] of webformsLessons.entries()){
 assert.equal(l.id,`wf${String(i+1).padStart(2,'0')}`);assert.equal(l.quiz.length,4);
 const doc=index.find(x=>x.key===`webforms:${l.id}`);assert.ok(doc);
 const html=decode(read('dist/'+doc.url.slice(base.length)+'index.html'));
 assert.ok(l.sections.flatMap(s=>s.paragraphs).join('').length>400,'Thin manuscript '+l.id);
 for(const s of l.sections)for(const p of [s.title,...s.paragraphs,...(s.code?[s.code]:[])])assert.ok(html.includes(p),'Missing text '+l.id);
 for(const [n,q] of l.quiz.entries()){
  questions++;assert.equal(q.correct,answerKey[i][n]);assert.equal(q.choices.length,4);assert.equal(q.explanations.length,4);assert.ok(!unique.has(q.question));unique.add(q.question);
  q.choices.forEach((choice,k)=>{branches++;assert.ok(html.includes(choice));assert.ok(html.includes(q.explanations[k]));assert.ok(q.explanations[k].length>=10);assert.equal(grade(k,q.correct,4),k===answerKey[i][n]);});
 }
 assert.ok(html.includes('各判断の根拠'));assert.ok(html.includes('旧版の内容と学習記録'));assert.ok(html.includes(`data-lesson="${l.id}"`));
 assert.ok(html.includes(`data-recall="${l.id}:prediction"`));assert.ok(html.includes(`webforms:${l.id}`));
}
assert.equal(questions,60);assert.equal(branches,240);
for(const [i,m] of webformsMissions.entries()){
 assert.equal(m.unit,i+1);const doc=index.find(x=>x.key===`webforms:${m.id}`);assert.ok(doc);
 const html=decode(read('dist/'+doc.url.slice(base.length)+'index.html'));
 for(const p of [...m.evidence,...m.tasks,...m.answer,...m.acceptance])assert.ok(html.includes(p),'Missing mission '+m.id);
 assert.ok(html.includes(`data-recall="${m.id}:investigation"`));assert.ok(m.acceptance.length>=3);
}
for(const item of all){assert.ok(labs.some(l=>l.id===item.lab));for(const id of item.related)assert.ok(all.some(x=>x.id===id));for(const key of item.sources)assert.ok(sources[key]);}
for(const s of Object.values(sources)){assert.equal(s.checked,'2026-11-26');assert.ok(s.scope);assert.ok(['learn.microsoft.com','github.com'].includes(new URL(s.url).hostname));}
for(const l of labs){const html=decode(read(`dist/webforms/lab/${l.id}/index.html`));assert.ok(html.includes(`data-wf-lab="${l.id}"`));assert.ok(html.includes(l.assumptions));assert.ok(html.includes('aria-live="polite"'));assert.ok(html.includes('教育用シミュレーター'));assert.ok(index.some(x=>x.key===`webforms:lab-${l.id}`));}
const fixtures=JSON.parse(read('scripts/fixtures/webforms-expectations.json')).cases;
assert.equal(fixtures.length,58);let checkpoints=0;
for(const f of fixtures){
 const config=Object.freeze({...f.config}),actual=trace(f.kind,config);assert.deepEqual(actual.map(s=>s.event),f.events,JSON.stringify(f.config));
 if(f.requests)assert.deepEqual(actual.map(s=>s.request),f.requests);
 for(const [event,values] of Object.entries(f.checkpoints)){const step=actual.find(s=>s.event===event);assert.ok(step);for(const [key,value] of Object.entries(values)){checkpoints++;assert.equal(step.values[key],value,`${f.kind} ${JSON.stringify(config)} ${event} ${key}`);}}
 assert.deepEqual(trace(f.kind,config),actual,'Deterministic trace');
 // Values are snapshots, not references to a shared mutable dictionary.
 if(actual.length>1){actual[0].values.probe='changed';assert.ok(!('probe' in actual.at(-1).values));}
}
for(const l of labs){assert.deepEqual(trace(l.id),trace(l.id,defaultConfig(l.id)));assert.throws(()=>trace(l.id,{unknown:'x'}));for(const f of l.fields)assert.throws(()=>trace(l.id,{[f.name]:'invalid'}));}
assert.throws(()=>trace('unknown'));
const keys=new Set(index.filter(x=>all.some(l=>x.key===`webforms:${l.id}`)).map(x=>x.key));keys.add('java:index');keys.add('network:network');
const legacy={...empty(),completed:{'java:index':true,'network:network':true},answers:{'network:0':1},recall:{'old:term':'旧記録'},notes:{'java:index':'保持'},last:'java:index'};
assert.deepEqual(validate(JSON.parse(JSON.stringify(legacy)),keys),legacy);
const mixed=structuredClone(legacy);mixed.completed['webforms:wf01']=true;mixed.answers['wf01:0']=2;mixed.recall['wf-m1:investigation']='調査記録';mixed.last='webforms:wf01';assert.deepEqual(validate(JSON.parse(JSON.stringify(mixed)),keys),mixed);
for(const word of ['MyBase','PostBack','ControlState','CodeFile','Server.Transfer','SelectedValue'])assert.ok(searchIndex(index,word).some(x=>x.area==='webforms'),'Search '+word);
const sampleRoot=new URL('../public/samples/webforms/',import.meta.url);
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(new URL(e.name+'/',dir)):[new URL(e.name,dir)]);
for(const file of walk(sampleRoot))assert.ok(!/Controls\s*\.\s*Add\s*\(|New\s+(?:DropDownList|TextBox|Button|Label|ContentPlaceHolder)\b/i.test(fs.readFileSync(file,'utf8')),'No dynamic controls '+file);
// The pre-task audit is local and optional. In CI, original import hashes and all existing course checks still run.
let protectedFiles=0;const before=new URL('../.local/webforms-phase10/existing-hashes.json',import.meta.url);
if(fs.existsSync(before))for(const [file,expected] of Object.entries(JSON.parse(fs.readFileSync(before,'utf8')))){assert.equal(crypto.createHash('sha256').update(read(file)).digest('hex'),expected,'Legacy source changed '+file);protectedFiles++;}
const oldSearch=new URL('../.local/webforms-phase10/search-before.json',import.meta.url);
if(fs.existsSync(oldSearch)){const normalize=(docs,prefix)=>docs.map(d=>({...d,url:d.url.slice(prefix.length),text:d.area==='java'?d.text.replaceAll(']('+prefix,'](/'):d.text}));const old=JSON.parse(fs.readFileSync(oldSearch,'utf8')),prefix=old[0].url.match(/^(.*?)(?:mail|network|spring|web)\//)?.[1]||'/';assert.deepEqual(normalize(index.filter(d=>d.area!=='webforms'&&d.area!=='react'),base),normalize(old,prefix),'Existing search payload unchanged');}
const result={legacyArchive:true,status:'PASS',base,lessons:15,units:5,questions,branches,missions:5,labs:5,traceConfigurations:fixtures.length,checkpointValues:checkpoints,protectedFiles,scope:'Independent expected events/states, rendered content, search, v1 records. Not full Framework 4.8 HTTP execution.'};
fs.mkdirSync(new URL('../.local/',import.meta.url),{recursive:true});fs.writeFileSync(new URL('../.local/webforms-check-result.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
