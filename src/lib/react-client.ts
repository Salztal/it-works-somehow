import {referenceTrace,orderTrace,raceTrace,boundaryTrace} from './react-model';
document.querySelectorAll<HTMLFormElement>('[data-react-model]').forEach(form=>{
 const output=form.querySelector<HTMLOutputElement>('output')!;
 const get=(name:string)=>String(new FormData(form).get(name));
 const run=()=>{
  switch(form.dataset.reactModel){
   case 'reference':{const copy=get('copy')==='yes',r=referenceTrace(copy);output.textContent=`a = ${JSON.stringify(r.a)}\nb = ${JSON.stringify(r.b)}\na === b: ${r.same}\n理由：${copy?'外側をコピーしたので別の配列':'同じ配列を参照しているため両方に変更が見える'}。`;break;}
   case 'order':output.textContent=orderTrace().join(' → ')+'\n理由：同期A/B → Promise反応のmicrotask P → タイマーのtask T。0msは正確な時刻ではありません。';break;
   case 'race':{const guard=get('guard')==='yes',r=raceTrace(guard,get('finish')==='A-first'?'A-first':'B-first');output.textContent=r.lines.join('\n')+`\n理由：${guard?'最新要求Bだけを採用':'完了のたびに上書き'}。実通信の遅延や中断そのものは再現しません。`;break;}
   case 'boundary':output.textContent=boundaryTrace(get('cross')==='yes',get('allowed')==='yes',get('authenticated')==='yes',get('csrf')==='yes').join('\n')+'\n理由：CORS・認証・CSRFは別の条件です。実サーバーのステータス契約やCookie制限は構成により異なります。';break;
  }
 };
 form.addEventListener('submit',event=>{event.preventDefault();run();});
 form.addEventListener('reset',()=>{output.textContent='初期状態：未実行。条件を選び、「予想と比較する」を押します。';});
});
