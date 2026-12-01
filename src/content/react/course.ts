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
 ['画面と通信の観測票','書籍画面のHTML・CSS・JS・DOM・HTTPの担当と、main.jsが404の場合の最初の調査を説明する。','表示の意味はHTML、見た目はCSS、振る舞いはJS、実行後の木はDOM。Networkでmain.jsのURLと配信先を照合し、Consoleも確認する。Reactは必ずSPAという説明にはしない。'],
 ['在庫表示を予想する','stock=-1、0、1に対しstock>0の分岐を書く。0 || 10と0 ?? 10も比較する。','stock>0はfalse、false、true。||はfalsyな0を10へ変えるが??は0を保持する。数値と文字列の比較も型を区別する。'],
 ['破壊しない一覧の変換','id=1の書名を変え、価格500以上をfilterし、書名一覧をmapで作る。元の配列は変えない。','mapで該当行だけ{...book,title:...}を作り、新しい配列を返す。filter→mapで抽出と表示用変換を分ける。findの不在はundefinedである。'],
 ['非同期のタイムライン','A、B、PromiseのP、timerのTの出力順と理由を書く。fetchで500とJSON不正を別々に扱う方針も書く。','A→B→P→T。現在の同期処理後にmicrotask、次にtimerのtask。HTTPのok確認と本文解析の失敗を分け、0msの正確な時刻は保証しない。'],
 ['外部値を型の境界で受ける','unknownのnull、{id:1}、{id:1,title:"海"}をparseBookへ渡す結果を予想する。asだけでは何が足りないか説明する。','最初の二つは拒否、三つ目は受理。asは実行時の検査を生成しない。受理条件は実行時コードへ書き、整数や文字数等の契約も必要に応じ追加する。'],
 ['再現できる開発の準備','package.json、lockfile、npm ci、check、dev、buildの役割と、VITE_へ秘密を置けない理由を説明する。','lockfileからciで導入し、型検査とdevの更新確認を分ける。buildは配信物を作る。VITE_は配信コードへ埋め込まれる公開設定である。'],
 ['読み取り専用の書籍一覧','BookTitleへtitleをPropsで渡し、booksをmapで表示する。0件表示とkeyの選択理由を示す。','Propsを書き換えず表示する。0件は条件をbooleanで比較する。兄弟間で安定したbook.idをkeyとし、乱数を使わない。'],
 ['更新キューと入力の同一性','初期0で置換三回と更新関数三回を比較。入力行のkeyを変更した場合の保持を予想する。','独立に初期化して置換三回は1、更新関数三回は3。key変更は新しい同一性としてstateをリセットする。ローカル変数への代入だけでは更新を依頼しない。'],
 ['同期のライフサイクルを追う','タイマーのname変更と取り外しでsetup/cleanupを並べる。検索A/Bの逆順応答の採用条件も示す。','古いcleanup→新しいsetup、取り外しでcleanup。開発ルートStrict Modeの追加確認を区別する。古い検索結果は無効化し、中断はサーバーの取消保証ではないと記す。'],
 ['操作可能な検索フォーム','空白・80文字・81文字、loading・0件・失敗、キーボード操作と直接URLの確認表を作る。','画面の検証は利用者を支援し、サーバーでも検証する。0件は正常成功。labelとフォーカス、戻ると直接URLを確認する。ルーターは要件に応じ選ぶ。'],
 ['書籍APIの契約を説明する','作成→取得→更新→削除の要求と応答を定義し、開発proxyと本番の経路を別々に描く。','POST JSONで201、GETで200、PUTで置換、DELETEで204とする例。空本文を解析しない。idはサーバー採番。Vite proxyはdev専用で本番中継を別に設定する。'],
 ['POSTだけ拒否される経路','OPTIONSの許可不足、Cookieなし、トークン欠落、権限不足を別々の証拠で区別する。','Origin・method・headersを事前要求で確認。Cookieはcredentialsと属性、CSRFはtoken/headerとSecurityログ、権限は認証主体と規則を照合。CORSは認証/CSRFを代替しない。'],
 ['配信と移行の確認計画','型・lint・単体・コンポーネント・実通信の役割を分け、深いURLとAPIの404、旧画面の入力保持の回帰条件を書く。','build成功だけで品質保証しない。fallbackからAPI/assetsを除外。本番宛先にlocalhostを使わない。旧画面との認証・検証時点・戻る・状態の対応を比較する。'],
 ['根拠を付けた障害報告','16症例から二件を選び、再現条件、観測、候補、修正比較、副作用、回帰を別々に書く。','観測事実と推測を分け、候補を絞る証拠を示す。証拠が足りない原因は断定しない。修正で弱めた保護や別の挙動がないか確認する。'],
];
export const missions=tasks.map(([title,assignment,answer],i)=>({id:`rf-m${String(i+1).padStart(2,'0')}`,number:`RM${i+1}`,unit:i+1,title,goal:assignment,assignment,answer,workshop:workshops[i],level:i===13?'TROUBLESHOOTING':i>=8?'ADVANCED':'BASIC',prerequisites:lessons.filter(l=>l.unit===i+1).map(l=>l.id)}));
export const flow=units.flatMap((_,i)=>[...lessons.filter(l=>l.unit===i+1),missions[i]]);
export const reactPath=(id:string)=>{const item=flow.find(x=>x.id===id);if(!item)throw Error('Unknown React ID '+id);return `/react/unit-${item.unit}/${id}/`;};
export const connections:Record<string,string[]>={
 java:['web-roles','spring-boundary'],spring:['spring-boundary','dto-contract','crud','csrf'],web:['http-devtools','proxy','cors','cookies'],security:['authentication','csrf','security-order'],git:['package-lock','structure'],'test-design':['unit-test','component-test','e2e-lint'],webforms:['rendering','fallback-migration','trouble-migration'],
};
export const labs=[['reference','参照とコピー'],['order','Promiseの実行順序'],['race','非同期要求の競合'],['boundary','HTTP・CORS・認証の境界']] as const;
