import test from 'node:test';
import assert from 'node:assert/strict';
import {preset,parseRoster,compare,report} from '../core.mjs';
test('RFC 10 to derived RFC 16 snapshot adds only MIT',()=>{
  const r=compare(preset(10).text,preset(16).text);
  assert.equal(r.beforeCount,9); assert.equal(r.afterCount,10);
  assert.deepEqual(r.counts,{added:1,removed:0,changed:0,unchanged:9});
  assert.equal(r.changes.find(c=>c.kind==='added').site,'mit');
  assert.match(preset(16).note,/Derived snapshot/);
});
test('successor snapshots have documented growth and contact text changes',()=>{
  assert.deepEqual([10,16,24,27,30].map(n=>parseRoster(preset(n).text).rows.length),[9,10,11,12,14]);
  const r=compare(preset(10).text,preset(30).text);
  assert.equal(r.counts.added,5); assert.equal(r.counts.changed,3); // SRI, Cole, Haefner spelling
  assert.ok(r.changes.some(c=>c.site==='rand'&&c.after==='John Heafner'));
});
test('RFC 27 to 30 includes Kim/Jim spelling without inferring identity',()=>{
  const r=compare(preset(27).text,preset(30).text);
  assert.equal(r.changes.find(c=>c.site==='mitre').kind,'changed');
  assert.match(report(r),/do not prove a different person/);
});
test('addition, removal and contact change stay distinct',()=>{
  const r=compare('a | Alex\nb | Bea','b | Bo\nc | Cam');
  assert.deepEqual(r.changes.map(c=>[c.site,c.kind]),[['a','removed'],['b','changed'],['c','added']]);
});
test('site matching is case-insensitive; contact casing changes remain visible',()=>{
  assert.equal(compare('UCLA | Steve  Crocker','ucla | Steve Crocker').counts.unchanged,1);
  assert.equal(compare('ucla | Steve','ucla | STEVE').counts.changed,1);
});
test('reordered identical rosters and blank lines create no differences',()=>{
  const r=compare('b | B\r\na | A','\na | A\nb | B\n');
  assert.equal(r.counts.unchanged,2); assert.equal(r.counts.changed,0);
});
test('duplicate keys stop the comparison instead of choosing a contact silently',()=>{
  const r=compare('ucla | A\nUCLA | B','ucla | C');
  assert.equal(r.valid,false); assert.deepEqual(r.changes,[]);
  assert.equal(r.issues[0].line,2); assert.equal(r.issues[0].side,'before');
  assert.throws(()=>report(r),/Resolve/);
});
test('blank rosters mean no sites and support all-added or all-removed comparisons',()=>{
  assert.equal(compare('','').valid,true);
  assert.equal(compare('','a | A').counts.added,1);
  assert.equal(compare('a | A','').counts.removed,1);
});
test('extra delimiters, empty contacts, invalid keys and controls are errors',()=>{
  for(const s of ['a |','a | b | c','space key | A','a | x\u0000']) assert.equal(parseRoster(s).issues.length,1);
});
test('limits reject large input and unknown preset without truncation',()=>{
  assert.throws(()=>parseRoster('a'.repeat(20001)),RangeError);
  assert.throws(()=>parseRoster('\n'.repeat(250)),RangeError);
  assert.throws(()=>preset(11),RangeError);
});
test('preset calls do not share mutable roster state',()=>{
  const a=preset(10); a.text='changed'; assert.equal(parseRoster(preset(10).text).rows.length,9);
});
test('user markup stays literal in exported text',()=>{
  const r=compare('','lab | <b>A</b>'); assert.match(report(r),/<b>A<\/b>/);
});
