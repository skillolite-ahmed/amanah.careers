import { siteConfig } from '../config/site';
import { LinkedInMark } from './Shared';

export function Purpose() {
  return <section id="purpose" className="section purpose-section">
    <div className="container">
      <div className="centered narrow purpose-intro">
        <span className="eyebrow teal">Why we built Amanah Careers</span>
        <h2>Your Career. Your Livelihood. Your Values.</h2>
        <p className="section-lead">Finding the right job while staying true to your Islamic values can be challenging. We built Amanah Careers to help Muslim professionals pursue meaningful career growth without compromising their faith.</p>
        <p className="purpose-welcome">Rooted in Islamic principles. Open to everyone.</p>
      </div>
      <article className="founder-note" aria-labelledby="founder-note-title">
        <div className="founder-portrait">
          <img src="/founder-ahmed-suhail.webp" alt="Ahmed Suhail, founder of Amanah Careers" width={1080} height={1080} loading="lazy" decoding="async" />
        </div>
        <div className="founder-copy">
          <p className="founder-kicker">A note from the founder</p>
          <h3 id="founder-note-title">A More Thoughtful Approach to Career Growth</h3>
          <p>I'm Ahmed Suhail, founder of Amanah Careers. Over the past year and a half, I've been researching how professionals can approach their job search more strategically, find relevant opportunities and build meaningful connections.</p>
          <p>I started Amanah Careers because I believe career growth should go hand in hand with earning a halal livelihood. Today, our team works to identify relevant opportunities, carefully screen every vacancy against halal employment principles and provide personalised career support.</p>
          <div className="founder-signature"><div className="founder-signature-name"><strong>Ahmed Suhail</strong><span>Founder, Amanah Careers</span></div><a className="social-icon" href={siteConfig.social.founderLinkedIn} target="_blank" rel="noopener noreferrer" aria-label="Ahmed Suhail on LinkedIn (opens in a new tab)"><LinkedInMark/></a></div>
        </div>
      </article>
      <p className="fine-print centered purpose-values">Honesty · Integrity · Fairness · Accountability</p>
    </div>
  </section>;
}
