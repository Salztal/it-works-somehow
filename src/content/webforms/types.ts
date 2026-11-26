import {q} from '../test-design/types.ts';
export {q};
export type Question = ReturnType<typeof q>;
export type Section = {title:string; paragraphs:string[]; code?:string; rows?:string[][]};
export type Lesson = {id:string;number:string;unit:number;title:string;description:string;goals:string[];sections:Section[];quiz:Question[];sources:string[];lab:LabKind;related:string[]};
export type Mission = {id:string;number:string;unit:number;title:string;description:string;evidence:string[];tasks:string[];answer:string[];acceptance:string[];sources:string[];lab:LabKind;related:string[]};
export type LabKind = 'lifecycle'|'master'|'basepage'|'state'|'navigation';
export const units=['VB.NETと.NET Framework','Web Formsの基本構造','Master Pageとライフサイクル','継承と画面制御','既存システムの読解・保守'];
