# React・フロントエンド技術 Phase 12：全講義・演習一覧

作成日：2026-12-01。14 Unit・92講義・92問・14演習・7操作教材（4概念模型＋3実React）。BASIC 45 / ADVANCED 31 / TROUBLESHOOTING 16。

初学者はUnit 1〜14を順に進み、各Unit末で条件・結果・根拠を説明する。Java・Spring・Web Formsの経験は不要。

## 実務優先ルート

Unit 1〜8でブラウザ・JS・非同期・型・道具・Reactの前提を確認→Unit 9のEffect/依存/Strict Mode/競合→Unit 10のフォーム/検証/通信状態→Unit 11のREST/CRUD/proxyで連携サンプルを実行。認証前にUnit 12、公開前にUnit 13。既習事項は各Unitの問題と演習で説明できる場合に短縮する。useReducer・Context・ルーター等は必要になった時点で深める。

## Unit 1：ブラウザとWebの入口

- [R1.1 画面とサーバーの仕事](https://salztal.github.io/it-works-somehow/react/unit-1/rf-web-roles/) — BASIC。入力・表示と業務判断の担当を区別する。前提：なし。
- [R1.2 HTMLで意味、CSSで見た目を表す](https://salztal.github.io/it-works-somehow/react/unit-1/rf-html-css/) — BASIC。要素・属性・セレクターを短い画面で読む。前提：rf-web-roles。
- [R1.3 DOMと描画は同じもの？](https://salztal.github.io/it-works-somehow/react/unit-1/rf-dom/) — BASIC。HTMLの木構造と画面への反映を区別する。前提：rf-html-css。
- [R1.4 ブラウザの通信を開発者ツールで見る](https://salztal.github.io/it-works-somehow/react/unit-1/rf-http-devtools/) — BASIC。URL・要求・応答とConsoleを対応付ける。前提：rf-dom。
- [R1.5 SSR・CSR・SPAとサーバーテンプレート](https://salztal.github.io/it-works-somehow/react/unit-1/rf-rendering/) — BASIC。HTMLを作る場所と画面遷移の方式を分ける。前提：rf-http-devtools。

演習：[RM1 画面と通信の観測票](https://salztal.github.io/it-works-somehow/react/unit-1/rf-m01/)。書籍画面のHTML・CSS・JS・DOM・HTTPの担当と、main.jsが404の場合の最初の調査を説明する。

## Unit 2：JavaScriptの値と制御

- [R2.1 変数と基本のデータ型](https://salztal.github.io/it-works-somehow/react/unit-2/rf-values/) — BASIC。値の種類と変数の束縛を読む。前提：rf-rendering。
- [R2.2 演算子と厳密な比較](https://salztal.github.io/it-works-somehow/react/unit-2/rf-comparison/) — BASIC。代入と比較、論理演算を区別する。前提：rf-values。
- [R2.3 ifで処理を選ぶ](https://salztal.github.io/it-works-somehow/react/unit-2/rf-branch/) — BASIC。条件に一致する分岐を追跡する。前提：rf-comparison。
- [R2.4 繰り返しと実行順序](https://salztal.github.io/it-works-somehow/react/unit-2/rf-loop/) — BASIC。forとfor…ofで各回の値を追う。前提：rf-branch。
- [R2.5 null・undefinedと真偽値](https://salztal.github.io/it-works-somehow/react/unit-2/rf-nullish/) — BASIC。未設定と空文字と0を区別する。前提：rf-loop。

演習：[RM2 在庫表示を予想する](https://salztal.github.io/it-works-somehow/react/unit-2/rf-m02/)。stock=-1、0、1に対しstock>0の分岐を書く。0 || 10と0 ?? 10も比較する。

## Unit 3：関数・集合・参照

- [R3.1 関数・引数・戻り値・スコープ](https://salztal.github.io/it-works-somehow/react/unit-3/rf-functions/) — BASIC。入力から結果を返す処理と名前の有効範囲を読む。前提：rf-nullish。
- [R3.2 アロー関数とコールバック](https://salztal.github.io/it-works-somehow/react/unit-3/rf-arrows/) — BASIC。関数を値として別の処理へ渡す。前提：rf-functions。
- [R3.3 配列とオブジェクト](https://salztal.github.io/it-works-somehow/react/unit-3/rf-objects/) — BASIC。順序と名前付きの情報を使い分ける。前提：rf-arrows。
- [R3.4 分割代入とスプレッド構文](https://salztal.github.io/it-works-somehow/react/unit-3/rf-destructure/) — BASIC。必要な値の取出しと浅いコピーを読む。前提：rf-objects。
- [R3.5 map・filter・find](https://salztal.github.io/it-works-somehow/react/unit-3/rf-collections/) — BASIC。変換・抽出・一件検索を使い分ける。前提：rf-destructure。
- [R3.6 値・参照と破壊的変更](https://salztal.github.io/it-works-somehow/react/unit-3/rf-references/) — BASIC。同じオブジェクトを共有する代入を追う。前提：rf-collections。
- [R3.7 ES Modulesのimportとexport](https://salztal.github.io/it-works-somehow/react/unit-3/rf-modules/) — BASIC。ファイル間で公開する名前を対応付ける。前提：rf-references。

演習：[RM3 破壊しない一覧の変換](https://salztal.github.io/it-works-somehow/react/unit-3/rf-m03/)。id=1の書名を変え、価格500以上をfilterし、書名一覧をmapで作る。元の配列は変えない。

## Unit 4：非同期処理と通信

- [R4.1 イベントで操作を受け取る](https://salztal.github.io/it-works-somehow/react/unit-4/rf-events/) — BASIC。登録時とクリック時の実行を分ける。前提：rf-modules。
- [R4.2 同期処理とイベントループ](https://salztal.github.io/it-works-somehow/react/unit-4/rf-event-loop/) — BASIC。同期・microtask・timerの順序を読む。前提：rf-events。
- [R4.3 Promise・async・await](https://salztal.github.io/it-works-somehow/react/unit-4/rf-promise/) — BASIC。将来の完了と失敗を関数で受け取る。前提：rf-event-loop。
- [R4.4 fetchとHTTPエラー・JSON](https://salztal.github.io/it-works-somehow/react/unit-4/rf-fetch-json/) — BASIC。通信失敗とHTTP失敗と解析失敗を分ける。前提：rf-promise。

演習：[RM4 非同期のタイムライン](https://salztal.github.io/it-works-somehow/react/unit-4/rf-m04/)。A、B、PromiseのP、timerのTの出力順と理由を書く。fetchで500とJSON不正を別々に扱う方針も書く。

## Unit 5：TypeScriptで契約を表す

- [R5.1 TypeScriptと型推論](https://salztal.github.io/it-works-somehow/react/unit-5/rf-ts-basics/) — BASIC。実行前の型検査とJavaScript実行を分ける。前提：rf-fetch-json。
- [R5.2 typeとinterfaceで形を表す](https://salztal.github.io/it-works-somehow/react/unit-5/rf-object-types/) — BASIC。オブジェクトの契約を宣言する。前提：rf-ts-basics。
- [R5.3 union・literalとnarrowing](https://salztal.github.io/it-works-somehow/react/unit-5/rf-union/) — BASIC。候補を限定し条件で安全に絞る。前提：rf-object-types。
- [R5.4 unknown・anyと型アサーション](https://salztal.github.io/it-works-somehow/react/unit-5/rf-unknown/) — BASIC。外部値を調べる責任を明示する。前提：rf-union。
- [R5.5 genericsで入力と出力を結ぶ](https://salztal.github.io/it-works-somehow/react/unit-5/rf-generics/) — BASIC。型引数の役割を短い関数で読む。前提：rf-unknown。
- [R5.6 APIの型と実行時検証](https://salztal.github.io/it-works-somehow/react/unit-5/rf-api-types/) — BASIC。JSONの受け口で不正データを拒否する。前提：rf-generics。

演習：[RM5 外部値を型の境界で受ける](https://salztal.github.io/it-works-somehow/react/unit-5/rf-m05/)。unknownのnull、{id:1}、{id:1,title:"海"}をparseBookへ渡す結果を予想する。asだけでは何が足りないか説明する。

## Unit 6：Node.jsと開発環境

- [R6.1 Node.js・npmと依存関係](https://salztal.github.io/it-works-somehow/react/unit-6/rf-node-npm/) — BASIC。ブラウザ用コードを作る道具の担当を説明する。前提：rf-api-types。
- [R6.2 package.json・lockfile・scripts](https://salztal.github.io/it-works-somehow/react/unit-6/rf-package-lock/) — BASIC。再現できる導入と実行コマンドを読む。前提：rf-node-npm。
- [R6.3 Viteの開発サーバーとHMR](https://salztal.github.io/it-works-somehow/react/unit-6/rf-vite-hmr/) — BASIC。開発時の更新と本番用出力を区別する。前提：rf-package-lock。
- [R6.4 型検査と変換、tsconfig](https://salztal.github.io/it-works-somehow/react/unit-6/rf-tsconfig/) — BASIC。Viteの変換だけで型安全と言わない。前提：rf-vite-hmr。
- [R6.5 bundle・アセット・公開される環境変数](https://salztal.github.io/it-works-somehow/react/unit-6/rf-build-env/) — BASIC。配信先へ含まれる情報を説明する。前提：rf-tsconfig。

演習：[RM6 再現できる開発の準備](https://salztal.github.io/it-works-somehow/react/unit-6/rf-m06/)。package.json、lockfile、npm ci、check、dev、buildの役割と、VITE_へ秘密を置けない理由を説明する。

## Unit 7：Reactとコンポーネント

- [R7.1 ReactをDOMへ接続する](https://salztal.github.io/it-works-somehow/react/unit-7/rf-react-root/) — BASIC。コンポーネントの計算とDOM反映の担当を説明する。前提：rf-build-env。
- [R7.2 JSX・TSXで値を表示する](https://salztal.github.io/it-works-somehow/react/unit-7/rf-jsx/) — BASIC。波括弧・属性・閉じタグを読む。前提：rf-react-root。
- [R7.3 コンポーネントの分割と合成](https://salztal.github.io/it-works-somehow/react/unit-7/rf-component/) — BASIC。大文字で部品を呼び出し再利用する。前提：rf-jsx。
- [R7.4 Propsで親から情報を渡す](https://salztal.github.io/it-works-somehow/react/unit-7/rf-props/) — BASIC。読み取り専用の入力を型で表す。前提：rf-component。
- [R7.5 条件付きレンダリング](https://salztal.github.io/it-works-somehow/react/unit-7/rf-conditional/) — BASIC。三項演算子とnullで表示を選ぶ。前提：rf-props。
- [R7.6 一覧とkeyの基本](https://salztal.github.io/it-works-somehow/react/unit-7/rf-list-key/) — BASIC。安定した識別子で各行を対応付ける。前提：rf-conditional。

演習：[RM7 読み取り専用の書籍一覧](https://salztal.github.io/it-works-somehow/react/unit-7/rf-m07/)。BookTitleへtitleをPropsで渡し、booksをmapで表示する。0件表示とkeyの選択理由を示す。

## Unit 8：stateと再レンダリング

- [R8.1 イベントハンドラをReactへ渡す](https://salztal.github.io/it-works-somehow/react/unit-8/rf-handlers/) — BASIC。render時の計算と操作時の処理を分ける。前提：rf-list-key。
- [R8.2 useStateとローカル変数](https://salztal.github.io/it-works-somehow/react/unit-8/rf-use-state/) — BASIC。表示を更新する状態と一時値を分ける。前提：rf-handlers。
- [R8.3 再レンダリングとstateのスナップショット](https://salztal.github.io/it-works-somehow/react/unit-8/rf-snapshot/) — BASIC。そのrenderの値をイベントが参照することを説明する。前提：rf-use-state。
- [R8.4 更新キューとバッチ処理](https://salztal.github.io/it-works-somehow/react/unit-8/rf-queue/) — BASIC。置換と更新関数の結果を予想する。前提：rf-snapshot。
- [R8.5 配列とオブジェクトのstate更新](https://salztal.github.io/it-works-somehow/react/unit-8/rf-immutable-state/) — BASIC。共有した値を変更せず新しい値を渡す。前提：rf-queue。
- [R8.6 stateを持ち上げて一つの根拠にする](https://salztal.github.io/it-works-somehow/react/unit-8/rf-lift-state/) — BASIC。複数の部品を親のstateで連携させる。前提：rf-immutable-state。
- [R8.7 コンポーネントの保持とリセット](https://salztal.github.io/it-works-somehow/react/unit-8/rf-identity/) — BASIC。位置・型・keyとstateの関係を説明する。前提：rf-lift-state。

演習：[RM8 更新キューと入力の同一性](https://salztal.github.io/it-works-somehow/react/unit-8/rf-m08/)。初期0で置換三回と更新関数三回を比較。入力行のkeyを変更した場合の保持を予想する。

## Unit 9：Hooksと外部との同期

- [R9.1 useEffectは外部システムとの同期](https://salztal.github.io/it-works-somehow/react/unit-9/rf-effect/) — ADVANCED。イベント・描画計算・同期を分ける。前提：rf-identity。
- [R9.2 依存配列とcleanup](https://salztal.github.io/it-works-somehow/react/unit-9/rf-dependencies/) — ADVANCED。同期を止めてから再開する順序を追う。前提：rf-effect。
- [R9.3 Strict Modeと開発時の再確認](https://salztal.github.io/it-works-somehow/react/unit-9/rf-strict-mode/) — ADVANCED。開発時の追加実行を本番と区別する。前提：rf-dependencies。
- [R9.4 useRefで表示に使わない値を保持する](https://salztal.github.io/it-works-somehow/react/unit-9/rf-ref/) — ADVANCED。refとstateの更新通知を区別する。前提：rf-strict-mode。
- [R9.5 useReducerで状態遷移をまとめる](https://salztal.github.io/it-works-somehow/react/unit-9/rf-reducer/) — ADVANCED。actionと純粋な次状態計算を読む。前提：rf-ref。
- [R9.6 ContextとCustom Hooks](https://salztal.github.io/it-works-somehow/react/unit-9/rf-context/) — ADVANCED。値の配布とロジック再利用を区別する。前提：rf-reducer。
- [R9.7 ローカル状態・サーバー状態と競合](https://salztal.github.io/it-works-somehow/react/unit-9/rf-server-state/) — ADVANCED。待機中の要求と古い結果を区別する。前提：rf-context。

演習：[RM9 同期のライフサイクルを追う](https://salztal.github.io/it-works-somehow/react/unit-9/rf-m09/)。タイマーのname変更と取り外しでsetup/cleanupを並べる。検索A/Bの逆順応答の採用条件も示す。

## Unit 10：使える画面を組み立てる

- [R10.1 controlledとuncontrolledな入力](https://salztal.github.io/it-works-somehow/react/unit-10/rf-forms/) — ADVANCED。入力値の根拠を決める。前提：rf-server-state。
- [R10.2 入力検証と送信状態](https://salztal.github.io/it-works-somehow/react/unit-10/rf-validation/) — ADVANCED。利用者向け検証とサーバー検証を両立する。前提：rf-forms。
- [R10.3 検索・絞り込み・loadingとerror](https://salztal.github.io/it-works-somehow/react/unit-10/rf-search-list/) — ADVANCED。非同期UIの状態を曖昧にしない。前提：rf-validation。
- [R10.4 画面遷移・URLと共通レイアウト](https://salztal.github.io/it-works-somehow/react/unit-10/rf-routing/) — ADVANCED。ルーターの必要性と導入コストを説明する。前提：rf-search-list。
- [R10.5 アクセシビリティ・CSSと表示性能](https://salztal.github.io/it-works-somehow/react/unit-10/rf-accessibility/) — ADVANCED。操作可能性と測定を優先して画面を改善する。前提：rf-routing。

演習：[RM10 操作可能な検索フォーム](https://salztal.github.io/it-works-somehow/react/unit-10/rf-m10/)。空白・80文字・81文字、loading・0件・失敗、キーボード操作と直接URLの確認表を作る。

## Unit 11：Spring BootとRESTでつなぐ

- [R11.1 Spring MVCのHTML応答とRESTのJSON応答](https://salztal.github.io/it-works-somehow/react/unit-11/rf-spring-boundary/) — ADVANCED。ControllerとRestControllerの責務を区別する。前提：rf-accessibility。
- [R11.2 DTO・JSONとAPIの契約](https://salztal.github.io/it-works-somehow/react/unit-11/rf-dto-contract/) — ADVANCED。外へ公開する項目と内部データを分ける。前提：rf-spring-boundary。
- [R11.3 GETとHTTPステータス、エラー表示](https://salztal.github.io/it-works-somehow/react/unit-11/rf-get-status/) — ADVANCED。成功・不在・認証失敗・サーバー失敗を分ける。前提：rf-dto-contract。
- [R11.4 POST・PUT・DELETEと検証応答](https://salztal.github.io/it-works-somehow/react/unit-11/rf-crud/) — ADVANCED。作成・置換・削除の通信を実装する。前提：rf-get-status。
- [R11.5 ページング・検索・並び替え](https://salztal.github.io/it-works-somehow/react/unit-11/rf-pagination/) — ADVANCED。URLの条件と安定した結果を設計する。前提：rf-crud。
- [R11.6 Vite開発プロキシと同一オリジン](https://salztal.github.io/it-works-somehow/react/unit-11/rf-proxy/) — ADVANCED。開発時だけの中継を説明する。前提：rf-pagination。
- [R11.7 二重送信防止と楽観的更新](https://salztal.github.io/it-works-somehow/react/unit-11/rf-optimistic/) — ADVANCED。画面の先行更新と確定情報を照合する。前提：rf-proxy。

演習：[RM11 書籍APIの契約を説明する](https://salztal.github.io/it-works-somehow/react/unit-11/rf-m11/)。作成→取得→更新→削除の要求と応答を定義し、開発proxyと本番の経路を別々に描く。

## Unit 12：認証・Cookie・CSRFの境界

- [R12.1 CORSとプリフライト](https://salztal.github.io/it-works-somehow/react/unit-12/rf-cors/) — ADVANCED。読み取り許可と認証を混同しない。前提：rf-optimistic。
- [R12.2 Cookie・Sessionと資格情報](https://salztal.github.io/it-works-somehow/react/unit-12/rf-cookies/) — ADVANCED。Cookieの送信条件を順に調べる。前提：rf-cors。
- [R12.3 認証状態と401・403](https://salztal.github.io/it-works-somehow/react/unit-12/rf-authentication/) — ADVANCED。ログイン・権限・通信公開を別々に調査する。前提：rf-cookies。
- [R12.4 CSRFとSpring SecurityのSPA連携](https://salztal.github.io/it-works-somehow/react/unit-12/rf-csrf/) — ADVANCED。Cookie認証の更新要求を保護する。前提：rf-authentication。
- [R12.5 プリフライト・認証と責務の境界](https://salztal.github.io/it-works-somehow/react/unit-12/rf-security-order/) — ADVANCED。通信経路のどの段階で止まるか読む。前提：rf-csrf。

演習：[RM12 POSTだけ拒否される経路](https://salztal.github.io/it-works-somehow/react/unit-12/rf-m12/)。OPTIONSの許可不足、Cookieなし、トークン欠落、権限不足を別々の証拠で区別する。

## Unit 13：設計・テスト・本番配信

- [R13.1 ディレクトリ・API層と型の依存](https://salztal.github.io/it-works-somehow/react/unit-13/rf-structure/) — ADVANCED。変更の理由ごとに処理を分ける。前提：rf-security-order。
- [R13.2 単体テストと独立した期待値](https://salztal.github.io/it-works-somehow/react/unit-13/rf-unit-test/) — ADVANCED。純粋関数の境界をテストする。前提：rf-structure。
- [R13.3 コンポーネントテストとMock](https://salztal.github.io/it-works-somehow/react/unit-13/rf-component-test/) — ADVANCED。利用者の操作と表示を観測する。前提：rf-unit-test。
- [R13.4 E2E・型検査・ESLintの役割](https://salztal.github.io/it-works-somehow/react/unit-13/rf-e2e-lint/) — ADVANCED。検査ごとの対象と不足を説明する。前提：rf-component-test。
- [R13.5 npm run buildと静的ファイル配信](https://salztal.github.io/it-works-somehow/react/unit-13/rf-production/) — ADVANCED。開発とproductionの入口を比べる。前提：rf-e2e-lint。
- [R13.6 Spring同梱・分離配信・リバースプロキシ](https://salztal.github.io/it-works-somehow/react/unit-13/rf-hosting/) — ADVANCED。本番のAPI宛先と配信境界を設計する。前提：rf-production。
- [R13.7 SPAの直接アクセスと段階的移行](https://salztal.github.io/it-works-somehow/react/unit-13/rf-fallback-migration/) — ADVANCED。HTML fallbackとAPIの404を混同しない。前提：rf-hosting。

演習：[RM13 配信と移行の確認計画](https://salztal.github.io/it-works-somehow/react/unit-13/rf-m13/)。型・lint・単体・コンポーネント・実通信の役割を分け、深いURLとAPIの404、旧画面の入力保持の回帰条件を書く。

## Unit 14：障害調査コース

- [R14.1 画面が真っ白](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-blank/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-fallback-migration。
- [R14.2 ボタンを押してもstateが更新されない](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-no-update/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-blank。
- [R14.3 stateを更新したのに値が古い](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-stale/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-no-update。
- [R14.4 APIが二重に呼ばれる](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-double-api/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-stale。
- [R14.5 Effectが繰り返し実行される](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-effect-loop/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-double-api。
- [R14.6 keyで行の状態が入れ替わる](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-key-swap/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-effect-loop。
- [R14.7 非同期要求の順序が逆転する](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-race/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-key-swap。
- [R14.8 再レンダリングが多い](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-renders/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-race。
- [R14.9 CORSで通信がブロックされる](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-cors-block/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-renders。
- [R14.10 開発は動くが本番buildで失敗](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-prod-build/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-cors-block。
- [R14.11 ページ更新で404になる](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-refresh-404/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-prod-build。
- [R14.12 APIから401・403・500が返る](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-api-status/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-refresh-404。
- [R14.13 POSTだけ403になる](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-post-403/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-api-status。
- [R14.14 Cookieが送信されない](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-cookie-missing/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-post-403。
- [R14.15 表示とDBの状態が一致しない](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-db-mismatch/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-cookie-missing。
- [R14.16 サーバー画面から移行して動作が変わる](https://salztal.github.io/it-works-somehow/react/unit-14/rf-trouble-migration/) — TROUBLESHOOTING。再現条件・観測・根拠・修正・回帰を一つの調査票にする。前提：rf-trouble-db-mismatch。

演習：[RM14 根拠を付けた障害報告](https://salztal.github.io/it-works-somehow/react/unit-14/rf-m14/)。16症例から二件を選び、再現条件、観測、候補、修正比較、副作用、回帰を別々に書く。

