import assert from 'node:assert/strict';
import fs from 'node:fs';
import crypto from 'node:crypto';
import {webformsLessons,webformsMissions,webformsFlow,allWebforms,webformsPath,legacyLessons,legacyMissions,legacyMap,isLegacy} from '../src/lib/webforms.ts';
import {newAssessments,questionPlacement} from '../src/content/webforms/assessments.ts';
import {guides,eventLabel} from '../src/content/webforms/lab-guides.ts';
import {sources} from '../src/content/webforms/sources.ts';
import {empty,validate,grade} from '../src/lib/progress.ts';
import {searchIndex} from '../src/lib/search.ts';
const read=p=>fs.readFileSync(new URL('../'+p,import.meta.url),'utf8');
const base=process.env.BASE_PATH||'/',index=JSON.parse(read('dist/search.json'));
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&#39;',"'").replaceAll('&quot;','"');
const htmlFor=id=>decode(read('dist/'+webformsPath(id).slice(1)+'index.html'));
const active=new Set(webformsFlow.map(x=>`webforms:${x.id}`)),keys=new Set(allWebforms.map(x=>`webforms:${x.id}`));keys.add('java:index');
assert.equal(webformsLessons.length,54);assert.equal(webformsMissions.length,5);assert.equal(allWebforms.length,79);
assert.deepEqual(Array.from({length:9},(_,u)=>webformsLessons.filter(l=>l.unit===u).length),[9,4,11,5,8,5,4,5,3]);
assert.equal(new Set(allWebforms.map(x=>x.id)).size,79);
const newKey={1:1,2:2,3:3,4:0,5:1,6:2,7:3,8:0,11:1,14:2,15:3,16:0,17:1,19:2,20:3,21:0,23:1,27:2,28:3,30:0,34:1,36:2,43:3};
let questions=0,branches=0,terms=0;const origins=new Set(),questionTexts=new Set();
for(const [i,l] of webformsLessons.entries()){
 assert.equal(l.id,`wf11-${String(i+1).padStart(2,'0')}`);
 assert.equal(l.goals.length,1);assert.ok(l.quiz.length>0,l.id+' assessment');
 assert.ok(['低','中','高'].includes(l.load));assert.ok(l.sections.flatMap(s=>s.paragraphs).join('').length>330,'Thin '+l.id);
 for(const required of l.prerequisites){assert.ok(webformsLessons.findIndex(x=>x.id===required)<i&&webformsLessons.some(x=>x.id===required),'Forward prerequisite '+l.id);}
 const html=htmlFor(l.id),doc=index.find(x=>x.key===`webforms:${l.id}`);assert.ok(doc&&doc.url===base+webformsPath(l.id).slice(1));
 for(const s of l.sections){for(const p of [...s.paragraphs,...(s.code?[s.code]:[]),...(s.output?[s.output]:[])])assert.ok(html.includes(p),'Missing manuscript '+l.id);if(s.code){assert.ok(s.file&&s.focus,'Missing code context '+l.id);}}
 assert.ok(html.includes(`data-note="webforms:${l.id}"`));assert.ok(html.includes(`data-recall="${l.id}:prediction"`));
 for(const [j,q] of l.quiz.entries()){
  questions++;const origin=l.origins[j];assert.ok(!origins.has(origin),'Repeated origin '+origin);origins.add(origin);
  assert.ok(!questionTexts.has(q.question),'Repeated active question');questionTexts.add(q.question);
  const correct=origin.startsWith('new:')?newKey[i+1]:legacyLessons.find(x=>x.id===origin.split(':')[0]).quiz[Number(origin.split(':')[1])].correct;
  assert.equal(q.correct,correct);assert.equal(q.choices.length,4);assert.equal(q.explanations.length,4);
  q.choices.forEach((c,k)=>{branches++;assert.ok(html.includes(c));assert.ok(html.includes(q.explanations[k]));assert.ok(q.explanations[k].length>=10);assert.equal(grade(k,q.correct,4),k===correct);});
 }
 for(const key of l.sources)assert.ok(sources[key]);
 terms+=l.terms.length;
 if(i<27)assert.ok(!html.includes('data-wf-lab='),'Premature lab '+l.id);
}
assert.equal(questions,83);assert.equal(branches,332);assert.equal(origins.size,83);
assert.equal(Object.keys(newAssessments).length,23);assert.equal(Object.values(questionPlacement).flat().length,60);
assert.ok(webformsLessons.slice(0,13).every(l=>l.load==='低'));
const flowIDs=webformsFlow.map(x=>x.id);
for(const [before,mission,after] of [['wf11-24','wf11-m1','wf11-25'],['wf11-37','wf11-m2','wf11-38'],['wf11-42','wf11-m3','wf11-43'],['wf11-46','wf11-m4','wf11-47']]){
 const pos=flowIDs.indexOf(mission);assert.equal(flowIDs[pos-1],before);assert.equal(flowIDs[pos+1],after);
}
for(const [i,item] of webformsFlow.entries()){
 const html=htmlFor(item.id),pager=html.match(/<nav class="pager"[^>]*>([\s\S]*?)<\/nav>/)?.[1];assert.ok(pager);
 if(i>0)assert.ok(pager.includes(base+webformsPath(webformsFlow[i-1].id).slice(1)),'Previous '+item.id);
 if(i<webformsFlow.length-1)assert.ok(pager.includes(base+webformsPath(webformsFlow[i+1].id).slice(1)),'Next '+item.id);
 if(item.id.includes('-m')){
  for(const required of item.prerequisites)assert.ok(flowIDs.indexOf(required)<i);
  for(const p of [...item.evidence,...item.tasks,...item.answer,...item.acceptance,item.example])assert.ok(html.includes(p),'Missing mission '+item.id);
 }
}
for(const old of [...legacyLessons,...legacyMissions]){
 assert.ok(isLegacy(old.id));assert.ok(keys.has(`webforms:${old.id}`));assert.ok(!active.has(`webforms:${old.id}`));
 const html=htmlFor(old.id);assert.ok(html.includes('旧版の内容と学習記録'));
 for(const next of legacyMap[old.id]){assert.ok(active.has(`webforms:${next}`));assert.ok(html.includes(base+webformsPath(next).slice(1)));}
 assert.ok(index.find(x=>x.key===`webforms:${old.id}`).title.startsWith('旧版'));
}
const legacy={...empty(),completed:{'java:index':true,'webforms:wf01':true,'webforms:wf15':true,'webforms:wf-m5':true},answers:{'wf01:0':2,'wf15:3':2},recall:{'wf-m5:investigation':'観測と仮説'},notes:{'webforms:wf01':'旧メモ'},last:'webforms:wf01'};
assert.deepEqual(validate(JSON.parse(JSON.stringify(legacy)),keys),legacy);
assert.equal(Object.keys(validate(legacy,keys).completed).filter(k=>active.has(k)).length,0);
const mixed=structuredClone(legacy);mixed.completed['webforms:wf11-01']=true;mixed.answers['wf11-01:0']=1;mixed.notes['webforms:wf11-01']='新メモ';mixed.recall['wf11-m5:investigation']='新調査票';mixed.last='webforms:wf11-m5';
assert.deepEqual(validate(JSON.parse(JSON.stringify(mixed)),keys),mixed);assert.equal(Object.keys(mixed.completed).filter(k=>active.has(k)).length,1);
const oldFirst=searchIndex(index,'Visual Studio');assert.ok(oldFirst.some(x=>x.key==='webforms:wf11-01'));
for(const kind of Object.keys(guides)){const html=decode(read(`dist/webforms/lab/${kind}/index.html`));assert.ok(html.includes('最初は一つの条件だけ'));assert.ok(html.includes('data-action="compare"'));assert.ok(html.includes('詳細な条件比較へ進む'));}
assert.ok(eventLabel('state','Load.DataBind').includes('Page.Load内'));assert.ok(eventLabel('state','Page.Load').includes('処理後の観察'));
assert.ok(!htmlFor('wf11-32').includes('BoundField'));assert.ok(!htmlFor('wf11-m1').includes('data-wf-lab='));
// Repeatable source protection: tracked baseline only covers the eight existing
// categories and their pure models. Shared integration changes are reviewed.
let protectedFiles=0;
const baseline=new URL('../.local/phase11/protected.json',import.meta.url);
if(fs.existsSync(baseline))for(const [file,expected] of Object.entries(JSON.parse(fs.readFileSync(baseline,'utf8')))){assert.equal(crypto.createHash('sha256').update(read(file)).digest('hex'),expected,'Existing category changed '+file);protectedFiles++;}
const before=new URL('../.local/phase11/search-before.json',import.meta.url);
if(fs.existsSync(before)){const normalize=docs=>docs.filter(x=>x.area!=='webforms'&&x.area!=='react').map(x=>({...x,url:x.url.replace(/^\/it-works-somehow\//,'/'),text:x.area==='java'?x.text.replaceAll('](/it-works-somehow/','](/'):x.text}));assert.deepEqual(normalize(index),normalize(JSON.parse(fs.readFileSync(before,'utf8'))));}
const result={status:'PASS',base,units:9,lessons:54,missions:5,questions,choices:branches,reusedQuestions:60,newQuestions:23,legacyPages:20,terms,protectedFiles,flow:59,recordFormat:1,scope:'Rendered text/options, independent new answer keys, prerequisite order, flow, old URLs and mixed v1 preservation. Human reading and browser checks are separate.'};
fs.mkdirSync(new URL('../.local/',import.meta.url),{recursive:true});fs.writeFileSync(new URL('../.local/webforms-phase11-result.json',import.meta.url),JSON.stringify(result,null,2)+'\n');console.log(JSON.stringify(result,null,2));
