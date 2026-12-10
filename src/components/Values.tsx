import React from 'react';
import { Compass, Search, MessagesSquare } from 'lucide-react';

const steps = [
  {
    num: '01',
    icon: Compass,
    title: 'Understand Your Career & Values',
    description:
      'We understand your technical experience, career aspirations, preferred roles and employment requirements to identify relevant opportunities, while applying Amanah Careers halal-screening standards to every vacancy.',
    detail: 'Your goals and values shape the search.',
  },
  {
    num: '02',
    icon: Search,
    title: 'Research, Screen & Prepare',
    description:
      'We research relevant opportunities, consider company activities and role responsibilities, identify professional contacts and prepare personalised application and outreach materials.',
    detail: 'Relevant research. Personalised preparation.',
  },
  {
    num: '03',
    icon: MessagesSquare,
    title: 'Take the Next Step Together',
    description:
      'You review research, approve suitable opportunities, connect and apply through your own accounts. We continue supporting your progress, follow-ups and interview preparation.',
    detail: 'Amanah Careers handles the groundwork. You remain in control.',
  },
];

export const Values: React.FC = () => {
  return (
    <section id="values" className="py-16 sm:py-20 lg:py-24 bg-[#152D46] text-white relative overflow-hidden">
      {/* Subtle background ambient glow */}
      <div
        aria-hidden="true"
        className="absolute top-0 right-1/4 w-96 h-96 bg-[#1269A8]/10 rounded-full blur-3xl pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#17A6A0]/10 rounded-full blur-3xl pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-10 sm:mb-14 lg:mb-20">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold uppercase tracking-wider bg-[#17A6A0]/20 text-[#3DCCC7] border border-[#17A6A0]/30">
            The Process
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
            Research. Preparation. Progress.
          </h2>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
            Amanah Careers handles the groundwork while you remain actively involved in your career decisions.
          </p>
        </div>

        {/* Desktop: Connected Horizontal Timeline (lg+) */}
        <div className="process-desktop hidden xl:block relative mb-16">
          {/* Horizontal connecting track line */}
          <div
            aria-hidden="true"
            className="process-track absolute top-7 left-[16.666%] right-[16.666%] h-0.5 bg-gradient-to-r from-[#1269A8] via-[#1686D9] to-[#17A6A0] opacity-40 z-0"
          />

          <div className="grid grid-cols-3 gap-5 relative z-10">
            {steps.map((step) => (
              <div key={step.num} className="process-card flex flex-col items-center text-center">
                {/* Numbered node */}
                <div className="process-node w-14 h-14 rounded-full bg-[#152D46] border-2 border-[#3DCCC7] text-[#3DCCC7] flex flex-col items-center justify-center font-extrabold text-sm mb-6 shadow-md shrink-0">
                  <span>{step.num}</span>
                  <step.icon size={15} aria-hidden="true" />
                </div>
                {/* Step title */}
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                {/* Description */}
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-4 flex-1">
                  {step.description}
                </p>
                {/* Detail line */}
                <div className="pt-3 border-t border-white/10 w-full text-sm font-medium text-[#3DCCC7]">
                  {step.detail}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet: Vertical Timeline (< lg) */}
        <div className="process-mobile xl:hidden relative pl-8 sm:pl-10 border-l-2 border-[#1269A8]/40 space-y-8 mb-10 ml-3 sm:ml-4">
          {steps.map((step) => (
            <div key={step.num} className="relative">
              {/* Vertical node marker positioned on the rail */}
              <div className="process-node process-node-mobile absolute -left-[41px] sm:-left-[49px] top-0 w-10 h-10 rounded-full bg-[#152D46] border-2 border-[#3DCCC7] text-[#3DCCC7] flex flex-col items-center justify-center font-bold text-xs shrink-0">
                <span>{step.num}</span>
                <step.icon size={11} aria-hidden="true" />
              </div>
              <h3 className="text-lg sm:text-xl font-bold text-white mb-2">
                {step.title}
              </h3>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-3">
                {step.description}
              </p>
              <div className="text-sm font-medium text-[#3DCCC7]">
                {step.detail}
              </div>
            </div>
          ))}
        </div>

        {/* Closing note */}
        <div className="text-center">
          <div className="inline-block bg-white/[0.06] border border-white/15 rounded-2xl px-6 py-4 sm:px-8 sm:py-5 max-w-2xl backdrop-blur-xs">
            <p className="text-base sm:text-lg font-medium text-slate-200">
              Your career decisions remain yours. Amanah Careers supports — it does not decide.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
