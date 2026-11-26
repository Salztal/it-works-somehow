独立した架空サンプル「貸出ノート」
対象：VB.NET / .NET Framework 4.8 / System.Web

【開き方】
このREADMEと同じ階層にLoans.aspx、Web.config、Site.master、Summary.aspxを置き、
App_Code/BasePage.vbも保存する。Visual Studioの「Webサイトを開く」でフォルダーを選ぶ。
ASP.NET / Web開発ツール、.NET Framework 4.8 Developer Pack、IIS Express等が必要。
Loans.aspxを開始ページとしてローカルで実行する。外部DB・資格情報は使わない。
共有サーバーへそのまま公開するためのサンプルではない。

【プロジェクト方式】
配布物はWeb Site方式（CodeFile / App_Code）。.vbprojやDesignerを手書きしない。
講義のWeb Application方式はCodeBehind / Partial Designer / ビルドしたDLLを使う。
Web Applicationへ取り込む場合はBasePageをApp_Code以外のCompile対象へ置き、
ディレクティブとInherits・RootNamespace・Designerの接続を開発ツールで整える。

【観察】
1. 初回GETを表示。書名を「図鑑」、カテゴリをBにして「表示」でPostBack。
2. ローカルのtrace.axdで要求ごとのTrace.Warnを比較（公開しない）。
   ログには入力が含まれるため、実データ・秘密情報を入れない。
3. MasterのHeadingを先に配置している。
   InitはHeading→TitleInput→Master→Page、Load/PreRenderはPage→Master→Heading→TitleInput。
   form等の中間ノードを省略した仕様からの期待例で、実測ログとは別。
4. Loadメソッド内：Derived.before→Base.Load.before→Page.Load→Base.Load.after→Derived.after。
5. 「確認へ移動」はSessionへ書名を置き、302後の別GETで読む。元POST本文は引き継がない。
6. 不具合の比較は一か所ずつローカルのコピーで行う：
   初回判定を外す、Master.Loadで無条件代入する、LoadでCategoryListへDataBindする等。
   MAC・イベント検証・入力検証を無効化して解決しない。

【限定した実ランタイム検証】
RuntimeProbe.vbはPage.OnLoadの継承呼出し・Handles・二重登録のみを検証する。
Windows PowerShellから、出力先をローカル作業用ディレクトリへ指定して実行：
  & "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\vbc.exe" /nologo /target:exe /out:RuntimeProbe.exe /r:System.Web.dll RuntimeProbe.vb
  .\RuntimeProbe.exe
期待：normal / omit-derived / omit-base / duplicate の4件がPASS。
これが成功してもHTTP要求・ASPX解析・Masterの全順序の実測を意味しない。
実機のFramework版はレジストリRelease値で確認する。4.8.1上の結果を4.8実測と呼ばない。
