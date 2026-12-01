# Phase 12.1 教材深化・検証記録

2026-12-01 JST。開始Commit 204f7be。対象は第10カテゴリReact。全92件の[個別監査台帳](react-phase121-audit.tsv)、[監査方針](react-phase121-audit.md)、[一次資料照合](react-phase121-sources.md)を参照。

## 内容の監査と改修

92講義の本文・例・期待結果・理由・失敗・問題解説と、14演習・4概念模型・旧3実React実験・CRUD実装を通読。単一目標に十分な10件は維持し、不足のある82件へ題材ごとに異なる比較・説明・実験を実装した。共通レンダラーは表示のために利用するが、同じ本文テンプレートを全講義へ追加していない。

| 代表 | 改修前 | 改修後と自己点検 |
|---|---|---|
| R1.1 BASIC | 画面とサーバーの短い責務説明 | 注文HTTP/DB/保存の時系列、HTML/JSON比較、表示改変と数量不正。未習Reactのコードを要求しない |
| R8.2 BASIC | 正常Counter一つ | 失敗する局所変数版→setter版→親再描画→キュー。局所変数のログ1/2と画面0を実測し「毎クリック初期化」の誤解も防ぐ |
| R9.1 ADVANCED | document.title例と注意文 | 外部同期/イベント/導出計算を分類、不要Effect版とfilter直接計算を比較。依存・cleanup・Strictへ接続 |
| R11.7 ADVANCED | 概念の状態図のみ | 完全なReactラボと抜粋、仮行単位rollback、明示拒否/結果不明/照合。UI抑止とサーバー冪等性を分離 |
| R14.1 TROUBLESHOOTING | JS404と修正が最初から見える | Documentだけの初期証拠から候補を残し、URL/MIME/本文/distを開く。取得・module・render例外を比較 |
| R14.12 TROUBLESHOOTING | 401/403/500の短い記録 | Cookie/Authority/CSRF/requestIdと到達ログを別要求で照合。同じ403の認可/CSRFを分離しstatusのみの断定を避ける |

代表6件で、入力→観測→理由→別条件の予測がつながるかを自己点検して展開。全82件の対応は台帳の「改修方針と確認対象」と各slugのdepth教材で追跡できる。10件は長文化しない。Unit14全16件で初期症状→手掛かり→追加証拠→判断を折り畳みで分け、解答を読む前の仮説記入を促す。

## 問題と演習

既存92問の問い・選択肢順・正解・解説をindex0のまま保持。33問をindex1へ追加した。出力予測、混在キュー、古い失敗の採用、offset重複、200 HTML、403の拒否層、応答喪失後の設計などを3択で問う。全選択肢に理由を付け、成立条件が違う場合も説明する。問題数そのものを品質基準にはしない。

14演習へそれぞれ具体的な入力/証拠・作成する成果物・完了基準・参考解説を追加。Unit1はHTTP読解、Unit3は非破壊変換、Unit8は複合state実験、Unit11は実CRUDと楽観的更新の区別、Unit14は開示前の仮説と棄却根拠。未習ライブラリを実装の必須条件にしていない。

## コードと操作教材

追加の比較コードは実行可能/組込抜粋/意図した失敗/合成記録/設計例を表示し、ファイル・環境・入力・結果・理由を明示。追加9短例の出力を独立した固定期待値で実行照合し、完全な追加TS/TSX例5件を配布環境の型検査へ通した。全92既存断片を単独アプリとして実行したわけではない。

- LocalStateLab.tsx：局所変数の失敗、親Props、state保持。ログ表示そのものがrenderを起こさない観測方式。
- RaceLab.tsx：本物のEffect/cleanupと手動Promiseで逆順成功/古い失敗の採用を比較。
- OptimisticLab.tsx：sending/success/error/unknown、仮行だけrollback、操作ID照合。HTTP/DBを模擬する境界を明記。
- 旧Queue/Key/Effectの3実験と4概念模型を保持。講義から具体操作・期待観測・模型の限界と共に接続。検索もdepth/workshopを含む。
- Vite preview.proxyの継承に関する既存説明を修正。新しい依存やReact統合プラグインは追加しない。

## 実施した検査

最終の回帰・公開結果は以下へ追記する。初回の失敗も結果として残す。

