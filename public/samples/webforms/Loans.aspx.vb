Option Strict On
Imports System
Imports System.Web.UI

Partial Public Class Loans
    Inherits BasePage

    Protected Sub Page_PreInit(sender As Object, e As EventArgs) Handles Me.PreInit
        Trace.Warn("WF", "Page.PreInit IsPostBack=" & IsPostBack.ToString())
    End Sub
    Protected Sub Page_Init(sender As Object, e As EventArgs) Handles Me.Init
        Trace.Warn("WF", "Page.Init")
    End Sub
    Protected Sub Input_Init(sender As Object, e As EventArgs) Handles TitleInput.Init
        Trace.Warn("WF", "TitleInput.Init")
    End Sub
    Protected Sub Input_Load(sender As Object, e As EventArgs) Handles TitleInput.Load
        Trace.Warn("WF", "TitleInput.Load")
    End Sub
    Protected Sub Input_PreRender(sender As Object, e As EventArgs) Handles TitleInput.PreRender
        Trace.Warn("WF", "TitleInput.PreRender")
    End Sub
    Protected Sub Page_PreLoad(sender As Object, e As EventArgs) Handles Me.PreLoad
        Trace.Warn("WF", "Page.PreLoad Text=" & TitleInput.Text & "; SelectedValue=" & CategoryList.SelectedValue)
    End Sub
    Protected Overrides Sub OnLoad(e As EventArgs)
        Trace.Warn("WF", "Derived.before")
        MyBase.OnLoad(e)
        Trace.Warn("WF", "Derived.after")
    End Sub
    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Trace.Warn("WF", "Page.Load")
        If Not IsPostBack Then TitleInput.Text = "入門書"
        Master.Caption = "貸出ノート：個別"
    End Sub
    Protected Sub ShowButton_Click(sender As Object, e As EventArgs) Handles ShowButton.Click
        Page.Validate("Save")
        If Not Page.IsValid Then Return
        Trace.Warn("WF", "Button.Click Text=" & TitleInput.Text & "; SelectedValue=" & CategoryList.SelectedValue)
        ResultLabel.Text = Server.HtmlEncode(TitleInput.Text & " / " & CategoryList.SelectedValue)
        BooksGrid.DataSource = New Object() {New With {.Title = TitleInput.Text}}
        BooksGrid.DataBind()
    End Sub
    Protected Sub NextButton_Click(sender As Object, e As EventArgs) Handles NextButton.Click
        Page.Validate("Save")
        If Not Page.IsValid Then Return
        Session("BookTitle") = TitleInput.Text
        Response.Redirect("Summary.aspx", False)
        Context.ApplicationInstance.CompleteRequest()
        Return
    End Sub
    Protected Sub Page_PreRender(sender As Object, e As EventArgs) Handles Me.PreRender
        Trace.Warn("WF", "Page.PreRender")
    End Sub
End Class
