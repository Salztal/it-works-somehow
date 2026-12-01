import {useRef,useState} from 'react';
type Book={id:number;title:string};
type Row={key:string;title:string;status:'sending'|'saved'|'unknown';id?:number};
type Phase='idle'|'sending'|'success'|'error'|'unknown';
type Pending={key:string;title:string;resolve:(book:Book)=>void;reject:(error:Error)=>void};
export class Rejected extends Error {}
function OptimisticRun(){
 const [rows,setRows]=useState<Row[]>([]),[title,setTitle]=useState('海'),[phase,setPhase]=useState<Phase>('idle');
 const [message,setMessage]=useState('未送信');
 const busy=useRef(false),sequence=useRef(0),pending=useRef<Pending|null>(null);
 const savedByOperation=useRef(new Map<string,Book>());
 const unknownKey=useRef<string|null>(null);
 async function submit(){
  if(busy.current||!title.trim())return;
  busy.current=true;
  const key=`tmp-${++sequence.current}`,input=title.trim();
  setRows(previous=>[...previous,{key,title:input,status:'sending'}]);setPhase('sending');setMessage('仮行を表示。応答の完了方法を選んでください');
  try{
   const saved=await new Promise<Book>((resolve,reject)=>{pending.current={key,title:input,resolve,reject};});
   setRows(previous=>previous.map(row=>row.key===key?{key:`book-${saved.id}`,...saved,status:'saved'}:row));
   setPhase('success');setTitle('');setMessage('成功応答で確定IDへ置換');busy.current=false;
  }catch(error){
   if(error instanceof Rejected){
    setRows(previous=>previous.filter(row=>row.key!==key));setPhase('error');setMessage('保存前に明示拒否。仮行だけ取り消し、入力を保持');busy.current=false;
   }else{
    unknownKey.current=key;
    setRows(previous=>previous.map(row=>row.key===key?{...row,status:'unknown'}:row));
    setPhase('unknown');setMessage('保存結果不明。再送せず操作IDで照合');
   }
  }
 }
 function finish(mode:'success'|'reject'|'lost'){
  const operation=pending.current;if(!operation)return;pending.current=null;
  if(mode==='reject'){operation.reject(new Rejected('保存前拒否'));return;}
  const book={id:savedByOperation.current.size+1,title:operation.title};
  savedByOperation.current.set(operation.key,book);
  if(mode==='lost')operation.reject(new Error('保存後に応答喪失'));else operation.resolve(book);
 }
 function reconcile(){
  const key=unknownKey.current;if(!key)return;
  const saved=savedByOperation.current.get(key);
  if(!saved){setMessage('照合できない。再送を停止したまま追加調査');return;}
  setRows(previous=>previous.map(row=>row.key===key?{key:`book-${saved.id}`,...saved,status:'saved'}:row));
  unknownKey.current=null;busy.current=false;setPhase('success');setTitle('');setMessage('操作IDの結果を照合して確定。再登録はしていません');
 }
 return <><p>実Reactと手動完了Promiseの学習用アダプターです。HTTP・DBへ接続しません。操作IDでの照合を模擬し、サーバー側の冪等性は実装しません。一度に一要求です。</p>
 <label>楽観的更新の書名<input value={title} onChange={e=>setTitle(e.target.value)} disabled={phase==='sending'||phase==='unknown'}/></label>
 <button disabled={phase==='sending'||phase==='unknown'||!title.trim()} onClick={()=>void submit()}>仮行を追加して送信</button>
 <button disabled={phase!=='sending'} onClick={()=>finish('success')}>成功を完了</button><button disabled={phase!=='sending'} onClick={()=>finish('reject')}>保存前の拒否を完了</button><button disabled={phase!=='sending'} onClick={()=>finish('lost')}>保存後に応答喪失</button>
 <button disabled={phase!=='unknown'} onClick={reconcile}>操作IDで結果を照合</button>
 <output aria-label="楽観的更新の状態">{phase}</output><p role="status">{message}</p>
 <ul aria-label="楽観的更新の行">{rows.map(row=><li key={row.key}>{row.key} / {row.title} / {row.status}</li>)}</ul></>;
}
export function OptimisticLab(){const [run,setRun]=useState(0);return <section id="optimistic" aria-label="楽観的更新実験"><h2>実React：楽観的更新と結果不明</h2><OptimisticRun key={run}/><button onClick={()=>setRun(n=>n+1)}>楽観的更新実験をリセット</button></section>;}
