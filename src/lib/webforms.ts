import {webformsLessons} from '../content/webforms/course.ts';
import {webformsMissions} from '../content/webforms/missions.ts';
import {legacyLessons,legacyMissions,isLegacy} from '../content/webforms/legacy.ts';
export {webformsLessons,webformsMissions,legacyLessons,legacyMissions,isLegacy};
export {legacyMap} from '../content/webforms/legacy-map.ts';
export {units} from '../content/webforms/types.ts';
export {sources,baseline} from '../content/webforms/sources.ts';
export const webformsFlow=Array.from({length:9},(_,unit)=>[...webformsLessons.filter(l=>l.unit===unit),...webformsMissions.filter(m=>m.unit===unit)]).flat();
export const allWebforms=[...webformsFlow,...legacyLessons,...legacyMissions];
export function webformsPath(id:string){const l=allWebforms.find(x=>x.id===id);if(!l)throw Error('未知の教材 '+id);return /-m\d+$/.test(id)?`/webforms/exercises/${id}/`:`/webforms/unit-${l.unit}/${id}/`;}
export function webformsToc(id:string){return /-m\d+$/.test(id)?[{slug:'evidence',text:'事実と証拠'},{slug:'assignment',text:'調査票を作る'},{slug:'practice',text:'比較・確認'},{slug:'answer',text:'参考方針'},{slug:'sources',text:'関連資料'}]:[{slug:'goals',text:'学ぶこと'},{slug:'mechanism',text:'例を読む'},{slug:'practice',text:'確かめる'},{slug:'quiz',text:'確認問題'},{slug:'sources',text:'関連資料'}];}
