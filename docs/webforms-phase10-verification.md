# Phase 10：実装・検証結果と制約

日付：2026-11-26。ユーザーの追加指示により、Commit・Push後にGitHub Pagesの公開とブラウザ動作を確認する。

## 実装範囲

- 第9カテゴリ：VB.NET / ASP.NET Web Forms（URL：`/webforms/`）。
- WF01〜WF15、5 Unit、各4問で60問。全選択肢に理由とMicrosoft公式の根拠リンク。
- Unitごとに実践ミッション1件、合計5件。合成証拠・調査票・参考方針・回帰確認条件を備える。
- 操作教材5種。条件変更・段階表示・全段階比較・リセット・根拠と簡略化表示。
- 既存カタログ、共通ナビ、TOP、検索、目次、完了表示、回答、メモ、自由記述、学習再開へ統合。version 1の形式と保存先は維持。
- VB.NETの独立したWeb Siteサンプル10ファイル。ASPX・CodeFile・Master・BasePage・検証・表示・Session/Redirectと限定OnLoad検証コード。
- 動的なサーバーコントロール生成は実装・教材化していない。

## 主な追加・変更ファイル

| ファイル | 役割 |
| --- | --- |
| `src/content/webforms/unit1.ts`〜`unit5.ts` | 15講義と60問 |
| `src/content/webforms/missions.ts`、`sources.ts`、`labs.ts` | 5ミッション、一次資料台帳、操作条件 |
| `src/lib/webforms-model.ts`、`webforms-client.ts` | 純粋な追跡モデルと表示・操作 |
| `src/components/WebFormsContent.astro`、`WebFormsOverview.astro`、`WebFormsLab.astro` | 講義・目次・操作教材の共有UI |
| `src/pages/webforms/`、`src/styles/webforms.css` | 5ラボと出典ページ、レスポンシブ表示 |
| `src/lib/catalog.ts`、`navigation.ts`、`client.ts` | 第9分野と進捗集計の接続 |
| `src/pages/[...slug].astro`、`search.json.ts`、`progress.astro`、`layouts/Shell.astro` | 静的ルート・検索本文・記録・章目次 |
| `scripts/check-webforms.mjs`、`fixtures/webforms-expectations.json` | 独立期待値・教材・検索・v1の検査 |
| `scripts/prepare-webforms.mjs`、既存verify/check/base、Pages workflow | 既存生成・検査・公開パイプラインへの接続 |
| `public/samples/webforms/` | 既存コードから独立した架空VBサンプル |

## 自動検証

- Astro check：errors 0 / warnings 0 / hints 0。独立したLintコマンドは既存リポジトリにない。
- 静的ビルド：319ページ（作業前285）。検索362件（作業前336）。固定値を実装の生成条件には使用しない。
- 全60問・240選択肢を独立正解表で確認。
- 模型58条件のイベント順序を固定期待値JSONと照合し、258個の状態値を確認。Master2条件、BasePage32条件、状態12条件、遷移8条件、Page4条件。
- 模型は引数の不正値を拒否し、スナップショットの独立性と決定性を検査。
- 既存8分野の原稿・操作モデル90ファイルの作業前ハッシュは一致。既存検索本文・URLは一致。
- 既存v1と新分野を含む混合記録のJSON往復、回答、調査票、最後の教材を確認。
- 内部リンク、アンカー、CSS/JS参照、11配布ZIPのハッシュと内容、秘密情報パターン検査は既存の検査で確認。
- Node 22.23.4でverifyとcheck:baseが成功。rootと`/it-works-somehow/`の両baseでビルド・リンク・アンカー・全回帰・HTTP取得と生成バイト一致を確認。
- 既存Security / Network / Git / テスト設計 / HTTP / Spring / Mailの回帰検査も対象。
- 実Git照合は既存の44スナップショットと5つの隔離練習リポジトリでPASS。元のリポジトリでreset/rebase等は実施しない。
- 資料台帳25件の外部URLがHTTP 200で応答。旧版@ Page資料のパスを修正し、本文内の参照先も同じ台帳から生成する。

サンドボックス内で一時.gitへの書込みと127.0.0.1への接続が拒否された初回は、環境制限による中断として記録。既存コードを変更して回避せず、権限を切り替えて必要な検証を行う。生ログと画像は`.local/webforms-phase10/`に保存し、公開対象へ含めない。

## 実.NET Framework上の限定検証

