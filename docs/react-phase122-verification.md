# Phase 12.2 教材監査・是正の検証記録

2026-12-07 JST。開始点はd805d9d。git fetch後にorigin/mainとの相違0を確認。14 Unit・92講義・14演習・125確認問題（既存92＋追加33）・4概念模型・6実React実験・React/Springサンプルを対象とする。

## 読解と是正

全92講義と全125問を担当別に本文・コード・補足・選択肢・解説まで読解した。個別の技術/教育/課題評価はreact-phase122-u1-3.tsv、u4-6.tsv、u7-10.tsv、u11-14.tsvに記録。14演習の初回答案と比較はreact-phase122-m4-6.md、m7-10.md、m11-14.md、独立した別担当答案はreact-phase122-independent-missions-a/b/c.mdを参照。修正後92講義の別担当再読はreact-phase122-independent-u1-3.md、u4-10.md、u11-14.mdへ記録する。

RM1を独立三小問へ分離、RM2を非負整数在庫の有無へ限定、R2.1の値/型/Console表記を分離、短絡評価を現象から導入、nullishを在庫0と未取得で比較、料金計算を数量/単価の引数へ、アローを通常関数→明示return→省略→コールバックの順へ是正した。予想課題は個別の条件・結果・理由へ対応させ、発見可能な折畳み解答を表示する。演習の具体参考コード・観測票も補充した。混在キュー9を要求する演習に対応した実Reactボタンを追加した。

独立レビューではDOM再読込みの説明、未習用語、HMR保持条件、TSをConsoleへ直接貼る指示、RM14の初期証拠と指定症例の不一致、preview proxyの断定等を追加検出して是正した。問題の選択肢/正解/解説は125問全てを開始Commitから抽出したfixtureと比較し不変。URL/ID/保存v1のキー・メモ・回答・完了・最終閲覧位置を変更しない。

## 自動検証

- `node scripts/verify.mjs --skip-real-git`：PASS。Astro型検査0 errors/0 warnings/0 hints、507ページ静的build、全リンク/アンカー、全カテゴリ既存回帰、101既存source hash/421既存検索payload、保存v1。
- `node scripts/check-react-runtime.mjs`：PASS。React型検査、lint、4ファイル11テスト、Vite build。
- `node scripts/check-react-phase122-u4-6.mjs`、`-u7-10.mjs`、`-u11-14.mjs`、`-independent.mjs`：各担当でPASS。掲載コードから固定期待値照合と完全例の意味型検査。詳細な範囲は各スクリプトと監査記録を参照。
- 既存Spring HTTPテスト：PASS。2件、Failures/Errors/Skippedは全て0。既存pom/srcだけを`.local/phase122/spring-verified-host`へコピーし、既存固定Mavenキャッシュでオフライン実行。元targetへの書込制限とsandboxのsocket制限を検出したため、同一許可環境で新規隔離コピーを作成して再実行。保護機能やファイル権限を変更していない。

最初の全体検証ではContext例の補助ファイル解決に失敗。単一ファイルの例へ整理し全体を再実行してPASS。過去Phase12.1の「本文を維持」制約は当時の履歴であり、今回の必要是正を妨げないよう更新した。旧問題・URL・保存互換性の検査は保持している。

## 初回公開の順序

ユーザーは本チャットで公開を承認し、その後「ブラウザ確認は上げてから」と順序を指定した。その指示に従い、実装を先にCommit・Pushした。公開前にはブラウザ検査をPASSとせず、以下の順序で実際の公開URLを検査した。

