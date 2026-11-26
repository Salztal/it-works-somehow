import fs from 'node:fs';
import {webformsFlow,legacyLessons,legacyMissions,webformsPath} from '../src/lib/webforms.ts';
fs.mkdirSync(new URL('../src/generated/',import.meta.url),{recursive:true});
const active=webformsFlow.map(l=>({id:l.id,number:l.number,title:l.title,description:l.description,unit:l.unit,section:/-m\d+$/.test(l.id)?'exercises':`unit-${l.unit}`,path:webformsPath(l.id),archived:false}));
const legacy=[...legacyLessons,...legacyMissions].map(l=>({id:l.id,number:l.number,title:`旧版 ${l.number}：${l.title}`,description:'旧版の内容と記録を保持。新教材への対応案内があります。'+l.description,unit:l.unit,section:'legacy',path:webformsPath(l.id),archived:true}));
fs.writeFileSync(new URL('../src/generated/webforms-catalog.json',import.meta.url),JSON.stringify([...active,...legacy])+'\n');
