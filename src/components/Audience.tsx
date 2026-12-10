import React from 'react';
import { CheckCircle2, ShieldCheck, Code2, Database, UsersRound } from 'lucide-react';

const categories = [
  {
    icon: Code2,
    title: 'Software & Engineering Professionals',
    subtitle: 'Technical Expertise',
    description: 'Engineering and software development roles.',
    points: [
      'Software Engineers & Developers.',
      'Frontend, Backend & Full Stack Engineers.',
      'QA & Automation Engineers.',
      'Software Architects.',
    ],
  },
  {
    icon: Database,
    title: 'Data, Cloud & IT Specialists',
    subtitle: 'Specialised Technology Roles',
    description: 'Specialist roles across technology disciplines.',
    points: [
      'Data, Analytics & AI Professionals.',
      'Cloud & DevOps Engineers.',
      'Cybersecurity Professionals.',
      'IT Infrastructure & Support Specialists.',
    ],
  },
  {
    icon: UsersRound,
    title: 'Technology Managers & Leaders',
    subtitle: 'Strategic Career Moves',
    description: 'Technical leadership and management roles.',
    points: [
      'Engineering Managers.',
      'Technical Product Managers.',
      'IT Project & Delivery Managers.',
      'Technology Heads & Senior Leaders.',
    ],
  },
];

export const Audience: React.FC = () => {
  return (
    <section id="audience" className="py-24 bg-[#F7F9FC] border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            Who We Help
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            Career Support for Experienced IT Professionals.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
            Supporting technology professionals seeking halal employment, career advancement and meaningful professional opportunities.
          </p>
        </div>

        {/* 3 Audience Cards with Top Accent Border */}
        <div className="audience-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
          {categories.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={idx}
                className={`audience-card audience-card-${idx + 1} bg-white border border-[#E5EAF0] rounded-2xl p-6 sm:p-8 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col justify-between`}
              >
                <div>
                  <div className="audience-card-icon">
                    <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="text-xs font-semibold text-[#087871] uppercase tracking-wider block mb-2">
                    {cat.subtitle}
                  </span>
                  <h3 className="text-xl font-bold text-[#152D46] mb-3">
                    {cat.title}
                  </h3>
                  <p className="text-sm text-[#526477] leading-relaxed mb-6">
                    {cat.description}
                  </p>
                </div>

                <div className="pt-6 border-t border-[#E5EAF0] space-y-2.5">
                  {cat.points.map((point, pIdx) => (
                    <div key={pIdx} className="flex items-start gap-2.5 text-sm text-[#526477]">
                      <CheckCircle2 className="w-4 h-4 text-[#1269A8] shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Slim Full-Width Banner: Who Is Eligible? */}
        <div className="eligibility-banner bg-white border border-[#E5EAF0] rounded-xl px-5 py-5 sm:px-8 sm:py-6 shadow-2xs flex flex-col sm:flex-row items-center gap-4 text-center sm:text-left">
          <div className="eligibility-mark">
            <ShieldCheck className="w-5 h-5" aria-hidden="true" />
            <strong>5+</strong>
          </div>
          <div className="flex-1">
            <h4 className="text-base font-bold text-[#152D46] mb-1">
              Who Is Eligible?
            </h4>
            <p className="text-sm text-[#526477] leading-relaxed">
              5+ years of total professional work experience, including specialists, managers and senior leaders.
            </p>
          </div>
        </div>
        <p className="audience-inclusivity">
          Professionals from every faith, background and community are welcome. Role examples are illustrative, not exhaustive.
        </p>
      </div>
    </section>
  );
};
