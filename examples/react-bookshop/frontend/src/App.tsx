import {useEffect,useRef,useState,type FormEvent} from 'react';
import {api} from './api';
import {validateTitle,type Book} from './domain';
import {QueueLab,KeyLab,EffectLab} from './Labs';
import {LocalStateLab} from './LocalStateLab';
import {OptimisticLab} from './OptimisticLab';
import {RaceLab} from './RaceLab';
export function BookApp(){
 const [books,setBooks]=useState<Book[]>([]),[title,setTitle]=useState(''),[editing,setEditing]=useState<number|null>(null);
 const [status,setStatus]=useState('loading'),[error,setError]=useState('');
 const busy=useRef(false);
 useEffect(()=>{const controller=new AbortController();let active=true;
 api.list(controller.signal).then(data=>{if(active){setBooks(data);setStatus('ready');}}).catch(e=>{if(active){setError(String(e));setStatus('error');}});
 return ()=>{active=false;controller.abort();};},[]);
 async function save(event:FormEvent){event.preventDefault();if(busy.current)return;
 const invalid=validateTitle(title);if(invalid){setError(invalid);return;}
 busy.current=true;setStatus('saving');setError('');
 try{if(editing===null)await api.create(title.trim());else await api.update(editing,title.trim());
 setBooks(await api.list());setTitle('');setEditing(null);setStatus('ready');
 }catch(e){setError(`${String(e)}。保存結果が不明なら一覧を再取得して照合してください。`);setStatus('error');}
 finally{busy.current=false;}
 }
 async function remove(id:number){if(busy.current)return;busy.current=true;setStatus('saving');setError('');
 try{await api.remove(id);setBooks(await api.list());if(editing===id){setEditing(null);setTitle('');}setStatus('ready');}
 catch(e){setError(String(e));setStatus('error');}finally{busy.current=false;}}
 async function reload(){if(busy.current)return;busy.current=true;setStatus('loading');setError('');try{setBooks(await api.list());setStatus('ready');}catch(e){setError(String(e));setStatus('error');}finally{busy.current=false;}}
 return <section><h2>書籍APIとフォーム</h2><p>API未起動の公開デモではエラーになります。操作教材は上だけで実行できます。REST連携はREADMEに従いローカルで起動してください。</p>
 <p role="status">{status==='loading'?'読込中':status==='saving'?'送信中':status==='error'?'失敗':'取得完了'}</p>
 {error&&<p role="alert">{error}</p>}
 <form onSubmit={save}><label>書名<input value={title} onChange={e=>setTitle(e.target.value)} maxLength={80}/></label><button disabled={status==='saving'||status==='loading'}>{editing===null?'追加':'変更を保存'}</button></form>
 <button disabled={status==='saving'||status==='loading'} onClick={reload}>一覧を再取得</button>
 {status==='ready'&&books.length===0&&<p>書籍は0件です</p>}
 <ul>{books.map(b=><li key={b.id}>{b.title} <button disabled={status==='saving'} onClick={()=>{setEditing(b.id);setTitle(b.title);}}>編集</button><button disabled={status==='saving'} onClick={()=>remove(b.id)}>削除</button></li>)}</ul>
 <p>成功後に再取得する方式です。メモリ保存のためサーバー停止で初期化されます。認証・CSRF・DB・冪等キーはこの最小サンプルには含めません。</p></section>;
}
export default function App(){
 const params=new URLSearchParams(location.search),focus=params.get('focus');
 useEffect(()=>{if(focus&&['local-state','queue','key','effect','race','optimistic'].includes(focus))document.getElementById(focus)?.scrollIntoView();},[focus]);
 return <main><h1>実Reactと書籍ノート</h1><p>React 19.3.1。実ランタイムの操作と、ローカルAPI連携を別に観察します。</p><LocalStateLab/><QueueLab/><KeyLab/><EffectLab/><RaceLab/><OptimisticLab/>{!params.has('labs')&&<BookApp/>}</main>;
}
