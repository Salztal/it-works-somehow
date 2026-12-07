# Phase 12.2 別担当独立再レビュー：Unit4〜10

2026-12-07 JST、担当audit_integration。担当執筆していないUnit4〜10の40講義・50確認問題について、courseが実際に合成する本文/コード/depth/practice/quizを学習順に再読した。最初の大きな出力で省略されたUnit5とUnit8後半/Unit9前半は小分けに再取得し、読めていない出力をレビュー済みに含めていない。ContextだけはReactContentに別描画する提供例も確認した。

Unit1〜3で説明された値/分岐/論理演算/関数/アロー/配列操作/参照/分割代入/モジュールを先行知識とし、各行より後の知識を不足の補完へ使わなかった。後続の実験が任意復習として明示される箇所は、その時点で実装を必須としない。技術的正確性、説明の到達可能性、課題の照合可能性を別に評価した。以下は内容読解の記録であり、ブラウザ操作済み・実際の初心者の理解実証・全コード実行済みとは主張しない。

## 独立指摘一覧

本文を修正せず親担当へ送付した。以下は検出時の記録で、末尾の修正後再照合でB01〜B10を閉じた。単なる好みや文章量を重大不具合にしない。

| 番号 | 対象 | 区分/重要度 | 具体的根拠と学習影響 | 推奨是正 |
|---|---|---|---|---|
| B01 | rf-fetch-json 問題[1]/depth | 前提不足/Medium | Unit4でredirect/fallbackが未定義なのに正答の中心語。HTMLの受信を理解しても未知語を推測して選ぶ必要がある | 別URLへの送り直し/入口HTMLへの誤配信とその場で定義 |
| B02 | rf-generics output / rf-ts-basics depth expected | 出力表記/Low | console.logの二引数なのに「海 / undefined」「21 / string」と書き、実出力に/があるように読める | 同じ行の二値であると明示、/を実出力に見せない |
| B03 | rf-node-npm output | 説明順序/Low | 雛形作成コマンドの「実行前に生成されるpackage.jsonを確認」はまだ存在しないファイルを要求 | 作成後、依存導入やscript実行前と順序を修正 |
| B04 | rf-package-lock depth表 | 操作表記/Low | `npm run check/test`は名前check/testのscript実行に見え、配布にそのscriptはない | `npm run check`と`npm test`を別コマンドとして示す |
| B05 | rf-promise depth | 前提不足/Low | Unit4で未習のReact setterを説明へ使う。非同期処理の理解に追加の未知語が乗る | Unit8後の任意補足と明示するか、この段階では省く |
| B06 | rf-forms practice/answer | 仕様不整合/Medium | 元版で海入力→onChange削除はHMRでstate海が残り得るが答えは空文字と断定。Unit6の状態保持説明とも衝突 | 編集後に再読込み/初期化を明示して条件を固定 |
| B07 | rf-reducer / rf-validation practiceAnswer | 実行手順/Medium | 「本文関数をConsoleで定義」ではcount:number/Action/title:stringというTypeScriptを直接貼り、SyntaxErrorになる | 型注釈を除いたJSを示すか配布TS環境で検査/変換して実行 |
| B08 | rf-dependencies text | 前提不足/Medium | setInterval/clearIntervalは初出。setTimeoutは既習だが反復と停止IDの役割が未説明 | 1000msごとの反復登録と指定idの解除を短く定義 |
| B09 | rf-queue depth.lab.steps | 操作導線/Low | 混在ボタンを追加した実物に対しローカルハンドラの差替えを要求する古い手順が残る | 公開ラボの混在ボタンへ手順を合わせる |
| B10 | rf-effect depth / rf-strict-mode pitfall | 前提不足/Low | useRefをUnit9.4より前で説明せず失敗対策の語として使う | 次の講義の話と明示、または二回目だけを隠すフラグと機能で説明 |

## 全40講義の個別読解

各URLは `/react/unit-N/対象ID/`。問題番号は保存indexと同じ0起点。下の正答は選択肢の意味を独立に判定したもので、単にdata-correctを収集した一覧ではない。

