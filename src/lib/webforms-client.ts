import {trace,defaultConfig,type Config} from './webforms-model';
import type {LabKind} from '../content/webforms/types';
document.querySelectorAll<HTMLElement>('[data-wf-lab]').forEach(root=>{
 const kind=root.dataset.wfLab as LabKind,fields=[...root.querySelectorAll<HTMLSelectElement>('[data-field]')];
 let config:Config=defaultConfig(kind),steps=trace(kind),cursor=0;
 const el=<T extends Element>(selector:string)=>root.querySelector<T>(selector)!;
 const render=()=>{
  const step=steps[cursor];
  el('[data-step-status]').textContent=`${cursor+1} / ${steps.length}：${step.kind} ${step.event}（${step.request}）`;
  el('[data-step-note]').textContent=step.note;
  el('[data-values]').replaceChildren(...Object.entries(step.values).map(([key,value])=>{const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;div.append(dt,dd);return div;}));
  el('[data-log]').replaceChildren(...steps.slice(0,cursor+1).map(s=>{const li=document.createElement('li');li.textContent=`${s.kind}：${s.event}（${s.request}）`;return li;}));
  el('[data-comparison]').replaceChildren(...steps.map(s=>{const tr=document.createElement('tr');for(const value of [s.request,`${s.kind}：${s.event}`,Object.entries(s.values).map(([k,v])=>`${k}=${v}`).join(' / '),s.note]){const td=document.createElement('td');td.textContent=value;tr.append(td);}return tr;}));
  el<HTMLButtonElement>('[data-action="next"]').disabled=cursor===steps.length-1;
  el<HTMLButtonElement>('[data-action="all"]').disabled=cursor===steps.length-1;
 };
 fields.forEach(f=>f.addEventListener('change',()=>{config=Object.fromEntries(fields.map(x=>[x.dataset.field!,x.value]));steps=trace(kind,config);cursor=0;render();}));
 root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(button=>button.addEventListener('click',()=>{
  if(button.dataset.action==='reset'){config=defaultConfig(kind);fields.forEach(f=>f.value=config[f.dataset.field!]);steps=trace(kind,config);cursor=0;}
  else cursor=button.dataset.action==='all'?steps.length-1:Math.min(cursor+1,steps.length-1);
  render();
 }));render();
});
