import React from 'react';
import { ArrowUpRight, ArrowDown, ShieldCheck, Users, Search, Network, MessageSquare, Workflow } from 'lucide-react';
import { siteConfig } from '../config/site';

const ecosystemConnections = [
  'M240 210 C205 180 165 98 100 74',
  'M240 210 C275 180 315 98 380 74',
  'M240 210 C205 240 165 322 100 346',
  'M240 210 C275 240 315 322 380 346',
];

export const Hero: React.FC = () => {
  return (
    <section
      id="home"
      className="hero-section relative overflow-hidden"
    >
      {/* Subtle dot pattern */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="hero-layout">
          {/* Centered text & CTA */}
          <div className="hero-copy text-center">
            {/* Status badges */}
            <div className="hero-badges inline-flex flex-wrap items-center justify-center gap-2.5 mb-6">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wider uppercase hero-status border">
                <span className="w-1.5 h-1.5 rounded-full animate-pulse motion-animation" />
                EARLY ACCESS
              </span>
              <span className="text-xs font-semibold tracking-wider uppercase text-slate-300 bg-white/5 px-3 py-1 rounded-full border border-white/10">
                IT &amp; TECHNOLOGY
              </span>
            </div>

            {/* Main headline */}
            <h1 className="hero-heading font-extrabold text-white mb-6">
              Advance Your Career.{' '}
              <span className="hero-heading-accent">
                Stay True to Your Values.
              </span>
            </h1>

            {/* Supporting copy */}
            <p className="text-lg sm:text-xl text-slate-300 leading-relaxed max-w-2xl mb-4">
              Personalised career support for experienced IT professionals seeking halal employment and meaningful career growth.
            </p>

            {/* Eligibility line */}
            <p className="text-base sm:text-lg font-medium text-slate-200 leading-relaxed max-w-xl">
              For professionals with 5+ years of total professional work experience.
            </p>

            <p className="text-base sm:text-lg font-medium text-slate-200 leading-relaxed max-w-xl mt-3">
              Built with Muslim professionals in mind. Open to everyone, regardless of faith or background.
            </p>

            {/* Trust indicators (2 chips: no upfront payment & personalised human support) */}
            <div className="hero-trust flex flex-wrap justify-center gap-3 mb-8">
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <ShieldCheck className="w-4 h-4 text-[#3DCCC7]" />
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  No upfront payment to begin
                </span>
              </div>
              <div className="flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-white/5 border border-white/10">
                <Users className="w-4 h-4 text-[#60AADE]" />
                <span className="text-xs sm:text-sm font-medium text-slate-200">
                  Personalised human support
                </span>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="hero-actions flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-4">
              <a
                href={siteConfig.forms.client}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-[#1269A8] hover:bg-[#1686D9] text-white text-base font-semibold px-5 sm:px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#1269A8] focus:ring-offset-2 focus:ring-offset-[#0F1E2D]"
              >
                <span>Apply for Career Support</span>
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              <a
                href="#problem"
                className="inline-flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-slate-200 hover:text-white border border-white/15 hover:border-white/25 text-base font-semibold px-6 py-3.5 rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                <span>See How It Works</span>
                <ArrowDown className="w-4 h-4 text-slate-400" />
              </a>
            </div>

          </div>

          {/* Decorative service ecosystem; labels repeat the existing service names. */}
          <div className="hero-visual" aria-hidden="true">
            <div className="ecosystem">
              <svg className="ecosystem-lines" viewBox="0 0 480 420" fill="none" preserveAspectRatio="none" data-motion-svg>
                <defs>
                  <linearGradient id="eco-line" x1="0" y1="0" x2="480" y2="420" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#60AADE"/><stop offset="1" stopColor="#3DCCC7"/>
                  </linearGradient>
                </defs>
                <circle cx="240" cy="210" r="112" stroke="#60AADE" strokeOpacity=".18" strokeDasharray="3 8"/>
                <circle cx="240" cy="210" r="76" stroke="#60AADE" strokeOpacity=".28"/>
                <circle id="eco-orbit-track" className="eco-orbit eco-orbit-one motion-animation" cx="240" cy="210" r="148" stroke="#60AADE" strokeOpacity=".16" strokeDasharray="2 12"/>
                <circle className="eco-orbit eco-orbit-two motion-animation" cx="240" cy="210" r="91" stroke="#3DCCC7" strokeOpacity=".14" strokeDasharray="1 9"/>
                <circle className="eco-orbit-particle" r="2.5">
                  <animateMotion dur="26s" repeatCount="indefinite">
                    <mpath href="#eco-orbit-track" />
                  </animateMotion>
                </circle>
                {ecosystemConnections.map((d, index) => (
                  <g key={d}>
                    <path id={`eco-path-${index + 1}`} d={d} className="eco-path-base" />
                    <path d={d} className="eco-flow" />
                    <circle className="eco-signal motion-animation" r="3.2" opacity="0">
                      <animateMotion
                        dur="12s"
                        begin={`${index * 3}s`}
                        repeatCount="indefinite"
                        keyPoints="0;1;1"
                        keyTimes="0;0.25;1"
                        calcMode="linear"
                      >
                        <mpath href={`#eco-path-${index + 1}`} />
                      </animateMotion>
                      <animate
                        attributeName="opacity"
                        values="0;1;1;0;0"
                        keyTimes="0;0.03;0.18;0.25;1"
                        dur="12s"
                        begin={`${index * 3}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                ))}
              </svg>
              <div className="eco-core motion-animation"><img src="/amanah-careers-monogram-white.png" alt=""/><span>CAREER SUPPORT</span></div>
              {[
                { icon: Search, title: 'Halal Research' },
                { icon: Network, title: 'Career Direction' },
                { icon: MessageSquare, title: 'Strategic Networking' },
                { icon: Workflow, title: 'Personalised Support' },
              ].map(({icon: Icon, title}, i) => (
                <div key={title} className={`eco-node eco-node-${i + 1} motion-animation`}>
                  <span className="eco-icon motion-animation"><Icon size={19} strokeWidth={1.7}/></span>
                  <span className="eco-node-label">{title}</span>
                  <span className="eco-dot motion-animation"/>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