| Commit | 公開結果 | 公開後の検査 |
|---|---|---|
| [0a667a5](https://github.com/Salztal/it-works-somehow/commit/0a667a53ec13dab6fc1ea5f5bad0277ab8a48240) | [Actions 47822175629](https://github.com/Salztal/it-works-somehow/actions/runs/47822175629)：check/build/deploy成功 | 全92講義/125問/14演習、76解答/16段階解答、390/325px各22経路、保存、4模型、6実React、検索/キーボード、既存9カテゴリをPASS |
| [22d1bf5](https://github.com/Salztal/it-works-somehow/commit/22d1bf520e19acd44f25cdadbe3afb98996338ae) | [Actions 47824064514](https://github.com/Salztal/it-works-somehow/actions/runs/47824064514)：check/build/deploy成功 | 新旧回答の分離を含む全件公開ブラウザ再検査と実React追加ラボ回帰もPASS（詳細下記） |

公開先は[Reactカテゴリ](https://salztal.github.io/it-works-somehow/react/)。Chromium 159.0.8154.6の独立headlessプロファイルを使用し、利用者の通常ブラウザの記録には触れていない。幅は模擬であり実スマートフォンではない。

## 限界

実際の初学者によるユーザーテストは実施していない。独立工程は別のエージェントによる内容/コードの再レビューであり、教育効果の実証ではない。全断片を単独アプリとして実行したとは主張しない。合成ログ、手動Promiseの通信、認証なしメモリCRUDを実DB・認証/CSRF実環境の試験へ含めない。

## 公開後の保存帰属の追加是正

0a667a5の公開後に自由回答の帰属も点検し、旧条件の演習回答/予想を改訂後の課題へそのまま表示する問題を是正した。旧キーの値は削除せず「改訂前」の読み取り専用欄へ表示し、新しい課題の記録は同じv1のrecall内の別キーへ保存する。確認問題125問は意味が全て同じなので従来indexのまま。メモ/完了/lastは維持する。追加修正もユーザー指示どおりPushしてから公開ブラウザで再確認する。型検査240 files、0 errors/0 warnings/0 hints。[別担当の保存帰属レビュー](react-phase122-response-compatibility.md)でも、旧値の削除/転記/上書きはないことをソースとv1往復で独立確認した。

## 最終自動検証の範囲

| 検査 | 結果 |
|---|---|
| `node scripts/verify.mjs --skip-real-git`（最終版） | PASS。新しい`check-react-phase122.mjs`も実行し、全125問題の意味と新旧106自由記録を含むv1往復を照合。実Git fixtureは意図的SKIPでありPASSとはしない。Git本文/模型/既存ソースhashの回帰は実行 |
| `node scripts/check-base.mjs` | PASS。/と/it-works-somehow/の各507ページ、リンク/アンカー/配布ZIP/検索/全カテゴリ回帰、各558生成ファイルのHTTPバイト照合、404/base外拒否 |
| CI 22d1bf5 | PASS。Node22.23.4/Java17でverify、両base、React型/lint/11試験、Spring2実HTTP試験、追加acceptanceを再実行 |
| React掲載コード | 主JS11＋depth6、変形4、DOM2、RM2/3、二ファイルmodule。Unit4〜6固定観測21/主TS6例/意図的拒否、Unit7〜10構文33/完全例型22/不変更新・action・キュー、Unit11〜14 CSRF不正4/正常/403/型とURL・境界をPASS。重複があるため合計して全例実行件数とはしない |
| `node scripts/check-react-runtime.mjs` | PASS。tsc、Hooks lint、4ファイル11試験、Vite build |
| 既存Springテスト | PASS。2試験、失敗/エラー/skip0。既存pom/srcの隔離コピー＋既存Mavenキャッシュ、オフラインで実HTTP |
| `REACT_SPRING_ORIGIN=http://127.0.0.1:18082 node scripts/check-react-spring-http.mjs` | PASS。Spring配信の更新React HTML/assets、GET/POST201/PUT200/DELETE204/削除後404/構造化400。検査後に当該BooksApplicationプロセスを照合して停止 |

最初の両base検査はsandboxの127.0.0.1接続拒否でHTTP段階が失敗し、許可されたループバック環境で両方を再実行した。初回ブラウザは既定キャッシュに実行物がなく起動できず、既に存在する`.local/phase12/playwright-browsers`を指定して実行した。ブラウザの新規取得・隔離実行物の復元・OS保護設定変更はしていない。

## 目視確認

公開スクリーンショットのrf-values/rf-arrowsのPC答え合わせ、および325pxの混在キュー9を実際に画像として確認した。折畳み本文、回答欄、操作ボタンが読め、ボタン/コード以外も含むページ全体の横はみ出しは検査で0。コード内の横スクロールは長い行を保つための意図した表示である。

## 最終公開ブラウザ結果

22d1bf5の公開成功を確認した後、`QA_ORIGIN=https://salztal.github.io QA_BASE=/it-works-somehow/`で次を実行した。使用ブラウザは既存Chromium 159.0.8154.6。新旧分離の修正前に実行した結果を、修正後のPASSへ流用していない。

| コマンド | 実際の確認と結果 |
|---|---|
| `node scripts/check-react-phase122-browser.mjs` | PASS。全92講義で76個別解答/16段階症例解答を開き、125問の正解選択と全選択肢の理由を実表示。14演習の参考回答/完了基準を開く。92予想＋14演習へ新しい文章を入力して保存・再読込み、125問の回答も再取得して一致。代表旧予想/旧演習回答と既存カテゴリの完了/回答/メモ/予想が新入力後も残り、旧値が新欄へ混入しないことを確認 |
| 同上の狭幅 | PASS。390px/325px各22経路（各Unit代表＋RM1/2/10/14＋values/arrows＋samples/runtime）。個別解答・演習回答・旧記録detailsも開いた状態でページ全体の横はみ出しなし。混在ボタンは9。325pxのRM2で新回答と読み取り専用旧回答を別に表示した画像も目視確認 |
| `node scripts/check-react-depth-browser.mjs`（修正後再実行） | PASS。旧予想はlegacy欄、新予想欄は空で復元。旧/追加quiz保存、メモ、段階開示、局所変数/state/親Props、実Effect競合と古い失敗ガード、楽観的拒否/応答喪失/照合、検索、狭幅 |
| `node scripts/check-react-browser.mjs`（初回公開後） | PASS。既存4模型の変更/実行/理由/リセット、実React queue/key/Effect、混在v1、検索、キーボードskip、9カテゴリの代表画面/ナビ。22d1bf5ではこれらの模型/ラボ/ナビ実装を変更せず、変更した自由記録表示は上記全件検査で別確認 |

全ブラウザ実行で未処理JavaScript例外0。結果JSON/ログ/画面画像は`.local/phase122`、旧回帰スクリプトの元JSONは`.local/phase12`/`.local/phase121`に生成した。検査コードはリポジトリへ保存して再実行できるようにした。画像の見た目だけをコード/解説の正しさの証明にはしていない。

## 件数と未解決

[最終報告](react-phase122-audit.md)と[全件台帳](react-phase122-audit.tsv)に243対象を集約。問題なし150、要是正93を修正済、既知未解決0。High16/Medium62/Low15/Critical0。77講義・14演習・混在ラボ1・共通保存帰属1の是正であり、講義数/問題数は増やしていない。未検証の実受講者/実機/実DB/認証等は上記の限界として残し、未解決指摘0と混同しない。