| 対象ID | 技術的評価 | 先行知識による教育評価 | 予想/演習の照合評価 | 全確認問題の独立判定 |
|---|---|---|---|---|
| rf-events (U4) | 維持。登録は本体実行でなくclick時呼出し | 維持。querySelector/null/関数値とcallbackを接続 | 初期0回/二クリック2回を答えで照合可能 | [0]クリック時。登録だけで本体は動かず「登録瞬間だけ」は誤り |
| rf-event-loop (U4) | 維持。同期AB→microtaskP→timerT、追加Qもtimer前 | 維持。現象→待ち行列名の順でPromiseの初歩を説明 | 本文と入れ子例に別々の固定出力 | [0]P。[1]ABPQT。Tは残るmicrotaskを追い越さずBへ割込まない |
| rf-promise (U4) | 維持。完了済みPromiseのawaitも呼出元が先へ進む | B05。未習React setterの補足を切離す | reject版は先に進む→失敗、理由のError文字とは区別 | [0]先に進む。async関数後続だけがawaitで待機 |
| rf-fetch-json (U4) | 維持。500/解析失敗/取得失敗を分離 | B01。追加問題にredirect/fallbackの定義が必要 | data JSONとHTMLの変更値/観測/解答は対応 | [0]ok/status確認。[1]宛先/送り直し/誤HTML配信。id型を疑う前にJSON前提が崩れ、500から200の履歴も推論不可 |
| rf-ts-basics (U5) | 型除去/推論は正確。出力21とstringは実行で確認 | 既習constへ`:string`を対応。B02は実出力の表記のみ | 型検査と実行が別、準備前に紙で判断可 | [0]型注釈は生成JSへ残らない。外部値の検査器は生成しない |
| rf-object-types (U5) | 維持。省略optionalはundefinedの可能性 | 維持。既習object→型注釈→optionalの順 | note有無/空文字の三結果を答えで区別 | [0]undefined。省略で常に空文字になるわけではない |
| rf-union (U5) | 維持。kindでtitle/messageへ絞る | 維持。単一object型から|/literalへ比較で導入 | error→ok変更と、意図的な不可能な組合せの答えあり | [0]message。titleはok契約だけにある |
| rf-unknown (U5) | 維持。asは実行時補完/変換でない | 維持。typeof/文字列処理も定義してから使う | valueを2へ変えると枝不実行0回、nullの失敗はcatchで照合 | [0]型検査器への主張。JSONの実行時検査ではない |
| rf-generics (U5) | 維持。firstは空配列時undefined、number戻り値もunion | 維持。専用string関数→Tへの置換を先に示す。B02表記 | 500/undefinedと型number|undefinedは具体的 | [0]undefinedが必要。Tは要素の存在を保証しない |
| rf-api-types (U5) | 維持。object/null/in/typeofの短絡順は安全 | 維持。inとNumber.isSafeIntegerをこの場で定義 | 本文構造版と配布契約版の受理差を表で照合 | [0]欠損titleは拒否。[1]typeofだけでは負数を拒否不可。TS/asに自動拒否機能はない |
| rf-node-npm (U6) | 維持。ビルドNodeとブラウザ実行を分ける | B03。生成前package.json確認という順序だけ是正 | engines/dev/buildの具体答え、既存再現はciと区別 | [0]静的CSR本番JSはブラウザ。必ずNode内部ではない |
| rf-package-lock (U6) | 維持。ci整合性とinstall変更の目的は異なる | B04。check/testという誤った単一コマンド表記 | scripts継続/終了、再現/依存変更の対応は具体的 | [0]npm ci。lock削除は固定根拠を失う |
| rf-vite-hmr (U6) | 維持。変更反映と本番buildを区別 | 維持。JSX構文の編集を求めず見出し文字だけ変更 | 変更文字/戻す操作/未反映時の確認先が揃う | [0]開発の変更反映。本番DB同期ではない |
| rf-tsconfig (U6) | 維持。tsc検査とdev変換、&&停止を区別 | 維持。tsc/strict/noEmitを定義、JSX後習と明示 | 特定一行追加→check/dev比較→削除の戻し方あり | [0]tsc。HMRは検査器でない |
| rf-build-env (U6) | 維持。ビルド時置換と配信後設定を区別 | 維持。bundle/asset/import.meta.envを導入 | api-v1/v2と再ビルドの固定比較、秘密なしで実験 | [0]公開API宛先。[1]古いdistは古い値。JSがサーバー環境/DBを自動参照しない |
| rf-react-root (U7) | 維持。nullをthrowしroot接続へ進まない | 維持。JSX/TSXをここで名付け、詳細を次へ限定 | HTML id変更とmain照合、戻して復旧も明示 | [0]明示例外。自動root生成は書かれていない |
| rf-jsx (U7) | 維持。文字列はテキスト、object直接子は不可 | 維持。固定文字と式を波括弧で区別 | 海→山、HTML風書名、意図したobject失敗の期待結果 | [0]{title}。引用符のtitleは変数の評価でない |
| rf-component (U7) | 維持。大文字部品と小文字要素を分離 | 維持。外側定義と合成を既習関数へ接続 | Header二個でも一覧一個という答えで範囲明確 | [0]大文字。小文字はDOM要素扱い |
| rf-props (U7) | 維持。親入力と書戻しを区別 | 維持。props.title→分割代入型注釈の対応を先に示す。stateラボはU8後と明示 | 主課題は海/山の入力経路だけで成立 | [0]親から子。自動双方向共有でない |
| rf-conditional (U7) | 維持。0&&は0、比較falseは非表示 | 維持。既習三項/短絡をJSXへ適用 | count0/2で文章とボタンの答えあり | [0]count>0&&。count&&は0が表示され得る |
| rf-list-key (U7) | 維持。兄弟内IDと子Propsの違いを明記 | 維持。state保持の実験はU8後の任意比較 | この時点は逆順のラベル/ID表で解ける | [0]安定書籍ID。毎回乱数は同じ要素として対応できない |
| rf-handlers (U8) | 維持。関数値と呼出結果を区別 | 維持。既習callbackをReact onClickへ対応 | 表示直後なし/押すと追加、引数付removeは別の最小例 | [0]関数値。即呼出の戻り値を渡すとrender中に実行 |
| rf-use-state (U8) | 維持。変数変化/更新依頼/保持が別機能 | 維持。Hook、配列分割代入、closureを導入 | 局所ログ1/2と表示0、state表示1/2を別記 | [0]setCount。[1]変数は変化したが更新依頼なし。「毎クリック再renderで0」はログ増加に反する |
| rf-snapshot (U8) | 維持。今のcountと次renderを分離 | 維持。closureを用語だけで済ませず定義 | 初期0、一クリック、本文への接続場所が明示 | [0]ログ0。[1]タイマーも操作時点closure0。setter awaitでも今の値を書換えない |
| rf-queue (U8) | 維持。三置換1、三関数3、混在9を独立計算 | 維持。別クリックとの混同を避ける | B09。混在のローカル差替え案内を新ボタンへ同期 | [0]3。[1]9。置換は加算でなく呼出順5→6→9 |
| rf-immutable-state (U8) | 維持。配列/変更経路だけ新参照、未変更行共有可 | 維持。Object.isを初出定義、既習浅いコピーへ接続 | 元海/新森とid2共有、追加と変更は独立試行と明記 | [0]過去共有値を壊さないため。配列スプレッドは深コピーでない |
| rf-lift-state (U8) | 維持。query唯一、関数Propsで更新要求 | 維持。関数型/void/イベント値/Fragmentを定義 | 二入力とpが海へ揃う経路を答えで追える | [0]親query。子に独立stateはない |
| rf-identity (U8) | 維持。Props変更とkey変更の保持条件が異なる | 維持。場所/型/keyの表で既習一覧を一般化 | ID/添字の反転とkey自体変更を別実験として解答 | [0]key変更でreset。同じ型だけでは保持しない |
| rf-effect (U9) | 維持。表示計算/操作/外部同期を分離 | B10。未習useRefだけを後習と区別する | ABC分類の答え、filter計算と悪いEffectの比較あり | [0]render計算。[1]visibleをfilterで導出。[]は変更追従を失い、遅延は二重管理を直さない |
| rf-dependencies (U9) | 維持。古いcleanup→新setupとObject.is比較 | B08。初出の反復タイマー/解除を定義 | 実Effectはログ比較でありtimer実装とは別、観測順は一致 | [0]古cleanup→新setup。[1][]だと海closureが残る。mount setupは行うので未登録説も誤り |
| rf-strict-mode (U9) | 維持。root開発追加検査と本番を区別 | B10。useRefが未習のため先取りだけ是正 | dev不可ならproductionのみ実測と記す条件が良い | [0]対応cleanup。二回目隠しは再mount漏れを残す |
| rf-ref (U9) | 維持。current変更はrender依頼でない | 維持。DOM型引数/null/ref属性/focus/?.を導入 | Tab→Enter→文字入力先で観測結果を確認できる | [0]要求しない。stateとは更新通知の役割が違う |
| rf-reducer (U9) | 維持。action→純粋次状態、dispatchは保存でない | 維持。useStateとの渡すものの違いを説明 | B07。add/add/reset期待1/2/0は正しいがTSをConsole直貼不可 | [0]次状態計算。サーバー保存等の副作用は外へ |
| rf-context (U9) | 維持。Hook呼出し独立と親Context提供を区別 | 維持。提供者/読取り/ロジック再利用を説明、Context表示例も確認 | 完全な二Counter例で一方1/他方0を比較 | [0]共有はロジック。常に同一stateという説明は誤り |
| rf-server-state (U9) | 維持。成功/失敗のignoreとabortの非保証 | 維持。AbortController/signal/URL変換を導入 | 手動PromiseのB→A、古い失敗の答えがある | [0]サーバー取消は保証しない。[1]古いerrorも無効化。空配列化やPOST再送は最新GET採用を壊す |
| rf-forms (U10) | 維持。controlled value/onChangeとdefaultValueを区別 | 維持。state所有者を示す | B06。HMR後の開始値を固定しないと空文字という答えにならない | [0]state等のvalue。defaultValueは初期値だけ |
| rf-validation (U10) | 維持。trim後0/80/81、UI/サーバーの責任を分離 | 維持。lengthと絵文字/Unicode差の範囲も限定 | B07。期待値は正しいがTS関数のConsole実行は型削除が必要 | [0]サーバーでも必須。画面だけは直接APIに適用されない |
| rf-search-list (U10) | 維持。loading/ready[]/ready有/errorの状態区分 | 維持。初期loading限定、idleはこのモデル外と明示 | ready0、error警告、loading文言が具体的に対応 | [0]ready空配列。0件も成功でerrorとは違う |
| rf-routing (U10) | 維持。内部遷移とDocument要求の入口が別 | 維持。fallbackをこの場で定義、未導入ライブラリを必須にしない | 未実装詳細URLは設計票とし実測PASSへ混ぜない | [0]配信へ文書要求が行く。React/ルーターはサーバーを自動設定しない |
| rf-accessibility (U10) | 維持。意味ある要素/フォーカス/計測を重視 | 維持。focus/Profilerを短く定義 | Tab/ShiftTab/325pxの観察条件、支援技術実証との限界を記す | [0]待ち時間等の測定。全memoで必ず速くなる根拠はない |

