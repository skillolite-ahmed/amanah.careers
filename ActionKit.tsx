import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle, FileText, Maximize2, MessagesSquare, Network, RefreshCw, ShieldCheck, Building2, UserRound } from 'lucide-react';
import { opportunities } from './action-kit/sampleData';
import './action-kit/action-kit.css';

const tabs = [
  { id: 'screening', title: 'Company and Role Screening', description: 'Opportunities aligned with your values', Icon: ShieldCheck },
  { id: 'resume', title: 'ATS-Friendly Resume', description: 'From original to professionally structured', Icon: FileText },
  { id: 'networking', title: 'Strategic Networking', description: 'Relevant people for relevant vacancies', Icon: Network },
  { id: 'outreach', title: 'Personalised Outreach Messages', description: 'Ready-to-use, role-specific messages', Icon: MessagesSquare },
] as const;
type Tab = typeof tabs[number]['id'];
const assets = '/action-kit/';

function ResumePreview() {
  return <div className="ak-resume">
    <div className="ak-resume-stage" aria-label="Two-page original resume transforms into a one-page ATS-friendly resume">
      <div className="ak-original ak-resume-layer">
        <p className="ak-stage-label">Original Resume <span>2 pages</span></p>
        <div className="ak-original-pages">
          <figure><img src={`${assets}original-page-1.webp`} alt="Original Data Analyst resume, page 1 of 2" width={1192} height={1685}/><figcaption>Page 1</figcaption></figure>
          <figure><img src={`${assets}original-page-2.webp`} alt="Original Data Analyst resume, page 2 of 2" width={1192} height={1685}/><figcaption>Page 2</figcaption></figure>
        </div>
      </div>
      <div className="ak-polished ak-resume-layer">
        <p className="ak-stage-label">ATS-Friendly Resume <span><CheckCircle size={15} aria-hidden="true"/> Structured</span></p>
        <figure><img src={`${assets}structured-page-1.webp`} alt="Updated one-page Data and Operations Analyst resume, anonymised" width={1224} height={1584}/></figure>
      </div>
      <div className="ak-scan" aria-hidden="true"/>
    </div>
    <div className="ak-document-links"><a href={`${assets}original-page-1.webp`} target="_blank" rel="noopener noreferrer"><Maximize2 size={14} aria-hidden="true"/> Original · Page 1</a><a href={`${assets}original-page-2.webp`} target="_blank" rel="noopener noreferrer"><Maximize2 size={14} aria-hidden="true"/> Page 2</a><a href={`${assets}structured-page-1.webp`} target="_blank" rel="noopener noreferrer"><Maximize2 size={14} aria-hidden="true"/> Updated resume</a></div>
    <p className="ak-caption">Anonymised document example. Updated content as well as formatting; ATS performance is not guaranteed.</p>
  </div>;
}
function Vacancy({role,company,id}: Pick<typeof opportunities[number], 'role'|'company'|'id'>) {
  return <div className="ak-vacancy"><span className="ak-small-icon"><Building2 size={21} aria-hidden="true"/></span><div><span className="ak-overline">Vacancy {id}</span><h4>{role}</h4><p>{company}</p></div></div>;
}
function ScreeningPreview() {
  return <div className="ak-scenes"><h3>Relevant opportunities, screened for halal alignment.</h3>{opportunities.map(job=><article className="ak-screen-card ak-reveal" key={job.id}><Vacancy {...job}/><span className="ak-verified"><CheckCircle size={18} aria-hidden="true"/> Halal Verified</span></article>)}<p className="ak-caption">Illustrative screening outcomes, not religious certification.</p></div>;
}
function NetworkingPreview() {
  return <div className="ak-scenes"><h3>Relevant opportunities. Relevant people.</h3>{opportunities.map(job=><article className="ak-match" key={job.id}><Vacancy {...job}/><span className="ak-connector" aria-hidden="true"><ArrowRight size={21}/></span><div className="ak-recruiter ak-reveal"><span className="ak-small-icon"><UserRound size={20} aria-hidden="true"/></span><div><span className="ak-overline">Relevant contact</span><h4>{job.recruiter}</h4><p>{job.designation}</p></div></div></article>)}<p className="ak-caption">Example contacts only. Availability varies by opportunity.</p></div>;
}
function OutreachPreview() {
  return <div className="ak-scenes"><h3>Personalised for each opportunity.</h3>{opportunities.map(job=><article className="ak-message ak-reveal" key={job.id}><div className="ak-message-header"><span className="ak-small-icon"><MessagesSquare size={20} aria-hidden="true"/></span><div><h4>To {job.recruiter}</h4><p>{job.role} · {job.company}</p></div></div><p className="ak-message-body">{job.message.split(job.role).map((part,i)=><span key={i}>{i>0&&<mark>{job.role}</mark>}{part}</span>)}</p><span className="ak-overline">Ready-to-use draft</span></article>)}<p className="ak-caption">Illustrative messages. Reviewed and sent by you.</p></div>;
}
export function ActionKit() {
  const [active,setActive] = useState<Tab>('resume');
  const [visible,setVisible] = useState(false);
  const [revision,setRevision] = useState(0);
  const panel = useRef<HTMLDivElement>(null);
  const [assetsReady,setAssetsReady] = useState(false);
  useEffect(()=>{
    let cancelled=false;
    const files=["original-page-1.webp","original-page-2.webp","structured-page-1.webp"];
    Promise.all(files.map(file=>{const img=new Image();img.src=assets+file;return img.decode().catch(()=>undefined);})).then(()=>{if(!cancelled)setAssetsReady(true);});
    return ()=>{cancelled=true;};
  },[]);
  const tabRefs = useRef<Array<HTMLButtonElement|null>>([]);
  useEffect(()=>{
    const element=panel.current;
    if(!element) return;
    if(!('IntersectionObserver' in window)){setVisible(true);return;}
    const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){setVisible(true);observer.disconnect();}},{threshold:0.25});
    observer.observe(element);
    return ()=>observer.disconnect();
  },[]);
  const select=(id:Tab)=>{setActive(id);setRevision(n=>n+1);};
  return <section id="action-kit" className="section ak-section" aria-labelledby="action-kit-title">
    <div className="container">
      <header className="section-heading centered"><span className="eyebrow">The Amanah Careers Action Kit</span><h2 id="action-kit-title">Prepared for Your Next Opportunity.</h2><p className="section-lead">Explore examples of the practical resources we prepare to support your career search.</p></header>
      <div className="ak-shell">
        <div className="ak-tabs" role="tablist" aria-label="Action Kit examples">
          {tabs.map(({id,title,description,Icon},i)=><button key={id} ref={el=>{tabRefs.current[i]=el;}} id={`ak-tab-${id}`} type="button" role="tab" aria-selected={active===id} aria-controls="ak-panel" tabIndex={active===id?0:-1} className="ak-tab" onClick={()=>select(id)} onKeyDown={event=>{const delta=event.key==='ArrowRight'||event.key==='ArrowDown'?1:event.key==='ArrowLeft'||event.key==='ArrowUp'?-1:0;let next=delta?(i+delta+tabs.length)%tabs.length:i;if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;else if(!delta)return;event.preventDefault();select(tabs[next].id);tabRefs.current[next]?.focus();}}><Icon size={23} aria-hidden="true"/><span><strong>{title}</strong><small>{description}</small></span><ArrowRight className="ak-tab-arrow" size={16} aria-hidden="true"/></button>)}
        </div>
        <div className="ak-panel" ref={panel} id="ak-panel" role="tabpanel" aria-labelledby={`ak-tab-${active}`} tabIndex={0}>
          <div className="ak-panel-top"><span className="ak-overline">{active==='resume'?'Anonymised example':'Illustrative example'}</span><button className="ak-replay" type="button" onClick={()=>{setVisible(true);setRevision(n=>n+1);}} aria-label="Replay current demonstration"><RefreshCw size={15} aria-hidden="true"/> Replay</button></div>
          <div key={`${active}-${revision}-${visible && assetsReady}`} className={`ak-demo${visible && (active!=='resume'||assetsReady)?' ak-play':''}`} data-demo={active}>{active==='resume'?<ResumePreview/>:active==='screening'?<ScreeningPreview/>:active==='networking'?<NetworkingPreview/>:<OutreachPreview/>}</div>
        </div>
      </div>
      <p className="fine-print centered ak-disclosure">Illustrative deliverables. Actual materials depend on the opportunity, available information and agreed service scope.</p>
    </div>
  </section>;
}
