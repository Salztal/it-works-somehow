Option Strict On
Imports System
Imports System.Web
Imports System.Web.UI

' Web Site方式。サーバー側の部分クラスとコントロール宣言はASPXから生成されます。
Partial Public Class IntroLoans
    Inherits Page

    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        If Not IsPostBack Then
            TitleInput.Text = "入門書"
        End If
    End Sub

    Protected Sub ShowButton_Click(sender As Object, e As EventArgs) Handles ShowButton.Click
        ResultLabel.Text = HttpUtility.HtmlEncode(TitleInput.Text)
    End Sub
End Class
