import { Search, ShieldCheck, Network, MessagesSquare, Compass, FileText, UserRound } from 'lucide-react';

const services = [
  { Icon: Search, title: 'Personalised Opportunity Research', description: 'We help you find relevant opportunities aligned with your experience, skills and career goals.' },
  { Icon: ShieldCheck, title: 'Halal Employment Screening', description: 'We screen companies and job responsibilities to help you identify halal employment opportunities.' },
  { Icon: Network, title: 'Strategic Networking', description: 'We help you identify relevant HR professionals, hiring managers and recruiters, and guide you on how to network strategically.' },
  { Icon: MessagesSquare, title: 'Personalised Outreach Messages', description: 'We prepare customised, ready-to-use outreach messages for relevant HR professionals, hiring managers and recruiters.' },
  { Icon: Compass, title: 'Career Preparation & Guidance', description: 'We help you build tailored ATS-friendly resumes, optimise your LinkedIn and Naukri profiles, and provide personalised career guidance.' },
];
export function Approach() {
  return <section id="approach" className="section services-section">
    <div className="container">
      <header className="section-heading centered"><span className="eyebrow">Our services</span><h2>A More Strategic Approach to Your Career Search.</h2><p className="section-lead">Personalised support aligned with your career goals and values.</p></header>
      <div className="services-grid">{services.map(({Icon,title,description},i)=><article className="service-card" key={title}><div className="service-card-top"><div className="service-icon"><Icon size={26} strokeWidth={1.7} aria-hidden="true"/></div><span className="service-index">0{i+1}</span></div><h3>{title}</h3><p>{description}</p>{i===4&&<div className="service-specialties">{[{Icon:FileText,label:'ATS-Friendly Resumes'},{Icon:UserRound,label:'Profile Optimisation'},{Icon:Compass,label:'Career Guidance'}].map(({Icon:Specialty,label})=><span key={label}><Specialty size={19} aria-hidden="true"/>{label}</span>)}</div>}</article>)}</div>
      <p className="fine-print centered screening-note">Our halal research supports informed career decisions; it is not a fatwa or religious certification. Scholarly opinions may differ.</p>
    </div>
  </section>;
}
