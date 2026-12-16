import { MessageCircle, ArrowUpRight } from 'lucide-react';
import { siteConfig } from '../config/site';
import { ApplyLink } from './Shared';
export function Payment() {
  return <section id="payment-model" className="section payment-section" aria-labelledby="payment-heading">
    <div className="container centered narrow">
      <span className="eyebrow teal">Our Payment Approach</span>
      <h2 id="payment-heading">No Upfront Payment.<span className="payment-subheading">We Put the Work First.</span></h2>
      <p className="section-lead">You don't need to make an initial service payment to begin your career search with Amanah Careers.</p>
      <p className="section-lead payment-intro">We first understand your professional profile, research relevant opportunities, assess companies and roles for halal suitability, identify potential hiring contacts and prepare personalised job-search materials.</p>
      <div className="payment-journey">
        <h3>How Payment Works</h3>
        <ol className="payment-steps">
          <li className="payment-step">
            <span className="payment-step-number" aria-hidden="true">01</span>
            <div className="payment-step-copy">
              <h4>Start Without an Upfront Payment</h4>
              <p>Begin the agreed service without an initial service fee.</p>
            </div>
          </li>
          <li className="payment-step">
            <span className="payment-step-number" aria-hidden="true">02</span>
            <div className="payment-step-copy">
              <h4>We Put Our Work Into Action</h4>
              <p>We handle opportunity research, halal screening, resume preparation and other job-search coordination to help you start getting interviews.</p>
            </div>
          </li>
          <li className="payment-step">
            <span className="payment-step-number" aria-hidden="true">03</span>
            <div className="payment-step-copy">
              <h4>Payment After Agreed Milestones</h4>
              <p>First payment is due after a qualifying interview; the remaining fee is payable only upon hiring through an opportunity sourced or materially supported by Amanah Careers.</p>
            </div>
          </li>
        </ol>
      </div>
      <div className="payment-commitment">
        <svg className="payment-trust-icon" width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/></svg>
        <p className="payment-promise">Work first. Payment after the agreed milestones.</p>
        <p className="payment-terms">All applicable fees, milestone conditions and payment terms are communicated and agreed upon in writing before the service begins.</p>
      </div>
    </div>
  </section>;
}
export function EarlyAccess() {
  return <section id="contact" className="section final-section">
    <div className="container centered narrow">
      <span className="eyebrow teal">Early access · IT &amp; technology</span>
      <h2>Ready for Your Next Career Move?</h2>
      <p className="section-lead">Have <strong className="experience-highlight">3+ years of total professional work experience</strong>? Share your career goals. We’ll review your application and contact suitable applicants personally.</p>
      <div className="final-actions"><ApplyLink/><a className="button button-secondary" href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true"/> Connect on WhatsApp <ArrowUpRight size={15} aria-hidden="true"/></a></div>
      <p className="fine-print">No upfront payment to begin. Clear terms before you commit.</p>
    </div>
  </section>;
}
