# Phase 11：教材再建と検証記録

作業日：2026-11-26（日本時間）。基準：0d92e91。対象は第9カテゴリ。初学者ユーザーテストによる評価ではなく、本文・設問の通読、仕様照合、自動回帰、ブラウザ確認によるレビューです。

## 新教材と保存互換性

9 Unit・54講義・5ミッション・83問（旧60問を再配置、新規23問）・5ラボ。難易度は入門13、基礎24、応用14、発展3。学習負荷は低13、中35、高6。配分を目標にしたのではなく、最終的な本文・必要な前提・比較する条件数から付与しました。特に再バインド、Master順序、完全ライフサイクル、MyBase省略、障害調査・総合演習は高負荷として残します。

現行59教材の学習順をUnit末のミッション込みで生成。旧20ページは元URLで残し、旧回答の順番・IDも維持。v1の保存先と形式を変更せず、新教材の完了へは展開しません。旧lastは旧ページへ戻り、対応先を選べます。検索には現行を先に、旧版を「旧版」と明示して登録します。

共有部の変更は、アーカイブを現行の進捗から除くこと、パンくずのUnitリンク、カタログと検索への新旧登録、前後移動に必要な範囲です。既存8カテゴリの原稿と模型は変更していません。

## Phase 10.1の全15候補との照合

監査元：Codexチャット「Web Forms教材を初学者向けに監査」の最終報告。設計書にチャットIDを記録しています。

| # | 指摘 | 状態・対応と根拠 |
|---|---|---|
| 1 | WF01のBasePageラボ | 修正済み。N01〜N27に埋込みなし。BasePageの本操作はN44から。旧ページにもラボを強制表示しない。 |
| 2 | WF01/WF06の誤答理由 | 修正済み。旧WF01の「2行目」をコロン後の代入へ、計算は2+3=5まで明記。二行出力も添付。旧WF06のBoundField混入を除去し、MACと暗号化をN32へ独立。 |
| 3 | WF05の導入 | 修正済み。N26〜29で同じ入力画面を引き継ぎ、「図鑑→復元→Loadの入門書→Click」を先に説明。 |
| 4 | WF10の25行初出 | 修正済み。N43は継承宣言だけ、N44は共通前/MyBase/共通後へ絞り、その後に派生側の五本ログ。 |
| 5 | WF11のバインドログ | 修正済み。模型の段階ID・期待値を維持し、表示名を「Page.Load内：DataBind」「Page.Load内：処理後の観察」に変更。N37にも同じ図。 |
| 6 | WF08の完全表が先行 | 修正済み。N28はLoadの有無だけ、N40はInit/PreLoad/Clickの三時点、N42で完全追跡と省略条件。 |
| 7 | WF09の条件が現象より先 | 修正済み。N41は個別→共通の二代入から開始し、固定配置の表は補足へ。 |
| 8 | WF15/M5の証拠の扱い | 修正済み。Master.Load内の代入と訂正。N54とM5は共通処理の前後・個別値の代入時刻・DB到達を未観測と明記し、冒頭に証拠リンク。旧WF15/M5も修正。 |
| 9 | M1/M2の未習知識 | 修正済み。M1は変数・計算・Ifだけ。M2は状態とDataBindを学び終えたUnit 4末へ置き、PreLoadは復元直後と説明。 |
| 10 | Unit末とミッションの前後移動 | 修正済み。N24→M1→N25等を一つのflow配列から生成。Unit目次にも同じ順で配置。旧ページ送りは旧版内で独立。 |
| 11 | Java経験者という表題と出力不足 | 修正済み。現行に他言語の前提なし。N12は三行と出力5、N15は二行出力。旧WF01表題もVB基礎とした。 |
| 12 | 命名コンテナー/Redirectの先行問題 | 修正済み。命名問題はN39、Redirect問題はN47へ。選択肢にだけ残ったSession/ControlState/BasePage等も現行向けに編集。全旧資料リンクは台帳に保持。 |
| 13 | ラボの一手目と無効条件 | 修正済み。各ラボに見る値・一条件・比較結果・詳細への案内。「一つの条件を変えて比較」は既定値へ戻して一条件だけ変更。初回GETのPOST入力、RedirectのpreserveFormは無効と理由を表示。 |
| 14 | 小さいコードと横長表 | 修正済み。既存のページ全体の幅制御を維持し、Web Forms本文16px、コード14px、ファイル名・注目行・期待結果、モバイルでも本文の短い目次を表示。表の前に要点。 |
| 15 | 自由記述の書式負担と複合症例 | 修正済み。M1は短い値の列、M2/3は一例、M4は二ケースと対応ラボ、M5はR1だけの記入例と追加観測欄。M4から未習の遷移ケースを外し、後の総合演習で扱う。 |

