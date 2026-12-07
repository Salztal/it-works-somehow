import assert from 'node:assert/strict';
import fs from 'node:fs';
import {spawnSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';
import {lessons,missions,reactPath} from '../src/content/react/course.ts';
import {empty,validate} from '../src/lib/progress.ts';
const baseline=JSON.parse(fs.readFileSync(new URL('./fixtures/react-phase122-baseline.json',import.meta.url),'utf8'));
assert.equal(lessons.length,92);assert.equal(missions.length,14);
const state=empty(),keys=new Set(['webforms:wf01',...lessons.map(l=>'react:'+l.id),...missions.map(m=>'react:'+m.id)]);
state.completed['webforms:wf01']=true;state.notes['webforms:wf01']='旧カテゴリ';state.answers['wf01:0']=2;
let questions=0,worked=0,investigations=0;
for(const [i,l] of lessons.entries()){
 const old=baseline.lessons[i];assert.equal(l.id,old.id);assert.equal(reactPath(l.id),old.path);assert.deepEqual(l.quiz,old.quiz,'All old question meanings including index1: '+l.id);
 if(l.practiceAnswer){assert.ok(l.practiceAnswer.trim().length);worked++;}
 else{assert.ok(l.depth?.investigation?.conclusion&&l.depth?.investigation?.verify,l.id+' answer must be discoverable');investigations++;}
 state.completed['react:'+l.id]=true;state.notes['react:'+l.id]='旧メモ';state.recall[l.id+':prediction']='旧予想';state.recall[l.id+':prediction-phase122']='改訂後の予想';
 for(const [n,q] of l.quiz.entries()){state.answers[l.id+':'+n]=q.correct;questions++;}
}
for(const [i,m] of missions.entries()){assert.equal(m.id,baseline.missions[i].id);assert.equal(reactPath(m.id),baseline.missions[i].path);state.recall[m.id+':answer']='旧答案';state.recall[m.id+':answer-phase122']='改訂後の答案';}
state.last='react:rf-m14';assert.deepEqual(validate(JSON.parse(JSON.stringify(state)),keys),state);
assert.equal(questions,125);
for(const script of ['independent','u4-6','u7-10','u11-14']){
 const run=spawnSync(process.execPath,[fileURLToPath(new URL(`./check-react-phase122-${script}.mjs`,import.meta.url))],{stdio:'inherit'});
 if(run.status!==0)process.exit(run.status||1);
}
console.log(JSON.stringify({status:'PASS',baseline:baseline.commit,lessons:92,questions,missions:14,workedAnswers:worked,stagedIncidentAnswers:investigations,v1:'all lecture/mission/quiz indices plus existing category retained',scope:'Compatibility and executed code checks; not a substitute for the separately recorded reading and browser review.'},null,2));
