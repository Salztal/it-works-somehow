import {getLab} from '../content/webforms/labs.ts';
import type {LabKind} from '../content/webforms/types.ts';
export type Config=Record<string,string>;
export type Step={event:string;kind:'段階'|'イベント'|'ハンドラー'|'メソッド'|'HTTP';request:string;values:Record<string,string>;note:string};
export function defaultConfig(kind:LabKind):Config{return Object.fromEntries(getLab(kind).fields.map(f=>[f.name,f.options[0][0]]));}
export function trace(kind:LabKind,options:Config={}):Step[]{
 const lab=getLab(kind),c={...defaultConfig(kind),...options};
 for(const [key,value] of Object.entries(c))if(!lab.fields.some(f=>f.name===key&&f.options.some(o=>o[0]===value)))throw Error('不正な条件 '+key);
 const result:Step[]=[],v:Record<string,string>={};let request='R1';
 const add=(event:string,note:string,kind:Step['kind']='イベント')=>result.push({event,note,kind,request,values:{...v}});
 if(kind==='lifecycle'){
  const post=c.request==='postback';v.Text='入門書';v.IsPostBack=String(post);v['状態']='宣言値';
  add(post?'POST /Loans.aspx':'GET /Loans.aspx','通常の同期Pageを新しく処理する。','HTTP');
  add('Page.PreInit','早期設定。前回状態は未復元。');add('Page.Init','宣言済みコントロールを初期化。');add('Page.InitComplete','初期化を完了。');
  if(post){v['状態']='ViewState / ControlState復元済み';add('RestoreState','前回のページ状態を復元。','段階');v.Text=c.input;v['状態']='POST値適用済み';add('LoadPostData','TextBox.Textを今回の本文から復元。','段階');}
  add('Page.PreLoad','PostBackなら状態・POST値の適用後。');add('Page.Load','初回もPostBackも実行。');
  if(post){if(c.input!=='入門書')add('TextBox.TextChanged','前回と異なる送信値を検知した場合。');add('Button.Click','この例の送信元Buttonのイベント。');}
  add('Page.LoadComplete','操作イベント処理の後。');add('Page.PreRender','イベント結果を表示へ反映。');add('Page.PreRenderComplete','通常の描画前処理の完了。');v['状態']='次回用状態を保存済み';add('SaveState','通常はhidden field用のページ状態を保存。','段階');add('Page.SaveStateComplete','保存後の変更は今回の保存に遡らない。');add('Render','HTMLを応答へ書き出す。通常のイベントではない。','メソッド');add('Page.Unload','後始末。表示変更には使わない。');
 }else if(kind==='master'){
  v.Caption='未設定';v['配置']='Page > Master > form > [Heading, ContentPlaceHolder > TitleInput]';
  add('Page.PreInit','Master選択前後の早い段階。');
  for(const name of ['Heading.Init','TitleInput.Init','Master.Init','Page.Init'])add(name,'Initは子から親へ。中間コンテナーを省略。');
  v.Caption='個別';add('Page.Load','ページがCaptionへ個別値を設定。');
  if(c.overwrite==='yes')v.Caption='共通';add('Master.Load',c.overwrite==='yes'?'後の代入が個別値を上書き。':'Masterは個別値を保持。');
  for(const name of ['Heading.Load','TitleInput.Load','Page.PreRender','Master.PreRender','Heading.PreRender','TitleInput.PreRender'])add(name,'Load / PreRenderは親から子へ。');
 }else if(kind==='basepage'){
  v['Page_Load回数']='0';v['共通処理']='未実行';v['値']='初期';
  add('Page.PreLoad','状態復元済み。Masterはこの継承の基底型ではない。');
  add('Derived.OnLoad.enter','Frameworkから最も派生したOverrideへ。','メソッド');
  if(c.derived==='call'){
   add('Derived.MyBase.OnLoad','BasePage.OnLoadへ進む。','メソッド');
   add('Base.OnLoad.enter','基底Overrideに到達。','メソッド');
   const raise=()=>{add('Base.MyBase.OnLoad','Frameworkの基底実装へ進む。','メソッド');add('Page.Load','Control.OnLoadがLoadイベントを発火。');const count=c.subscription==='none'?0:c.subscription==='both'?2:1;for(let i=1;i<=count;i++){v['Page_Load回数']=String(i);v['値']='ハンドラー';add(`Page_Load #${i}`,count===2?'二重登録のため同じイベントで再実行。':'購読先を実行。','ハンドラー');}};
   if(c.base==='first')raise();
   v['共通処理']='前処理済み';v['値']='共通前';add('Base.common.before','共通前処理の代入。','メソッド');
   if(c.base==='middle')raise();
   v['共通処理']='後処理済み';v['値']='共通後';add('Base.common.after','共通後処理の代入。','メソッド');
   if(c.base==='last')raise();
   add('Base.OnLoad.exit',c.base==='omit'?'MyBase省略でこの経路のLoad発火なし。':'基底から復帰。','メソッド');
  }
  add('Derived.OnLoad.exit',c.derived==='omit'?'基底OnLoadとそのLoad購読先を飛ばす。':'派生側へ復帰。','メソッド');
  add('Master.Load','子のLoad処理。PageのMyBase省略と全体停止は同義ではない。');add('Page.PreRender','後続段階は別に進む。');
 }else if(kind==='state'){
  v.Text='入門書';v.Label='宣言値';v.Items=c.items==='fixed'?'A,B':'なし';v.SelectedValue=c.items==='fixed'?'A':'未選択';
  add('Declare','ASPXでコントロールを宣言。前回のPageインスタンスは使わない。','段階');
  if(c.bind==='init'){v.Items='A,B';v.SelectedValue='A';add('Init.DataBind','POST適用前に候補をそろえる。','メソッド');}
  add('Page.Init','この後に状態・POST値の復元。');
  if(c.viewstate==='on'){v.Label='前回変更';v.Items='A,B';v.SelectedValue='A';}
  add('RestoreState',c.viewstate==='on'?'前回のLabelとItems/選択を復元。':'ViewStateを復元しない。ControlState自体を無効にする指定ではない。','段階');
  v.Text='図鑑';if(v.Items==='A,B')v.SelectedValue='B';
  add('LoadPostData',v.Items==='A,B'?'送信されたTextと候補Bを適用。':'Textは復元。Bに対応するItemsがまだない。','段階');
  add('Page.PreLoad','復元直後の値を観察。');
  if(c.bind==='load'){v.Items='A,B';v.SelectedValue='A';add('Load.DataBind','Itemsを置換。POSTからの選択はこの条件で先頭Aへ。','メソッド');}
  add('Page.Load','TextBoxとLabelとItemsを別々に比較。');add('Button.Click','この時点のSelectedValueを業務処理で読む。');add('Page.PreRender','最終的な表示状態。');
 }else{
  v['ブラウザURL']='/Loans.aspx';v['実行先']='/Loans.aspx';v['HTTP動詞']='POST';v.Form='book=B12';v.QueryString='from=list';v.Session=c.session==='yes'?'B12':'なし';v['ローカル変数']='B12';
  add('POST /Loans.aspx','Session保存の有無は模型の条件。','HTTP');
  if(c.method==='redirect'){
   add('302 Location: /Summary.aspx','ブラウザへ移動を指示。CompleteRequestはメソッドの即時終了ではない。','HTTP');
   request='R2';v['ブラウザURL']='/Summary.aspx';v['実行先']='/Summary.aspx';v['HTTP動詞']='GET';v.Form='なし';v.QueryString='なし';v['ローカル変数']='なし';
   add('GET /Summary.aspx','別要求。元のPOST本文はない。','HTTP');
  }else{
   v['実行先']='/Summary.aspx';v['ローカル変数']='元ページのフィールドは自動共有しない';if(c.preserve==='false'){v.Form='なし';v.QueryString='なし';}
   add('Server.Transfer',c.preserve==='true'?'同じ要求のForm/QueryStringを保持。ブラウザURLは元のまま。':'同じ要求だがForm/QueryStringをクリア。','メソッド');
  }
  add('Summary.Load','Sessionは同じ有効なセッションが続くという条件。ViewStateの別ページへの自動引継ぎは行わない。');
 }
 return result;
}
