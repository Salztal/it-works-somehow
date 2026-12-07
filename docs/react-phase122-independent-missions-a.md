# 担当交換による演習の独立再レビュー A

レビュー担当：Unit4〜6改修担当。対象は担当外のRM1〜3、RM11〜14。2026-12-07 JST。

手順1：course.tsを実行時に読み、assignmentとworkshopのsituation/material/deliverablesだけを出力した。answer/review/criteriaを出力しない状態で、以下の回答を先にこのファイルへ保存した。過去の調査出力・親から継承した文脈には旧回答や障害の原因が含まれるため、完全な盲検とは呼ばない。既知の原因を初期証拠から確定したとは扱わず、問題条件に書かれた事実と推測を分けた。実際の初学者テストではない。

## 手順2：参考回答を開く前に作成・保存した回答

### RM1 /react/unit-1/rf-m01/

成果物の観測票をA/B/Cに分ける。

- A：ブラウザが入力を受け、bookId=1/quantity=2を要求。サーバーが数量・権限・登録単価500円・在庫を検査し、1000円として保存、orderId=41/total=1000を応答。ブラウザが応答を表示する。表示だけ1円へ変えても登録価格は変更されない。提示記録は検査の具体ログを含まないため、検査の順番と成功を観測した事実とは分ける。
- B：`<p>1000円</p>`はHTMLでtext/html、サーバーが文字を埋め、ブラウザがHTMLを解釈して表示する。`{"total":1000}`はJSONでapplication/json、画面用JavaScriptが値を読み表示を組み立てる。JSONをそのまま取得しただけでp要素になるわけではない。
- C：Networkでmain.jsの要求URL/status/Responseを確認し、配信先のファイル配置・scriptの参照先と照合する。Consoleでも読み込み失敗と取得後の実行例外を区別する。Document200だけではJS取得成功を示さない。注文・DBについては未調査で、404から保存の成否を断定できない。

### RM2 /react/unit-2/rf-m02/

```js
const stocks = [0, 1, 2];
for (const stock of stocks) {
  if (stock > 0) console.log(stock, "在庫あり");
  else console.log(stock, "在庫なし");
}
```

出力は0 在庫なし、1 在庫あり、2 在庫あり。Bは0なら`||`が未取得、`??`が0。undefinedなら両方未取得。在庫数表示の問題なので注文数量や購入可否を追加しない。負数は入力範囲外。

### RM3 /react/unit-3/rf-m03/

```js
const books=[{id:1,title:"海",price:500},{id:2,title:"山",price:300}];
function renameBook(books) {
  return books.map(book => book.id === 1 ? {...book,title:"川"} : book);
}
const edited=renameBook(books);
const titles=edited.filter(book=>book.price>=500).map(book=>book.title);
// books[0].titleは海、edited[0].titleは川、titlesは["川"]。
const missingList=edited.filter(book=>book.id===9); // []
const missingBook=edited.find(book=>book.id===9); // undefined
const nested={id:1,detail:{title:"海",price:500}};
const next={...nested,detail:{...nested.detail,title:"川"}};
// nested.detail.titleは海、next.detail.titleは川。
```

変更する行とdetailの階層だけ新しくする。元配列や元detailへの代入はしない。

### RM11 /react/unit-11/rf-m11/

問題だけから作る予測表：POST `/api/books`、JSON `{"title":"海"}`を送り201の確定idを読む。GET `/api/books/{id}`は200の同じ書籍。PUT同URLへ`{"title":"山"}`で200。DELETE同URLは204で、空本文をjson解析しない。ここでは実HTTPを実行していないため、この表は予測であり観測記録ではない。配布READMEの起動後にNetworkで実測して埋める。

開発はブラウザ→5173の/api→Vite proxy→8080のAPI。同梱配信はブラウザ→8080の静的HTML/JSと/apiで、Viteの開発サーバーを挟まない。楽観ラボは明示拒否ならその仮行だけ取り消し、応答喪失なら保存済みの可能性を残して照合まで再送を止める。CRUDの通常取得と手動Promiseラボを同じ通信実測として扱わない。

### RM12 /react/unit-12/rf-m12/

AはOPTIONSの204だけでは許可不足で、要求したx-csrf-tokenがAllow-Headersにないため本体POSTへ進めない。BはCookie欠落とanonymous認証拒否ログから認証の問題。CはCookie有効でもCSRF欠落で、InvalidCsrfTokenとController未到達を根拠にCSRF検査で拒否。DはCookie/CSRF有効でreaderにEDITORを要求する認可規則による拒否。二つの403をstatusだけでまとめない。

credentialsはブラウザの資格情報送信方針、Cookieの属性は送信可能な相手・状況を制約する。credentials指定だけで全属性の制約を越えない。CORSはブラウザからの応答利用と事前要求の許可、CSRFはCookie認証に便乗した不正操作を防ぐ検査であり役割を混同しない。ログイン後は古いトークンを使い続けず、新トークンの取得と正常POST、トークンなし拒否を回帰確認する。これは合成証拠の設計解答である。

### RM13 /react/unit-13/rf-m13/

`/book-ui/books/1`など画面URLだけを入口HTMLへfallbackする。`/api/books/1`の不在はAPIの404、存在しない`/book-ui/assets/...`は資源404にする。Viteのbaseを/book-ui/へ合わせ、生成HTMLのJS URLをHTTPで確認する。本番のブラウザにlocalhostをAPI宛先として埋めない。