## 独立実行・計算

`.local/phase122/independent-u4-10-examples.mjs`を実行し、11例を固定期待値でPASS：event-loop ABPT、promise「先に進む→2」、data URLから実際の`{"id":1}`、ts-basics `3 海`、object-types メモなし、union 失敗、unknown 海、generics `海 undefined`、api-types null/欠損拒否と正常海、search-list `ready 0`、validationの空白/80/81。

Reactを必要とするハンドラ/DOMはこの実行に含めない。キューの1/3/9、keyの本対位置の対応、Effectのsetup/cleanup順は別に手計算し、配布Labs.tsx/LocalStateLab.tsx/RaceLab.tsxの処理を読んで照合した。主担当のブラウザ操作結果とは別の根拠である。型変換には既存配布typescriptを利用し、ローカル実行テストを実際の初心者の理解テストとは扱わない。

## RM7〜10

問題文だけ抽出表示した先行答案と、後から取得した参考回答の照合は[演習別記録](react-phase122-independent-missions-b.md)。RM9に残るtimerという題材名は、実操作対象がタイマーなしのEffectログ実験であるため主担当へ表記統一を依頼した。その他の先行答案は成果物と意味上整合した。


## 親担当是正後の再照合

親の是正連絡だけで完了とせず、courseから対象13講義のtext/output/pitfall/practice/practiceAnswer/depthを再取得して、各指摘箇所の新本文を読んだ。

