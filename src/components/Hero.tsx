import { ArrowDown, MessageCircle, ShieldCheck, Users, Search, Compass, Network, FileText } from 'lucide-react';
import { siteConfig } from '../config/site';
import { ApplyLink } from './Shared';

export function Hero() {
  return <section id="home" className="hero-section">
    <div className="container hero-layout">
      <div className="hero-copy">
        <div className="hero-badges"><span className="eyebrow teal"><span className="status-dot"/> Early access</span><span className="eyebrow">IT &amp; technology</span></div>
        <h1>Advance Your Career.<br/><span>Stay True to Your Values.</span></h1>
        <p className="hero-lead">Personalised halal-focused career support for IT professionals with <strong className="experience-highlight">3+ years of total professional work experience.</strong></p>
        <div className="hero-trust"><span><ShieldCheck size={18} aria-hidden="true"/> No upfront payment to begin</span><span><Users size={18} aria-hidden="true"/> Personalised human support</span></div>
        <div className="hero-actions"><ApplyLink/><a className="button button-secondary" href={siteConfig.contact.whatsapp} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} aria-hidden="true"/> Connect on WhatsApp</a></div>
        <div className="hero-job-links"><a className="hero-process-link" href="#approach">Explore Our Services <ArrowDown size={16} aria-hidden="true"/></a><a className="hero-process-link" href="/jobs">Explore Jobs <Search size={16} aria-hidden="true"/></a></div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="ecosystem">
          <svg viewBox="0 0 460 340" fill="none" className="ecosystem-lines">
            <defs><linearGradient id="eco-line" x1="0" y1="0" x2="460" y2="340" gradientUnits="userSpaceOnUse"><stop stopColor="#60AADE"/><stop offset="1" stopColor="#3DCCC7"/></linearGradient></defs>
            <circle cx="230" cy="170" r="104" stroke="#60AADE" strokeOpacity=".22" strokeDasharray="3 7"/><circle cx="230" cy="170" r="133" stroke="#3DCCC7" strokeOpacity=".14"/>
            {['M230 170 Q150 135 85 63','M230 170 Q310 135 375 63','M230 170 Q150 205 85 277','M230 170 Q310 205 375 277'].map(d=><path key={d} d={d} stroke="url(#eco-line)" strokeWidth="1.5" strokeOpacity=".6"/>)}
          </svg>
          <div className="eco-core"><img src="/amanah-careers-monogram-white.png" alt=""/><span>CAREER SUPPORT</span></div>
          {[{Icon:Search,title:'Halal Opportunities'},{Icon:Compass,title:'Career Direction'},{Icon:Network,title:'Strategic Networking'},{Icon:FileText,title:'Personalised Support'}].map(({Icon,title},i)=><div key={title} className={`eco-node eco-node-${i+1}`}><Icon size={23} strokeWidth={1.7}/><span>{title}</span></div>)}
        </div>
      </div>
    </div>
  </section>;
}
