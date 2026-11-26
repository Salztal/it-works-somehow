import {q} from '../test-design/types.ts';
export {q};
export type Question = ReturnType<typeof q>;
export type Section = {title:string; paragraphs:string[]; code?:string; rows?:string[][]; file?:string; focus?:string; output?:string; detail?:boolean; diagram?:string[]};
export type Lesson = {id:string;number:string;unit:number;title:string;description:string;goals:string[];sections:Section[];quiz:Question[];sources:string[];lab?:LabKind;related:string[];prerequisites?:string[];terms?:string[];level?:'入門'|'基礎'|'応用'|'発展';load?:'低'|'中'|'高';origins?:string[]};
export type Mission = {id:string;number:string;unit:number;title:string;description:string;evidence:string[];tasks:string[];answer:string[];acceptance:string[];sources:string[];lab?:LabKind;related:string[];example?:string;prerequisites?:string[];evidenceLinks?:string[];labLinks?:LabKind[]};
export type LabKind = 'lifecycle'|'master'|'basepage'|'state'|'navigation';
export const units=['はじめての開発環境','WebアプリとVB.NETの入口','VB.NETの基礎','Web Formsの画面','PostBackと状態管理','Master Pageとライフサイクル','独自BasePageとイベント処理','画面遷移・検証・表示','既存システムの読解'];
