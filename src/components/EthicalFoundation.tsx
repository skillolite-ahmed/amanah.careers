import React from 'react';
import { Eye, BadgeCheck, Scale, ClipboardCheck } from 'lucide-react';

const principles = [
  { title: 'Honesty', description: 'Clear communication and transparent research.', icon: Eye },
  { title: 'Integrity', description: 'Remaining true to our commitments and principles.', icon: BadgeCheck },
  { title: 'Fairness', description: 'Respectful treatment and transparent service terms.', icon: Scale },
  { title: 'Accountability', description: 'Taking responsibility for the work we undertake.', icon: ClipboardCheck },
];

export const EthicalFoundation: React.FC = () => {
  return (
    <section id="ethics" className="py-20 bg-[#17A6A0]/[0.06] border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="ethics-panel max-w-3xl mx-auto text-center space-y-4 sm:space-y-5">
          {/* Thin teal rule above heading */}
          <div className="w-12 h-0.5 bg-[#17A6A0] mx-auto mb-6" aria-hidden="true" />

          {/* Heading */}
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#152D46] tracking-tight">
            Our Values Guide Everything We Do.
          </h2>

          {/* Paragraph 1 */}
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            Amanah Careers is built on principles of honesty, integrity, fairness and accountability, inspired by Islamic values.
          </p>

          {/* Paragraph 2 */}
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            These principles guide our business decisions, operations, partnerships and the support we provide.
          </p>

          <ul className="ethics-principles" aria-label="Amanah Careers' guiding principles">
            {principles.map(({ title, description, icon: Icon }) => (
              <li key={title}>
                <Icon size={19} aria-hidden="true" />
                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>
              </li>
            ))}
          </ul>

          {/* Closing Statement */}
          <div className="pt-4">
            <p className="text-lg sm:text-xl font-bold text-[#152D46] leading-snug">
              Our values are rooted in Islamic principles, while our services and vision are open to everyone, regardless of background or belief.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