| コマンド/操作 | 結果・範囲 |
|---|---|
| node scripts/verify.mjs --skip-real-git | PASS：Astro型検査0 errors/0 warnings/0 hints、507ページbuild、リンク/アンカー/配布ZIP/検索/全カテゴリ回帰/教材深化検査。実Gitは下記の別実行でPASS |
| BASE_PATH=/it-works-somehow/ node scripts/verify.mjs --skip-real-git | PASS：配下パスでも同じ全静的検査。101既存ソースhash・421既存検索payloadが一致 |
| node scripts/check-http.mjs（BASE_PATH=/ および /it-works-somehow/） | PASS：各558生成ファイルをHTTPでバイト照合、404とbase逸脱拒否を確認 |
| node scripts/check-react-runtime.mjs | PASS：tsc、Hooks lint、Vitest 4ファイル10テスト、Vite build。旧7件＋局所変数/state、競合、楽観的更新3件 |
| node scripts/check-react-depth.mjs | PASS：全92監査行と12観点、82改修/10維持、旧問題/URL、追加33問、14演習、追加9短例/5型検査、全旧回答/メモ/予想/完了/lastのv1往復 |
| node scripts/check-react-depth-browser.mjs | ローカルPASS：段階開示、旧/追加回答永続化、実React三新実験、390/325pxの代表7画面、検索。未処理JS例外0 |
| node scripts/check-react-browser.mjs | ローカルPASS：旧4模型、旧3実React実験、検索、キーボード、9カテゴリ、混在v1、狭幅。未処理JS例外0 |
| node scripts/check-git-real.mjs | PASS：隔離fixtureで44時点、練習M1〜5。既存作業ツリーは変更しない |
| mvn -o -B -Dmaven.repo.local=… -f .local/phase121/spring-host/pom.xml test | PASS：Spring実HTTP 2テスト、失敗/エラー/skip0。既存pom/srcだけを隔離コピーして実行 |
| node scripts/check-react-spring-http.mjs | PASS：更新React成果物のSpring配信と同一origin GET/POST201/PUT200/DELETE204/不在404/構造化400。DB/認証は含まない |

ブラウザは独立Chromium 159.0.8154.6で、利用者の通常プロファイルには触れない。ルートと/it-works-somehow/の両方で新教材検査をPASS。スクリーンショットの段階証拠PCと楽観的更新325pxを目視確認。実機端末ではなく幅の模擬である。

初回verifyは動的React内のfragmentへ静的リンク検査が到達できず失敗。リンクを検証可能な入口URL＋focusクエリーにし、Reactが実験位置へ移動する形へ修正した。型検査スクリプトの初回は検査hostのcwdが違いvite/client型を解決できず失敗し、配布frontendを検査cwdへ設定して再実行した。

サンドボックス内のローカル通信は拒否されたため、ループバック限定のサーバーとブラウザを許可された実行環境で再実行した。実Gitは一時ディレクトリの書込権限とGit補助エディターの起動制限で初回失敗。作業領域内のfixtureを指定して再実行した。Mavenも初回はloopback制限、次にsandbox生成targetへの権限差で失敗。既存ソースだけを別の検証用コピーにしてオフライン再実行した。OS保護・Defender設定やファイル権限の変更、隔離物の復元はしていない。

## 既存サイトと保存互換性

14 Unit・92講義と14演習のID/URL/順序を固定。保存形式version1、localStorageキー、完了/回答/予想/演習回答/メモ/lastを変更しない。旧92問全てを基準fixtureと完全照合。新しい問いは別indexなので旧解答は違う意味の問いへ再利用されない。過去の完了を自動解除しない。

既存9カテゴリの本文を改修せず、従来の101ソースhashと421検索payloadの回帰検査も維持。共通TestQuestionsとprogressは変更せず、React専用描画を拡張した。base path/リンク/検索/ナビゲーションは全体検査と両base pathで確認する。

## 公開記録

実装Commit：[db79c6e](https://github.com/Salztal/it-works-somehow/commit/db79c6e)。検証記録を含む[57be681](https://github.com/Salztal/it-works-somehow/commit/57be6810ba6e753b18745ad993e75741888eda76)までmainへ通常Push済み。

初回Pushは自動承認レビューで公開操作への明示承認不足として拒否された。その後ユーザーの「公開してください」という承認を受け、迂回せず同じgit push origin mainを再実行して成功。

[GitHub Actions 46664154772](https://github.com/Salztal/it-works-somehow/actions/runs/46664154772)は対象SHA=57be6810ba6e753b18745ad993e75741888eda76でcheck/build/deployの全ジョブがsuccess。CIでもReactの型/lint/10テスト、Java17のSpring実HTTPテスト、全カテゴリ回帰、新教材の検査、両base pathを通過して公開された。

公開先：[React・フロントエンド技術](https://salztal.github.io/it-works-somehow/react/)。QA_ORIGIN=https://salztal.github.io、QA_BASE=/it-works-somehow/で次を実行し、両方PASS。

- node scripts/check-react-depth-browser.mjs：段階証拠と解説の開示、旧問題/追加問題の保存・再読込み、局所変数/state/Props、実Effect競合と古い失敗の無効化、楽観的更新の拒否/応答喪失/照合、390/325pxの代表7画面、深めた本文の検索を確認。
- node scripts/check-react-browser.mjs：旧4模型・旧3実React実験・混在v1保存・検索・キーボード・既存9カテゴリ・狭幅を回帰確認。

独立Chromium 159.0.8154.6、未処理JavaScript例外0。公開後に取得したスクリーンショットも目視確認。利用者の通常ブラウザの保存データは変更していない。この公開結果の記録を後続のdocs Commitへ保存する。

## 未検証と残る課題

初学者による理解度テストは実施していない。教育面は作成者の読み合わせ・予測課題・例の整合性の自己検証であり、自動検査PASSを学習効果の証明としない。実機スマートフォン、全ブラウザ、スクリーンリーダー実機、認証/CSRF/第三者Cookieの実環境行列、実DB、業務冪等キー、ページングAPI、リバースプロキシ構築は未検証。合成障害ログは実Springから採取したログではない。新ラボは本物のReactでも通信の意味は手動Promiseであり、実APIの整合性保証ではない。これらを最小CRUDのテスト成功へ含めない。
