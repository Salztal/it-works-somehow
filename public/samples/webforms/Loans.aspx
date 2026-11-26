<%@ Page Language="VB" AutoEventWireup="false" CodeFile="Loans.aspx.vb" Inherits="Loans" MasterPageFile="~/Site.master" %>
<%@ MasterType VirtualPath="~/Site.master" %>
<asp:Content ID="Body" ContentPlaceHolderID="BodyContent" runat="server">
  <p><asp:Label ID="TitleLabel" runat="server" AssociatedControlID="TitleInput" Text="書名" />
  <asp:TextBox ID="TitleInput" runat="server" /></p>
  <asp:RequiredFieldValidator ID="TitleRequired" runat="server" ControlToValidate="TitleInput"
      ErrorMessage="書名を入力してください" ValidationGroup="Save" />
  <asp:DropDownList ID="CategoryList" runat="server">
    <asp:ListItem Value="A">入門</asp:ListItem>
    <asp:ListItem Value="B">応用</asp:ListItem>
  </asp:DropDownList>
  <asp:Button ID="ShowButton" runat="server" Text="表示" CausesValidation="true" ValidationGroup="Save" />
  <asp:Button ID="NextButton" runat="server" Text="確認へ移動" CausesValidation="true" ValidationGroup="Save" />
  <p><asp:Label ID="ResultLabel" runat="server" /></p>
  <asp:GridView ID="BooksGrid" runat="server" AutoGenerateColumns="false">
    <Columns><asp:BoundField DataField="Title" HeaderText="書名" HtmlEncode="true" /></Columns>
  </asp:GridView>
</asp:Content>
