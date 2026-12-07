import {foundations} from './foundations.ts';
import {typesTools} from './types-tools.ts';
import {componentsState} from './components-state.ts';
import {hooksScreens} from './hooks-screens.ts';
import {restSecurity} from './rest-security.ts';
import {quality} from './quality.ts';
import {troubleshooting} from './troubleshooting.ts';
import {units} from './schema.ts';
import {coreDepth} from './depth-core.ts';
import {incidentDepth} from './depth-incidents.ts';
import {basicsDepth} from './depth-basics.ts';
import {reactDepth} from './depth-react.ts';
import {integrationDepth} from './depth-integration.ts';
import {workshops} from './workshops.ts';
export {units};
const depthReferences:Record<string,string[]>={
 'react-root':['render'],'use-state':['render','snapshot','state'],snapshot:['snapshot'],queue:['state'],identity:['identity'],'list-key':['identity'],effect:['effect','noEffect'],dependencies:['effect'],'strict-mode':['strict'],context:['rules'],'server-state':['fetch','effect'],proxy:['preview','vite'],production:['preview','deploy'],cookies:['cookie','cors'],csrf:['csrf'],'security-order':['architecture','securityCors'],'trouble-api-status':['csrf','architecture'],'trouble-blank':['deploy','render'],
};
export const lessons=[...foundations,...typesTools,...componentsState,...hooksScreens,...restSecurity,...quality,...troubleshooting].map((l,i,all)=>{
 const depth=coreDepth[l.slug]||incidentDepth[l.slug]||basicsDepth[l.slug]||reactDepth[l.slug]||integrationDepth[l.slug];
 return {...l,depth:depth?{...depth,references:depthReferences[l.slug]||[l.source]}:undefined,quiz:[...l.quiz,...(depth?.questions||[])],prerequisites:l.prerequisites.length?l.prerequisites:i?[all[i-1].id]:[]};
});
const tasks:[string,string,string][]=[
 ['画面と通信の観測票','独立したA注文・B応答形式・C読込不良について、担当、観測、判断を分けた一枚の観測票を作る。','Aは登録単価から1000円、BはHTMLとJSONの表示方法、Cはmain.jsの要求先と配信物を照合する。三小問を一つの障害の連続した経過にはしない。'],
 ['在庫表示を予想する','非負整数stock=0、1、2について在庫の有無を表示する。未取得との区別は独立小問で||と??を比較する。','0は在庫なし、1/2は在庫あり。指定数量の購入可否は問わない。||は0も代替するが、??は0を保ちnull/undefinedだけを代替する。'],
 ['破壊しない一覧の変換','id=1の書名を変え、価格500以上をfilterし書名をmapで作る。id9の不在と、入れ子detailのコピーも比較する。','mapで変更行だけ新しくし、filter→mapで価格と表示用変換を分ける。不在のfilterは[]、findはundefined。入れ子なら変更するdetailも作り直す。'],
 ['非同期のタイムライン','A/B/P/Q/Tの出力順を説明し、HTTP確認とJSON解析を分けたgetJson関数と呼出側catchを書く。','A→B→P→Q→T。現在の同期処理後に追加分を含むmicrotask、次にtimer。500はok確認、200 HTMLは解析、接続不能は取得段階の失敗。'],
 ['外部値を型の境界で受ける','四つの入力をunknownとして検査し、idが正の安全な整数、titleが文字列という契約を実装する。asとの違いも説明する。','null、{id:1}、{id:-1,title:"海"}は拒否、{id:1,title:"海"}は受理。asは実行時検査を生成しない。今回の契約にない文字数の規則を勝手に足さない。'],
 ['再現できる開発の準備','package.json、lockfile、npm ci、check、dev、buildの役割と、VITE_へ秘密を置けない理由を説明する。','lockfileからciで導入し、型検査とdevの更新確認を分ける。buildは配信物を作る。VITE_は配信コードへ埋め込まれる公開設定である。'],
 ['読み取り専用の書籍一覧','BookTitleへtitleをPropsで渡し、booksをmapで表示する。0件表示とkeyの選択理由を示す。','Propsを書き換えず表示する。0件は条件をbooleanで比較する。兄弟間で安定したbook.idをkeyとし、乱数を使わない。'],
 ['更新キューと入力の同一性','初期0で置換三回と更新関数三回を比較。入力行のkeyを変更した場合の保持を予想する。','独立に初期化して置換三回は1、更新関数三回は3。key変更は新しい同一性としてstateをリセットする。ローカル変数への代入だけでは更新を依頼しない。'],
 ['同期のライフサイクルを追う','Effectログ実験のname変更と取り外しでsetup/cleanupを並べる。検索A/Bの逆順応答の採用条件も示す。','古いcleanup→新しいsetup、取り外しでcleanup。開発ルートStrict Modeの追加確認を区別する。古い検索結果は無効化し、中断はサーバーの取消保証ではないと記す。'],
 ['操作可能な検索フォーム','検索語はtrim後1〜80文字という仕様で、空白/80/81文字と未検索/取得中/成功0件/結果あり/失敗の表示・操作表を作る。','空白と81文字は送信せず、80文字は送信する。0件は成功。失敗でも入力を保持し再試行を置く。labelとEnter送信、直接URLの文書取得を確認する。'],
 ['書籍APIの契約を説明する','作成→取得→更新→削除の要求と応答を定義し、開発proxyと本番の経路を別々に描く。','POST JSONで201、GETで200、PUTで置換、DELETEで204とする例。空本文を解析しない。idはサーバー採番。Vite previewは検証用で既定ではdevのproxyを継承する。静的distには中継機能がないので本番経路は別に設定する。'],
 ['POSTだけ拒否される経路','OPTIONSの許可不足、Cookieなし、トークン欠落、権限不足を別々の証拠で区別する。','Origin・method・headersを事前要求で確認。Cookieはcredentialsと属性、CSRFはtoken/headerとSecurityログ、権限は認証主体と規則を照合。CORSは認証/CSRFを代替しない。'],
 ['配信と移行の確認計画','型・lint・単体・コンポーネント・実通信の役割を分け、深いURLとAPIの404、旧画面の入力保持の回帰条件を書く。','build成功だけで品質保証しない。fallbackからAPI/assetsを除外。本番宛先にlocalhostを使わない。旧画面との認証・検証時点・戻る・状態の対応を比較する。'],
 ['根拠を付けた障害報告','R14.1白画面とR14.12 API拒否の二症例で、初期仮説、追加観測、棄却根拠、修正比較、副作用、回帰を別々に書く。','Document200やPOST403だけで原因を断定しない。白画面は取得と実行、API拒否はCSRFと認可を証拠で区別する。正常だけでなく不正要求の拒否も確認する。'],
];
export const missions=tasks.map(([title,assignment,answer],i)=>({id:`rf-m${String(i+1).padStart(2,'0')}`,number:`RM${i+1}`,unit:i+1,title,goal:assignment,assignment,answer,workshop:workshops[i],level:i===13?'TROUBLESHOOTING':i>=8?'ADVANCED':'BASIC',prerequisites:lessons.filter(l=>l.unit===i+1).map(l=>l.id)}));
export const flow=units.flatMap((_,i)=>[...lessons.filter(l=>l.unit===i+1),missions[i]]);
export const reactPath=(id:string)=>{const item=flow.find(x=>x.id===id);if(!item)throw Error('Unknown React ID '+id);return `/react/unit-${item.unit}/${id}/`;};
export const connections:Record<string,string[]>={
 java:['web-roles','spring-boundary'],spring:['spring-boundary','dto-contract','crud','csrf'],web:['http-devtools','proxy','cors','cookies'],security:['authentication','csrf','security-order'],git:['package-lock','structure'],'test-design':['unit-test','component-test','e2e-lint'],webforms:['rendering','fallback-migration','trouble-migration'],
};
export const labs=[['reference','参照とコピー'],['order','Promiseの実行順序'],['race','非同期要求の競合'],['boundary','HTTP・CORS・認証の境界']] as const;
