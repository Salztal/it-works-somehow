import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '../examples/react-bookshop/frontend/node_modules/playwright/index.mjs';
const origin=process.env.QA_ORIGIN||'http://127.0.0.1:4321',base=process.env.QA_BASE||'/';
fs.mkdirSync('.local/phase121',{recursive:true});
const browser=await chromium.launch({headless:true}),context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage();
const checks=[],errors=[];page.on('pageerror',error=>errors.push(error.message));const url=p=>origin+base+p;
try{
 await page.goto(url('react/unit-14/rf-trouble-blank/'));
 assert.equal(await page.getByText('この証拠ではJSを実行する前の入口URLが違う。base=/book-ui/に合わせる。render例外やAPI 500だけでは、scriptの誤った要求先を説明できない。',{exact:true}).isVisible(),false);
 await page.getByText('調査の手掛かりを開く',{exact:true}).click();await page.getByText('追加のConsole・Network・コード・サーバーログを取得',{exact:true}).click();
 assert.equal(await page.getByText('根拠・修正・再確認を自分の判断と比較',{exact:true}).isVisible(),true);
 await page.screenshot({path:'.local/phase121/incident-evidence.png'});
 await page.getByText('根拠・修正・再確認を自分の判断と比較',{exact:true}).click();
 assert.ok(await page.getByText('修正後の確認：',{exact:false}).isVisible());checks.push('incident evidence and solution revealed in stages');
 await page.goto(url('react/unit-8/rf-queue/'));
 const old={version:1,completed:{'webforms:wf01':true,'react:rf-queue':true},answers:{'wf01:0':2,'rf-queue:0':1},notes:{'webforms:wf01':'旧メモ','react:rf-queue':'前のReactメモ'},recall:{'rf-queue:prediction':'旧予想'},last:'react:rf-queue'};
 await page.evaluate(({key,old})=>localStorage.setItem(key,JSON.stringify(old)),{key:'technical-notes:v1:'+base,old});await page.reload();
 assert.equal(await page.locator('#react-note').inputValue(),'前のReactメモ');assert.equal(await page.locator('#react-prediction').inputValue(),'');assert.equal(await page.locator('#react-legacy-prediction').inputValue(),'旧予想');
 assert.equal(await page.locator('.quiz').first().locator('[data-choice="1"]').getAttribute('aria-pressed'),'true');
 await page.locator('.quiz').nth(1).locator('[data-choice="2"]').click();await page.reload();
 const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),'technical-notes:v1:'+base);
 assert.equal(saved.answers['rf-queue:0'],1);assert.equal(saved.answers['rf-queue:1'],2);assert.equal(saved.answers['wf01:0'],2);assert.equal(saved.notes['webforms:wf01'],'旧メモ');checks.push('old quiz meaning retained, new index persists, old records preserved');
 await page.goto(url('samples/react-runtime/index.html?labs=1&focus=local-state'));
 await page.getByRole('heading',{name:'実React：局所変数とstate',exact:true}).waitFor();
 await page.getByText('局所変数+1',{exact:true}).click();await page.getByText('局所変数+1',{exact:true}).click();assert.equal(await page.getByLabel('局所変数の表示').innerText(),'0');assert.match(await page.getByLabel('局所変数のログ').innerText(),/2$/);
 await page.getByText('親を再描画',{exact:true}).click();await page.getByText('局所変数+1',{exact:true}).click();assert.match(await page.getByLabel('局所変数のログ').innerText(),/1$/);
 await page.getByText('state+1',{exact:true}).click();await page.getByText('親を再描画',{exact:true}).click();assert.equal(await page.getByLabel('stateの表示').innerText(),'1');checks.push('real local/state/parent Props comparison');
 await page.getByText('検索Bを開始',{exact:true}).click();await page.getByText('Bを成功で完了',{exact:true}).click();await page.getByLabel('競合実験の表示').filter({hasText:'山'}).waitFor();await page.getByText('Aを成功で完了',{exact:true}).click();await page.getByLabel('競合実験の表示').filter({hasText:'海'}).waitFor();
 await page.getByLabel('古い結果を無効化').selectOption('true');await page.getByText('検索Bを開始',{exact:true}).click();await page.getByText('Bを成功で完了',{exact:true}).click();await page.getByLabel('競合実験の表示').filter({hasText:'山'}).waitFor();await page.getByText('古いAを失敗で完了',{exact:true}).click();assert.equal(await page.getByLabel('競合実験のエラー').innerText(),'エラーなし');checks.push('real Effect race and stale failure guard');
 await page.getByText('仮行を追加して送信',{exact:true}).click();assert.equal(await page.getByLabel('楽観的更新の状態').innerText(),'sending');await page.getByText('保存前の拒否を完了',{exact:true}).click();await page.getByLabel('楽観的更新の状態').filter({hasText:'error'}).waitFor();assert.equal(await page.getByLabel('楽観的更新の行').innerText(),'');
 await page.getByText('仮行を追加して送信',{exact:true}).click();await page.getByText('保存後に応答喪失',{exact:true}).click();await page.getByLabel('楽観的更新の状態').filter({hasText:'unknown'}).waitFor();assert.equal(await page.getByText('仮行を追加して送信',{exact:true}).isDisabled(),true);await page.getByText('操作IDで結果を照合',{exact:true}).click();assert.equal(await page.getByLabel('楽観的更新の状態').innerText(),'success');assert.match(await page.getByLabel('楽観的更新の行').innerText(),/book-1.*saved/);checks.push('real optimistic reject/lost-response/reconcile');
 await page.locator('#optimistic').scrollIntoViewIfNeeded();await page.screenshot({path:'.local/phase121/optimistic-desktop.png'});
 for(const width of [390,325]){
  await page.setViewportSize({width,height:844});
  for(const route of ['react/unit-1/rf-web-roles/','react/unit-9/rf-effect/','react/unit-11/rf-optimistic/','react/unit-14/rf-trouble-api-status/','react/unit-14/rf-m14/','react/samples/','samples/react-runtime/index.html?labs=1&focus=optimistic']){
   await page.goto(url(route));await page.locator('h1').waitFor();assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${width} ${route}`);
  }
  await page.screenshot({path:`.local/phase121/optimistic-${width}.png`});
 }
 checks.push('390/325px: representative lessons, workshop, samples and runtime');
 await page.goto(url('search/?q=操作ID'));await page.locator('#search-results a').first().waitFor();assert.match(await page.locator('#search-results').innerText(),/二重送信|楽観/);checks.push('search indexes deepened content');
 assert.deepEqual(errors,[]);
 const result={status:'PASS',origin,base,browser:browser.version(),checks,javascriptErrors:errors};fs.writeFileSync('.local/phase121/browser-result.json',JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}finally{await browser.close();}
