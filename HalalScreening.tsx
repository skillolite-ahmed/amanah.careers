import React from 'react';
import { BriefcaseBusiness, Building2, CircleHelp, ShieldCheck } from 'lucide-react';
import { ActionKit } from './ActionKit';

const companyResearch = [
  'Primary business activities',
  'Sources of revenue',
  'Relevant business operations',
  'Potential areas of concern',
];

const roleResearch = [
  'Job responsibilities',
  'Products and projects',
  'Direct involvement in prohibited activities',
  'Areas requiring further clarification',
];

const ScreeningCard: React.FC<{
  title: string;
  icon: typeof Building2;
  points: string[];
}> = ({ title, icon: Icon, points }) => (
  <article className="screening-research-card">
    <span className="screening-card-icon" aria-hidden="true"><Icon size={21} /></span>
    <h3>{title}</h3>
    <ul>
      {points.map((point) => <li key={point}>{point}</li>)}
    </ul>
  </article>
);

export const HalalScreening: React.FC = () => (
  <>
    <section id="halal-screening" className="halal-screening-section">
      <div className="halal-screening-container">
      <header className="halal-screening-header">
        <span className="halal-screening-eyebrow">Our Halal Screening Approach</span>
        <h2>Beyond the Job Description.</h2>
        <p>
         At Amanah Careers, every opportunity is screened by examining both the company's business activities and the responsibilities of the specific role to assess its alignment with halal employment principles.
        </p>
      </header>

      <div className="screening-research-grid">
        <ScreeningCard title="Company-Level Research" icon={Building2} points={companyResearch} />
        <ScreeningCard title="Role-Level Research" icon={BriefcaseBusiness} points={roleResearch} />
      </div>

      <div className="screening-report" role="img" aria-label="Company research and role research inform a halal screening report covering findings, concerns and clarifications.">
        <div className="screening-report-input">
          <span>Company Research</span>
          <span>+</span>
          <span>Role Research</span>
        </div>
        <span className="screening-report-connector" aria-hidden="true" />
        <div className="screening-report-output">
          <ShieldCheck size={20} aria-hidden="true" />
          <span>Halal Screening Report</span>
        </div>
        <p>Findings <span>·</span> Concerns <span>·</span> Clarifications</p>
      </div>
        
      <aside className="screening-transparency">
        <CircleHelp size={20} aria-hidden="true" />
        <p>
          <strong>Early-access transparency.</strong> Our team follows a structured research and verification process, consulting qualified Islamic advisors where specialised guidance or clarification is needed. Our research supports informed career decisions but does not constitute a fatwa or religious certification. Scholarly opinions may differ.
        </p>
      </aside>
      </div>
    </section>
    <section className="action-kit-section" aria-label="Career-search Action Kit">
      <div className="action-kit-section-container"><ActionKit /></div>
    </section>
  </>
);
