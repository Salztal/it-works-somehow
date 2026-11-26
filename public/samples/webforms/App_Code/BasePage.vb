Option Strict On
Imports System
Imports System.Web.UI

Public Class BasePage
    Inherits Page

    Protected Overrides Sub OnInit(e As EventArgs)
        Trace.Warn("WF", "Base.Init.before")
        MyBase.OnInit(e)
        Trace.Warn("WF", "Base.Init.after")
    End Sub

    Protected Overrides Sub OnLoad(e As EventArgs)
        Trace.Warn("WF", "Base.Load.before")
        MyBase.OnLoad(e)
        Trace.Warn("WF", "Base.Load.after")
    End Sub
End Class
