import React from 'react';
import { MessageSquare, Network, Search, Workflow } from 'lucide-react';

type ServiceKind = 'opportunity' | 'discovery' | 'outreach' | 'coordination';

type Service = {
  num: string;
  title: string;
  description: string;
  note: string;
  kind: ServiceKind;
  Icon: typeof Search;
};

// Symbolic illustrations communicate client value, not internal execution steps.
const illustrationLabels: Record<ServiceKind, string> = {
  opportunity: 'RELEVANCE & VALUES',
  discovery: 'MEANINGFUL CONNECTIONS',
  outreach: 'CLARITY & CONFIDENCE',
  coordination: 'SUPPORT AT EVERY STEP',
};

const ServiceIllustration: React.FC<{ kind: ServiceKind }> = ({ kind }) => (
  <>
    <svg className="service-illustration service-value-visual" viewBox="0 0 320 126" aria-hidden="true" focusable="false">
      <defs>
        <radialGradient id={`service-value-glow-${kind}`}>
          <stop offset="0%" stopColor="#3DCCC7" stopOpacity=".24" />
          <stop offset="100%" stopColor="#3DCCC7" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={`service-value-surface-${kind}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#294C62" />
          <stop offset="100%" stopColor="#112C40" />
        </linearGradient>
      </defs>
      <ellipse cx="160" cy="63" rx="109" ry="60" fill={`url(#service-value-glow-${kind})`} className="service-value-glow" />
      <g fill="none" stroke="#638FA5" strokeWidth="1" opacity=".28">
        <circle cx="160" cy="63" r="53" />
        <circle cx="160" cy="63" r="39" />
      </g>
      {kind === 'opportunity' && (
        <g>
          <circle cx="160" cy="63" r="25" fill="none" stroke="#638FA5" opacity=".55" />
          <path d="M160 9V117M106 63H214" fill="none" stroke="#638FA5" opacity=".32" />
          <path d="M160 63L197.5 25.5A53 53 0 0 1 213 63Z" fill="#3DCCC7" opacity=".17" />
          <circle cx="197.5" cy="25.5" r="4.5" fill="#82E6DF" />
          <circle cx="126" cy="88" r="3" fill="#60AADE" opacity=".7" />
          <circle cx="185" cy="99" r="3" fill="#60AADE" opacity=".7" />
          <circle cx="160" cy="63" r="17" fill="url(#service-value-surface-opportunity)" stroke="#3DCCC7" strokeWidth="1.5" />
          <circle cx="158" cy="61" r="6" fill="none" stroke="#82E6DF" strokeWidth="2" />
          <path d="M162.5 65.5L168 71" stroke="#82E6DF" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      )}
      {kind === 'discovery' && (
        <g>
          {[[106, 63], [133, 16], [187, 16], [214, 63], [187, 110], [133, 110]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <path d={`M160 63L${x} ${y}`} fill="none" stroke="#638FA5" strokeWidth="1.4" />
              <circle cx={x} cy={y} r="8" fill="url(#service-value-surface-discovery)" stroke="#60AADE" />
              <circle cx={x} cy={y} r="2.8" fill="#3DCCC7" />
            </g>
          ))}
          <circle cx="160" cy="63" r="25" fill="url(#service-value-surface-discovery)" stroke="#3DCCC7" strokeWidth="1.5" />
          <circle cx="160" cy="54" r="7.5" fill="none" stroke="#82E6DF" strokeWidth="2" />
          <path d="M145 79Q145 65 160 65Q175 65 175 79" fill="none" stroke="#82E6DF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {kind === 'outreach' && (
        <g>
          <path d="M152 55Q152 45 163 45H209Q220 45 220 55V81Q220 92 209 92H197V104L183 92H163Q152 92 152 81Z" fill="url(#service-value-surface-outreach)" stroke="#638FA5" strokeWidth="1.5" />
          <path d="M100 35Q100 24 112 24H166Q178 24 178 35V67Q178 78 166 78H132L118 92V78H112Q100 78 100 67Z" fill="url(#service-value-surface-outreach)" stroke="#3DCCC7" strokeWidth="1.5" />
          {[120, 139, 158].map((x) => <circle key={x} cx={x} cy="51" r="3.8" fill="#82E6DF" />)}
          <path d="M185 69H205M185 78H198" fill="none" stroke="#60AADE" strokeWidth="2" strokeLinecap="round" opacity=".65" />
        </g>
      )}
      {kind === 'coordination' && (
        <g>
          <path d="M35 88C80 88 83 33 125 56S194 88 225 36S270 28 285 28" fill="none" stroke="#638FA5" strokeWidth="2" strokeLinecap="round" />
          <path d="M35 88C80 88 83 33 125 56S194 88 225 36S270 28 285 28" fill="none" stroke="#3DCCC7" strokeWidth="1.7" strokeDasharray="4 6" strokeLinecap="round" />
          {[[35, 88], [125, 56], [225, 36], [285, 28]].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="7" fill="#17394B" stroke="#60AADE" />
              <circle cx={x} cy={y} r="2.8" fill="#3DCCC7" />
            </g>
          ))}
          <circle cx="160" cy="63" r="26" fill="url(#service-value-surface-coordination)" stroke="#3DCCC7" strokeWidth="1.5" />
          <path d="M160 46L175 52V64Q175 75 160 84Q145 75 145 64V52Z" fill="none" stroke="#82E6DF" strokeWidth="1.7" />
          <path d="M152 64l6 6 11-13" fill="none" stroke="#82E6DF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
    </svg>
    <span className="service-value-label">{illustrationLabels[kind]}</span>
  </>
);

const services: Service[] = [
  {
    num: '01',
    title: 'Halal-Focused Opportunity Research',
    description:
      'We research relevant IT opportunities based on your experience, skills and career goals. Every vacancy we identify undergoes screening of the companys business activities and the specific roles responsibilities to assess its alignment with halal employment principles.',
    note: 'Relevant opportunities. Thoughtfully screened.',
    kind: 'opportunity',
    Icon: Search,
  },
  {
    num: '02',
    title: 'Strategic Networking & Contact Discovery',
    description:
      'We identify relevant companies, hiring professionals and potential referral connections, helping you build a more focused and meaningful professional network.',
    note: 'Connect with purpose, not just volume.',
    kind: 'discovery',
    Icon: Network,
  },
  {
    num: '03',
    title: 'Personalised Communication Strategy',
    description:
      'We support your professional outreach through personalised communication strategies, helping you approach relevant contacts with greater clarity and confidence.',
    note: 'The right message. The right approach.',
    kind: 'outreach',
    Icon: MessageSquare,
  },
  {
    num: '04',
    title: 'Ongoing Career Support',
    description:
      'We provide ongoing guidance throughout your career search, supporting you with resume preparation, application management, interview preparation and other essential aspects of your career journey.',
    note: 'Clear guidance. Consistent support.',
    kind: 'coordination',
    Icon: Workflow,
  },
];

const ServiceCard: React.FC<{ service: Service }> = ({ service }) => {
  const { Icon } = service;

  return (
    <article className="service-card group">
      <div className="service-body">
        <div className="service-top">
          <span className="service-icon" aria-hidden="true">
            <Icon size={22} strokeWidth={1.8} />
          </span>
          <span className="service-number">{service.num}</span>
        </div>
        <h3 className="service-title">{service.title}</h3>
        <p className="service-description">{service.description}</p>
      </div>
      <div className={`service-art service-value-art service-art-${service.kind}`}>
        <ServiceIllustration kind={service.kind} />
      </div>
      <div className="service-footer">
        <span className="service-note">{service.note}</span>
      </div>
    </article>
  );
};

export const Approach: React.FC = () => {
  return (
    <section id="approach" className="py-16 sm:py-20 lg:py-24 bg-[#F4F8FC] border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto space-y-4 mb-10 sm:mb-12 lg:mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            Our Services
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            We Do the Groundwork. You Take the Next Step.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            Focused research, personalised preparation and ongoing support for your next career move.
          </p>
        </div>

        <div className="service-grid">
          {services.map((service) => (
            <ServiceCard key={service.num} service={service} />
          ))}
        </div>
      </div>
    </section>
  );
};
