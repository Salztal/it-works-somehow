import fs from 'node:fs';
import assert from 'node:assert/strict';
import {chromium} from '../examples/react-bookshop/frontend/node_modules/playwright/index.mjs';
import {lessons,missions,reactPath} from '../src/content/react/course.ts';
const origin=process.env.QA_ORIGIN||'http://127.0.0.1:4321',base=process.env.QA_BASE||'/';
const out='.local/phase122';fs.mkdirSync(out,{recursive:true});
const browser=await chromium.launch({headless:true});
const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage();
const errors=[];page.on('pageerror',e=>errors.push(e.message));
const url=p=>origin+base+p.replace(/^\//,'');
const result={origin,base,browser:browser.version(),lectures:0,questions:0,practiceAnswers:0,incidentSolutions:0,missions:0,widths:[390,325],screens:[]};
try{
 await page.goto(url('react/'));
 const key='technical-notes:v1:'+base;
 await page.evaluate(key=>localStorage.setItem(key,JSON.stringify({version:1,completed:{'webforms:wf01':true},answers:{'wf01:0':2},notes:{'webforms:wf01':'旧メモ'},recall:{'wf01:prediction':'旧予想','rf-values:prediction':'改訂前の値の予想','rf-m02:answer':'改訂前の負在庫の回答'},last:'webforms:wf01'})),key);
 for(const lesson of lessons){
  const response=await page.goto(url(reactPath(lesson.id)));assert.equal(response.status(),200);
  await page.locator('#practice').waitFor();
  assert.equal(await page.locator('#react-prediction').inputValue(),'');
  if(lesson.slug==='values')assert.equal(await page.locator('#react-legacy-prediction').inputValue(),'改訂前の値の予想');
  await page.locator('#react-prediction').fill('改訂後の予想:'+lesson.id);
  if(lesson.practiceAnswer){
   const answer=page.locator('.react-practice-answer');
   assert.equal(await answer.locator('p').isVisible(),false,lesson.id+' initially concealed');
   await answer.locator('summary').click();assert.equal(await answer.locator('p').isVisible(),true);
   assert.equal(await answer.locator('p').textContent(),lesson.practiceAnswer);result.practiceAnswers++;
  }else{
   assert.ok(lesson.depth?.investigation,lesson.id+' missing answer');
   await page.getByText('調査の手掛かりを開く',{exact:true}).click();
   await page.getByText('追加のConsole・Network・コード・サーバーログを取得',{exact:true}).click();
   await page.getByText('根拠・修正・再確認を自分の判断と比較',{exact:true}).click();
   assert.equal(await page.getByText(lesson.depth.investigation.conclusion,{exact:true}).isVisible(),true);result.incidentSolutions++;
  }
  const fields=page.locator('.quiz');assert.equal(await fields.count(),lesson.quiz.length);
  for(const [i,q] of lesson.quiz.entries()){
   const field=fields.nth(i);await field.locator(`[data-choice="${q.correct}"]`).click();
   assert.ok((await field.locator('.feedback.correct').innerText()).includes(q.explanations[q.correct]));
   await field.locator('summary').click();
   const explanations=await field.locator('details').innerText();
   for(const explanation of q.explanations)assert.ok(explanations.includes(explanation),lesson.id+' choice rationale');
   result.questions++;
  }
  result.lectures++;
  if(lesson===lessons.filter(l=>l.unit===lesson.unit).at(-1))console.log(`Unit ${lesson.unit}: answers and questions visible`);
 }
 for(const mission of missions){
  await page.goto(url(reactPath(mission.id)));
  assert.equal(await page.locator('#react-answer').inputValue(),'');
  if(mission.unit===2)assert.equal(await page.locator('#react-legacy-answer').inputValue(),'改訂前の負在庫の回答');
  await page.locator('#react-answer').fill('改訂後の回答:'+mission.id);
  const answer=page.locator('#answer + details');assert.equal(await answer.locator('p').first().isVisible(),false);
  await answer.locator('summary').click();
  assert.ok((await answer.innerText()).includes(mission.workshop.review));
  if(mission.workshop.code)assert.equal(await answer.locator('code').textContent(),mission.workshop.code);
  assert.equal(await answer.locator('li').count(),mission.workshop.criteria.length);
  result.missions++;
 }
 await page.goto(url('react/unit-8/rf-queue/'));
 const saved=await page.evaluate(key=>JSON.parse(localStorage.getItem(key)),key);
 assert.equal(saved.notes['webforms:wf01'],'旧メモ');assert.equal(saved.answers['wf01:0'],2);assert.equal(saved.recall['wf01:prediction'],'旧予想');assert.equal(saved.completed['webforms:wf01'],true);
 for(const l of lessons)for(const [i,q] of l.quiz.entries())assert.equal(saved.answers[l.id+':'+i],q.correct);
 for(const l of lessons)assert.equal(saved.recall[l.id+':prediction-phase122'],'改訂後の予想:'+l.id);
 for(const m of missions)assert.equal(saved.recall[m.id+':answer-phase122'],'改訂後の回答:'+m.id);
 assert.equal(saved.recall['rf-values:prediction'],'改訂前の値の予想');assert.equal(saved.recall['rf-m02:answer'],'改訂前の負在庫の回答');
 assert.equal(await page.locator('#react-prediction').inputValue(),'改訂後の予想:rf-queue');
 assert.equal(await page.locator('.quiz').first().locator(`[data-choice="${lessons.find(l=>l.slug==='queue').quiz[0].correct}"]`).getAttribute('aria-pressed'),'true');
 const routes=[...Array.from({length:14},(_,i)=>reactPath(lessons.find(l=>l.unit===i+1).id)),...['rf-m01','rf-m02','rf-m10','rf-m14'].map(reactPath),'/react/unit-2/rf-values/','/react/unit-3/rf-arrows/','/react/samples/','/samples/react-runtime/index.html?labs=1&focus=queue'];
 for(const width of result.widths){
  await page.setViewportSize({width,height:844});
  for(const route of routes){
   await page.goto(url(route));await page.locator('h1').waitFor();
   // Open new answers too: overflow can otherwise be hidden inside details.
   for(const summary of await page.locator('.react-practice-answer > summary, .react-legacy-response > summary, #answer + details > summary').all())await summary.click();
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`overflow ${width} ${route}`);
  }
  await page.getByText('キューをリセット',{exact:true}).click();await page.getByText('5へ置換→+1→9へ置換',{exact:true}).click();
  assert.equal(await page.getByLabel('現在のカウント').innerText(),'9');
  await page.locator('#queue').scrollIntoViewIfNeeded();const screenshot=`${out}/queue-${width}.png`;await page.screenshot({path:screenshot});result.screens.push(screenshot);
 }
 await page.goto(url('react/unit-2/rf-m02/'));await page.locator('.react-legacy-response > summary').click();await page.locator('#practice').scrollIntoViewIfNeeded();
 const revisionShot=`${out}/mission-response-325.png`;await page.screenshot({path:revisionShot});result.screens.push(revisionShot);
 await page.setViewportSize({width:1440,height:1000});
 for(const slug of ['values','arrows']){
  const lesson=lessons.find(l=>l.slug===slug);await page.goto(url(reactPath(lesson.id)));
  await page.locator('.react-practice-answer > summary').click();await page.locator('#practice').scrollIntoViewIfNeeded();
  const screenshot=`${out}/${slug}-desktop.png`;await page.screenshot({path:screenshot});result.screens.push(screenshot);
 }
 assert.deepEqual(errors,[]);Object.assign(result,{status:'PASS',javascriptErrors:errors,answerStorage:'all125 plus old category records retained',narrowRoutesPerWidth:routes.length});
 fs.writeFileSync(`${out}/browser-result.json`,JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));
}finally{await browser.close();}
