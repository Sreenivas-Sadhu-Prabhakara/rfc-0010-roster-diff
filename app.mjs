import {preset,compare,report} from './core.mjs';
import {$,el,table,download} from './share.mjs';
let current,labels={before:'',after:''};
function renderComparison(){
  if(!current?.valid){$('comparison').replaceChildren();return;}
  const filter=$('filter').value;
  const rows=current.changes.filter(c=>filter==='all'||(filter==='changes'?c.kind!=='unchanged':c.kind===filter));
  table($('comparison'),['Site key','Change','Earlier contact','Later contact'],rows.map(c=>[c.site,c.kind,c.before||'—',c.after||'—']),`${rows.length} site(s) in this view`);
}
function update(){
  try {
    current=compare($('before').value,$('after').value);$('error').textContent='';
    $('export').disabled=!current.valid;
    $('issues').replaceChildren(...current.issues.map(i=>el('li',`${i.side} · line ${i.line}: ${i.message}`)));
    for(const id of ['added','removed','changed'])$(id).textContent=current.valid?current.counts[id]:'—';
    $('status').textContent=current.valid ? `${current.beforeCount} → ${current.afterCount} sites. ${current.counts.unchanged} unchanged. Contact text changes do not prove a change of person.` : `${current.issues.length} input issue(s). Comparison paused until keys and rows are unambiguous.`;
    renderComparison();
  }catch(error){current=null;$('error').textContent=error.message;$('status').textContent='Correct the input to compare the rosters.';$('export').disabled=true;for(const id of ['added','removed','changed'])$(id).textContent='—';$('issues').replaceChildren();$('comparison').replaceChildren();}
}
function load(side){
  const p=preset(Number($(side+'-preset').value));$(side).value=p.text;
  labels[side]=`RFC ${p.number}${p.number===16?' (derived from RFC 10 + MIT)':''} · ${p.date}`;
  $(side+'-label').textContent=labels[side];$(side+'-note').textContent=p.note;
}
for(const side of ['before','after']){
  $('load-'+side).addEventListener('click',()=>{load(side);update();});
  $(side).addEventListener('input',()=>{labels[side]=`Custom ${side==='before'?'earlier':'later'} roster (edited; unverified)`;$(side+'-label').textContent=labels[side];$(side+'-note').textContent='Custom input. Snapshot provenance no longer applies to these edits.';update();});
}
$('filter').addEventListener('change',renderComparison);
$('export').addEventListener('click',()=>{if(current?.valid)download(report(current,labels.before,labels.after),'rfc-0010-roster-comparison.txt');});
load('before');load('after');update();
