import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from '../examples/react-bookshop/frontend/node_modules/typescript/lib/typescript.js';
import {lessons,missions,reactPath} from '../src/content/react/course.ts';
import {empty,validate} from '../src/lib/progress.ts';
const root=path.resolve(import.meta.dirname,'..'),read=p=>fs.readFileSync(path.join(root,p),'utf8');
const baseline=JSON.parse(read('scripts/fixtures/react-phase121-baseline.json'));
const decode=s=>s.replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#39;',"'");
const rows=read('docs/react-phase121-audit.tsv').trim().split(/\r?\n/).slice(1).map(line=>line.split('\t'));
assert.equal(rows.length,92);assert.equal(new Set(rows.map(x=>x[0])).size,92);
let expanded=0,questions=0;
for(const [i,l] of lessons.entries()){
 const old=baseline.lessons[i];assert.equal(l.id,old.id);assert.equal(reactPath(l.id),old.path);assert.deepEqual(l.quiz[0],old.quiz[0],'Old answer index 0 must retain its meaning');
 const audit=rows.find(row=>row[0]===l.slug);assert.ok(audit,l.slug);assert.equal(audit[2].length,12);
 // The 12.1 "維持" label is historical. Phase 12.2 may correct those bodies;
 // quiz/URL/v1 compatibility remains enforced here and for all 125 in acceptance.
 if(audit[1]==='維持')assert.ok(l.text&&l.code&&l.reason,l.id+' retained lesson');
 else {assert.ok(l.depth,'Missing substantive revision '+l.id);expanded++;}
 const html=decode(read('dist'+reactPath(l.id)+'index.html'));
 for(const section of l.depth?.sections||[]){assert.ok(html.includes(section.title));for(const p of section.paragraphs)assert.ok(html.includes(p),l.id+' missing depth paragraph');if(section.example){assert.ok(html.includes(section.example.code));assert.ok(html.includes(section.example.expected));}}
 if(l.depth?.lab){assert.ok(html.includes(l.depth.lab.steps));assert.ok(html.includes(l.depth.lab.observe));}
 const incident=l.depth?.investigation;
 if(incident){assert.ok(html.includes(incident.initial));assert.ok(html.includes(incident.evidence));assert.ok(html.includes(incident.conclusion));const hidden=html.indexOf('<details class="react-evidence"');assert.ok(hidden>0);assert.ok(html.indexOf(incident.conclusion)>hidden);assert.ok(html.indexOf(incident.initial)<hidden);}
 for(const question of l.quiz.slice(1)){assert.ok(question.choices.length>=3);assert.equal(question.choices.length,question.explanations.length);assert.ok(question.correct>=0&&question.correct<question.choices.length);questions++;}
}
assert.equal(expanded,82);
for(const [i,m] of missions.entries()){
 assert.equal(m.id,baseline.missions[i].id);assert.equal(reactPath(m.id),baseline.missions[i].path);
 assert.ok(m.workshop.deliverables.length>=3);assert.ok(m.workshop.criteria.length>=3);
 const html=decode(read('dist'+reactPath(m.id)+'index.html'));assert.ok(html.includes(m.workshop.material));assert.ok(html.includes(m.workshop.review));
}
// A prior v1 answer to each old question and all recall/notes/completion/last survive unchanged.
const state=empty();state.last='react:rf-trouble-api-status';
for(const [i,l] of lessons.entries()){state.completed['react:'+l.id]=true;state.answers[l.id+':0']=i%2;state.notes['react:'+l.id]='旧メモ'+i;state.recall[l.id+':prediction']='旧予想'+i;}
for(const m of missions)state.recall[m.id+':answer']='旧演習回答';
state.answers['wf01:0']=2;state.notes['webforms:wf01']='旧カテゴリ';state.completed['webforms:wf01']=true;
assert.deepEqual(validate(JSON.parse(JSON.stringify(state)),new Set(['webforms:wf01',...lessons.map(l=>'react:'+l.id),...missions.map(m=>'react:'+m.id)])),state);
const expected={
 values:[['3','number'],['21','string']],
 nullish:[['0','未設定'],['','未設定'],['false','未設定'],['未設定','未設定'],['未設定','未設定']],
 functions:[['1000'],['undefined','1000']],arrows:[['6'],['4']],
 destructure:[['山'],['山','川']],collections:[['海','川'],['false','true'],['[]','undefined']],
 'ts-basics':[['21','string']],unknown:[['nullからtitleを読めない']],reducer:[['idle','error']]
};
let snippets=0;
for(const [slug,output] of Object.entries(expected)){
 const example=lessons.find(l=>l.slug===slug).depth.sections.find(s=>s.example).example;
 const code=example.file.endsWith('.mjs')?example.code:ts.transpileModule(example.code,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText;
 const logs=[];vm.runInNewContext(code,{console:{log:(...args)=>logs.push(args.map(x=>Array.isArray(x)?JSON.stringify(x):String(x)))}});assert.deepEqual(logs,output,slug);snippets++;
}
const frontend=path.join(root,'examples/react-bookshop/frontend');
const configuration=ts.readConfigFile(path.join(frontend,'tsconfig.json'),ts.sys.readFile);
const {options}=ts.parseJsonConfigFileContent(configuration.config,ts.sys,frontend);
let typed=0;
for(const l of lessons)for(const section of l.depth?.sections||[]){
 const example=section.example;
 if(!example||example.kind!=='実行可能'||! /\.tsx?$/.test(example.file))continue;
 const file=path.join(frontend,'src',`phase121-${l.slug}${example.file.endsWith('.tsx')?'.tsx':'.ts'}`);
 const host=ts.createCompilerHost(options),original=host.getSourceFile.bind(host);
 host.getCurrentDirectory=()=>frontend;
 host.getSourceFile=(name,version,...args)=>path.resolve(name)===file?ts.createSourceFile(file,example.code,version,true):original(name,version,...args);
 const program=ts.createProgram([file],options,host),diagnostics=ts.getPreEmitDiagnostics(program);
 assert.equal(diagnostics.length,0,l.slug+' '+ts.formatDiagnosticsWithColorAndContext(diagnostics,{getCanonicalFileName:x=>x,getCurrentDirectory:()=>frontend,getNewLine:()=> '\n'}));typed++;
}
const result={status:'PASS',audited:rows.length,revised:expanded,preserved:10,appendedQuestions:questions,workshops:missions.length,executedAdditionalSnippets:snippets,typecheckedAdditionalExamples:typed,oldQuizAndV1:'all 92 + 14 exercises',scope:'Content presence, independent snippet outputs, type checks, URL/quiz/v1 compatibility. Educational effectiveness still requires learner evaluation.'};
fs.mkdirSync(path.join(root,'.local/phase121'),{recursive:true});fs.writeFileSync(path.join(root,'.local/phase121/depth-result.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
