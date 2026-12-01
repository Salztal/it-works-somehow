// Limited teaching models. These functions do not simulate React's scheduler or issue HTTP requests.
export function referenceTrace(copy:boolean){const a=[1],b=copy?[...a]:a;b.push(2);return {a,b,same:a===b};}
export const orderTrace=()=>['A','B','P','T'];
export function raceTrace(guard:boolean,finish:'A-first'|'B-first'){
 const completions=finish==='A-first'?['A','B']:['B','A'];let screen='未取得';
 const lines=['開始 A（古い条件）','開始 B（最新条件）'];
 for(const id of completions){const accept=!guard||id==='B';if(accept)screen=id;lines.push(`完了 ${id} → ${accept?'採用':'破棄'} → 表示 ${screen}`);}
 return {screen,lines};
}
export function boundaryTrace(cross:boolean,allowed:boolean,authenticated:boolean,csrf:boolean){
 const lines=['対象：JSON POST。概念模型。実通信は行いません。'];
 if(cross){lines.push('OPTIONS：origin・POST・content-typeを確認');if(!allowed)return [...lines,'CORS事前許可なし → 本体POSTは送信しない'];lines.push('事前許可あり → POSTを送信');}
 else lines.push('同一オリジン → このCORSプリフライトは不要');
 if(!authenticated)return [...lines,'API契約の401：認証情報を確認'];
 if(!csrf)return [...lines,'403：この模型ではCSRFトークン欠落'];
 return [...lines,'認可と入力検証も別途必要 → この条件では201'];
}
