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

対象Commit・Actions・ブラウザ確認の結果は確認後に追記する。PCとモバイル幅、5ラボ、問題回答、調査票、完了記録、再開、検索、新旧カテゴリへの導線を対象にする。