Windowsのインストール済みFrameworkはRelease=533509（4.8.1）。CLR表示は4.0.30319.42000、System.WebのAssemblyVersionは4.0.0.0であり、これらを4.8製品版の番号と誤認しない。

`vbc.exe`でRuntimeProbe.vbをコンパイルして実行し、次の4件がPASS：

```text
normal: Derived.before > Base.before > Page_Load > Base.after > Derived.after
omit-derived: Derived.before > Derived.after
omit-base: Derived.before > Base.before > Base.after > Derived.after
duplicate: Derived.before > Base.before > Page_Load > Page_Load > Base.after > Derived.after
```

実際のSystem.Web.UI.Page継承、Handles Me.Load、AddHandlerとOnLoad呼出しを使用している。ただしコンソールからOnLoadを呼ぶ限定検証で、HTTPライフサイクルを実行した結果ではない。

配布サンプルのVB4ファイルも、宣言フィールドとMasterの型付けを表すローカルのスタブとともにOption Strict Onでライブラリコンパイル成功。スタブは検査用で配布しない。この確認はVBの型・構文の検査であり、ASPXパーサーやIISの実行確認の代わりではない。

## 技術上の未検証事項

- .NET Framework **4.8そのもの**を使うIIS/IIS Express上でのASPX解析、Master全順序、HTTP POST・ViewState・DataBindの統合実測は未実施。
- Masterの表はMicrosoft公式仕様と固定された宣言配置から導出した期待例。実測済みの表記はしていない。
- 公開参照実装と4.8導入DLLの完全一致、独自PageStatePersister、入れ子Master、非同期/キャッシュ/クロスページ要求は確認範囲外。
- 実DB、実際の認証/認可、Sessionの実失効・再起動、MAC/暗号化やイベント検証そのものの実行は模型の範囲外。
- 実機Safari・iOS/Androidの実機検証は含まない。

## 公開後の確認

実装Commit：[396a5ac04cbb741fc2f6bad36d52d0feedf93770](https://github.com/Salztal/it-works-somehow/commit/396a5ac04cbb741fc2f6bad36d52d0feedf93770)をmainへ通常Push済み。

[Actions #11](https://github.com/Salztal/it-works-somehow/actions/runs/45828108418)のcheck・build・deployは全てSuccess（計1分21秒）。公開先は[VB.NET / ASP.NET Web Forms](https://salztal.github.io/it-works-somehow/webforms/)。既存workflow由来のNode.js 20 action互換警告とupload-pages-artifactのinclude-hidden-files入力警告があるが、全ジョブと公開は成功。今回これらの既存設定の更新は行わない。

Push後、ChatGPT内のChromiumブラウザで次を確認した：

- まずローカルのPush済み成果物で5ラボを実操作。Pageの次段階・最後まで・初回/POST切替・リセット、Masterの上書き有/無、BasePageの一重/二重購読・MyBase省略、ViewState有/無・Load/Initバインド、Redirect/Transfer・preserveFormを比較。模型の期待値に対応した表示を確認。
- 公開先でも5ラボ全てを最後まで操作。Page.Unload、TitleInput.PreRender、Page.PreRender、Summary.Load等の終点へ到達し、JSエラーログなし。
- WF10の誤答と正答の両方で解説を確認。選択肢をシャッフルした再読込み後も正答・選択状態を維持。
- WF10の完了とメモ、M5の調査票を保存し、再読込み後に復元。進捗1/20とTOPのM5からの学習再開を確認。
- UIから事前に書き出したJSONを再読込みし、確認用変更を元へ戻した。従来の学習再開とWeb Forms 0/20への復帰を確認。既存利用者の記録は公開物・Gitへ含めない。
- 公開検索のMyBaseで8件を表示し、講義・ミッション・ラボ・一次資料ページを検索可能なことを確認。
- TOPの9カテゴリ、講座目次の20教材、25資料と10配布ファイルの導線を確認。
- 公開先の新34ページ・サンプル10ファイル・既存8カテゴリの合計52URLが全てHTTP 200で応答。
- 実CSS幅1440pxのTOP、390pxの講座目次/ラボ、325pxの講義/教材メニューを画像とDOMで確認。確認時のdocumentElement.scrollWidthはそれぞれ1427 / 377 / 312pxで、ページ全体の横はみ出しなし。コードは内部スクロールとして収まり、325pxのメニューにも9カテゴリを表示。

viewport指定値と実CSS幅は端末の表示倍率で異なるため、実測したinnerWidthで記録した。ブラウザの一時viewport指定は最後に解除。確認ログ・バックアップはローカルだけに保持する。
