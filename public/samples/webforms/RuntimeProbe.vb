Option Strict On
Imports System
Imports System.Collections.Generic
Imports System.Web.UI

' OnLoadの実メソッドと実イベントだけを確認するコンソール検証。
' HTTP要求、コントロールの配置、全ライフサイクルを実測するものではない。
Public Class ProbeBase
    Inherits Page
    Public ReadOnly Log As New List(Of String)()
    Public CallBase As Boolean = True
    Protected Overrides Sub OnLoad(e As EventArgs)
        Log.Add("Base.before")
        If CallBase Then MyBase.OnLoad(e)
        Log.Add("Base.after")
    End Sub
End Class
Public Class Probe
    Inherits ProbeBase
    Public CallDerived As Boolean = True
    Public Sub FireLoad()
        OnLoad(EventArgs.Empty)
    End Sub
    Protected Overrides Sub OnLoad(e As EventArgs)
        Log.Add("Derived.before")
        If CallDerived Then MyBase.OnLoad(e)
        Log.Add("Derived.after")
    End Sub
    Protected Sub Page_Load(sender As Object, e As EventArgs) Handles Me.Load
        Log.Add("Page_Load")
    End Sub
    Public Sub AddDuplicate()
        AddHandler Me.Load, AddressOf Page_Load
    End Sub
End Class
Module RuntimeProbe
    Sub Check(label As String, probe As Probe, expected As String)
        probe.FireLoad()
        Dim actual As String = String.Join(">", probe.Log.ToArray())
        If actual <> expected Then Throw New Exception(label & ": " & actual)
        Console.WriteLine("PASS " & label & ": " & actual)
    End Sub
    Sub Main()
        Console.WriteLine("CLR=" & Environment.Version.ToString())
        Console.WriteLine("System.Web=" & GetType(Page).Assembly.FullName)
        Check("normal", New Probe(), "Derived.before>Base.before>Page_Load>Base.after>Derived.after")
        Check("omit-derived", New Probe() With {.CallDerived = False}, "Derived.before>Derived.after")
        Check("omit-base", New Probe() With {.CallBase = False}, "Derived.before>Base.before>Base.after>Derived.after")
        Dim duplicate As New Probe()
        duplicate.AddDuplicate()
        Check("duplicate", duplicate, "Derived.before>Base.before>Page_Load>Page_Load>Base.after>Derived.after")
    End Sub
End Module
