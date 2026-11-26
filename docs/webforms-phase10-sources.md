# Phase 10：Microsoft公式資料との照合

確認日：2026-11-26。完全な資料台帳と各講義の対応は`src/content/webforms/sources.ts`。公開サイトの`/webforms/sources/`および各問の解説から参照できる。

| 対象 | 一次資料 | 照合した点 |
| --- | --- | --- |
| 言語・型 | [VB言語リファレンス](https://learn.microsoft.com/en-us/dotnet/visual-basic/language-reference/)、[Option Strict](https://learn.microsoft.com/en-us/dotnet/visual-basic/language-reference/statements/option-strict-statement) | 型宣言、Sub/Function、Nothing、変換とコンパイル時の制限 |
| 継承と購読 | [Handles](https://learn.microsoft.com/en-us/dotnet/visual-basic/language-reference/statements/handles-clause)、[Control.OnLoad](https://learn.microsoft.com/en-us/dotnet/api/system.web.ui.control.onload?view=netframework-4.8) | Overrideによる呼出しと、イベント購読・発火を区別。基底実装呼出しの位置・省略 |
| プロジェクト | [Web Application / Web Site比較](https://learn.microsoft.com/en-us/previous-versions/aspnet/dd547590(v=vs.110)) | .vbproj・コンパイル・配布・CodeBehind/CodeFile・Designer/App_Codeの違い |
| ライフサイクル | [Page Life Cycle](https://learn.microsoft.com/en-us/previous-versions/aspnet/ms178472(v=vs.100))、[Page 4.8 API](https://learn.microsoft.com/en-us/dotnet/api/system.web.ui.page?view=netframework-4.8) | 復元、POST値、PreLoad、Load、操作イベント、PreRender、状態保存、Render、Unload |
| Master | [Events in Master and Content Pages](https://learn.microsoft.com/en-us/previous-versions/aspnet/dct97kc3(v=vs.100))、[Control.Load](https://learn.microsoft.com/en-us/dotnet/api/system.web.ui.control.load?view=netframework-4.8) | Initは内から外、Load/PreRenderは外から内。固定された配置の相対順序 |
| 状態 | [State Management](https://learn.microsoft.com/en-us/previous-versions/aspnet/75x4ha6s(v=vs.100))、[Session](https://learn.microsoft.com/en-us/previous-versions/aspnet/ms178581(v=vs.100)) | ViewState/ControlState/Session/Formの場所・寿命・用途を分ける |
| リスト | [Microsoft ListControl参照実装](https://github.com/microsoft/referencesource/blob/main/System.Web/UI/WebControls/ListControl.cs)、[DropDownList参照実装](https://github.com/microsoft/referencesource/blob/main/System.Web/UI/WebControls/DropDownList.cs) | POST由来のSetPostDataSelectionと明示SelectedValueのキャッシュは異なる。DataBindでItemsをクリアする条件と先頭選択 |
| 遷移 | [Redirect](https://learn.microsoft.com/en-us/dotnet/api/system.web.httpresponse.redirect?view=netframework-4.8)、[Transfer](https://learn.microsoft.com/en-us/dotnet/api/system.web.httpserverutility.transfer?view=netframework-4.8) | 302後の別要求、false/CompleteRequest/Return、同じ要求の転送、preserveFormと認可の制約 |
| 検証・表示 | [Page.IsValid](https://learn.microsoft.com/en-us/dotnet/api/system.web.ui.page.isvalid?view=netframework-4.8)、[BoundField.HtmlEncode](https://learn.microsoft.com/en-us/dotnet/api/system.web.ui.webcontrols.boundfield.htmlencode?view=netframework-4.8) | 検証後に結果を読み、更新前に停止する。表示時のエンコードと入力検証は別の責務 |

旧版の公式概説はSystem.Webの基本仕様を確認する資料で、現代のASP.NET Coreのライフサイクルとしては使用しない。Microsoft Reference Sourceは条件付きの挙動を読む補助資料で、公開ソースとインストール済み4.8 DLLの完全一致は主張しない。教材の文章とコードは独自執筆し、参照ソース本体は複製しない。

## 実測と期待例の区別

Masterの表は公式資料を宣言した固定配置へ当てはめた期待例。4.8実IISから採取したログではない。RuntimeProbeでの4.8.1実測はOnLoadメソッド・実イベントの経路4件だけを証拠とし、ASPX解析・HTTP・Master・POST復元の全体実測へ広げない。

ブラウザのラボは教育用モデルで、.NETランタイムではない。暗号化/MAC、イベント検証、IIS認可、Session失効を実行したかのように表示しない。各模型は有効な入力・固定した条件と省略箇所を明記する。
