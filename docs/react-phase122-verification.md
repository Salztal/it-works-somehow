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

## 公開とブラウザ検証

ユーザーは本チャットで公開を承認し、その後「ブラウザ確認は上げてから」と順序を指定した。その指示に従い、実装を先にCommit・Pushする。公開後のブラウザ確認、狭幅、全問題と解答の実表示、両base pathの最終再検査、Actions結果と公開SHA、件数集計は後続の検証記録Commitで追記する。この時点ではそれらをPASSとしない。

## 限界

実際の初学者によるユーザーテストは実施していない。独立工程は別のエージェントによる内容/コードの再レビューであり、教育効果の実証ではない。全断片を単独アプリとして実行したとは主張しない。合成ログ、手動Promiseの通信、認証なしメモリCRUDを実DB・認証/CSRF実環境の試験へ含めない。