## 具体的なBefore / After

- **開始時の負荷**：旧WF01は言語基礎とBasePage条件の予想が同じページ。現在は環境9講義から入り、変数N12の三行と出力5を読む。BasePageは一般継承、画面、時系列を履修後のN43/44へ。
- **状態の経路**：旧WF06は四種の状態とMACにDataBindラボを併置。N31はTextとLabelの二値だけを比較。N32/33/34へ保護・ControlState・Sessionを分け、候補はN35以降へ。
- **ログの意味**：旧表示のLoad.DataBind→Page.LoadはLoadより前のバインドにも見える。現在は二つともLoad内の呼出し/処理後と表示。58条件のイベントIDと258状態値は変更していない。
- **証拠**：旧WF15は「Master.Loadの後の代入」。現在は「Master.Load内の代入」。R1に個別値の代入がない点、共通処理の前後・DB保存の未観測も区別する。
- **学習順**：旧WF03の次がWF04、M1の前がWF15。現在はN24→M1→N25。M1の内容も画面の接続調査から数値の読解へ変更し、習った範囲で完了できる。

## 検証の種類と範囲

### 自動検査

実行コマンド（Node 22.23.4はリポジトリ内の既存ランタイム）：

```text
node scripts/prepare.mjs
node scripts/astro.mjs check
node scripts/astro.mjs build
node scripts/check-webforms.mjs
node scripts/check-webforms-phase11.mjs
.tools/node-v22.23.4-win-x64/node.exe scripts/verify.mjs
.tools/node-v22.23.4-win-x64/node.exe scripts/check-base.mjs
node .local/phase11/check-sources.mjs
git diff --check
```

`check-webforms.mjs`は旧60問/240選択肢、固定した58条件/258状態値、旧v1記録を引き続き検査。`check-webforms-phase11.mjs`は現行83問/332選択肢、54本文・前提依存・59教材の前後移動・旧20ルート・新旧対応・混合v1往復・現行集計0/1件・検索を追加検査します。合計143の掲載設問と572の選択肢分岐を確認します。旧60問の独立正解キー、新23問の独立キーを持ちます。問題文の前提と誤答理由の意味は別途読みました。

既存8カテゴリの原稿・純粋モデル87ファイルの作業前ハッシュ、既存検索本文・URLの一致を確認。従来の106移行資産ハッシュ、Java配布11 ZIP/264項目、Security/Network/Git/テスト設計/Web/Spring/Mailの検査も既存verifyに含みます。Git実動作照合は隔離した練習環境の44スナップショット、M1〜5で確認しました。

公式資料60 URLはHTTPSで200応答を確認。新規config資料の初回404を実際のASP.NET Configuration Overviewへ修正しました。単なる応答成功を仕様の正しさの検証とは扱いません。Visual Studio 2022の対応表、17.14コンポーネント表、ビルド構成、IIS Express、プロジェクト方式、ライフサイクル、Master順序、OnLoad、Redirect/Transfer、IsValid、ListControl参照実装を内容確認しています。

サンドボックス内では一時.gitの書込みと127.0.0.1への接続が拒否されたため、その検査を通常権限で実行しました。検査コードを弱めて通してはいません。

### VBコードとWindows Defenderの検知