- B01：fetch-jsonのdepthでredirect=別URL転送、fallback=入口HTMLの代替配信を定義してから問題へ進む。解消。
- B02：genericsのoutputは「海 undefined（同じ行の二つの値）」、ts-basicsのdepthは「21 string（同じ行の二つの値）」。実行時の二値と一致。解消。
- B03：雛形は作成後、依存導入/scripts前にpackage.jsonを読む順へ変更。解消。
- B04：表は`npm run check と npm test`と別のコマンドを明記。解消。
- B05：Unit4ではReactの更新処理をUnit8への参照に限定し、setter知識を理解の前提にしない。解消。
- B06：onChangeを外す版の保存後にブラウザを再読込みし空文字へ初期化と明記。HMR保持を暗黙に除外でき、空文字という期待結果と一致。解消。
- B07：reducer/validationのどちらも配布frontendのTS環境で定義して実行すると変更。ブラウザConsoleへの型注釈直貼りを要求しない。期待1/2/0と0/80/81結果は維持。解消。
- B08：setIntervalの約1000msごとの反復登録、返す識別子、clearIntervalの解除をコード前に定義。解消。
- B09：混在キューは手計算後に実物の「5へ置換→+1→9へ置換」ボタンで照合する手順へ変更。解消。
- B10：Effect/StrictModeでは未習useRefを用いず「二回目だけを隠すフラグ」と役割で説明。解消。

親が追加したfetchのバッククォート/`${式}`による埋込み定義も確認した。初出の文字列記法を未知のまま`HTTP ${status}`に重ねない改善になっている。以上は再読とコード出力の照合結果であり、ブラウザや実際の受講者の試験結果ではない。

RM9の操作導線も修正後に再取得して確認した。Effectログという題材への統一と、A成功試行/古いA失敗試行を別々にリセットする明示により、独立レビューで追加検出した二点をクローズ。詳細は演習別記録の末尾を参照。Unit4〜10の内容に対する本担当の残存指摘はない。ブラウザ操作・公開確認・実際の初学者テストはこの判定に含めない。
