N26〜N29：貸出ノートの最小画面

このフォルダーだけを一つのWeb Siteとして扱います。親フォルダーにある総合サンプルと混ぜません。
対象：VB.NET / .NET Framework 4.8 / ASP.NET Web Forms（System.Web）。
Visual Studio 2022 17.14系、ASP.NETとWeb開発、4.8開発ツールを前提とします。

1. 3ファイル（Loans.aspx、Loans.aspx.vb、Web.config）を同じフォルダーへ保存します。
2. Visual Studioの「ファイル」「開く」「Webサイト」でそのフォルダーを開きます。
3. Loans.aspxを開始ページとしてIIS Expressで開きます。
4. 初回は「入門書」。書名を「図鑑」へ変え「表示」を押すと、結果に「図鑑」。

これはWeb Site方式なのでCodeFileを使い、.vbprojやDesignerファイルはありません。
講義のWeb Application方式の抜粋を使う場合は、CodeBehind/型名/RootNamespace/Designer等の接続を別に揃えます。

期待結果の例です。今回、実.NET Framework 4.8のIIS/IIS Express上でHTTP全体を実測していません。
ブラウザ内のラボも.NETを実行しません。実行環境で確認した結果とは区別してください。
動的なサーバーコントロールの生成、DB接続、認証や保存機能はありません。
