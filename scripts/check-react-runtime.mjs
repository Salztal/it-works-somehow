import {spawnSync} from 'node:child_process';
import path from 'node:path';
const cwd=path.resolve(import.meta.dirname,'../examples/react-bookshop/frontend');
for(const args of [['node_modules/typescript/bin/tsc','--noEmit'],['node_modules/eslint/bin/eslint.js','src'],['node_modules/vitest/vitest.mjs','run'],['node_modules/vite/bin/vite.js','build']]){
 const r=spawnSync(process.execPath,args,{cwd,stdio:'inherit'});if(r.status!==0)process.exit(r.status||1);
}