導入済みFrameworkのRelease値は533509（4.8.1）。新しいVBの抜粋から検証用ラッパーを作り、Option Strict Onでコンパイルを試行しました。N06/12/13/14〜23の対象例のうち、13件はコンソールの期待出力を確認しました。N24のTryParse例から生成した `.local/phase11/vb/n24.exe` はWindows Defenderに重大な脅威（ダウンローダー型トロイの木馬）として検知され、実行は確認できませんでした。スクリーンショットでも確認しています。

検知後の再実行で同じバイナリを再生成したため、ユーザーへ説明・謝罪し、EXE生成/実行を中止しました。今回生成したEXE/DLLを作業用フォルダーから削除し、検証用の生成スクリプトも取り除きました。Defenderの隔離から復元せず、除外登録や保護の解除もしていません。誤検知とは断定しません。元のVBソースは整数変換とConsole表示の短い例ですが、これを検知原因の確定とは扱いません。N24実行と、以降の実行検証は未完了です。検知されたバイナリを公開物・Gitへ含めません。

途中のN44ラッパーにも分割方法のエラーがあり、ラッパーによる全抜粋のコンパイル完了とは報告しません。本文のコードはファイル役割と配置前提を明記し、構文・API・実行順序を静的に照合しました。コードの完全な実行保証ではありません。

Phase 10の4.8.1 OnLoad限定実測4件は過去の検証として維持。今回、4.8実IIS/IIS ExpressのASPX解析・POST・ViewState・Master全体の統合実測はしていません。公開参照実装と導入DLLの完全一致、実DB、認証/認可、実際の失効、MAC/暗号化、入れ子Master、非同期、独自状態保存も確認範囲外です。

### ブラウザ

実CSS幅325px・390pxで講義とラボを確認。端末の倍率によりviewport指定390/468に対しinnerWidthは325/390、documentElement.scrollWidthは312/377でした。ページ全体の横はみ出しなし。本文16px、コード14pxをDOMでも確認。本文/コード/補足/比較表を目視しました。

初回比較：BasePage回数1→0とMaster/PreRender継続、選択B→再バインド後A、ViewState有/無のText/Label、Masterの共通→個別、Redirect R2 GET/Formなし→Transfer R1/元URL/Form保持を実操作。N28はLoadの有無のみ、N31はText/Labelだけに絞った導入表示です。模型の内部IDと固定期待値は変更していません。

N01の回答・完了・メモ、M1の自由記述は再読込み後も復元。進捗1/59、TOPのM1再開、N24→M1→N25のページ送り、Visual Studio検索の現行N01を確認。確認前にUIから記録を退避し、確認後にUIで復元して0/59へ戻しました。個人の記録は公開しません。ブラウザの一時viewport指定も解除しました。

最終確認は別ポートの独立したoriginで実施。UIで旧WF01だけを完了にしても現行0/59、新N01を完了にすると1/59、旧/新のメモは別々に再表示され、TOPの旧WF01再開も元URLへ向かうことを確認しました。混合JSONそのものの往復は自動検査でPASS。ただし、ブラウザのファイル選択から作業用fixtureを読む試行はOSのファイル読取り許可エラーとなったため、そのfixtureのUIインポート成功は未確認です。保存処理を迂回して合格とはしていません。

## 教材品質の再評価（同じ7観点）

| 観点 | Phase 10.1 | 今回 | 根拠と限界 |
|---|---:|---:|---|
| 初学者への分かりやすさ | 3 | 4 | N01〜09で道具の役割を先に説明。N12/N26等に入力と期待結果。実初学者の理解度は未測定。 |
| 専門用語の導入順序 | 3 | 4 | 用語の初出台帳、未習ラボの除去、設問の再配置。すべての読者の既有知識に一致するとは保証しない。 |
| 講義間の難易度設計 | 3 | 4 | 13低負荷から三時点観察、完全表、継承経路へ。高負荷6講義には条件を残した。 |
| コード例の理解しやすさ | 3 | 4 | ファイル・注目行・期待結果、最小画面の独立サンプル。実4.8環境で全例を実行した保証はない。 |
| 操作教材の学習しやすさ | 3 | 4 | 一条件のガイド・比較ボタン・詳細折畳みと無効設定の理由。利用者による使いやすさテストは未実施。 |
| 説明文の親しみやすさ | 4 | 4 | 落ち着いた文体を維持し、疑問・値の変化を先に置いた。文体の点数改善は主張しない。 |
| 画面上の情報整理 | 3 | 4 | 本文16/コード14px、短い本文内目次、補足と結果の区別。実機Safari/iOS/Androidは未確認。 |

