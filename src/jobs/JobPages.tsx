import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Briefcase, Building2, CalendarDays, CheckCircle, ChevronRight, FileText, MapPin, MessageCircle, Search, ShieldCheck, SlidersHorizontal, ThumbsDown, ThumbsUp, X } from 'lucide-react';
import { siteConfig } from '../config/site';
import { currentJobs, experienceLabel, formatDate } from './jobs';
import type { Job } from './jobs';
import './jobs.css';

function VerificationBadge() {
  return <span className="jobs-verified"><ShieldCheck size={16} aria-hidden="true"/>Halal Verified</span>;
}
function CompanyMark({company}:{company:Job['company']}) {
  const [failed,setFailed]=useState(false);
  return <div className="jobs-company-mark" aria-hidden="true">{company.logo&&!failed?<img src={company.logo} alt="" onError={()=>setFailed(true)}/>:<Building2 size={22}/>}</div>;
}
function JobCard({job}:{job:Job}) {
  return <article className="jobs-card">
    <div className="jobs-card-top"><CompanyMark company={job.company}/><div className="jobs-company-text"><span>{job.company.name}</span><span>{job.category}</span></div></div>
    <h2><a href={'/jobs/'+job.id}>{job.title}</a></h2>
    <VerificationBadge/>
    <div className="jobs-meta"><span><MapPin size={16} aria-hidden="true"/>{job.location}</span><span><Briefcase size={16} aria-hidden="true"/>{experienceLabel(job)}</span></div>
    <p className="jobs-card-summary">{job.summary}</p>
    <div className="jobs-tags">{job.skills.slice(0,4).map(s=><span key={s}>{s}</span>)}</div>
    <a className="jobs-card-link" href={'/jobs/'+job.id}>View Opportunity <ArrowRight size={17} aria-hidden="true"/></a>
  </article>;
}
const experienceOptions = [
  {value:'2-3',label:'2–3 years',min:2,max:3},
  {value:'3-5',label:'3–5 years',min:3,max:5},
  {value:'5-8',label:'5–8 years',min:5,max:8},
  {value:'8-12',label:'8–12 years',min:8,max:12},
  {value:'12+',label:'12+ years',min:12,max:Infinity},
];
function useCurrentJobs(){
  const [jobs,setJobs]=useState(currentJobs);
  useEffect(()=>{const refresh=()=>setJobs(currentJobs());const timer=window.setInterval(refresh,60_000);window.addEventListener('focus',refresh);return()=>{window.clearInterval(timer);window.removeEventListener('focus',refresh);};},[]);
  return jobs;
}
function initialFilter(name:string) {
  return new URLSearchParams(window.location.search).get(name)?.trim() || '';
}
const normaliseLocation = (text:string) => text.toLowerCase().replace(/bangalore/g,'bengaluru').replace(/gurgaon/g,'gurugram').trim();

