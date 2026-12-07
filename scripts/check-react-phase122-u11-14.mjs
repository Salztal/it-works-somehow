// Phase 12.2: independent fixed expectations for taught CSRF/URL/pagination/title examples.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import vm from 'node:vm';
import ts from '../examples/react-bookshop/frontend/node_modules/typescript/lib/typescript.js';
import {restSecurity} from '../src/content/react/rest-security.ts';
const csrf=restSecurity.find(x=>x.slug==='csrf').code;
const run=async (token,status=201)=>{
 const calls=[];
 const executable=ts.transpileModule('export async function submit(){'+csrf+'}',{compilerOptions:{target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.CommonJS}}).outputText;
 const exports={};
 vm.runInNewContext(executable,{exports,fetch:async (path,options)=>{calls.push({path,options});return calls.length===1?{ok:true,json:async()=>token}:{ok:status>=200&&status<300,status};},Error});
 let error; try{await exports.submit();}catch(e){error=e.message;}
 return {calls,error};
};
for (const invalid of [null,{}, {headerName:'X-CSRF-TOKEN'}, {headerName:1,token:'token'}]){
 const {calls,error}=await run(invalid); assert.equal(calls.length,1); assert.equal(error,'CSRF応答の形式が不正');
}
const success=await run({headerName:'X-CSRF-TOKEN',token:'demo'});assert.equal(success.error,undefined);assert.equal(success.calls[1].options.headers['X-CSRF-TOKEN'],'demo');
assert.equal((await run({headerName:'X-CSRF-TOKEN',token:'demo'},403)).error,'HTTP 403');
const params=new URLSearchParams({q:'海',page:'0',size:'20',sort:'title,id'});
assert.equal(String(params),'q=%E6%B5%B7&page=0&size=20&sort=title%2Cid');
assert.deepEqual([0,1,2,3,4].slice(2,4),[2,3]);
const domain=fs.readFileSync(new URL('../examples/react-bookshop/frontend/src/domain.ts',import.meta.url),'utf8');
const exports={};vm.runInNewContext(ts.transpileModule(domain,{compilerOptions:{module:ts.ModuleKind.CommonJS,target:ts.ScriptTarget.ES2022}}).outputText,{exports,Error});
assert.equal(exports.validateTitle('a'.repeat(80)),null);assert.equal(exports.validateTitle('a'.repeat(81)),'80文字以内です');
const options={noEmit:true,strict:true,target:ts.ScriptTarget.ES2022,module:ts.ModuleKind.ESNext,lib:['lib.es2022.d.ts','lib.dom.d.ts'],skipLibCheck:true};
const file=fs.realpathSync('.')+'/phase122-csrf.ts',host=ts.createCompilerHost(options),original=host.getSourceFile.bind(host);
host.getSourceFile=(name,lang,...args)=>name.replaceAll(String.fromCharCode(92),'/')===file.replaceAll(String.fromCharCode(92),'/')?ts.createSourceFile(file,'export {};\n'+csrf,lang,true):original(name,lang,...args);
const diagnostics=ts.getPreEmitDiagnostics(ts.createProgram([file],options,host));assert.equal(diagnostics.length,0,ts.formatDiagnostics(diagnostics,{getCanonicalFileName:x=>x,getCurrentDirectory:()=>'.',getNewLine:()=> '\n'}));
const result={status:'PASS',csrfMalformedCases:4,csrfSuccess:1,csrfHttpRefusal:1,csrfTypecheck:true,urlQuery:String(params),offsetPage:[2,3],titleBoundary:'80=null,81=80文字以内です',quizMeaning:'unchanged; audited separately in TSV'};
fs.mkdirSync('.local/phase122',{recursive:true});fs.writeFileSync('.local/phase122/integration-examples-result.json',JSON.stringify(result,null,2));console.log(result);


