import {trace,defaultConfig,type Config} from './webforms-model';
import type {LabKind} from '../content/webforms/types';
import {eventLabel} from '../content/webforms/lab-guides';
document.querySelectorAll<HTMLElement>('[data-wf-lab]').forEach(root=>{
 const kind=root.dataset.wfLab as LabKind,fields=[...root.querySelectorAll<HTMLSelectElement>('[data-field]')];
 let config:Config=defaultConfig(kind),steps=trace(kind),cursor=0;
 const el=<T extends Element>(selector:string)=>root.querySelector<T>(selector)!;
 const render=()=>{
  const step=steps[cursor];
  el('[data-step-status]').textContent=root.dataset.intro&&cursor===0?'まず「最後まで進む」で結果を確かめます。':root.dataset.intro==='postback'&&cursor===steps.length-1?`${config.request==='initial'?'初回GET':'PostBack'}：Page.Loadあり${config.request==='postback'?' / Button.Clickあり':' / Button.Clickなし'}`:root.dataset.intro==='viewstate'&&cursor===steps.length-1?`ViewState${config.viewstate==='on'?'有効':'無効'}：TextとLabelの結果を比較`:`${cursor+1} / ${steps.length}：${step.kind} ${eventLabel(kind,step.event)}（${step.request}）`;
  el('[data-step-note]').textContent=root.dataset.intro==='postback'?'この導入では、Loadの有無と送信後のTextだけを確認します。':root.dataset.intro==='viewstate'?'Textは今回の送信値、Labelは前回の表示状態として比較します。':step.note;
  el('[data-values]').replaceChildren(...Object.entries(step.values).filter(([key])=>root.dataset.intro==='viewstate'?['Text','Label'].includes(key):root.dataset.intro==='postback'?key==='Text':true).map(([key,value])=>{const div=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=key;dd.textContent=value;div.append(dt,dd);return div;}));
  root.querySelector('[data-log]')?.replaceChildren(...steps.slice(0,cursor+1).map(s=>{const li=document.createElement('li');li.textContent=`${s.kind}：${eventLabel(kind,s.event)}（${s.request}）`;return li;}));
  el('[data-comparison]').replaceChildren(...steps.map(s=>{const tr=document.createElement('tr');for(const value of [s.request,`${s.kind}：${eventLabel(kind,s.event)}`,Object.entries(s.values).map(([k,v])=>`${k}=${v}`).join(' / '),s.note]){const td=document.createElement('td');td.textContent=value;tr.append(td);}return tr;}));
  const next=root.querySelector<HTMLButtonElement>('[data-action="next"]');if(next)next.disabled=cursor===steps.length-1;
  el<HTMLButtonElement>('[data-action="all"]').disabled=cursor===steps.length-1;
  const inactive=kind==='lifecycle'&&config.request==='initial'?'初回GETではPOSTするTextの条件は使いません。':kind==='navigation'&&config.method==='redirect'?'RedirectではTransferのpreserveForm条件は使いません。':'';
  el('[data-inactive-note]').textContent=inactive;
  fields.forEach(f=>f.disabled=(kind==='lifecycle'&&config.request==='initial'&&f.dataset.field==='input')||(kind==='navigation'&&config.method==='redirect'&&f.dataset.field==='preserve'));
 };
 fields.forEach(f=>f.addEventListener('change',()=>{config=Object.fromEntries(fields.map(x=>[x.dataset.field!,x.value]));steps=trace(kind,config);cursor=0;render();}));
 root.querySelectorAll<HTMLButtonElement>('[data-action]').forEach(button=>button.addEventListener('click',()=>{
  if(button.dataset.action==='reset'){config=defaultConfig(kind);fields.forEach(f=>f.value=config[f.dataset.field!]);steps=trace(kind,config);cursor=0;}
  else if(button.dataset.action==='compare'){
   // Always compare from the documented baseline, so earlier advanced edits
   // cannot silently turn this into a multi-condition comparison.
   const key=button.dataset.guideField!,after=button.dataset.guideAfter!,before=button.dataset.guideBefore!;
   const value=config[key]===after?before:after;config={...defaultConfig(kind),[key]:value};fields.forEach(f=>f.value=config[f.dataset.field!]);steps=trace(kind,config);cursor=steps.length-1;
  }else cursor=button.dataset.action==='all'?steps.length-1:Math.min(cursor+1,steps.length-1);
  render();
 }));render();
});
