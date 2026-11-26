# Phase 10：VB.NET / ASP.NET Web Formsの追加設計

調査・実装日：2026-11-26。対象リポジトリは`Salztal/it-works-somehow`、ローカルの`technical-notes`。

## 既存構造の調査

- Astro 7.4.7 / TypeScript 5.9.3、共有CSS。`catalog.ts`に教材Entryとsectionを集約し、`[...slug].astro`で講義と目次を静的生成する。
- 各分野は型付き教材データ、Overview / Contentコンポーネント、純粋な操作モデル、ブラウザ表示処理に分かれる。新分野も同じ構造を使用する。
- `navigation.ts`がカタログからTOP・共通ナビ・フッターを生成する。表示用メタデータに9番目の分野を追加する。
- `search.json.ts`は本文・問題・操作教材をビルド時に索引化する。既存の検索エンジンを使用する。
- `progress.ts`はversion 1の完了・回答・自由記述・メモ・学習再開を保持する。形式と保存キーの生成規則は変更しない。分野列挙にwebformsを追加する。
- 共有の`TestQuestions.astro`へ任意の参考資料リンクを追加し、新講座の各問に根拠を表示する。従来の呼出しでは出力を変更しない。
- `prepare.mjs`でカタログを生成し、`verify.mjs`、`check-base.mjs`、GitHub Pages workflowへ新講座の検査を接続する。独立したLint設定/コマンドは存在しないため、既存のAstro checkと各検査を使用する。
- GitHub ActionsはmainへのPush後、verifyとroot/配下URL検査を経てGitHub Pagesへ公開する。公開方式・依存・Nodeの固定版は変更しない。

## 教材の設計

`webforms`を第9カテゴリとして追加。WF01〜WF15を3講義ずつ5 Unitへ分類し、各講義4問（合計60問）、Unitごとに自由記述の実践ミッション1件を設ける。ミッションは原因候補・確認・修正・回帰条件と参考方針を備え、調査票をv1へ保存する。

対象はVB.NET / .NET Framework 4.8 / System.Web。Java・Springの前提を置かない。Web ApplicationのCodeBehind/Designerを基準にし、独立配布サンプルのみ開きやすいWeb Site方式（CodeFile / App_Code）と明記する。すべて架空の貸出ノート等の例であり、実案件のコード・秘密情報を使用しない。

## 操作モデルの設計

5種類：Pageライフサイクル、Master実行順序、BasePage継承、ViewState/DataBind、画面遷移。全てTypeScriptの同期・決定的な模型。条件変更で初期段階へ戻り、次の段階・最後まで・初期状態への復帰を操作できる。状態値、要求ID、処理の種類、経過ログ、全段階比較を表示する。

Overrideメソッド、イベントの発火、購読先、Masterのコントロール階層を別々に表示する。MyBase省略を全体ライフサイクル停止と混同しない。Masterの相対順序は単一Master・固定配置とし、中間ノードを省いたことを明記する。DataBindは宣言済みのリストに限り、候補・状態復元・POST適用・バインド時刻を比較する。

動的コントロール生成、動的ID、ツリー再構築、再登録の演習は追加しない。二重購読は既存のPage.Loadに同一ハンドラーを重ねた誤りの読解例であり、コントロール生成の演習ではない。

## 回帰検証の方針

モデルをインポートせずに作った固定期待値JSONで58条件の順序と258個の状態値を照合する。問題は別の正解表で240分岐を確認する。既存8分野の原稿・操作モデルの作業前ハッシュと既存検索索引をローカルの監査証拠として保持する。

Phase 9の任意のローカル監査では、カテゴリ追加のため意図して変更したsearch.json.tsのソースハッシュのみ例外にし、既存8分野の検索本文・URL・索引の不変性は引き続き比較する。教材データや既存モデルのハッシュは更新しない。
