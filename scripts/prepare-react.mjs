import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import {spawnSync} from 'node:child_process';
import {zip} from '../upstream/java/scripts/lib.mjs';
import {flow,reactPath} from '../src/content/react/course.ts';
fs.mkdirSync(new URL('../src/generated/',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('../src/generated/react-catalog.json',import.meta.url),JSON.stringify(flow.map(l=>({id:l.id,number:l.number,title:l.title,description:l.goal,unit:l.unit,level:l.level,section:`unit-${l.unit}`,path:reactPath(l.id)})))+'\n');
const root=path.resolve(import.meta.dirname,'..'),sample=path.join(root,'examples/react-bookshop'),frontend=path.join(sample,'frontend');
const walk=dir=>fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>['node_modules','dist','target'].includes(e.name)?[]:e.isDirectory()?walk(path.join(dir,e.name)):[path.join(dir,e.name)]);
const files=walk(sample);for(const f of files)if(!/\.(?:md|mjs|js|ts|tsx|css|html|json|xml|properties|java)$/.test(f))throw Error('Unexpected sample file '+f);
const fingerprint=crypto.createHash('sha256').update(files.map(f=>path.relative(sample,f)+fs.readFileSync(f)).join('\n')).digest('hex');
const stamp=path.join(root,'.local/phase12/runtime-hash.txt'),runtime=path.join(root,'public/samples/react-runtime');
if(!fs.existsSync(stamp)||fs.readFileSync(stamp,'utf8')!==fingerprint||!fs.existsSync(path.join(runtime,'index.html'))){
 const result=spawnSync(process.execPath,[path.join(frontend,'node_modules/vite/bin/vite.js'),'build'],{cwd:frontend,stdio:'inherit'});
 if(result.status!==0)throw Error('React sample build failed. Run npm ci in examples/react-bookshop/frontend first.');
 fs.mkdirSync(runtime,{recursive:true});
 // Only this task-owned generated output is replaced, after a strict containment check.
 if(path.resolve(runtime)!==path.join(root,'public','samples','react-runtime'))throw Error('Unsafe runtime path');
 fs.rmSync(runtime,{recursive:true,force:true});fs.cpSync(path.join(frontend,'dist'),runtime,{recursive:true});
 fs.mkdirSync(path.dirname(stamp),{recursive:true});fs.writeFileSync(stamp,fingerprint);
}
const archive=zip(new Map(files.map(f=>['react-bookshop/'+path.relative(sample,f).replaceAll('\\','/'),fs.readFileSync(f)])));
fs.mkdirSync(path.join(root,'public/downloads'),{recursive:true});fs.writeFileSync(path.join(root,'public/downloads/react-bookshop.zip'),archive);
