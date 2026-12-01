# 技術学習ノート

Phase 12.1で第10カテゴリ「React・フロントエンド技術」の全92講義を監査し、82講義と14演習を深化しました。14 Unit・92講義（BASIC 45 / ADVANCED 31 / TROUBLESHOOTING 16）を維持し、既存92問の回答を保持したまま33問の判断問題を追加。操作教材は4概念模型＋6実React実験です。[全92講義の監査](docs/react-phase121-audit.md)、[改修・検証・公開記録](docs/react-phase121-verification.md)、[一次資料照合](docs/react-phase121-sources.md)を参照してください。以下の過去Phaseの集計は当時の記録です。

実Reactは[独立サンプル](examples/react-bookshop/README.md)としてビルドし、サイト本体のAstro依存は維持しています。初回は次の追加準備が必要です。

```powershell
cd examples/react-bookshop/frontend
npm ci --ignore-scripts
cd ../../..
pnpm verify
pnpm check:react-runtime
pnpm check:base
```

Springサンプルは`examples/react-bookshop/backend`で`mvn test`、`mvn spring-boot:run`。公開前のCIでも実HTTPテストを行います。ブラウザ検査はfrontendで`npx playwright install chromium`を済ませ、ルートから`node scripts/check-react-browser.mjs`。`QA_ORIGIN`と`QA_BASE`で公開先を指定できます。専用の新規ブラウザコンテキストだけを使い、合成v1記録で保存互換性を確認します。

Azure Network BasicsとJava Studyを統合し、Security・Git・テスト設計・HTTP/Webアプリ・Spring・Mail・VB.NET / ASP.NET Web Formsを追加した日本語の静的学習サイトです。Astro / TypeScript / CSSで構築し、バックエンドや外部検索サービスは使いません。移行元のフォルダーは変更していません。

Networkは24レッスン・77問の確認問題・7ミッション（追加ミッションの判断問題12問、自由記述12題）・5語の記述復習。既存6章を維持し、TCP/IPをUnit A〜Fの18章と8種類の操作教材で深めます。Javaは原稿18本、9つの開始コード、完成版、SQL・設定キットを収録しています。Securityは10ユニット・30レッスン（BASIC18 / ADVANCED9 / LUNATIC3）・独自問題90問と10種類の操作教材。Gitは15レッスン・30問・5ミッション（判断10問）・20の状況別QA・11状況の操作教材を収録。テスト設計は5ユニット・15講義・5ミッション・60問と8種類の操作教材、3種類のテンプレートを収録。HTTP・Webアプリは5 Unit・15講義・5ミッション・60問・8操作教材・13症例・12比較です。Spring Boot・業務アプリ設計は4 Unit・15講義・5ミッション・72問・8操作教材・14比較です。Mail・メールサーバーは5 Unit・15講義・5ミッション・60問、8操作教材・15症例・16比較・34語の用語集です。VB.NET / ASP.NET Web Formsは5 Unit・15講義・60問・5ミッション・5種類の操作教材です。生成ページは319、本文検索の対象は362件です。

VB.NET / ASP.NET Web Forms Phase 10の[調査・設計](docs/webforms-phase10-design.md)、[一次資料との照合](docs/webforms-phase10-sources.md)、[検証結果と未検証範囲](docs/webforms-phase10-verification.md)を参照してください。対象は.NET Framework 4.8 / System.Web。既存コードを読む日本語教材で、動的コントロール生成を含みません。2026-11-26にmainへCommit・Pushし、Actionsの全検査・Pages公開成功後にPC/モバイル表示・5ラボ・検索・学習記録をブラウザ確認済みです。

UI・ナビゲーション Phase 9の[巡回・発見事項](docs/ui-phase9-audit.md)、[実装・検証結果と未検証範囲](docs/ui-phase9-verification.md)を参照してください。既存8カテゴリの教材とURL、学習記録v1、検索・操作モデルを維持し、TOP・共通メニュー・フッター・操作領域を改善しました。今回はローカル実装・検証までで、Commit・Push・Pages公開は未実施です。

