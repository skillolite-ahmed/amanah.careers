import React from 'react';
import {
  ArrowUpRight,
  ShieldCheck,
  UserCheck,
  Clock,
  Briefcase,
  FileText,
  MessageSquare,
  Sparkles,
  MessageCircle,
  CheckSquare,
  Bell,
  Lock,
  Search,
  ArrowRight,
} from 'lucide-react';
import { siteConfig } from '../config/site';

const participationPoints = [
  {
    icon: CheckSquare,
    title: 'Review Opportunities',
    description: 'Review opportunities and research findings.',
  },
  {
    icon: MessageCircle,
    title: 'Share Feedback',
    description: 'Share your preferences, progress and concerns.',
  },
  {
    icon: Bell,
    title: 'Stay Connected',
    description: 'Use WhatsApp for updates and next steps.',
  },
  {
    icon: Lock,
    title: 'Keep Your Information Updated',
    description: 'Keep your profile, goals and preferences up to date.',
  },
];

const applicationSteps = [
  {
    num: '01',
    title: 'Submit Application',
    description:
      'Share your technology background, professional experience and career goals through our application form.',
    icon: FileText,
  },
  {
    num: '02',
    title: 'Personal Discussion',
    description:
      'We review your application and connect with you via WhatsApp to discuss your goals, halal-screening preferences, participation expectations and service terms.',
    icon: MessageSquare,
  },
  {
    num: '03',
    title: 'Detailed Assessment & Onboarding',
    description:
      'If you decide to proceed, we privately share a detailed career assessment. Onboarding follows where your experience, career goals and readiness to participate align with the service.',
    icon: Sparkles,
  },
];

const paymentMilestones = [
  {
    number: '01',
    title: 'No Upfront Payment',
    description: 'No payment is required to begin your career support.',
    icon: ShieldCheck,
    summary: 'Zero',
    summaryLabel: 'Upfront payment only',
  },
  {
    number: '02',
    title: 'First Qualifying Interview',
    description: 'A small, pre-agreed contribution is payable only after your first qualifying interview occurs.',
    icon: MessageSquare,
    summary: 'Pre-agreed contribution',
    summaryLabel: '',
  },
  {
    number: '03',
    title: 'Successful Hiring',
    description: 'The remaining agreed service fee is payable only after you are successfully hired.',
    icon: Briefcase,
    summary: 'Remaining agreed service fee',
    summaryLabel: '',
  },
];

