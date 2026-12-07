import type {Question} from '../test-design/types.ts';
export type Level='BASIC'|'ADVANCED'|'TROUBLESHOOTING';
export type Row={slug:string;title:string;goal:string;opening:string;text:string;file:string;code:string;output:string;reason:string;pitfall:string;check:[string,string,string,string,string];practice:string;practiceAnswer?:string;source?:string;language?:string;environment?:string;focus?:string;requires?:string[]};
export const units=[
 'ブラウザとWebの入口','JavaScriptの値と制御','関数・集合・参照','非同期処理と通信','TypeScriptで契約を表す','Node.jsと開発環境','Reactとコンポーネント','stateと再レンダリング','Hooksと外部との同期','使える画面を組み立てる','Spring BootとRESTでつなぐ','認証・Cookie・CSRFの境界','設計・テスト・本番配信','障害調査コース',
];
export type Lesson=Row&{id:string;unit:number;level:Level;number:string;prerequisites:string[];quiz:Question[];source:string};
export function define(unit:number,level:Level,source:string,rows:Row[]):Lesson[]{return rows.map((r,i)=>{
 const [question,right,wrong,rightWhy,wrongWhy]=r.check;
 const correct=i%2;
 return {...r,id:`rf-${r.slug}`,unit,level,number:`R${unit}.${i+1}`,prerequisites:r.requires||[],source:r.source||source,
 quiz:[{question,correct,choices:correct?[wrong,right]:[right,wrong],explanations:correct?[wrongWhy,rightWhy]:[rightWhy,wrongWhy]}]};
});}
