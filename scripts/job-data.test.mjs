import {test} from 'node:test';
import assert from 'node:assert/strict';
import {buildPublishedJobs,parseCSV,companyHeaders,vacancyHeaders} from './job-data.mjs';

const today='2026-12-22';
const company={...Object.fromEntries(companyHeaders.map(k=>[k,''])),id:'test-company',name:'Test Company',website:'https://example.com/',careers_url:'https://example.com/careers',application_hosts:'example.com',industry:'Technology',verified_on:'2026-12-20',verified_by:'Test reviewer',verification_notes:'Test evidence only'};
const job={...Object.fromEntries(vacancyHeaders.map(k=>[k,''])),id:'test-role',company_id:'test-company',title:'Test Role',location:'Pune',experience_min:'2',experience_max:'5',category:'Software',skills:'Python|SQL',summary:'Test summary',responsibilities:'Test responsibility',source_url:'https://example.com/careers/role',application_url:'https://example.com/careers/role',source_kind:'official_detail',status:'verified',verified_on:'2026-12-20',verified_by:'Test reviewer',verification_notes:'Test evidence only',application_checked_on:'2026-12-21',direct_application_confirmed:'yes',review_notes:'Private research note'};
test('CSV supports quoted commas, newlines and doubled quotes',()=>assert.deepEqual(parseCSV('\uFEFFid,name\r\n1,"A, ""B""\nC"\r\n',['id','name']),[{id:'1',name:'A, "B"\nC'}]));
test('CSV refuses changed/missing headers',()=>assert.throws(()=>parseCSV('wrong\nfoo',['id']),/columns/));
test('only verified role projects public fields',()=>{
  const [published]=buildPublishedJobs([company],[job],today);
  assert.equal(published.id,job.id);assert.equal(published.expiresOn,'2027-01-04');
  assert.equal(published.experienceMin,2);assert.deepEqual(published.skills,['Python','SQL']);
  assert.ok(!JSON.stringify(published).includes('Private research note'));
  assert.ok(!JSON.stringify(published).includes('Test reviewer'));
});
test('shortlisted, pending, closed and rejected roles never publish',()=>{
  const others=['shortlisted','pending','closed','rejected'].map(status=>({...job,id:'test-'+status,status}));
  assert.deepEqual(buildPublishedJobs([company],others,today),[]);
});
test('incomplete human review blocks publication',()=>{
  assert.throws(()=>buildPublishedJobs([{...company,verified_by:''}],[job],today),/company verification/);
  assert.throws(()=>buildPublishedJobs([company],[{...job,verified_on:''}],today),/role verification/);
  assert.throws(()=>buildPublishedJobs([company],[{...job,direct_application_confirmed:'no'}],today),/human must confirm/);
});
test('wrong host and invalid link blocked',()=>{
  assert.throws(()=>buildPublishedJobs([company],[{...job,application_url:'https://example.com.evil.test/role'}],today),/allowed official/);
  assert.throws(()=>buildPublishedJobs([company],[{...job,application_url:'javascript:alert(1)'}],today),/missing or invalid/);
});
test('expired and stale application checks are hidden',()=>{
  assert.deepEqual(buildPublishedJobs([company],[{...job,closing_date:'2026-12-21'}],today),[]);
  assert.deepEqual(buildPublishedJobs([company],[{...job,application_checked_on:'2026-12-01'}],today),[]);
});
test('date and range validation',()=>{
  assert.throws(()=>buildPublishedJobs([company],[{...job,application_checked_on:'2026-12-23'}],today),/check date/);
  assert.throws(()=>buildPublishedJobs([company],[{...job,experience_min:'5',experience_max:'2'}],today),/experience range/);
});
test('duplicate job IDs blocked',()=>assert.throws(()=>buildPublishedJobs([company],[job,job],today),/duplicate job ID/));

test('official listing fallback is labelled, not treated as direct',()=>{
  const listing={...job,source_kind:'official_listing',source_url:'https://example.com/careers',application_url:'https://example.com/careers',direct_application_confirmed:'no'};
  assert.equal(buildPublishedJobs([company],[listing],today)[0].applicationKind,'official_listing');
  assert.throws(()=>buildPublishedJobs([company],[{...listing,direct_application_confirmed:'yes'}],today),/must not be described/);
});
test('company-posted LinkedIn link is original listing and not an employer domain',()=>{
  const link='https://in.linkedin.com/jobs/view/test-role-123456';
  const post={...job,source_kind:'company_linkedin',source_url:link,application_url:link};
  assert.equal(buildPublishedJobs([company],[post],today)[0].applicationKind,'company_linkedin');
  assert.throws(()=>buildPublishedJobs([company],[{...post,application_url:'https://linkedin.com.evil.test/jobs/view/test-role'}],today),/original company LinkedIn/);
});
