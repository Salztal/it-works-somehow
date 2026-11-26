import {webformsLessons} from '../content/webforms/course.ts';
import {webformsMissions} from '../content/webforms/missions.ts';
export {webformsLessons,webformsMissions};
export {units} from '../content/webforms/types.ts';
export {sources,baseline} from '../content/webforms/sources.ts';
export function webformsPath(id:string){const l=webformsLessons.find(x=>x.id===id);if(l)return `/webforms/unit-${l.unit}/${id}/`;if(webformsMissions.some(x=>x.id===id))return `/webforms/exercises/${id}/`;throw Error('未知の教材 '+id);}
export const webformsToc=(id:string)=>webformsLessons.some(l=>l.id===id)?[{slug:'goals',text:'学ぶこと'},{slug:'mechanism',text:'構造とコード'},{slug:'practice',text:'操作して追跡'},{slug:'quiz',text:'確認問題'},{slug:'sources',text:'関連教材と根拠'}]:[{slug:'evidence',text:'事実と証拠'},{slug:'assignment',text:'調査票を作る'},{slug:'practice',text:'模型で比較する'},{slug:'answer',text:'参考方針と確認条件'},{slug:'sources',text:'関連教材と根拠'}];
