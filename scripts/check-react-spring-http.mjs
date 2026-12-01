import assert from 'node:assert/strict';
const origin=process.env.REACT_SPRING_ORIGIN||'http://127.0.0.1:8080';
assert.ok(['127.0.0.1','localhost','[::1]'].includes(new URL(origin).hostname),'Only a local disposable sample is supported');
const html=await (await fetch(origin)).text();assert.ok(html.includes('実Reactと書籍ノート'));
const assets=[...html.matchAll(/(?:src|href)="(\.\/assets\/[^\"]+)"/g)].map(m=>new URL(m[1],origin).href);assert.ok(assets.length>=2);
for(const url of assets){const response=await fetch(url);assert.equal(response.status,200);assert.ok(/javascript|css/.test(response.headers.get('content-type')));}
const send=(method,title)=>({method,headers:{'Content-Type':'application/json'},body:JSON.stringify({title})});
let response=await fetch(origin+'/api/books',send('POST','結合確認'));assert.equal(response.status,201);
const book=await response.json();assert.ok(Number.isSafeInteger(book.id));assert.equal(book.title,'結合確認');
assert.equal(response.headers.get('location'),'/api/books/'+book.id);
response=await fetch(origin+'/api/books');assert.ok((await response.json()).some(row=>row.id===book.id));
response=await fetch(origin+'/api/books/'+book.id,send('PUT','更新確認'));assert.equal(response.status,200);assert.equal((await response.json()).title,'更新確認');
response=await fetch(origin+'/api/books/'+book.id,{method:'DELETE'});assert.equal(response.status,204);assert.equal(await response.text(),'');
response=await fetch(origin+'/api/books/'+book.id);assert.equal(response.status,404);
for(const title of [' ','x'.repeat(81)]){response=await fetch(origin+'/api/books',send('POST',title));assert.equal(response.status,400);assert.equal((await response.json()).code,'VALIDATION');}
console.log('PASS: Spring-served UI/assets, real GET/POST201/PUT200/DELETE204/404 and structured400. Same-origin, memory-only, no authentication or DB.');
