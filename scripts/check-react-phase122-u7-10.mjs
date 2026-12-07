import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import ts from '../examples/react-bookshop/frontend/node_modules/typescript/lib/typescript.js';
import {lessons,reactPath} from '../src/content/react/course.ts';

// These checks validate the published examples, not copies of their implementations.
// Educational/independent-review judgements remain in the individual audit records.
const root=path.resolve(import.meta.dirname,'..');
const own=lessons.filter(l=>l.unit>=7&&l.unit<=10);
const lesson=slug=>own.find(l=>l.slug===slug);
const virtual=path.join(root,'examples/react-bookshop/frontend/src/phase122-lesson.tsx');
const options={jsx:ts.JsxEmit.ReactJSX,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,moduleResolution:ts.ModuleResolutionKind.Bundler,strict:true,skipLibCheck:true,types:[],noEmit:true};
assert.equal(own.length,25);
let typed=0,syntax=0;
for(const l of own){
 const examples=[{file:l.file,code:l.code},...(l.depth?.sections||[]).flatMap(s=>s.example?[s.example]:[])];
 for(const example of examples){
  if(!/\.tsx?(\b|：|\s)/.test(example.file))continue;
  const result=ts.transpileModule(example.code,{fileName:example.file.includes('.tsx')?'example.tsx':'example.ts',compilerOptions:options,reportDiagnostics:true});
  assert.deepEqual((result.diagnostics||[]).filter(d=>d.category===ts.DiagnosticCategory.Error),[],l.id+' syntax '+example.file);
  syntax++;
 }
 const complete=[];
 if(!l.file.includes('（')&&/\.tsx?$/.test(l.file))complete.push({file:l.file,code:l.code});
 for(const section of l.depth?.sections||[])if(section.example?.kind==='実行可能')complete.push(section.example);
 for(const example of complete){
  const host=ts.createCompilerHost(options),read=host.readFile.bind(host),exists=host.fileExists.bind(host);
  host.readFile=p=>path.resolve(p)===virtual?example.code:read(p);
  host.fileExists=p=>path.resolve(p)===virtual||exists(p);
  const program=ts.createProgram([virtual],options,host);
  const errors=ts.getPreEmitDiagnostics(program).filter(d=>d.category===ts.DiagnosticCategory.Error);
  assert.equal(errors.length,0,l.id+' '+example.file+' '+ts.formatDiagnosticsWithColorAndContext(errors,{getCurrentDirectory:()=>root,getCanonicalFileName:p=>p,getNewLine:()=> '\n'}));
  typed++;
 }
}
assert.equal(typed,22,'Review changed complete-example coverage before updating this acceptance count');

const execute=(code,context={})=>{
 const js=ts.transpileModule(code,{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext}}).outputText.replace(/^export /gm,'');
 vm.runInNewContext(js,context);
};
const plain=value=>JSON.parse(JSON.stringify(value));

// The expected titles and reference relationships come from the stated update task.
const books=[{id:1,title:'海'},{id:2,title:'山'}],updates=[];
execute(lesson('immutable-state').code,{setBooks:update=>updates.push(update)});
const changed=updates[1](books);
assert.deepEqual([books[0].title,changed[0].title,changed===books,changed[0]===books[0],changed[1]===books[1]],['海','森',false,false,true]);
const added=updates[0](books);
assert.deepEqual(plain(added),[{id:1,title:'海'},{id:2,title:'山'},{id:3,title:'川'}]);
assert.deepEqual(books.map(b=>b.title),['海','山']);

// Execute the published reducer, excluding the React component and its import.
const reducerCode=lesson('reducer').code.split('export default')[0].replace(/^import[^\n]*\n/,'');
const reducerValues=[];
execute(reducerCode+'\nlet current=0; for(const type of ["add","add","reset"]){current=reducer(current,{type});record(current);}',{record:value=>reducerValues.push(value)});
assert.deepEqual(reducerValues,[1,2,0]);

const validation=[];
execute(lesson('validation').code+'\nfor(const title of ["   ","海".repeat(80),"海".repeat(81)])record(validateTitle(title));',{record:value=>validation.push(value)});
assert.deepEqual(validation,['書名を入力してください',null,'80文字以内です']);

const runQueue=code=>{let next=0;execute(code,{count:0,setCount:update=>{next=typeof update==='function'?update(next):update;}});return next;};
assert.equal(runQueue(lesson('queue').code),1);
assert.equal(runQueue(lesson('queue').depth.sections.find(s=>s.example).example.code),9);

// Baseline index-0 meaning and URLs are preserved; the main acceptance check
// additionally compares all 125 questions, including the later index-1 additions.
const baseline=JSON.parse(fs.readFileSync(path.join(root,'scripts/fixtures/react-phase121-baseline.json'),'utf8'));
for(const l of own){const old=baseline.lessons.find(x=>x.id===l.id);assert.deepEqual(l.quiz[0],old.quiz[0]);assert.equal(reactPath(l.id),old.path);}
console.log(JSON.stringify({status:'PASS',lectures:own.length,questions:own.reduce((s,l)=>s+l.quiz.length,0),syntaxChecked:syntax,typecheckedCompleteExamples:typed,executed:['immutable add/change','reducer action sequence','trim/title length boundaries','replacement queue','mixed queue'],scope:'Source type/syntax/output and old-index compatibility. React rendering, UI, storage and educational acceptance are separate checks.'},null,2));
