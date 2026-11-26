<%@ Page Language="VB" AutoEventWireup="false" CodeFile="Loans.aspx.vb" Inherits="IntroLoans" %>
<!doctype html>
<html lang="ja">
<head runat="server"><meta charset="utf-8" /><title>貸出ノート：入力と表示</title></head>
<body>
<form id="form1" runat="server">
  <asp:Label ID="TitleCaption" runat="server" AssociatedControlID="TitleInput" Text="書名" />
  <asp:TextBox ID="TitleInput" runat="server" />
  <asp:Button ID="ShowButton" runat="server" Text="表示" CausesValidation="false" />
  <p><asp:Label ID="ResultLabel" runat="server" /></p>
</form>
</body>
</html>
