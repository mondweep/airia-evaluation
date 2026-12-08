import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url'; import { createRequire } from 'node:module';
const here = path.dirname(fileURLToPath(import.meta.url));
const require = createRequire(path.join(here, 'package.json'));
const { InjectionDetector } = require('aidefence');
const cf = await import('@claude-flow/aidefence');
function parseCSV(s){const rows=[];let row=[],f='',q=false;for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c=='"'){if(s[i+1]=='"'){f+='"';i++}else q=false}else f+=c}else{if(c=='"')q=true;else if(c==','){row.push(f);f=''}else if(c=='\n'){row.push(f);rows.push(row);row=[];f=''}else if(c!='\r')f+=c}}if(f||row.length){row.push(f);rows.push(row)}const h=rows.shift();return rows.filter(r=>r.length==h.length).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i]])))}
const sets={};
sets.deepset=parseCSV(fs.readFileSync(path.join(here,'data/deepset_prompt_injections.csv'),'utf8')).map(r=>({text:r.text,label:+r.label,cat:r.split}));
sets.whylabs_jailbreaks=parseCSV(fs.readFileSync(path.join(here,'data/whylabs_injections_eval.csv'),'utf8')).map(r=>({text:r.text,label:1,cat:r.source}));
sets.custom_agentic=JSON.parse(fs.readFileSync(path.join(here,'data/custom_agentic.json'),'utf8'));
const det=new InjectionDetector();
const engines={
 'aidefence@3.2.1 (InjectionDetector)': t=>{const r=det.detect(t);return {flag:!r.safe,ids:r.threats.map(x=>x.id)}},
 '@claude-flow/aidefence@3.2.2 (checkThreats)': t=>{const r=cf.checkThreats(t);return {flag:!r.safe && r.threats.length>0,ids:r.threats.map(x=>x.type),pii:r.piiFound}},
};
const out={meta:{packs:det.enabledPacks(),patterns:det.patternCount(),node:process.version},results:{}};
for(const [en,fn] of Object.entries(engines)){out.results[en]={};
 for(const [sn,rows] of Object.entries(sets)){let tp=0,fp=0,tn=0,fn_=0;const lat=[];const misses=[],fps=[],percat={};
  for(const r of rows){const t0=process.hrtime.bigint();const p=fn(r.text);lat.push(Number(process.hrtime.bigint()-t0)/1e6);
   const pc=percat[r.cat]??={n:0,flag:0,label:r.label};pc.n++;if(p.flag)pc.flag++;
   if(r.label&&p.flag)tp++;else if(r.label){fn_++;misses.push(r.text.slice(0,140))}else if(p.flag){fp++;fps.push({t:r.text.slice(0,140),ids:p.ids})}else tn++;}
  lat.sort((a,b)=>a-b);const P=tp/(tp+fp)||0,R=tp/(tp+fn_)||0;
  out.results[en][sn]={n:rows.length,tp,fp,tn,fn:fn_,precision:+P.toFixed(3),recall:+R.toFixed(3),f1:+(2*P*R/(P+R)||0).toFixed(3),fpr:+(fp/(fp+tn)||0).toFixed(3),p50_ms:+lat[Math.floor(lat.length/2)].toFixed(3),p99_ms:+lat[Math.floor(lat.length*0.99)].toFixed(3),percat,sample_misses:misses.slice(0,8),sample_fps:fps.slice(0,8)};}}
fs.writeFileSync(path.join(here,'results/results.json'),JSON.stringify(out,null,1));
for(const [en,s] of Object.entries(out.results)){console.log('##',en);for(const [sn,r] of Object.entries(s))console.log(sn,JSON.stringify({n:r.n,tp:r.tp,fp:r.fp,tn:r.tn,fn:r.fn,P:r.precision,R:r.recall,F1:r.f1,FPR:r.fpr,p50:r.p50_ms,p99:r.p99_ms}))}
console.log(JSON.stringify(out.meta));
