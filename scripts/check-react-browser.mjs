import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '../examples/react-bookshop/frontend/node_modules/playwright/index.mjs';
const origin=process.env.QA_ORIGIN||'http://127.0.0.1:4321',base=process.env.QA_BASE||'/';
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const url=p=>origin+base+p;
const shot=name=>page.screenshot({path:'.local/phase12/'+name+'.png',fullPage:false});
const checks=[];
try{
 await page.goto(url('react/'));await page.getByRole('heading',{name:'推奨学習順序',exact:true}).waitFor();await shot('overview-desktop');checks.push('overview and route');
 // Dedicated fresh context only: seed a synthetic mixed v1 backup, never touch the user's browser records.
 const old={version:1,completed:{'webforms:wf01':true},answers:{'wf01:0':2},recall:{'wf01:prediction':'合成した旧回答'},notes:{'webforms:wf01':'合成した旧メモ'},last:'webforms:wf01'};
 await page.evaluate(({key,value})=>localStorage.setItem(key,JSON.stringify(value)),{key:'technical-notes:v1:'+base,value:old});
 await page.goto(url('react/unit-8/rf-queue/'));await page.locator('#react-note').fill('検証用メモ');await page.locator('#react-prediction').fill('更新関数なら3');await page.locator('.quiz').first().locator('[data-choice="0"]').click();await page.locator('#mark-complete').click();await page.reload();
 assert.equal(await page.locator('#react-note').inputValue(),'検証用メモ');assert.equal(await page.locator('#react-prediction').inputValue(),'更新関数なら3');assert.equal(await page.locator('#mark-complete').getAttribute('aria-pressed'),'true');
 const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),'technical-notes:v1:'+base);assert.equal(saved.completed['webforms:wf01'],true);assert.equal(saved.answers['wf01:0'],2);assert.equal(saved.notes['webforms:wf01'],'合成した旧メモ');checks.push('mixed v1 answers/notes/recall/completion reload');await shot('lesson-desktop');
 for(const width of [390,325]){
  await page.setViewportSize({width,height:844});
  for(const route of ['react/','react/unit-8/rf-queue/','react/unit-14/rf-trouble-cors-block/','react/lab/','react/samples/']){
   await page.goto(url(route));const dimensions=await page.evaluate(()=>({width:innerWidth,body:document.documentElement.scrollWidth,code:[...document.querySelectorAll('pre')].map(el=>({width:el.clientWidth,scroll:el.scrollWidth}))}));assert.ok(dimensions.body<=dimensions.width+1,`overflow ${width} ${route}: ${JSON.stringify(dimensions)}`);
  }
  await shot('samples-'+width);
 }
 checks.push('390 and 325px no document overflow on 5 page types');
 await page.setViewportSize({width:1440,height:1000});await page.goto(url('react/lab/'));
 const ref=page.locator('#reference');await ref.getByRole('button',{name:'予想と比較する'}).click();assert.match(await ref.locator('output').innerText(),/a = \[1,2\]/);await ref.locator('select').selectOption('yes');await ref.getByRole('button',{name:'予想と比較する'}).click();assert.match(await ref.locator('output').innerText(),/a = \[1\]/);
 for(const id of ['reference','order','race','boundary']){const lab=page.locator('#'+id);await lab.getByRole('button',{name:'予想と比較する'}).click();assert.ok((await lab.locator('output').innerText()).length>30);await lab.getByRole('button',{name:'初期状態へ戻す'}).click();assert.match(await lab.locator('output').innerText(),/初期状態：未実行/);}
 const race=page.locator('#race');await race.locator('[name=guard]').selectOption('yes');await race.getByRole('button',{name:'予想と比較する'}).click();assert.match(await race.locator('output').innerText(),/完了 A → 破棄 → 表示 B/);checks.push('4 concept labs compare and reset');await shot('concept-labs');
 await page.goto(url('samples/react-runtime/index.html?labs=1'));
 await page.getByText('更新関数で+3',{exact:true}).click();assert.equal(await page.getByLabel('現在のカウント').innerText(),'3');await page.getByText('キューをリセット',{exact:true}).click();await page.getByText('値の置換で+1を3回',{exact:true}).click();assert.equal(await page.getByLabel('現在のカウント').innerText(),'1');
 await page.getByLabel('海のメモ').fill('海の入力');await page.getByText('並びを反転',{exact:true}).click();assert.equal(await page.getByLabel('海のメモ').inputValue(),'海の入力');await page.getByText('key実験をリセット',{exact:true}).click();assert.equal(await page.getByLabel('海のメモ').inputValue(),'');
 await page.getByText('同期を開始',{exact:true}).click();await page.getByLabel('Effectの記録').filter({hasText:'setup 海'}).waitFor();assert.equal(await page.getByLabel('Effectの記録').innerText(),'setup 海');await page.getByText('名前を変更',{exact:true}).click();await page.getByLabel('Effectの記録').filter({hasText:'setup 山'}).waitFor();assert.equal(await page.getByLabel('Effectの記録').innerText(),'setup 海\ncleanup 海\nsetup 山');await page.getByText('Effect実験をリセット',{exact:true}).click();await page.getByLabel('Effectの記録').filter({hasText:'初期状態：未接続'}).waitFor();assert.equal(await page.getByLabel('Effectの記録').innerText(),'初期状態：未接続');checks.push('production real React queue/key/Effect and resets');await shot('runtime-desktop');
 await page.setViewportSize({width:325,height:844});assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1));await shot('runtime-325');
 await page.goto(url('react/lab/'));await page.keyboard.press('Tab');const focus=await page.evaluate(()=>({tag:document.activeElement?.tagName,text:document.activeElement?.textContent}));assert.equal(focus.tag,'A');assert.match(focus.text,/本文へ移動/);await page.keyboard.press('Enter');assert.equal(await page.locator('#main').evaluate(el=>el===document.activeElement),true);checks.push('keyboard skip navigation');
 await page.goto(url('search/?q=更新キュー'));await page.locator('#search-results a').first().waitFor();assert.ok((await page.locator('#search-results').innerText()).includes('更新キュー'));checks.push('search React manuscript');
 for(const area of ['network','java','security','git','test-design','web','spring','mail','webforms']){await page.goto(url(area+'/'));assert.equal(await page.locator('h1').count(),1);assert.equal(await page.locator('#catalog-panel a').count(),10);}checks.push('9 legacy category screens and navigation');
 assert.deepEqual(errors,[]);fs.writeFileSync('.local/phase12/browser-result.json',JSON.stringify({status:'PASS',origin,base,browser:browser.version(),checks,javascriptErrors:errors,scope:'Fresh isolated Chromium context. Screenshots inspected separately. Desktop/touch-width emulation, not a physical phone.'},null,2));console.log(JSON.stringify({status:'PASS',checks,javascriptErrors:errors},null,2));
}finally{await browser.close();}
