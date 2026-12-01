import {useRef,useState} from 'react';
function LocalCounter({revision}:{revision:number}){
 let count=0;
 const log=useRef<HTMLOutputElement>(null);
 function add(){
  // Intentional failed implementation: a local assignment does not request a render.
  count+=1;
  if(log.current)log.current.textContent=`局所変数のクリックログ: ${count}`;
 }
 return <div><p>親の再描画番号: {revision}</p><p>局所変数の表示: <output aria-label="局所変数の表示">{count}</output></p>
 <button onClick={add}>局所変数+1</button><output ref={log} aria-label="局所変数のログ">局所変数のクリックログ: 未操作</output></div>;
}
function LocalRun(){
 const [revision,setRevision]=useState(0),[count,setCount]=useState(0);
 return <><p>①局所変数+1を二回 ②親を再描画 ③state+1を二回 ④親を再描画。表示とログを分けて見ます。ログ欄だけは観測用DOM参照で書き換え、再描画を起こしません。</p>
 <LocalCounter revision={revision}/><p>stateの表示: <output aria-label="stateの表示">{count}</output></p>
 <button onClick={()=>setCount(n=>n+1)}>state+1</button><button onClick={()=>setRevision(n=>n+1)}>親を再描画</button></>;
}
export function LocalStateLab(){const [run,setRun]=useState(0);return <section id="local-state" aria-label="局所変数とstate実験"><h2>実React：局所変数とstate</h2><LocalRun key={run}/><button onClick={()=>setRun(n=>n+1)}>局所変数実験をリセット</button></section>;}
