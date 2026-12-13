import { MessageCircle, ShieldCheck, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { ApplyLink } from './Shared';
const milestones = [
  { label: 'Getting Started', title: 'No Upfront Payment', detail: 'No payment is required to begin your career support.' },
  { label: 'First Qualifying Interview', title: 'Agreed Contribution', detail: 'A pre-agreed contribution becomes payable after your first qualifying interview occurs.' },
  { label: 'Successful Hiring', title: 'Remaining Service Fee', detail: 'The remaining agreed fee becomes payable only after you are successfully hired.' },
];
export function Payment() {
  return <section id="payment-model" className="section payment-section">
    <div className="container">
      <header className="section-heading centered"><span className="eyebrow teal">Transparent payment model</span><h2>Your Progress Comes First.</h2><p className="section-lead">Fees are linked to agreed milestones, not paid upfront.</p></header>
      <div className="payment-grid">{milestones.map(({label,title,detail},i)=><article key={label} className="payment-card"><span className="payment-label">0{i+1} · {label}</span><h3>{title}</h3><p>{detail}</p></article>)}</div>
      <div className="payment-note"><ShieldCheck size={23} aria-hidden="true"/><p>Exact fees, qualifying interview conditions, payment triggers and exceptions are agreed before you join. We do not guarantee interviews, job offers or specific hiring outcomes.</p></div>
    </div>
  </section>;
}
export function EarlyAccess() {
  return <section id="contact" className="section final-section">
    <div className="container centered narrow">
      <span className="eyebrow teal">Early access · IT &amp; technology</span>
      <h2>Ready for Your Next Career Move?</h2>
      <p className="section-lead">If you have 5+ years of professional experience and are looking for a career aligned with your goals and values, tell us about yourself. We’ll review your application and connect personally.</p>
      <div className="final-actions"><ApplyLink/><a className="button button-secondary" href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true"/> Chat on WhatsApp <ArrowUpRight size={15} aria-hidden="true"/></a></div>
      <p className="fine-print">No upfront payment to begin. Clear terms before you commit.</p>
    </div>
  </section>;
}
