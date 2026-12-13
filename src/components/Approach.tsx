import { Search, Network, FileText, Compass } from 'lucide-react';

const services = [
  { Icon: Search, title: 'Halal-Focused Opportunities', description: 'Discover relevant IT opportunities with research into company activities and the nature of the role, aligned with your career goals and values.' },
  { Icon: Network, title: 'Strategic Networking', description: 'Identify relevant hiring professionals and potential referral connections to build a more focused professional network.' },
  { Icon: FileText, title: 'Personalised Preparation', description: 'Strengthen your job search with tailored resume preparation and personalised, ready-to-use outreach support.' },
  { Icon: Compass, title: 'Ongoing Career Support', description: 'Receive human guidance as you manage applications, prepare for interviews and take your next career step.' },
];
export function Approach() {
  return <section id="approach" className="section services-section">
    <div className="container">
      <header className="section-heading centered"><span className="eyebrow">Our services</span><h2>We Do the Groundwork. You Take the Next Step.</h2><p className="section-lead">A more focused job search, with your goals and values at the centre.</p></header>
      <div className="services-grid">{services.map(({Icon,title,description})=><article className="service-card" key={title}><div className="service-icon"><Icon size={26} strokeWidth={1.7} aria-hidden="true"/></div><h3>{title}</h3><p>{description}</p></article>)}</div>
      <p className="fine-print centered screening-note">Our halal research supports informed career decisions; it is not a fatwa or religious certification. Scholarly opinions may differ.</p>
    </div>
  </section>;
}