点数は編集レビューの見積もりで、学習効果の実証ではありません。テストPASS件数やページ数増加だけで品質改善とは判断していません。

## 新カリキュラムの全講義一覧と旧対応

以下は現行ソースの学習目標・用語・難易度を読み取って一覧化しています。新旧対応は内容の対応であり、進捗変換表ではありません。


### Unit 0：はじめての開発環境

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N01 | [Visual Studioで何ができる？](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-01/) | 入門 / 低 |
| N02 | [ソリューション・プロジェクト・ファイル](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-02/) | 入門 / 低 |
| N03 | [ビルドで何が作られる？](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-03/) | 入門 / 低 |
| N04 | [DLL・EXE・PDBを見分ける](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-04/) | 入門 / 低 |
| N05 | [DebugとReleaseを切り替える](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-05/) | 入門 / 低 |
| N06 | [実行とデバッグ、ブレークポイント](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-06/) | 入門 / 低 |
| N07 | [ブラウザとIIS Express・IIS](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-07/) | 入門 / 低 |
| N08 | [ビルド・発行・配置を分ける](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-08/) | 入門 / 低 |
| N09 | [Web ApplicationとWeb Site](https://salztal.github.io/it-works-somehow/webforms/unit-0/wf11-09/) | 入門 / 低 |

### Unit 1：WebアプリとVB.NETの入口

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N10 | [Web Formsと.NET Framework](https://salztal.github.io/it-works-somehow/webforms/unit-1/wf11-10/) | 入門 / 低 |
| N11 | [ページ表示までの一往復](https://salztal.github.io/it-works-somehow/webforms/unit-1/wf11-11/) | 入門 / 低 |
| N12 | [変数とデータ型](https://salztal.github.io/it-works-somehow/webforms/unit-1/wf11-12/) | 入門 / 低 |
| N13 | [SubとFunction](https://salztal.github.io/it-works-somehow/webforms/unit-1/wf11-13/) | 入門 / 低 |

### Unit 2：VB.NETの基礎

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N14 | [Ifで処理を分ける](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-14/) | 基礎 / 中 |
| N15 | [Forで同じ処理を繰り返す](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-15/) | 基礎 / 中 |
| N16 | [文字列を整えて読む](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-16/) | 基礎 / 中 |
| N17 | [配列とListで値をまとめる](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-17/) | 基礎 / 中 |
| N18 | [Nothingは何を表す？](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-18/) | 基礎 / 中 |
| N19 | [クラスとプロパティ](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-19/) | 基礎 / 中 |
| N20 | [Partial Classと名前の範囲](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-20/) | 基礎 / 中 |
| N21 | [イベントとHandles](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-21/) | 基礎 / 中 |
| N22 | [継承・Overrides・MyBase](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-22/) | 基礎 / 中 |
| N23 | [例外とTry・Catch](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-23/) | 基礎 / 中 |
| N24 | [型変換とOption Strict](https://salztal.github.io/it-works-somehow/webforms/unit-2/wf11-24/) | 基礎 / 中 |

Unit末：[M1：冊数を表示する小さなVBを読む](https://salztal.github.io/it-works-somehow/webforms/exercises/wf11-m1/)

### Unit 3：Web Formsの画面

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N25 | [ASPXとCodeBehindをつなぐ](https://salztal.github.io/it-works-somehow/webforms/unit-3/wf11-25/) | 基礎 / 中 |
| N26 | [TextBox・Button・Label](https://salztal.github.io/it-works-somehow/webforms/unit-3/wf11-26/) | 基礎 / 中 |
| N27 | [Page_Loadで初回表示を読む](https://salztal.github.io/it-works-somehow/webforms/unit-3/wf11-27/) | 基礎 / 中 |
| N28 | [PostBackでもPage_Loadは動く](https://salztal.github.io/it-works-somehow/webforms/unit-3/wf11-28/) | 基礎 / 中 |
| N29 | [IsPostBackで初期値を守る](https://salztal.github.io/it-works-somehow/webforms/unit-3/wf11-29/) | 基礎 / 中 |

### Unit 4：PostBackと状態管理

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N30 | [Request.Formと入力の名前](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-30/) | 基礎 / 中 |
| N31 | [ViewStateで前回の表示を戻す](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-31/) | 基礎 / 中 |
| N32 | [ViewStateのMACと暗号化](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-32/) | 基礎 / 中 |
| N33 | [ControlStateはViewStateと別](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-33/) | 基礎 / 中 |
| N34 | [Sessionと値の寿命](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-34/) | 基礎 / 中 |
| N35 | [DropDownListのTextとValue](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-35/) | 基礎 / 中 |
| N36 | [DataBindで候補を表示する](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-36/) | 基礎 / 中 |
| N37 | [再バインドで選択が戻る理由](https://salztal.github.io/it-works-somehow/webforms/unit-4/wf11-37/) | 基礎 / 高 |

Unit末：[M2：入力と選択の上書きを分ける](https://salztal.github.io/it-works-somehow/webforms/exercises/wf11-m2/)

### Unit 5：Master Pageとライフサイクル

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N38 | [Master Pageで共通レイアウトを作る](https://salztal.github.io/it-works-somehow/webforms/unit-5/wf11-38/) | 応用 / 中 |
| N39 | [Contentを差し込み先へつなぐ](https://salztal.github.io/it-works-somehow/webforms/unit-5/wf11-39/) | 応用 / 中 |
| N40 | [ライフサイクルを三つの時点で読む](https://salztal.github.io/it-works-somehow/webforms/unit-5/wf11-40/) | 応用 / 中 |
| N41 | [MasterとContentのイベント順序](https://salztal.github.io/it-works-somehow/webforms/unit-5/wf11-41/) | 応用 / 高 |
| N42 | [ライフサイクルを最後まで追う](https://salztal.github.io/it-works-somehow/webforms/unit-5/wf11-42/) | 応用 / 高 |

Unit末：[M3：見出しの既定値の契約を決める](https://salztal.github.io/it-works-somehow/webforms/exercises/wf11-m3/)

### Unit 6：独自BasePageとイベント処理

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N43 | [Pageを継承する独自BasePage](https://salztal.github.io/it-works-somehow/webforms/unit-6/wf11-43/) | 応用 / 中 |
| N44 | [OnLoadの内側でPage_Loadが動く](https://salztal.github.io/it-works-somehow/webforms/unit-6/wf11-44/) | 応用 / 中 |
| N45 | [イベント登録を一つずつ数える](https://salztal.github.io/it-works-somehow/webforms/unit-6/wf11-45/) | 応用 / 中 |
| N46 | [MyBase省略で何が飛ばされる？](https://salztal.github.io/it-works-somehow/webforms/unit-6/wf11-46/) | 応用 / 高 |

Unit末：[M4：Load欠落と選択変更を切り分ける](https://salztal.github.io/it-works-somehow/webforms/exercises/wf11-m4/)

### Unit 7：画面遷移・検証・表示

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N47 | [Response.Redirectで別の要求へ進む](https://salztal.github.io/it-works-somehow/webforms/unit-7/wf11-47/) | 応用 / 中 |
| N48 | [Server.Transferと同じ要求](https://salztal.github.io/it-works-somehow/webforms/unit-7/wf11-48/) | 応用 / 中 |
| N49 | [Validatorとサーバー側の検証](https://salztal.github.io/it-works-somehow/webforms/unit-7/wf11-49/) | 応用 / 中 |
| N50 | [GridViewと表示時のエンコード](https://salztal.github.io/it-works-somehow/webforms/unit-7/wf11-50/) | 応用 / 中 |
| N51 | [Web.configとエラー処理](https://salztal.github.io/it-works-somehow/webforms/unit-7/wf11-51/) | 応用 / 中 |

### Unit 8：既存システムの読解

| ID | 講義 | 難易度 / 負荷 |
|---|---|---|
| N52 | [ASPXから処理を追う](https://salztal.github.io/it-works-somehow/webforms/unit-8/wf11-52/) | 発展 / 中 |
| N53 | [状態消失とイベント不発を調べる](https://salztal.github.io/it-works-somehow/webforms/unit-8/wf11-53/) | 発展 / 高 |
| N54 | [総合演習：動作を根拠から説明する](https://salztal.github.io/it-works-somehow/webforms/unit-8/wf11-54/) | 発展 / 高 |

Unit末：[M5：貸出ノートの総合調査票を作る](https://salztal.github.io/it-works-somehow/webforms/exercises/wf11-m5/)

### 旧15講義との対応

| 旧講義 | 新講義 |
|---|---|
| WF01 | N12、N13、N14、N15、N16、N17、N18、N24 |
| WF02 | N19、N20、N21、N22、N23、N24 |
| WF03 | N01、N02、N03、N04、N05、N06、N07、N08、N09、N10、N11、N25 |
| WF04 | N25、N26、N30 |
| WF05 | N27、N28、N29、N40 |
| WF06 | N30、N31、N32、N33、N34 |
| WF07 | N38、N39 |
| WF08 | N40、N42 |
| WF09 | N41 |
| WF10 | N43、N44、N45、N46 |
| WF11 | N35、N36、N37 |
| WF12 | N47、N48 |
| WF13 | N49、N50 |
| WF14 | N51、N52 |
| WF15 | N53、N54 |


## 最終チェック・公開

教材Commit：`6b104c0d2ad7242f2b0ac7900315baea3a4e76df`。mainへ通常Push成功。

[GitHub Actionsの実装Commit検証](https://github.com/Salztal/it-works-somehow/actions/runs/45842659417)はcheck・build・deployすべてSuccess。公開先は[VB.NET / ASP.NET Web Forms](https://salztal.github.io/it-works-somehow/webforms/)。

最終ローカル検査：Astro errors/warnings/hintsすべて0。383ページ、検索421件、Java配布11 ZIP/264項目、Web Forms現行83問/332選択肢、旧60問/240選択肢、模型58条件/258状態値をPASS。verifyとcheck:baseは通常権限で完走。rootと`/it-works-somehow/`でHTTP 430ファイルの生成バイト一致、404、リンク・アンカー・参照物を確認。

入門画面の独立サンプル4ファイルを追加し、既存10ファイルを維持。サンプルはテキストのソースのみで、今回生成した検証用EXE/DLLは公開出力にもGitにも含めません。

公開後、Web Formsの現行/旧版/Unit目次/ラボ/資料と、14サンプル、既存8カテゴリの合計120 URLがHTTP 200。14サンプルはローカルのソース内容とハッシュ一致。公開検索JSONは421件で、新N01と旧WF01が別のキー・URLとして存在します。

公開ブラウザではN01の問題の全選択肢の理由を展開し、5ラボすべてで一条件比較を実操作。BasePage回数1→0、Master個別値保持、再バインド後A、初回GET、Transfer R1の継続を確認しました。検索Visual Studioは8件でN01が先頭。学習記録は0/59、旧版欄が存在し、再開先が新講義へ向かうことを確認。公開先では既存の完了・回答・メモを変更しない読取り中心の確認です。

公開N44の実CSS幅390px/325pxでscrollWidthは375px/310px。本文16px、コード14pxでページ全体の横はみ出しなし。アプリのJSエラーログはなし。一時viewportを解除し、講座TOPを表示しました。
