# Phase 12.2 — React教材全面品質監査・是正報告

2026-12-07 JST。対象リポジトリはSalztal/it-works-somehow。監査開始Commitはd805d9d、git fetch後のorigin/mainと一致し、開始時の作業ツリーは変更なし。[公開教材](https://salztal.github.io/it-works-somehow/react/)の講義数・ID・URL・順序を維持した。

## 対象・判定件数

| 対象 | 全件 | 要是正→修正済 | 内容上問題なし |
|---|---:|---:|---:|
| 講義（本文・コード・補足・予想課題） | 92 | 77 | 15 |
| Unit末演習 | 14 | 14 | 0 |
| 確認問題（既存92＋Phase12.1追加33） | 125 | 0 | 125 |
| 概念模型 | 4 | 0 | 4 |
| 実React実験 | 6 | 1 | 5 |
| React/Spring CRUDサンプル | 1 | 0 | 1 |
| 自由回答の版を区別する共通表示・保存 | 1 | 1 | 0 |
| 合計 | **243** | **93** | **150** |

未解決の指摘は0。これは対象単位の件数で、指摘文章の数や追加した文字数ではない。講義15件の「問題なし」は既存本文・主例がその目標に十分という判断で、練習条件や既存答えへの導線の整備を禁止する意味ではない。実際の初学者が理解したことを示す件数でもない。

主台帳は[react-phase122-audit.tsv](react-phase122-audit.tsv)。243対象の技術・教育・演習の三評価を別列に記録する。元の個別読解台帳は[u1-3](react-phase122-u1-3.tsv)、[u4-6](react-phase122-u4-6.tsv)、[u7-10](react-phase122-u7-10.tsv)、[u11-14](react-phase122-u11-14.tsv)、[演習・操作教材・保存](react-phase122-supplement.tsv)。集約時に担当交換レビューの追加指摘を反映したため、一次台帳の「維持」と最終集約の判定が異なる箇所（rf-queue、rf-cors）がある。集約は既に手動読解した記録の整形であり、一覧生成を全件読解の代替にはしていない。

| 重要度 | 修正対象数 |
|---|---:|
| Critical | 0 |
| High | 16 |
| Medium | 62 |
| Low | 15 |

| 問題区分 | 対象数（複数区分の重複あり） |
|---|---:|
| 前提不足 | 50 |
| 解答不足 | 54 |
| 技術的誤り | 6 |
| 仕様不整合 | 19 |
| 説明順序 | 13 |
| 例題品質 | 6 |
| 出力表記 | 2 |
| 実行手順 | 3 |
| UI | 3 |
| 参照先 | 1 |
| 保存互換性・回答帰属 | 1 |

## 調査方法と共通原因

学習順に本文、最小コード、出力、理由、補足、練習、全設問と全選択肢理由を個別に読んだ。技術的に動くこと、既習知識から読めること、問題として条件と回答が揃うことを分離した。短い抽象例自体や表現の好みを重大不具合にしていない。

共通原因は、①短縮構文やAPI名を説明前に重ねる、②本文の出力と条件変更後の答えが対応しない、③実装にない操作を課題で要求する、④設問と参考回答が暗黙に別仕様になる、⑤合成記録と実測対象の境界が弱い、の五つ。全講義へ同じ説明文を追加せず、既習表記との比較、コード差替え、語の平易化、課題の分離、不要な業務条件の削除で修正した。全講義の予想欄には76個別解答または16段階症例解答を対応させた。

## 指摘CASEの修正前後

| 対象 | 修正前 | 修正後と確認 |
|---|---|---|
| RM1 /react/unit-1/rf-m01/ | 注文/HTML・JSON/別日の404が同じ時系列に見える | A注文、B応答比較、C独立読込不良へ分離。観測票一枚の三欄と三回答を対応 |
| R2.1 rf-values | count5の予想に答えなし。入力検証が変数学習へ混在 | 数値加算/文字列連結に集中。6とstring21、Console表示と説明用引用符を区別。型変換問題の補足は別枠 |
| R2.2 rf-comparison | 未定義truthyで&&を説明 | false&&ログ、true||ログで右辺が動かない現象を示し、理由の後で短絡評価と命名。真偽値以外の規則はR2.5 |
| R2.5 rf-nullish | count0と10の演算差だけ | 在庫0を未取得扱いする誤実装→??で保持→結果/理由。仮の表示値を販売根拠にしない |
| RM2 /react/unit-2/rf-m02/ | 数量と負在庫を出すのに正負だけで購入判定 | 取得済み非負整数0/1/2の在庫有無へ限定。数量購入可否は問わない。未取得表示は別小問 |
| R3.1 rf-functions | 内部に単価500を固定 | calculateTotal(quantity,unitPrice)。1000/900/変形1500を実行。totalのスコープと戻り値を分離 |
| R3.2 rf-arrows | 最初から引数括弧/returnを省きcallbackも混在 | function→同処理の明示return付きアロー→式本体→一引数括弧省略→callback。this差も限定して補足 |

## Unit別の結果

| Unit | 講義数 / 修正 / 維持 | 主な是正と具体ID |
|---|---|---|
| 1 | 5 / 5 / 0 | rf-web-rolesの記録前用語、rf-domの自動script再実行、rf-http-devtoolsの実ページと合成404、rf-renderingの未習語を是正 |
| 2 | 5 / 5 / 0 | rf-valuesの予想6/21、rf-comparisonの短絡導入、rf-nullishの在庫目的、branch/loopの条件別解答 |
| 3 | 7 / 7 / 0 | functions/arrows/destructureの既習比較、collectionsの条件演算子、referencesの配列展開、modulesの二ファイルと1200 |
| 4 | 4 / 4 / 0 | event-loopでresolve/thenと待ち行列を先に定義、promiseでthen→await、fetch-jsonでHTTP/解析/data URLを分離 |
| 5 | 6 / 6 / 0 | ts-basics→object-types→union→unknown→generics→api-typesの表記を局所定義。構造だけの本文版と正安全整数の配布版を区別 |
| 6 | 5 / 5 / 0 | node-npmの作成後確認、package-lockの実コマンド、vite-hmrの可逆編集、tsconfigの意図した型不正、build-envの固定条件 |
| 7 | 6 / 4 / 2 | react-rootのJSX先出し、jsxの型/実行エラー差、propsの型付き分割引数、list-keyの任意後続実験。component/conditional主例維持 |
| 8 | 7 / 5 / 2 | use-stateのHook/closure、snapshotハンドラ、queue混在ボタンとの同期、immutable更新。handlers/identity主例維持 |
| 9 | 7 / 7 / 0 | dependenciesの反復/解除、strictの未習ref語、reducerのTS実行先、contextの単一完全例、server-state/custom-hookの導入説明 |
| 10 | 5 / 5 / 0 | formsの存在しないresetとHMR条件、validationのTS実行先、search-listの未検索状態、routing/a11yの用語と具体操作 |
| 11 | 7 / 7 / 0 | DTO/RequestInit、CRUDの個別出力、get-status参照先、paginationのエンコード、optimisticのRejected/instanceofを定義 |
| 12 | 5 / 5 / 0 | corsのCookie/資格情報/CSRF、authenticationのAuthority、csrfのunknown応答検証/POST ok、SecurityChainの定義 |
| 13 | 7 / 7 / 0 | unit-testの実在domain import、テストAPI名、component-testのrender、production/fallbackの具体判定 |
| 14 | 16 / 5 / 11 | ブレークポイント/Profiler操作、同症状別原因、ログと一クリック/同イベント三更新の違い。十分な11症例は維持 |

Unit14は16症例すべてで初期症状、複数候補、追加証拠、候補棄却、修正、副作用/回帰を再読。rf-trouble-api-statusはA/B/C/Dの別要求とrequestIdを対応させ、statusだけで認証/認可/CSRF/DB原因を決めない。簡単な症例まで長い報告書にしていない。

## 全14演習の個別確認

| 演習ID | 修正・答え合わせ | 独立解答の結果 |
|---|---|---|
| rf-m01 | A担当時系列/B形式表/C証拠を別々に提示 | 分離後の三成果物と一致 |
| rf-m02 | 0なし/1・2あり、||/??の完全JSと五出力 | 元の数量条件を補わず解ける |
| rf-m03 | id9不在、nested形を指定。変換関数と全出力 | 元データ不変/川/[]/undefinedに一致 |
| rf-m04 | ABPQT、getJsonと呼出catch、三失敗段階 | 素材/正常/HTML/500/取得拒否の局所実行も一致 |
| rf-m05 | 四入力と完全parseBook、隠れた文字数条件なし | 拒否3/受理1、型検査と実行を照合 |
| rf-m06 | 開始場所、ci/check/dev/Ctrl+C/test/build、VITE_ | scriptsと停止/再生成条件が一致 |
| rf-m07 | 完全TSX、二件/空配列の表示、安定key | HTML風文字列が通常文字として表示 |
| rf-m08 | 三実験を独立リセット、混在9の実操作 | 局所ログ/画面、1/3/9、本/位置を別確認 |
| rf-m09 | 競合成功/失敗は別試行、Effectログ/導出を独立 | 複数試行のリセット不足を検出後に修正再確認 |
| rf-m10 | 検索語trim後1〜80、五状態、擬似TSX/受入票 | 保存用ルールを補完せず三入力を判定可能 |
| rf-m11 | 確定IDのCRUD記入例、dev/同梱経路、preview訂正 | status/body/経路とサンプルの限界が一致 |
| rf-m12 | 独立四事例とログ、Cookie未送信理由は未確定 | A事前許可/B認証/C CSRF/D認可へ対応 |
| rf-m13 | rewrite可能条件と不可時代案、検査/旧新表 | 複数設計の許容と未検証項目が明確 |
| rf-m14 | R14.1/R14.12に固定、初期HTTPも症例へ統一 | 材料不一致を独立検査で検出し、修正後照合 |

詳細な問題先行答案は[independent-missions-a](react-phase122-independent-missions-a.md)、[b](react-phase122-independent-missions-b.md)、[c](react-phase122-independent-missions-c.md)。初回執筆担当も別の検査パスで答案を作成したが、既存参考回答を先に読んだ可能性を明記し、完全盲検とはしていない。担当交換工程では先に問題部分だけを抽出し、自作答案を保存してから参考を取得・照合した。

## 構文・例・予想課題と確認問題

構文比較はarrows、destructure、promise、ts-basics/object-types/union/generics、JSX/Propsで是正。!否定、テンプレート文字列、条件演算子、optional chaining、計算プロパティ名、DOM型/テストAPIなどの初出も検査した。後続知識を説明のための既知語として扱わず、その場で最低限の役割を示すか、任意の後続復習と明示した。

最小の数値配列例は戻り値の違いを読む目的が成立するため維持し、書籍の非破壊変換へ接続した。料金計算と在庫表示には必要な入力と目的を与えた。変数の講義へ業務バリデーション実装を押し込まず、意味のある簡単な題材に留めた。

確認問題125問は全選択肢を個別に判断し、正解indexと理由を照合した。開始Commitの全設問オブジェクトを[scripts/fixtures/react-phase122-baseline.json](../scripts/fixtures/react-phase122-baseline.json)へ抽出し、旧92問だけでなく追加33問も含めて意味・選択肢順・正解・解説が完全一致する。問題の水増しや、既存回答を別問題へ流用する変更はない。

## 独立再レビュー

制作担当と異なる担当が、Unit1〜3の17講義/19問、Unit4〜10の40講義/50問、Unit11〜14の35講義/56問を再読した。個別記録は[independent-u1-3](react-phase122-independent-u1-3.md)、[u4-10](react-phase122-independent-u4-10.md)、[u11-14](react-phase122-independent-u11-14.md)。21講義で追加の不足を検出し、各該当箇所を修正後に同じ担当が再確認。全14演習の担当交換答案照合も完了した。

例：DOM再読込みの断定、HMRで入力が残り得る実験、TypeScriptをConsoleへ貼る指示、未習のRejected、RM14材料と指定症例の矛盾を追加検出した。文章を読めたことを理解できた証拠にはせず、固定値の独立計算/掲載コード実行と組み合わせた。独立エージェントも実際の初心者ではなく、実受講者による教育効果の実証は未実施。

## 保存と既存カテゴリ

ID/URL/14 Unit/92講義/14演習/全問題index、保存version1、localStorageキー、完了、メモ、最終閲覧位置、既存9カテゴリを保持した。改題した予想/自由回答の旧値は旧recallキーのまま改訂前欄へ表示し、新課題には別recallキーを使用する。古い回答を新条件の正答として扱わず、値の削除や自動移行、完了の自動解除はしない。JSONの既存形式を変えず旧新値をexport/importできる。[保存帰属の別担当レビュー](react-phase122-response-compatibility.md)と公開後の実入力/復元で確認した。

既存101ソースhashと421検索payload、9カテゴリの静的検査と公開ブラウザの代表画面/ナビゲーションは一致。検索は改修本文・個別解答・演習も含む。/と/it-works-somehow/でリンク/アンカー/資源/ZIP/HTTPを検査した。

## 検証・公開・限界

自動検証、公開後ブラウザ、失敗した初回検査と是正、公開Commit/Actionsは[検証記録](react-phase122-verification.md)。一次資料と掲載コード・配布実装の対応は[資料照合](react-phase122-sources.md)。

公開はユーザーの明示承認後に行い、追加指示の「先に上げてからブラウザ確認」に従った。実装0a667a5、自由回答の版分離と検査22d1bf5を順にmainへPushし、各Actionsのcheck/build/deploy成功後に公開URLを検査した。最終の全92講義/125問/14演習、新旧保存、実React、狭幅の公開検査もPASS。詳細な実行範囲と未実施項目は検証記録へ保存した。

残る検証限界は、実受講者の理解度、実機スマートフォン、全ブラウザ、スクリーンリーダー実機、実DB、認証/CSRF/第三者Cookieの実環境行列、業務冪等API、実リバースプロキシ基盤。合成障害の答え合わせ、手動Promise、認証なしメモリCRUDの成功を、それらの検証済みとは扱わない。未修正の既知指摘0と、これら未検証範囲は別である。
