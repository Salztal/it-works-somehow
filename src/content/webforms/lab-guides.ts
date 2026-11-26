import type {LabKind} from './types.ts';
type Guide={look:string;field:string;change:string;compare:string;learn:string;before:string;after:string};
export const guides:Record<LabKind,Guide>={
 lifecycle:{look:'最後まで進め、ログのPage.Loadを見ます。',field:'request',change:'initial',compare:'要求だけを初回GETへ変更し、もう一度Page.Loadを探します。',learn:'初回にもPostBackにもLoadがあり、POST入力とClickはPostBack側にだけあります。',before:'postback',after:'initial'},
 master:{look:'CaptionをPage.Load、Master.Load、Page.PreRenderで比べます。',field:'overwrite',change:'no',compare:'Master.Loadの代入だけを「個別値を保持する」へ変えます。',learn:'後から代入する共通値がなくなると、個別値を保持できます。',before:'yes',after:'no'},
 basepage:{look:'初期条件で最後まで進め、Page_Load回数=1を見ます。',field:'derived',change:'omit',compare:'派生OnLoadのMyBaseだけを省略へ変えます。',learn:'Page_Loadは0回になりますが、Master.LoadとPreRenderのログは残ります。',before:'call',after:'omit'},
 state:{look:'全段階のPage.PreLoadとButton.ClickのSelectedValueを見ます。',field:'bind',change:'load',compare:'今回のDataBindだけを「毎回Load」へ変えます。',learn:'この固定条件では、復元後Bだった選択がLoad内の候補置換でAへ変わります。',before:'first',after:'load'},
 navigation:{look:'最後まで進め、要求IDとForm、ブラウザURLを見ます。',field:'method',change:'transfer',compare:'遷移方法だけをTransferへ変えます。preserveFormはtrueのままです。',learn:'RedirectはR2のGET、TransferはR1を継続しブラウザURLを変えません。',before:'redirect',after:'transfer'},
};
export const viewstateGuide:Guide={look:'最後まで進め、TextとLabelだけを見ます。',field:'viewstate',change:'off',compare:'EnableViewStateだけをfalseへ変更します。',learn:'TextはPOSTから図鑑、Labelは前回変更から宣言値へ戻ります。',before:'on',after:'off'};
export const eventLabel=(kind:LabKind,event:string)=>kind==='state'&&event==='Load.DataBind'?'Page.Load内：CategoryList.DataBind()':kind==='state'&&event==='Page.Load'?'Page.Load内：処理後の観察':kind==='state'&&event==='Init.DataBind'?'Init内：候補をDataBind（復元前）':event;