Mail・メールサーバー Phase 8の[調査・設計](docs/mail-phase8-design.md)、[一次資料台帳](docs/mail-phase8-sources.md)、[実装・検証結果](docs/mail-phase8-verification.md)を参照してください。RFC 9989/9990を主要基準に、受付・配送・保存・閲覧と、個別認証・Alignmentを区別する合成データの教材です。実メールサーバー・外部SMTP・実DNSは使用しません。既存v1記録と保存先を維持。2026-11-16の追加指示により、Commit・通常Push・Pages公開後にブラウザ確認を行います。

Spring Boot・業務アプリ設計 Phase 7の[調査・設計](docs/spring-phase7-design.md)、[一次資料・適用版](docs/spring-phase7-sources.md)、[実装・検証結果と実機未検証範囲](docs/spring-phase7-verification.md)を参照してください。JPA・Transactionの重点教材を含む概念講座で、Java・DB・実APIは起動しません。既存v1を保持。2026-11-16にユーザーがCommit・通常Push・Pages公開を承認。検証ログ・スクリーンショットはリリース対象から除外し、公開結果は対象CommitのGitHub Actionsで確認します。

HTTP・Webアプリ Phase 6の[調査・設計](docs/web-phase6-design.md)、[一次資料・適用範囲](docs/web-phase6-sources.md)、[実装・検証結果と残る確認](docs/web-phase6-verification.md)を参照してください。既存version 1と保存先を維持。ユーザー承認によりmainへCommit・Push済み。実ブラウザの8操作教材・学習記録のJSON往復・実CSS幅390px/325pxを確認し、Pagesの自動検査・公開も成功しました。

テスト設計 Phase 5の[調査・設計](docs/test-design-phase5-design.md)、[一次資料・適用版](docs/test-design-phase5-sources.md)、[実装・検証結果と未確認事項](docs/test-design-phase5-verification.md)を参照してください。学習記録のversion 1と保存先は維持。Commit・Push・本番公開は行っていません。

Git Phase 4の[調査・設計](docs/git-phase4-design.md)、[一次資料・仕様確認](docs/git-phase4-sources.md)、[実装・検証結果と未確認事項](docs/git-phase4-verification.md)を参照してください。実ブラウザでの操作検収は、追加指示によりGitへ上げた後へ延期しています。Commit・Push・公開は行っていません。

Network Phase 3の[調査・設計](docs/network-phase3-design.md)、[一次資料・仕様更新](docs/network-phase3-sources.md)、[実装・検証結果と制約](docs/network-phase3-verification.md)を参照してください。Commit・Push・公開は別途指示されるまで行いません。

Securityの[調査・設計](docs/security-design.md)、[出典・仕様更新の確認](docs/security-sources.md)、[実装・検証結果と制約](docs/security-verification.md)を参照してください。個人の非商用学習用で、IPAの公式教材ではありません。

## 開発環境