export const EarlyAccess: React.FC = () => {
  return (
    <>
      {/* ——— SECTION 07: PARTICIPATION & TRUST (WHITE BACKGROUND) ——— */}
      <section id="early-access" className="py-24 bg-white border-t border-[#E5EAF0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section header */}
          <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
              How We Work Together
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
              A partnership built around your goals.
            </h2>
            <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
              We do the groundwork while you remain in control of your career decisions.
            </p>
          </div>

          <div className="collaboration-overview" role="group" aria-label="Amanah Careers' groundwork and your participation">
            <div className="collaboration-side">
              <span className="collaboration-icon"><Search size={20} aria-hidden="true" /></span>
              <div>
                <h3>Amanah Careers&apos; groundwork</h3>
                <p>Halal-focused research, networking guidance, preparation and coordination</p>
              </div>
            </div>
            <div className="collaboration-connector" aria-hidden="true"><ArrowRight size={20} /></div>
            <div className="collaboration-side collaboration-side-client">
              <span className="collaboration-icon"><UserCheck size={20} aria-hidden="true" /></span>
              <div>
                <h3>Your participation</h3>
                <p>Review research, make informed decisions, and connect, apply and send messages through your own accounts.</p>
              </div>
            </div>
          </div>

          {/* Clean 4 Participation Responsibility Cards */}
          <div className="participation-grid grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 max-w-6xl mx-auto mb-12">
            {participationPoints.map((point, idx) => {
              const Icon = point.icon;
              return (
                <div
                  key={idx}
                  className="participation-card bg-[#F7F9FC] border border-[#E5EAF0] rounded-2xl p-6 shadow-2xs hover:shadow-xs hover:border-[#1269A8]/30 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-white border border-[#E5EAF0] text-[#1269A8] flex items-center justify-center mb-4 shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h4 className="text-base font-bold text-[#152D46] mb-2">
                      {point.title}
                    </h4>
                  </div>
                  <p className="text-sm text-[#526477] leading-relaxed">
                    {point.description}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Daily Commitment — Clear Visual Emphasis */}
          <div className="commitment-panel max-w-5xl mx-auto bg-gradient-to-r from-[#F0F6FB] via-[#F7F9FC] to-[#F0F6FB] border-2 border-[#1269A8]/30 rounded-2xl p-6 sm:p-8 shadow-xs mb-12">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-[#17A6A0]/10 text-[#17A6A0] flex items-center justify-center shrink-0 mt-0.5">
                <Clock className="w-5 h-5" />
              </div>
              <div className="space-y-2">
                <h4 className="text-lg font-bold text-[#152D46]">
                  Your Daily Involvement
                </h4>
                <p className="text-sm sm:text-base text-[#526477] leading-relaxed">
                  A few minutes on most working days.
                  {' '}Review updates, share feedback and act when needed. The time required may vary depending on opportunities and ongoing discussions.
                </p>
              </div>
            </div>
            <div className="commitment-visual" aria-hidden="true">
              <svg viewBox="0 0 170 128" fill="none">
                <circle cx="85" cy="64" r="44" className="commitment-orbit" />
                <circle cx="85" cy="64" r="32" className="commitment-clock-face" />
                <path d="M85 43v22l15 9" className="commitment-clock-hands" />
                <circle cx="85" cy="64" r="3" className="commitment-clock-center" />
                <path d="M28 105h38M104 105h38" className="commitment-connection" />
                <circle cx="22" cy="105" r="6" className="commitment-node" />
                <circle cx="148" cy="105" r="6" className="commitment-node" />
              </svg>
            </div>
          </div>

          <section id="payment-model" className="payment-journey" aria-labelledby="payment-journey-title">
            <header className="payment-journey-header">
              <span className="payment-journey-eyebrow">A clear, milestone-based approach</span>
              <h3 id="payment-journey-title">Transparent, Outcome-Aligned Payment Model</h3>
              <p>
                Our fees are linked to agreed milestones, with no upfront payment to begin.
              </p>
            </header>

            <div className="payment-timeline">
              <div className="payment-timeline-track" aria-hidden="true">
                <span className="payment-timeline-particle" />
              </div>
              <ol className="payment-grid" aria-label="Payment milestones">
                {paymentMilestones.map((milestone) => {
                  const Icon = milestone.icon;
                  return (
                    <li className="payment-card" key={milestone.number}>
                      <span className="payment-journey-node" aria-hidden="true">
                        {milestone.number}
                      </span>
                      <div className="payment-card-heading">
                        <div className="payment-card-icon">
                          <Icon className="w-5 h-5" aria-hidden="true" />
                        </div>
                        <div>
                          <span className="payment-card-stage">Milestone {milestone.number}</span>
                          <h4>{milestone.title}</h4>
                        </div>
                      </div>
                      <div className={`payment-card-summary${milestone.number === '01' ? ' payment-card-summary-upfront' : ''}`}>
                        <span className="payment-card-summary-value">{milestone.summary}</span>
                        {milestone.summaryLabel && (
                          <span className="payment-card-summary-label">{milestone.summaryLabel}</span>
                        )}
                      </div>
                      <p>{milestone.description}</p>
                    </li>
                  );
                })}
              </ol>
            </div>

            <aside className="payment-trust-area" aria-labelledby="payment-trust-title">
              <div className="payment-trust-heading">
                <ShieldCheck className="w-5 h-5" aria-hidden="true" />
                <h4 id="payment-trust-title">Payment Terms &amp; Transparency</h4>
              </div>
              <div className="payment-trust-copy">
                <p>
                  <strong>Full Clarity Upfront:</strong> Exact contribution amounts, qualifying interview conditions, payment triggers and applicable exceptions are explained and agreed upon before you decide to join.
                </p>
                <p>
                  <strong>Responsible Notice:</strong> Amanah Careers does not guarantee interviews, job offers or specific hiring outcomes. We provide structured career support, profile positioning and personalised guidance.
                </p>
              </div>
            </aside>
          </section>
        </div>
      </section>

      {/* ——— SECTION 08: FINAL APPLICATION CTA (OFF-WHITE BACKGROUND) ——— */}
      <section className="application-section py-24 bg-[#F7F9FC] border-t border-[#E5EAF0]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="application-panel rounded-3xl p-5 sm:p-10 lg:p-14 shadow-lg relative overflow-hidden text-center">
            {/* Subtle accent glow */}
            <div
              aria-hidden="true"
              className="absolute top-0 right-0 w-80 h-80 bg-[#1269A8]/5 rounded-full blur-3xl pointer-events-none"
            />

            <div className="inline-flex flex-wrap justify-center items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8] mb-6">
              <span>Halal-Focused IT Career Support</span>
              <span className="text-[#1269A8]/40">&bull;</span>
              <span className="text-[#1686D9] font-bold">EARLY ACCESS</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight mb-6 relative z-10">
              Ready for a Career That Aligns With Your Values?
            </h2>

            <p className="text-base sm:text-lg text-[#526477] leading-relaxed max-w-2xl mx-auto mb-12 relative z-10">
              Share your experience, career goals and employment preferences. We&apos;ll review your application and connect personally.
            </p>

            {/* Three-step application flow */}
            <div className="application-grid grid grid-cols-1 xl:grid-cols-3 gap-4 mb-12 relative z-10 text-left">
              <div className="application-journey-track" aria-hidden="true" />
              {applicationSteps.map((step) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.num}
                    className="application-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between"
                  >
                    <span className="application-step-node" aria-hidden="true">{step.num}</span>
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#1269A8]/10 text-[#1269A8] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-xs font-bold tracking-widest text-[#1686D9]">
                          STEP {step.num}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#152D46] mb-2">
                        {step.title}
                      </h3>
                    </div>
                    <p className="text-sm text-[#526477] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Primary CTA button */}
            <div className="relative z-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href={siteConfig.forms.client}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 bg-[#1269A8] hover:bg-[#1686D9] text-white text-base font-semibold px-4 sm:px-9 py-4 rounded-xl shadow-md hover:shadow-xl transition-all duration-200 group focus:outline-none focus:ring-2 focus:ring-[#1269A8] focus:ring-offset-2"
              >
                <span>Apply for Career Support</span>
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>

            {/* Trust indicators: exactly 3 items (removed 5+ years chip as instructed) */}
            <div className="relative z-10 mt-10 pt-8 border-t border-[#E5EAF0] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs sm:text-sm text-[#526477] text-center">
              <div className="flex items-center justify-center gap-2">
                <Clock className="w-4 h-4 text-[#17A6A0]" />
                <span>A Few Minutes on Most Working Days</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#1686D9]" />
                <span>Clear Terms Before You Begin</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <UserCheck className="w-4 h-4 text-[#1269A8]" />
                <span>Personalised Review</span>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
