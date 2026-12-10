import React from 'react';
import { Compass, Search, HeartHandshake } from 'lucide-react';

const pillars = [
  {
    title: 'Halal Career Research',
    icon: Search,
    className: 'pillar-node-tech',
  },
  {
    title: 'Strategic Guidance',
    icon: Compass,
    className: 'pillar-node-guidance',
  },
  {
    title: 'Personalised Human Support',
    icon: HeartHandshake,
    className: 'pillar-node-human',
  },
];

const pillarConnections = [
  { id: 'pillar-path-tech', d: 'M260 66v76', delay: '0s' },
  { id: 'pillar-path-guidance', d: 'M217 238l-77 76', delay: '1.6s' },
  { id: 'pillar-path-human', d: 'M303 238l77 76', delay: '3.2s' },
];

export const Difference: React.FC = () => {
  return (
    <section id="difference" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="difference-layout">
          <div className="difference-copy">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
              The Difference
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
              More Than a Conventional Job Search.
            </h2>
            <p className="text-base sm:text-lg text-[#526477] leading-relaxed max-w-xl">
              We combine halal-focused research, strategic guidance and personalised human support to align your career search with your experience, ambitions and values.
            </p>
          </div>

          <div className="pillar-ecosystem" role="group" aria-label="Amanah Careers' three pillars">
            <svg className="pillar-connections" viewBox="0 0 520 390" fill="none" preserveAspectRatio="none" aria-hidden="true" data-motion-svg>
              <defs>
                <linearGradient id="pillar-signal-gradient" x1="120" y1="70" x2="420" y2="320" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#60AADE" />
                  <stop offset="1" stopColor="#3DCCC7" />
                </linearGradient>
              </defs>
              <ellipse cx="260" cy="195" rx="178" ry="130" className="pillar-orbit motion-animation" />
              <ellipse cx="260" cy="195" rx="147" ry="105" className="pillar-orbit-inner" />
              {pillarConnections.map(({ id, d, delay }) => (
                <g key={id}>
                  <path id={id} d={d} className="pillar-link-base" />
                  <path d={d} className="pillar-signal motion-animation" />
                  <circle className="pillar-traveler" r="3.5">
                    <animateMotion dur="4.8s" begin={delay} repeatCount="indefinite">
                      <mpath href={`#${id}`} />
                    </animateMotion>
                    <animate
                      attributeName="opacity"
                      values="0;1;1;0;0"
                      keyTimes="0;0.08;0.72;0.9;1"
                      dur="4.8s"
                      begin={delay}
                      repeatCount="indefinite"
                    />
                  </circle>
                </g>
              ))}
            </svg>

            <div className="pillar-center">
              <span>Amanah Careers</span>
              <small>Career Support</small>
            </div>
            {pillars.map(({ title, icon: Icon, className }) => (
              <div key={title} className={`pillar-node ${className}`}>
                <span className="pillar-node-icon" aria-hidden="true">
                  <Icon size={19} strokeWidth={1.8} />
                </span>
                <span className="pillar-node-title">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
