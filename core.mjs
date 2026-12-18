// Historical institution keys are editorial conveniences, not identities specified by the RFCs.
const base = [
  ['ucla','Steve Crocker'],['ucsb','Ron Stoughton'],['sri','Elmer Shapiro'],
  ['utah','Steve Carr'],['rand','John Haefner'],['ll','Paul Rovner'],
  ['bbn','Bob Kahn'],['arpa','Larry Roberts'],['sdc','Jerry Cole']
];
export function preset(number) {
  if (![10,16,24,27,30].includes(number)) throw new RangeError('Unknown historical snapshot.');
  let rows=base.map(r=>r.slice());
  if(number>=16) rows.push(['mit','Abhai Bhushan']);
  if(number>=24) { rows=rows.map(([s,c])=>[s,s==='sri'?'Bill English':c]); rows.push(['mitre','Kim Fry']); }
  if(number>=27) { rows=rows.map(([s,c])=>[s,s==='sdc'?'Gerry Cole':c]); rows.push(['raytheon',"Thomas O'Sullivan"]); }
  if(number>=30) { rows=rows.map(([s,c])=>[s,s==='mitre'?'Jim Fry':s==='rand'?'John Heafner':c]); rows.push(['carnegie-mellon','Nico Haberman'],['stanford','Robert Sproull']); }
  const dates={10:'29 July 1969',16:'27 August 1969',24:'21 November 1969',27:'9 December 1969',30:'4 February 1970'};
  const notes={
    10:'Names follow the DISTRIBUTION list, not expanded address headings. Historical contacts only.',
    16:'Derived snapshot: RFC 10 roster plus the MIT addition in RFC 16. RFC 16 itself is not a full roster.',
    24:'UCSB key follows the address block; the distribution line prints ECSB. Other keys normalize institution spelling.',
    27:'SDC key follows the address block; the distribution line prints SDS. Cole spelling follows the distribution list.',
    30:'Contact spelling follows the distribution list, including Jim Fry and John Heafner. Spelling changes do not establish a change of person.'
  };
  return {number,date:dates[number],note:notes[number],text:rows.map(r=>r.join(' | ')).join('\n'),url:`https://www.rfc-editor.org/rfc/rfc${number}.txt`};
}
export function parseRoster(text) {
  if(typeof text!=='string' || text.length>20000 || text.split('\n').length>250)
    throw new RangeError('Use at most 250 lines and 20,000 characters per roster.');
  const rows=[],issues=[],seen=new Set();
  text.split(/\r?\n/).forEach((raw,i)=>{
    if(!raw.trim()) return;
    const p=raw.split('|').map(s=>s.trim());
    if(p.length!==2 || !/^[A-Za-z0-9_-]{1,40}$/.test(p[0]) || !p[1] || p[1].length>100 || /[\u0000-\u001f\u007f]/.test(p[1])) {
      issues.push({line:i+1,message:'Use site-key | contact, with a 1–40 character letter/digit/_/- key and a 1–100 character contact.'}); return;
    }
    const site=p[0].toLowerCase(),contact=p[1].replace(/\s+/g,' ');
    if(seen.has(site)) issues.push({line:i+1,message:`Duplicate site key ${site}; choose one contact entry per site.`});
    seen.add(site); rows.push({site,contact,line:i+1});
  });
  return {rows,issues};
}
export function compare(before,after) {
  const a=parseRoster(before),b=parseRoster(after);
  const issues=[...a.issues.map(i=>({...i,side:'before'})),...b.issues.map(i=>({...i,side:'after'}))];
  if(issues.length) return {valid:false,issues,changes:[],beforeCount:null,afterCount:null};
  const old=new Map(a.rows.map(r=>[r.site,r.contact])), next=new Map(b.rows.map(r=>[r.site,r.contact]));
  const changes=[...new Set([...old.keys(),...next.keys()])].sort().map(site=>({site,before:old.get(site)??'',after:next.get(site)??'',
    kind:!old.has(site)?'added':!next.has(site)?'removed':old.get(site)!==next.get(site)?'changed':'unchanged'}));
  const counts={added:0,removed:0,changed:0,unchanged:0}; for(const c of changes) counts[c.kind]++;
  return {valid:true,issues:[],changes,counts,beforeCount:old.size,afterCount:next.size};
}
export function report(r,beforeLabel='Custom earlier roster',afterLabel='Custom later roster') {
  if(!r.valid) throw new Error('Resolve roster errors before exporting a comparison.');
  return ['ROSTER CHANGE DESK — REVIEW SHEET',`${beforeLabel} → ${afterLabel}`,
    `Sites: ${r.beforeCount} → ${r.afterCount}; added ${r.counts.added}; removed ${r.counts.removed}; contact text changed ${r.counts.changed}; unchanged ${r.counts.unchanged}.`,
    ...r.changes.map(c=>`${c.kind.toUpperCase()} | ${c.site} | ${c.before||'(absent)'} → ${c.after||'(absent)'}`),
    'Matching uses lower-case site keys and whitespace-normalized contact text. Spelling changes do not prove a different person.',
    'Historical presets are snapshots, not current contacts. Custom rosters are unverified. This tool sends nothing.',
    'RFC 10 is status UNKNOWN, Legacy; obsoleted by RFC 16 and updated by RFCs 24, 27 and 30.',
    'Source: https://www.rfc-editor.org/rfc/rfc10.txt'].join('\n');
}
