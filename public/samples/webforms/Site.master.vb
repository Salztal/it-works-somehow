Option Strict On
Imports System
Imports System.Web.UI

Partial Public Class NotebookMaster
    Inherits MasterPage

    Public Property Caption As String
        Get
            Return If(TryCast(ViewState("Caption"), String), String.Empty)
        End Get
        Set(value As String)
            ViewState("Caption") = value
        End Set
    End Property

    Protected Sub Master_Init(sender As Object, e As EventArgs) Handles Me.Init
        Page.Trace.Warn("WF", "Master.Init")
    End Sub
    Protected Sub Master_Load(sender As Object, e As EventArgs) Handles Me.Load
        ' 個別値があれば維持する。無条件代入と比較して調査できる。
        If String.IsNullOrEmpty(Caption) Then Caption = "共通"
        Page.Trace.Warn("WF", "Master.Load Caption=" & Caption)
    End Sub
    Protected Sub Master_PreRender(sender As Object, e As EventArgs) Handles Me.PreRender
        Heading.Text = Server.HtmlEncode(Caption)
        Page.Trace.Warn("WF", "Master.PreRender Caption=" & Caption)
    End Sub
    Protected Sub Heading_Init(sender As Object, e As EventArgs)
        Page.Trace.Warn("WF", "Heading.Init")
    End Sub
    Protected Sub Heading_Load(sender As Object, e As EventArgs)
        Page.Trace.Warn("WF", "Heading.Load")
    End Sub
    Protected Sub Heading_PreRender(sender As Object, e As EventArgs)
        Page.Trace.Warn("WF", "Heading.PreRender")
    End Sub
End Class