型検査は型の不一致、lintは規則、単体は入力と計算、Reactのコンポーネント検査は入力操作と画面、実HTTPはmethod/status/body契約、ブラウザは直接URL・戻る・キーボード・配信を担当する。旧/新両方で入力が検証拒否後も保持されるか、認証期限切れ後の復旧、戻る先と入力の保持、保存の応答と再取得の一致を同じ条件で比較する。保存の永続性や認証期限の具体仕様は材料だけでは未確定なので、合格値を勝手に追加しない。

### RM14 /react/unit-14/rf-m14/

追加証拠を開く前の仮説：白画面はJSの要求先/配信ファイル不足と、JSは届くが実行時例外の少なくとも二候補。次はscript要求URL・status・MIME・本文とConsoleの例外位置を見る。Document200ではどちらも棄却できない。

GET200/POST403は認可不足とCSRF拒否の二候補。Cookieが同じ有効利用者を示すか、CSRF header/cookieの組合せ、Securityの拒否ログ、Controller到達を照合する。GETとPOSTの保護規則が違う可能性があるのでGET成功だけから認証・認可の全成功を断定しない。ここではまだ修正を一つに決めず、原因の観測後に変更対象を選ぶ。

ここまでを先に保存した後、症例の追加証拠と演習参考回答を取得して比較した。

## 手順3：参考回答・完了基準との照合

| 対象 | 条件からの回答との一致 | 検出事項・学習上の影響 | 判定 |
|---|---|---|---|
| RM1 | A/B/Cの独立性、1000円、HTML/JSON、要求URLと配信先の照合が一致 | 解答が要求していない数量仕様を追加していない。合成例の検査手順と観測事実を区別して読める | 問題なし |
| RM2 | 0/1/2の表示、0とundefinedの二演算子比較が一致 | 数量/購入可否は明確に除外。参考codeとexpectedを実行照合し一致 | 問題なし |
| RM3 | 新配列、変更行、detailコピー、不在filter/findが一致 | 独立したBのデータが明示され、暗黙の入れ子構造を解答だけに導入していない。参考codeの全出力を実行照合 | 問題なし |
| RM11 | CRUD契約、dev/同梱経路、拒否/応答喪失が一致 | 短いmission.answerに「Vite proxyはdev専用」が残っていた。本文のpreview.proxy既定継承と食い違い、検証用previewで実際に中継が動く観測を説明できなくなる。配信dist自身にproxyがないこととは分ける必要 | Medium／技術的誤り。親へ是正依頼 |
| RM12 | A許可header不足、B認証、C CSRF、D認可で一致 | BのCookieなしの根本理由を未確定として残す参考回答が適切。合成証拠と認証なしCRUDを区別 | 問題なし |
| RM13 | 画面のみfallback、APIと不在assetを404、検査割当と旧新比較が一致 | 提示assetが存在例であり必ず404にしないことを解答が補足。期待仕様を事前合意し未実施を明記する完了基準が成立 | 問題なし |
| RM14 | 初期仮説の二候補と、追加証拠でのURL/CSRF/認可の切分けは一致 | materialのGET200/POST403に対し、指定R14.12の初期証拠はGET401/DELETE403/POST500。受講者がどちらの要求を調べるか一意に対応しない | High／仕様不整合。親へ是正依頼 |

RM14の追加証拠を開いた後の判断：白画面は `/assets/index-a1.js` の誤要求先と実配置 `/book-ui/assets/index-a1.js` が一致しない。baseを修正して再ビルドし、HTMLとハッシュ付き資源を同じ版で配信する。全404へのHTML代替ではJSへHTMLを返す副作用を作るので、正常JS/CSSと実在しないassetの404、深いURLを回帰確認する。

API症例の実際の追加証拠は独立A/B/C/Dで、AはCookieなしの未認証（理由は追加調査）、BはREAD_BOOKにWRITE_BOOKを要求した認可拒否、CはCSRF欠落、DはController到達後の内部例外。500だけではDB故障と断定しない。各規則を修正する時は正当なCRUD成功と、未認証/権限不足/CSRF不正の拒否を維持する。内部stackを利用者へ返さずrequestIdで追えることも確認する。

## 手順4：親の是正後に同じ条件で再確認

RM11の短いanswerが、previewの既定継承と静的dist自身に中継機能がないことを区別する記述へ修正された。長い参考回答・本文・配布READMEとの不一致は解消した。

RM14のmaterialがGET401/DELETE403/POST500と別要求CのPOST403へ修正され、指定症例のinitialと一致した。reviewもA/B/C/Dに分け、Cookieなしの理由未確定、認可とCSRFの異なる403、Controller到達後の500を別々に扱っている。初期状態では白画面の取得/実行、APIでは認証情報未送信/期限切れ・認可・CSRF・内部例外の候補を残せる。追加証拠後には上記の解答と一致し、修正に必要な条件が問題の途中で別要求へ入れ替わらない。Highの仕様不整合は修正済みと判定した。

コードの独立検査は `node scripts/check-react-phase122-independent.mjs` を実行してPASS。RM2/3参考コード、Unit1〜3主JS11例・depth6例・課題変形4例、DOMの順序2例、ES Modules二ファイル、旧確認問題index0全17件の完全一致を確認した。これはブラウザの解答開示・狭幅確認の代わりには数えない。RM11実HTTP、RM12認証環境、RM13本番配信基盤の実行はこの担当の検査範囲外で、統合検査結果を参照する。
