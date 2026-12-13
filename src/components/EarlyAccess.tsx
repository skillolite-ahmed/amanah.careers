import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { ApplyLink } from './Shared';
export function Payment() {
  return <section id="payment-model" className="section payment-section" aria-labelledby="payment-heading">
    <div className="container centered narrow">
      <span className="eyebrow teal">Payment Transparency</span>
      <h2 id="payment-heading">Start Without an Upfront Payment.</h2>
      <p className="section-lead">Begin your career-support journey without any initial financial commitment.</p>
      <p className="payment-terms">Any applicable service fees and payment terms are communicated transparently and agreed upon before you proceed.</p>
    </div>
  </section>;
}
export function EarlyAccess() {
  return <section id="contact" className="section final-section">
    <div className="container centered narrow">
      <span className="eyebrow teal">Early access · IT &amp; technology</span>
      <h2>Ready for Your Next Career Move?</h2>
      <p className="section-lead">Have <strong className="experience-highlight">3+ years of total professional work experience</strong>? Share your career goals. We’ll review your application and connect personally.</p>
      <div className="final-actions"><ApplyLink/><a className="button button-secondary" href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true"/> Chat on WhatsApp <ArrowUpRight size={15} aria-hidden="true"/></a></div>
      <p className="fine-print">No upfront payment to begin. Clear terms before you commit.</p>
    </div>
  </section>;
}
