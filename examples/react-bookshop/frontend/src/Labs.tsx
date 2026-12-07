import {useState,useEffect} from 'react';
export function QueueLab(){
 const [count,setCount]=useState(0);
 return <section id="queue" aria-label="更新キュー実験"><h2>実React：state更新キュー</h2>
 <p>最初にリセット。次に方式を一つ選んで結果を比較します。同じイベント内の三回更新です。</p>
 <output aria-label="現在のカウント">{count}</output><div>
 <button onClick={()=>{setCount(count+1);setCount(count+1);setCount(count+1);}}>値の置換で+1を3回</button>
 <button onClick={()=>{setCount(n=>n+1);setCount(n=>n+1);setCount(n=>n+1);}}>更新関数で+3</button>
 <button onClick={()=>{setCount(5);setCount(n=>n+1);setCount(9);}}>5へ置換→+1→9へ置換</button>
 <button onClick={()=>setCount(0)}>キューをリセット</button></div>
 <p>置換は同じスナップショットの値、更新関数はキューの直前の値を使います。</p></section>;
}
function Row({title}:{title:string}){
 const [note,setNote]=useState('');
 return <label>{title}のメモ<input aria-label={`${title}のメモ`} value={note} onChange={e=>setNote(e.target.value)}/></label>;
}
function KeyRun(){
 const [reverse,setReverse]=useState(false),[mode,setMode]=useState('id');
 const books=[{id:1,title:'海'},{id:2,title:'山'}];if(reverse)books.reverse();
 return <><label>keyの方式<select value={mode} onChange={e=>setMode(e.target.value)}><option value="id">書籍ID</option><option value="index">配列の添字</option></select></label>
 <p>①方式を選ぶ ②海のメモへ入力 ③並びを反転。方式を変えて比較するときはリセットします。</p>
 {books.map((b,i)=><Row key={mode==='id'?b.id:i} title={b.title}/>)}
 <button onClick={()=>setReverse(v=>!v)}>並びを反転</button>
 <p>添字では位置に状態が対応し、本のラベルだけが移ることがあります。IDでは本と入力の対応を保ちます。</p></>;
}
export function KeyLab(){const [run,setRun]=useState(0);return <section id="key" aria-label="key実験"><h2>実React：keyと入力の保持</h2><KeyRun key={run}/><button onClick={()=>setRun(n=>n+1)}>key実験をリセット</button></section>;}
function Subscription({name,log}:{name:string;log:(line:string)=>void}){
 useEffect(()=>{log(`setup ${name}`);return ()=>log(`cleanup ${name}`);},[name,log]);
 return <p>同期中：{name}</p>;
}
function EffectRun(){
 const [name,setName]=useState('海'),[mounted,setMounted]=useState(false),[lines,setLines]=useState<string[]>([]);
 const [log]=useState(()=>(line:string)=>setLines(previous=>[...previous,line]));
 return <section aria-label="Effect実験"><h2>実React：Effectとcleanup</h2><p>①開始 ②名前を変更 ③取り外す。開発ルートStrict Modeとproductionで初回を比較します。通信は行いません。</p>
 <button onClick={()=>setMounted(v=>!v)}>{mounted?'取り外す':'同期を開始'}</button>
 <button onClick={()=>setName(v=>v==='海'?'山':'海')}>名前を変更</button>
 {mounted&&<Subscription name={name} log={log}/>}
 <output aria-label="Effectの記録">{lines.length?lines.join('\n'):'初期状態：未接続'}</output>
 <p>観察は各setupと対応するcleanupで行います。</p></section>;
}
export function EffectLab(){const [run,setRun]=useState(0);return <div id="effect"><EffectRun key={run}/><button onClick={()=>setRun(n=>n+1)}>Effect実験をリセット</button></div>;}
