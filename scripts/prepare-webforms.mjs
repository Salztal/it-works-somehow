import fs from 'node:fs';
import {webformsLessons} from '../src/content/webforms/course.ts';
import {webformsMissions} from '../src/content/webforms/missions.ts';
fs.mkdirSync(new URL('../src/generated/',import.meta.url),{recursive:true});
fs.writeFileSync(new URL('../src/generated/webforms-catalog.json',import.meta.url),JSON.stringify([...webformsLessons,...webformsMissions].map(l=>{const section=l.id.startsWith('wf-m')?'exercises':`unit-${l.unit}`;return {id:l.id,number:l.number,title:l.title,description:l.description,section,path:`/webforms/${section}/${l.id}/`};}))+'\n');
