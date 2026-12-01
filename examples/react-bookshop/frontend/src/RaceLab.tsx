import {useEffect,useState} from 'react';
type Query='A'|'B';
function createTransport(){
 const pending=new Map<Query,{resolve:(title:string)=>void;reject:(error:Error)=>void}>();
 return {
  request:(query:Query)=>new Promise<string>((resolve,reject)=>pending.set(query,{resolve,reject})),
  complete(query:Query,failed:boolean){const operation=pending.get(query);if(!operation)return;pending.delete(query);if(failed)operation.reject(new Error(`${query}取得失敗`));else operation.resolve(query==='A'?'海':'山');}
 };
}
function RaceRun({guard}:{guard:boolean}){
 const [transport]=useState(createTransport);
 const [query,setQuery]=useState<Query>('A'),[data,setData]=useState('未取得'),[error,setError]=useState('');
 useEffect(()=>{
  let active=true;
  transport.request(query).then(title=>{if(!guard||active){setData(title);setError('');}})
   .catch(reason=>{if(!guard||active)setError(String(reason));});
  return ()=>{active=false;};
 },[query,guard,transport]);
 return <><p>現在の検索: {query==='A'?'海(A)':'山(B)'}</p>
 <button disabled={query==='B'} onClick={()=>setQuery('B')}>検索Bを開始</button>
 <button onClick={()=>transport.complete('A',false)}>Aを成功で完了</button><button onClick={()=>transport.complete('B',false)}>Bを成功で完了</button><button onClick={()=>transport.complete('A',true)}>古いAを失敗で完了</button>
 <output aria-label="競合実験の表示">{data}</output><output aria-label="競合実験のエラー">{error||'エラーなし'}</output></>;
}
export function RaceLab(){
 const [guard,setGuard]=useState(false),[run,setRun]=useState(0);
 return <section id="race" aria-label="実React競合実験"><h2>実React：逆順応答と採用</h2><p>初期にAを開始。B開始→B完了→A完了で比較します。Promiseを手動完了する実Effect実験で、実通信はしません。途中のガード変更も実験を初期化します。</p>
 <label>古い結果を無効化<select value={String(guard)} onChange={e=>setGuard(e.target.value==='true')}><option value="false">しない</option><option value="true">する</option></select></label>
 <RaceRun key={`${guard}-${run}`} guard={guard}/><button onClick={()=>setRun(n=>n+1)}>競合実験をリセット</button></section>;
}
