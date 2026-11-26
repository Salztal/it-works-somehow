Option Strict On
Imports System
Imports System.Web.UI

Partial Public Class Summary
    Inherits BasePage
    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Dim title As String = TryCast(Session("BookTitle"), String)
        SummaryLabel.Text = If(title Is Nothing, "状態がありません。入力画面からやり直してください。", Server.HtmlEncode(title))
        Trace.Warn("WF", "Summary.Load method=" & Request.HttpMethod & "; Form.Count=" & Request.Form.Count.ToString())
    End Sub
End Class
