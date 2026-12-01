# React Phase 12：検証・監査修正・公開記録

2026-12-01（JST）。公開先：[React・フロントエンド技術](https://salztal.github.io/it-works-somehow/react/)。全講義・分類・前提・演習は[カリキュラム一覧](react-phase12-curriculum.md)、版と根拠は[一次資料台帳](react-phase12-sources.md)。

## A. 静的検証

- `node scripts/verify.mjs`：PASS。Astro/TypeScriptは0 errors / 0 warnings / 0 hints。ビルド、内部リンク・アンカー・重複ID・全検索・配布物・既存全カテゴリ・実Git検査を実行。
- `node scripts/check-react.mjs`：14 Unit・92講義・92問・184選択肢分岐・14演習を検査。本文/コード/期待結果/理由/誤り/練習の描画、前提の先行、Unit末の演習配置、安定ID、検索登録を確認。
- 静的サイトは507ページ、独立Reactサンプルの入口を含めてHTML 508件。検索は533件（既存421＋React112）。リンク・資源参照は全件機械検査。
- `/`と`/it-works-somehow/`の二系統は`node scripts/check-base.mjs`でPASS。配下パスでは558生成ファイルのHTTP応答をバイト単位で照合し、404も確認。

## B. 教材内容の検証と修正

JS構文→非同期→型→道具→Reactの依存順を確認。コードの環境・役割・注目点・出力を共通表示する。各問題は本文の観測と判断だけを問い、全選択肢の理由を表示。演習は各Unitの既習事項だけに限定する。用語導入と出典を読み合わせたが、全コード片を独立アプリとして実行したわけではない。

| Before | After・確認方法 |
|---|---|
| rf-modulesをrf-mで始まるため演習と誤判定し目次に存在しないanswerへリンク | 演習IDはrf-m＋数字に限定。全アンカー検査で確認 |
| Effectのリセット直後にcleanupログが残り得る | 親のkeyで実験全体を作り直す。独立状態へ戻す |
| Contextの説明がCustom Hookのコードだけ | Context提供とuseContextの別の短い例と期待結果を追加 |
| APIの入力エラーがフレームワーク既定本文に依存 | 400をVALIDATION/fieldErrorsの明示契約へ。実HTTPテストで検査 |
| 旧監査の検索比較が新カテゴリ追加そのものを差分と判定 | そのPhase以降の追加カテゴリを除外。Phase12は既存421件全体を別途ハッシュ照合し、比較対象を弱めない |
| 生成済みReact bundleまでAstroが検査し大量ヒント | 独立環境と生成物をサイト型検査から除外。ソースは別のtsc/lint/実Reactテストで検査 |

## C. 実行検証

- `node scripts/check-react-runtime.mjs`：TypeScript・ESLint・Vitest・Vite build PASS。3テストファイル・7テスト。実Reactの置換三回=1、更新関数三回=3、安定ID/添字の入力保持、開発ルートStrict Modeのsetup/cleanup、フォームの作成/更新/削除/再取得/エラー回復、外部値・長さ境界を確認。
- JS短例11本をvmで固定期待値と照合。`node examples/react-bookshop/basics/values.mjs`も参照と非同期順を実行できる。
- 参照・順序・競合・HTTP境界の4概念模型は独立期待値で検査。通信境界は16組合せ。模型はReact内部のスケジューラを再現しない。
- `mvn -B test`：Spring Boot 3.5.16、Java 25.0.2、Maven 3.9.16で実HTTPテスト2本、失敗0。GET/POST 201/PUT 200/DELETE 204/不在404/入力不正400/80文字受理/81文字拒否/欠損を確認。
- `mvn spring-boot:run "-Dspring-boot.run.arguments=--spring.web.resources.static-locations=file:../frontend/dist/"`：127.0.0.1限定で起動。UI HTMLとJS/CSSを取得、同一オリジンのCRUDと構造化400を実通信で確認。
- サンプルは認証なし・メモリ保存の最小例。認証/CSRF、実DB、ページング実装、Nginx構築、冪等キー、楽観的更新の実装は未検証の説明範囲。これらを最小CRUDで実測したとは扱わない。

## D. 画面検証

ローカルの接続ブラウザはlocalhostへ到達できず、Chrome操作もツール側で許可されなかった。ユーザーの追加指示に従い、公開後のGitHub Pages上で独立Chromium 159.0.8154.6を使って確認しPASS。既存ブラウザのプロファイルや学習記録には触れていない。

- PC 1440px、390pxと325pxで目次・講義・障害事例・模型・サンプルページの横方向のはみ出しを確認。スクリーンショットの文字・入力・ボタンも目視確認。
- 新旧混在の合成v1記録で、旧完了/旧回答/旧メモを保持しながらReactの回答/予想/メモ/完了を保存。再読込み後も一致。
- 4つの模型の条件比較とリセット、実Reactの置換/更新関数・keyの入力保持・Effectの依存変更とリセットを確認。
- キーボードの本文スキップ、検索「更新キュー」、既存9カテゴリの表示と10カテゴリの共通ナビゲーションを確認。
- JavaScriptの未処理例外は0件。実スマートフォンではなく幅を模擬した検査。
- 最初のブラウザ検査ではEffect反映前に即時判定して失敗したため、テスト側を表示反映待ちに修正。再実行で全項目PASS。教材ランタイムの変更は不要だった。

再現：`QA_ORIGIN=https://salztal.github.io`、`QA_BASE=/it-works-somehow/`を設定し、`node scripts/check-react-browser.mjs`。Playwrightのブラウザは事前に導入する。結果とスクリーンショットはGit管理外の`.local/phase12/`。

## E. 回帰検証

開始Commitは1e06dde。`scripts/fixtures/react-regression.json`で既存101ソースのSHA-256と既存検索421件のpayloadを全件照合しPASS。v1形式、保存先、既存回答キー、メモ、旧Web Forms完了を保持。合成の新旧混在バックアップを往復検査した。既存9カテゴリの本文・URL・問題順は変更していない。変更は共通のカテゴリ表示・検索・関連リンク・進捗への追加が中心。

既存Security、Network、Git、テスト設計、HTTP、Spring、Mail、Web Forms旧版とPhase11の全検査を実行。実Gitは新規一時リポジトリのみ、44時点を実Gitと照合。サンドボックスの一時フォルダー/補助エディタ/ループバック制限に当たった検査は、作業領域内の一時環境と必要な実行権限で再実行し、保護設定は変更していない。

## 公開記録

実装Commit：[b87a0c84f6642a8da0fc41020e0a50dae2da7c5d](https://github.com/Salztal/it-works-somehow/commit/b87a0c84f6642a8da0fc41020e0a50dae2da7c5d)。mainへ通常Push済み。

[GitHub Actions 46653842442](https://github.com/Salztal/it-works-somehow/actions/runs/46653842442)はcheck/build/deployすべてsuccess。CI上でもReactの型/lint/テスト、Java 17でSpring実HTTPテスト、全回帰・両base pathを確認してからPagesへ公開した。公開先の実ブラウザ検査も上記のとおりPASS。検証記録とブラウザテストの待機修正は後続Commitで保存する。

## 残る範囲

実機スマートフォン、全ブラウザの組合せ、支援技術の実機操作、全92コード片の独立実行は網羅していない。認証付きの完全な業務アプリやDB連携は今後の実行サンプル拡張候補。システム全体のアーキテクチャカテゴリは今回追加していない。
