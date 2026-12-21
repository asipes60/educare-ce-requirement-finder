import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {createRequirementLookup} from '../src/ce-finder.mjs';
import {courseEligibility} from '../docs/research/course-eligibility-evidence.mjs';

const cache=JSON.parse(readFileSync(new URL('../public/requirements.json',import.meta.url),'utf8'));
const lookup=createRequirementLookup(cache.records).lookupRequirement;

test('New Mexico social-work summary uses the replacement rule and current board guidance',()=>{
 const result=lookup('NM','lcsw-lisw');
 const summary=result.requirementSummary.join('\n');
 assert.equal(result.totalHours,30);
 assert.match(summary,/23.*board.approved/i);
 assert.match(summary,/3.*professional ethics/i);
 assert.match(summary,/7.*self.directed/i);
 assert.match(summary,/four years/i);
 assert.equal(result.lastReviewed,'2026-10-21');
 assert.equal(result.courseMatches.length,0);
 assert.ok(result.sourceUrls.some(x=>x.includes('c02857fb-a2cc-4f8a-bf94-e405760b12e9')));
});

test('Arizona requirements distinguish current reporting choice and future technology hours',()=>{
 for(const licenseKey of ['lpc-lpcc-lmhc','lmft','lcsw-lisw']){
  const result=lookup('AZ',licenseKey);
  const summary=result.requirementSummary.join('\n');
  assert.equal(result.totalHours,30);
  assert.match(summary,/Cultural considerations in psychotherapy/i);
  assert.match(summary,/CE Broker is optional/i);
  assert.match(summary,/January 1, 2027/);
  assert.equal(result.lastReviewed,'2026-10-21');
  const gate=courseEligibility.find(x=>x.stateCode==='AZ'&&x.licenseKey===licenseKey);
  assert.equal(gate.providerAcceptance.status,'recognized');
  assert.equal(gate.status,'verified');
  assert.equal(gate.reviewedAt,'2026-12-05');
  assert.equal(result.courseMatches.length,8);
 }
});

test('Texas records state the combined other-provider allocation without calling it an online cap',()=>{
 for(const [licenseKey,cap] of [['lpc-lpcc-lmhc',12],['lmft',15],['lcsw-lisw',15]]){
  const result=lookup('TX',licenseKey);
  const summary=result.requirementSummary.join('\n');
  assert.match(summary,new RegExp(`at most ${cap} hours`,'i'));
  assert.match(summary,/combined with all other providers/i);
  assert.match(summary,/not an online.course cap/i);
  assert.match(summary,/CE Broker/i);
  assert.equal(result.lastReviewed,'2026-10-21');
  assert.deepEqual(result.courseMatches.map(x=>x.id),['nbcc-hipaa-ferpa-school-based','nbcc-counseling-systems','nbcc-crisis-assessment-schools','nbcc-telehealth-in-schools','nbcc-counseling-theories','nbcc-measurement-based-care','nbcc-iep-504-school-based','nbcc-school-avoidance']);
  assert.ok(result.courseMatches.every(x=>x.categoryCredit===null));
  assert.equal(courseEligibility.find(x=>x.stateCode==='TX'&&x.licenseKey===licenseKey).providerAcceptance.status,'recognized');
 }
});

test('December 2026 published courses appear only through verified evidence gates as general CE',()=>{
 for(const record of cache.records){
  const result=lookup(record.stateCode,record.licenseKey);
  const gate=courseEligibility.find(x=>x.stateCode===record.stateCode&&x.licenseKey===record.licenseKey);
  for(const id of ['nbcc-crisis-assessment-schools','nbcc-telehealth-in-schools','nbcc-counseling-theories','nbcc-measurement-based-care','nbcc-iep-504-school-based','nbcc-school-avoidance']){
   const match=result.courseMatches.find(x=>x.id===id);
   assert.equal(Boolean(match),record.status==='verified'&&gate?.status==='verified'&&gate.courseIds.includes(id),record.stateCode+':'+record.licenseKey+':'+id);
   if(match){assert.equal(match.matchType,'general');assert.equal(match.categoryCredit,null);}
  }
 }
});

test('published Counseling Systems is restored only through verified evidence gates',()=>{
 for(const record of cache.records){
  const result=lookup(record.stateCode,record.licenseKey);
  const hasSystems=result.courseMatches.some(x=>x.id==='nbcc-counseling-systems');
  const gate=courseEligibility.find(x=>x.stateCode===record.stateCode&&x.licenseKey===record.licenseKey);
  assert.equal(hasSystems,record.status==='verified'&&gate?.status==='verified'&&gate.courseIds.includes('nbcc-counseling-systems'));
 }
});