function JobDirectory() {
  const jobs=useCurrentJobs();
  const [query,setQuery]=useState(()=>initialFilter('q'));
  const [experience,setExperience]=useState(()=>initialFilter('experience'));
  const [location,setLocation]=useState(()=>initialFilter('location'));
  const [category,setCategory]=useState(()=>initialFilter('category'));
  const [company,setCompany]=useState(()=>initialFilter('company'));
  const locations=useMemo(()=>Array.from(new Set(jobs.flatMap(j=>j.location.split(/\s*\/\s*/)))).sort(),[jobs]);
  const categories=useMemo(()=>Array.from(new Set(jobs.map(j=>j.category))).sort(),[jobs]);
  const companies=useMemo(()=>Array.from(new Map(jobs.map(j=>[j.company.id,j.company.name]))).sort((a,b)=>a[1].localeCompare(b[1])),[jobs]);
  const shown=useMemo(()=>jobs.filter(j=>{
    const matchText=[j.title,j.company.name,j.location,j.summary,j.category,...j.skills].join(' ').toLowerCase();
    const band=experienceOptions.find(e=>e.value===experience);
    return query.trim().toLowerCase().split(/\s+/).every(q=>matchText.includes(q))&&(!band||j.experienceMin<=band.max&&(j.experienceMax??Infinity)>=band.min)&&(!location.trim()||normaliseLocation(j.location).includes(normaliseLocation(location)))&&(!category||j.category===category)&&(!company||j.company.id===company);
  }),[jobs,query,experience,location,category,company]);
  useEffect(()=>{
    const params=new URLSearchParams();
    Object.entries({q:query.trim(),location:location.trim(),experience,category,company}).forEach(([key,value])=>{if(value)params.set(key,value);});
    const next='/jobs'+(params.size?'?'+params.toString():'');
    if(window.location.pathname+window.location.search!==next)window.history.replaceState(window.history.state,'',next);
  },[query,location,experience,category,company]);
  const reset=()=>{setQuery('');setExperience('');setLocation('');setCategory('');setCompany('');};
  const filtered=!!(query.trim()||experience||location.trim()||category||company);
  return <div className="jobs-page">
    <section className="jobs-hero jobs-directory-hero"><div className="container jobs-hero-content">
      <a href="/#find-jobs" className="jobs-back"><ArrowLeft size={16} aria-hidden="true"/> Back to Home</a>
      <h1>Verified <span>Halal Jobs.</span></h1>
      <p>Browse technology opportunities reviewed by Amanah Careers, and prepare before applying through the original vacancy platform.</p>
    </div></section>
    <section className="container jobs-content" aria-label="Verified halal job opportunities">
      <div className="jobs-search-panel">
        <div className="jobs-search-main">
          <label className="jobs-search-label"><Search size={20} aria-hidden="true"/><span className="jobs-sr-only">Search jobs</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search job title, company or skill"/>{query&&<button type="button" className="jobs-clear-search" onClick={()=>setQuery('')} aria-label="Clear search"><X size={18}/></button>}</label>
          <label className="jobs-search-label"><MapPin size={20} aria-hidden="true"/><span className="jobs-sr-only">Location</span><input value={location} onChange={e=>setLocation(e.target.value)} placeholder="City or location" list="directory-job-locations"/>{location&&<button type="button" className="jobs-clear-search" onClick={()=>setLocation('')} aria-label="Clear location"><X size={18}/></button>}</label>
          <datalist id="directory-job-locations">{locations.map(l=><option key={l} value={l}/>)}</datalist>
        </div>
        <div className="jobs-filters jobs-directory-filters">
          <label><span>Experience</span><select value={experience} onChange={e=>setExperience(e.target.value)}><option value="">All experience levels</option>{experienceOptions.map(e=><option key={e.value} value={e.value}>{e.label}</option>)}</select></label>
          <label><span>Job category</span><select value={category} onChange={e=>setCategory(e.target.value)}><option value="">All categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select></label>
          <label><span>Company</span><select value={company} onChange={e=>setCompany(e.target.value)}><option value="">All companies</option>{companies.map(([id,name])=><option key={id} value={id}>{name}</option>)}</select></label>
        </div>
      </div>
      <div className="jobs-results"><p aria-live="polite"><strong>{shown.length}</strong> verified {shown.length===1?'opportunity':'opportunities'}{filtered?' found':' available'}</p>{filtered&&<button type="button" className="jobs-reset" onClick={reset}><SlidersHorizontal size={15}/> Clear filters</button>}</div>
      {shown.length>0?<div className="jobs-grid">{shown.map(job=><JobCard key={job.id} job={job}/>)}</div>:
        <div className="jobs-empty"><div className="jobs-empty-icon">{filtered?<Search size={30}/>:<ShieldCheck size={34}/>}</div>
          <h2>{filtered?'No matching verified opportunities':'No verified opportunities available right now'}</h2>
          <p>{filtered?'Try a different job title or location, or browse all available verified jobs.':'New verified opportunities will appear here as they become available. Please check back soon.'}</p>
          {filtered?<a href="/jobs" className="button button-primary"><ShieldCheck size={18}/>View All Verified Halal Jobs <ArrowRight size={17}/></a>:<a href="/#find-jobs" className="button button-secondary"><ArrowLeft size={17}/>Back to job search</a>}
        </div>}
    </section>
  </div>;
}
function ApplicationGuide({job}:{job:Job}) {
  const isListing=job.applicationKind==='official_listing';
  const isLinkedIn=job.applicationKind==='company_linkedin';
  const applyLabel=isListing?'Find This Vacancy on Employer Site':isLinkedIn?'Apply on LinkedIn':'Apply for This Vacancy';
  const applyNote=isListing?'This opens the employer’s official vacancy list. Search for '+(job.referenceId?'job ID '+job.referenceId:'“'+job.title+'”')+' to find the opportunity.':isLinkedIn?'Opens the original company-posted LinkedIn vacancy.':'Apply directly on the employer’s official application platform.';
  const resumeMessage = [
    'Hi Amanah Careers! I came across your website and would like to get free personalised resume assistance for a job opportunity. Could you please guide me on how to get started?',
    '',
    'Job: '+job.title,
    'Company: '+job.company.name,
    'Vacancy link: '+siteConfig.website+'/jobs/'+job.id,
  ].join('\n');
  const resumeSupportUrl = 'https://wa.me/'+siteConfig.contact.phone.replace(/\D/g,'')+'?text='+encodeURIComponent(resumeMessage);
  const subject=encodeURIComponent('Job feedback — '+job.title+' — '+job.company.name);
  const feedback=(answer:string)=>'mailto:'+siteConfig.contact.email+'?subject='+subject+'&body='+encodeURIComponent('Was this opportunity helpful? '+answer+'\nVacancy: '+job.title+'\nCompany: '+job.company.name+'\nApplication link: '+job.applicationUrl+'\n\nAdditional feedback: ');
  return <section className="jobs-guide" aria-labelledby="before-apply">
    <div className="jobs-guide-intro"><div className="jobs-guide-icon"><FileText size={24}/></div><div><h2 id="before-apply">Before applying</h2><p>Don't apply directly with an outdated or generic resume. Build an ATS-friendly resume tailored to this vacancy.</p></div></div>
    <ul className="jobs-tips">
      {['Read the job requirements carefully and highlight relevant skills you actually have.','Use a clean, single-column layout with standard section headings and simple formatting.','Include relevant keywords naturally and strengthen experience with measurable achievements.','Proofread your contact details, employment dates and content. Never invent skills or experience.'].map(t=><li key={t}><CheckCircle size={18} aria-hidden="true"/><span>{t}</span></li>)}
    </ul>
    <div className="jobs-help-grid">
      <div className="jobs-help"><div className="jobs-help-top"><h3>Personalised resume assistance</h3><span className="jobs-free">100% free</span></div><p>Need help tailoring your resume for this role? Contact us for free personalised resume-building support.</p><a className="button button-secondary" href={resumeSupportUrl} target="_blank" rel="noopener noreferrer"><MessageCircle size={17}/> Get Free Resume Support <ArrowUpRight size={16}/></a></div>
      <div className="jobs-help"><h3>Personalised job search support</h3><p>Find opportunities that match your skills, experience and career goals with our personalised career service.</p><a className="button button-secondary" href={siteConfig.forms.client} target="_blank" rel="noopener noreferrer">Explore Personalised Support <ArrowUpRight size={16}/></a></div>
    </div>
    <div className="jobs-apply"><a className="button button-primary" href={job.applicationUrl} target="_blank" rel="noopener noreferrer">{applyLabel} <ArrowUpRight size={19}/></a><p>{applyNote}</p></div>
    <div className="jobs-feedback"><div><h3>Is this opportunity helpful?</h3><p>Send us feedback to improve your experience. Opens your email app.</p></div><div className="jobs-feedback-actions"><a href={feedback('Yes')} className="button button-secondary"><ThumbsUp size={17}/> Yes</a><a href={feedback('No')} className="button button-secondary"><ThumbsDown size={17}/> No</a></div></div>
  </section>;
}
function JobDetail({id}:{id:string}) {
  const jobs=useCurrentJobs();
  const job=jobs.find(j=>j.id===id);
  useEffect(()=>{document.title=job?job.title+' | '+job.company.name+' | Amanah Careers':'Opportunity unavailable | Amanah Careers';},[job]);
  if(!job)return <div className="jobs-page"><div className="container jobs-content"><a className="jobs-back" href="/jobs"><ArrowLeft size={16}/> Explore Jobs</a><div className="jobs-empty"><h1>Opportunity unavailable</h1><p>This vacancy is no longer listed. Browse other verified opportunities.</p><a href="/jobs" className="button button-primary">Explore Jobs <ArrowRight size={17}/></a></div></div></div>;
  return <div className="jobs-page">
    <section className="jobs-detail-header"><div className="container jobs-detail-container">
      <div className="jobs-breadcrumb"><a href="/jobs">Explore Jobs</a><ChevronRight size={14}/><span>{job.company.name}</span></div>
      <div className="jobs-detail-company"><CompanyMark company={job.company}/><span>{job.company.name}</span></div>
      <h1>{job.title}</h1>
      <div className="jobs-detail-meta"><VerificationBadge/><span><MapPin size={18}/>{job.location}</span><span><Briefcase size={18}/>{experienceLabel(job)}</span><span><CalendarDays size={18}/> Checked {formatDate(job.applicationCheckedOn)}</span></div>
    </div></section>
    <div className="container jobs-detail-container jobs-details-body">
      <section className="jobs-description"><h2>About the role</h2><p>{job.summary}</p>
        <h2>Responsibilities</h2><ul>{job.responsibilities.map((r,i)=><li key={i}>{r}</li>)}</ul>
        <h2>Required skills</h2><div className="jobs-tags">{job.skills.map(s=><span key={s}>{s}</span>)}</div>
        <div className="jobs-verification-info"><ShieldCheck size={22}/><div><h3>Halal employment screening</h3><p>Reviewed by Amanah Careers on {formatDate(job.verifiedOn)}. Confirm that the employer's actual assigned duties remain consistent with the reviewed opportunity.</p></div></div>
        {job.referenceId&&<p className="jobs-reference">Job reference: {job.referenceId}</p>}
      </section>
      <ApplicationGuide job={job}/>
      <a className="jobs-back jobs-bottom-back" href="/jobs"><ArrowLeft size={16}/> Back to all opportunities</a>
    </div>
  </div>;
}
export function JobsPage({id}:{id?:string}) {
  useEffect(()=>{if(!id)document.title='Explore Jobs | Amanah Careers';},[id]);
  return id?<JobDetail id={id}/>:<JobDirectory/>;
}