- Node.js **22.23.4**（`.nvmrc`）、pnpm **11.25.0**（package.json）。Astro 7.4.7を固定。
- Node 22.23.4と24.22.1で検証。元教材のJava実行環境はJava 17 / MySQL 8.0.20 / Tomcat 9。
- GitHub: [Salztal/it-works-somehow](https://github.com/Salztal/it-works-somehow) / ブランチ `main`。
- 公開先: [技術学習ノート](https://salztal.github.io/it-works-somehow/)（初回デプロイの状態はGitHub Actionsで確認）。

```powershell
cd E:\work\Study\technical-notes
corepack pnpm install --frozen-lockfile
corepack pnpm dev
```

pnpmがPATHにある環境では`corepack`を省略できます。CorepackのないNode配布では、`npm install --global pnpm@11.25.0`で用意してください。通常の開発URLは起動時の表示を参照します（既定 `http://127.0.0.1:4321/`）。

この端末では依存のインストールは済んでいます。パッケージマネージャーを介さず起動する場合:

```powershell
node scripts/prepare.mjs
node scripts/astro.mjs dev --host 127.0.0.1
```

## ビルド・検証・プレビュー

```powershell
pnpm verify
pnpm check:base
pnpm check:ui
pnpm build
pnpm preview
```

- `verify`: 元Javaの配布生成・検査、型検査、静的ビルド、全参照・アンカー・秘密情報パターン・ZIP・移行内容、Security全教材と問題・判定・v1バックアップ・Web Crypto、Network追加教材・全採点分岐・TCP6事例・CIDR境界・VLAN/DHCP/ルート/PAT/DNS/障害判定、Git40問全160分岐・v1互換性・DAGモデル・実Git44時点の照合、テスト設計60問全240分岐・独立期待値・16ルール・20状態イベント・網羅計算・組み合わせ・依存経路・Todo改修の照合。実Git照合は新規の一時リポジトリだけで行い、合成作者情報を子プロセスに渡します。
- `check:base`: `/` と `/it-works-somehow/` の両方でビルド・参照・ZIP・Security・Network・Git・テスト設計・HTTP配信を検査。最後は配下パス用のdistになるので、通常プレビュー前に`pnpm build`で戻します。
- `build`: `dist/`へ公開物を生成。Java ZIPは毎回安全な原本から再生成します。
- `check:ui`: ビルド済み285ページの共通メニュー・フッター・TOP構造を検査。任意のローカル監査原本があれば教材・模型・索引の不変性も照合します。ブラウザ実操作は別に記録します。
- `preview`: 生成済みdistを127.0.0.1:4321で配信。Ctrl+Cで停止。ポートは環境変数`PORT`で変更できます。
- `check:types`、`check`、`check:content`、`check:security`、`check:network`、`check:git`、`check:git-real`、`check:test-design`、`check:web`、`check:spring`、`check:mail`を個別にも実行できます。`node scripts/check-http.mjs`は生成ファイルのHTTP取得とバイト一致を検査します。ブラウザ実操作とは別の検査です。

リポジトリ配下パスを手元で確認する例（実リポジトリ名の設定ではありません）:

```powershell
$env:BASE_PATH='/phase1-path-check/'
pnpm build
pnpm check
pnpm check:content
pnpm preview
# http://127.0.0.1:4321/phase1-path-check/
```

通常設定に戻すときはサーバーを止めて`Remove-Item Env:BASE_PATH`、`pnpm build`を実行します。

## 構造と編集対象

```text
src/content/java/          講義Markdown（編集対象）
src/content/java-pages.json 章名・順序・所属・説明
src/content/network/       原本どおりの構造化教材・図・問題・解答
src/content/security/      30レッスンの独自原稿・図解データ・問題・全選択肢理由・出典
src/content/git/           15講義・5ミッション・20 QA・一次資料（独自原稿）
src/content/mail/          Mail15講義・5ミッション・60問・症例・比較・一次資料
src/lib/mail-*.ts         外部通信のないメール配送・認証・TLS等の模型
src/pages/mail/           8操作教材・診断センター・比較・用語・出典
scripts/check-mail.mjs    独立固定期待値・330遷移・v1互換性の検証
src/content/spring/        Spring15講義・5ミッション・72問・比較・一次資料
src/lib/spring-*.ts        ブラウザ内の限定モデル・表示処理
src/pages/spring/          操作教材8種・比較・資料台帳
scripts/check-spring.mjs   独立期待値38時点・96条件・v1互換性の検証
src/content/web/           HTTP・Webアプリ15講義・5ミッション・症例・比較・一次資料
src/lib/web-model.ts      外部通信なしのHTTP操作教材モデル
src/pages/web/            操作教材8種・症例診断・比較
src/content/test-design/   15講義・5ミッション・60問・一次資料・配布テンプレート原本
src/lib/test-design-*.ts   仕様オラクル・正常/不具合入り対象・設計モデル・表示処理
src/pages/test-design/    8種類の操作教材とテンプレート配布
src/lib/git-model.ts        Git操作の限定モデル（実リポジトリへの接続なし）
src/pages/git/              状況別QA・比較・操作教材
public/samples/git/        新規一時環境だけに作るローカル練習補助
src/lib/catalog.ts         URL・分野・目次の定義
src/lib/client.ts          検索・記録・問題判定の小さな共通処理
src/lib/progress.ts        v1記録形式の検証・問題判定（純粋関数）
src/lib/security-*.ts      操作教材の表示制御・判定モデル・Web Crypto処理
src/layouts/              共通レイアウト
src/components/           教材本文・一覧
src/styles/site.css       共通CSS
src/generated/            原稿の派生物（編集・Git管理しない）
upstream/network/         移行元の参照スナップショットとMITライセンス
upstream/java/            公開許可リストでコピーした完成コード・生成検査処理
public/downloads/java/    自動生成する学習用ZIP（Git管理しない）
public/samples/security/  自動生成する合成TLS外形PCAP（実通信・有効な暗号文ではない）
scripts/                  統合生成と検証
docs/                     調査・移行・UI検収・検証記録
migration-manifest.json   ファイルごとの由来・元ハッシュ
```

元Javaの`package.mjs`、`check.mjs`は`upstream/java/`内で実行します。元作業フォルダーはビルド時に参照しません。生成される旧docs・releaseはGit対象外で、distへも入りません。`scripts/import-assets.mjs`は初回移行用です。再実行すると原稿を上書きするため、通常更新で実行しないでください。

## 教材を追加・変更する

Javaの新しいページは`src/content/java/<slug>.md`へ追加し、`java-pages.json`へ`[slug, 目次名, 章番号, 所属, 説明]`を追加します。所属は`lessons`か`exercises`です。ページ内の相対Markdownリンクと`assets/downloads/...`はprepareがbase付きURLへ変換します。未知の原稿リンクではビルドを停止します。

既存の`{{code:Todo/.../File.java|methodName}}`記法は、安全な公開ソースのメソッドを取り込みます。コード変更時は`upstream/java/`の完成コード・講義・配布物を一緒に確認してください。配布の対象や章別ZIPを増やす場合は既存`upstream/java/scripts/package.mjs`を拡張します。

`migration-manifest.json`はPhase 1の原本照合用です。既存の移行ファイルを意図的に変更すると`check:content`が停止します。原ハッシュは失わず変更の理由と新ハッシュを変更記録へ残し、検証基準も同じ変更として更新してください。新規教材を追加するだけなら既存原本のハッシュ更新は不要です。

Networkの既存原稿は`src/content/network/course.json`に維持します。移行した23問・3ミッションは原本照合を行うため、既存内容の変更は教材レビューと検証基準の更新を伴います。新規の編集対象は`foundations.json`（07〜24章）、`missions.json`（M4〜M7）、`sources.json`（資料台帳）、`src/lib/network-model.ts`（操作判定）、`network-client.ts`（表示制御）、`NetworkFoundation.astro`と`NetworkLab.astro`です。問題の正解indexは選択肢の元の順番を基準にし、IDと問題順は進捗キーとして維持してください。共通のv1保存形式は変更していません。

Gitの編集対象は`src/content/git/unit1.ts`〜`unit5.ts`、`missions.ts`、`rescue.ts`、`sources.ts`です。IDと問題順を維持し、資料の確認日・関連キーを更新します。追加後は`check:git`と`check:git-real`を実行してください。操作教材のモデルは明記した限定範囲で実Gitと照合します。

詳しくは[移行・拡張設計](docs/02-migration.md)を参照してください。

## 公開前の確認

1. `pnpm verify`、`pnpm check:base`を実行する。
2. PCとスマホで代表教材、検索、選択問題、進捗、Javaダウンロードを確認する。
3. distとZIPの検査が通ることを確認する。実接続設定、講師メモ、JAR/class、検証データは持ち込まない。
4. Java Studyの公開ライセンスを所有者が確認する（元教材はライセンス未指定）。NetworkのMIT表記を維持する。
5. 公開先とブランチを確認し、コミットのAuthor・CommitterがGitHubのnoreplyを使用していることを確認する。

## GitHub Pagesへ公開する

このフォルダーだけを新リポジトリのルートとして使います。元2フォルダーを一緒にpushしないでください。

```powershell
git add .
git commit -m "Initial commit: integrate Network and Java study materials"
# origin: https://github.com/Salztal/it-works-somehow.git
git push -u origin main
```

GitHubのSettings → Pages → Sourceを**GitHub Actions**にします。`.github/workflows/pages.yml`はPRで検査し、mainへのpushまたは手動実行で検査後にPagesへデプロイします。実際のoriginとbase pathは`configure-pages`の出力から取得するため、リポジトリ名のハードコードはありません。カスタムドメインにも対応する設定です。初回登録時の検査と個人情報保護の方針は[公開準備記録](docs/05-publication.md)を参照してください。

公式仕様: [AstroのPagesデプロイ](https://docs.astro.build/en/guides/deploy/github/)、[GitHub configure-pages](https://github.com/actions/configure-pages)。

## 検証資料と制約

- [資産調査・設計判断](docs/01-asset-audit.md)
- [移行内容・将来拡張](docs/02-migration.md)
- [UI検収と画面キャプチャ](docs/03-ui-review.md)
- [実施した検証と未検証事項](docs/04-validation.md)

進捗はブラウザとbase pathごとに保存します。旧URLのlocalStorageは自動取得できません。JSONの書出し・読込みを用意しています。実MySQLのCRUD・Tomcat上でのHTTP/JSP動作、実機Safari、実GitHub Pages上の公開は今回の再検証に含みません。今回のNetwork操作教材は教育用の限定モデルです。新規PCAPは追加せず、通信例は合成テキストとして区別しています。

Mail検査は `pnpm check:mail`。`verify`と`check:base`にも含まれます。Commitを一切作らずにローカル検査を行う場合は `node scripts/verify.mjs --skip-real-git` を使うと、既存の実Git一時リポジトリ試験だけを省略します（Git教材・モデル回帰は実行）。通常の `verify` は従来どおり専用一時リポジトリで実Gitも照合します。

Web Forms検査は `pnpm check:webforms`。`verify`・`check:base`・Pages workflowにも接続しています。独立期待値58条件・258状態値・60問240分岐、検索と学習記録v1を照合します。`public/samples/webforms/`には独立したVB.NET Web Siteサンプルと限定OnLoad検証コードを収録しています。
# Phase 11：Web Forms教材の再建

第9カテゴリは、Visual Studioの入口から読む9 Unit・54講義・83問・5ミッションへ再設計しました。旧WF01〜WF15と旧ミッションのURL・v1記録は保持し、新講義の完了へ自動展開しません。5ラボの模型58条件・258状態値は維持しています。

- [再建設計](docs/webforms-phase11-design.md)
- [全講義一覧・監査15件の対応・検証結果と制約](docs/webforms-phase11-verification.md)
- [専門用語の導入台帳](docs/webforms-phase11-terms.md)

新しい検査は `pnpm check:webforms-rebuild`。既存 `verify` と `check:base` にも含まれます。Windowsでの検証用EXEがDefenderに検知されたため、生成・実行を中止してバイナリを削除しました。実.NET Framework 4.8/IISの統合検証は未実施です。詳しくは検証記録を参照してください。
