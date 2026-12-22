import { ArrowUpRight } from 'lucide-react';
import { LinkedInMark } from './Shared';
import { siteConfig } from '../config/site';
export function Footer() {
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div className="footer-brand"><a href="/#home" aria-label="Amanah Careers — return to top"><img src="/amanah-careers-logo-white.png" alt="Amanah Careers"/></a><p>Progress with Purpose. Built on Trust.</p></div>
      <nav aria-label="Footer navigation" className="footer-nav">{siteConfig.navItems.map(item=><a key={item.href} href={item.href}>{item.label}</a>)}</nav>
      <div className="footer-contact"><a href={siteConfig.contact.mailto}>{siteConfig.contact.email}</a><a href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp: {siteConfig.contact.phoneDisplay}</a><a href={siteConfig.forms.partnership} target="_blank" rel="noopener noreferrer">Partner with Amanah Careers <ArrowUpRight size={15} aria-hidden="true"/></a><a className="social-icon footer-social" href={siteConfig.social.companyLinkedIn} target="_blank" rel="noopener noreferrer" aria-label="Amanah Careers company page on LinkedIn (opens in a new tab)"><LinkedInMark/></a></div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Amanah Careers. All rights reserved.</span><span>Rooted in Islamic principles. Open to everyone.</span></div>
  </footer>;
}
