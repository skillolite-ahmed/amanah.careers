import React from 'react';
import { FileSearch, FileText, MessagesSquare, UsersRound } from 'lucide-react';

const deliverables = [
  {
    icon: FileSearch,
    title: 'Halal Screening Research',
    description: 'Company and role research, including relevant findings and areas requiring clarification.',
  },
  {
    icon: FileText,
    title: 'Tailored ATS-Friendly Resume',
    description: 'Tailored to the requirements of relevant job descriptions.',
  },
  {
    icon: UsersRound,
    title: 'Target Contact List',
    description: 'Relevant hiring and potential referral contacts.',
  },
  {
    icon: MessagesSquare,
    title: 'Personalised Communication Support',
    description: 'Guidance for clear, professional communication with relevant contacts.',
  },
];

export const ActionKit: React.FC = () => (
  <section className="action-kit" aria-labelledby="action-kit-title">
    <div className="action-kit-copy">
      <span className="action-kit-eyebrow">ACTION KIT</span>
      <h3 id="action-kit-title">The Amanah Careers Action Kit</h3>
      <p>
        Practical resources to support your career search.
      </p>
      <strong>Prepared by Amanah Careers. Your career decisions remain yours.</strong>
    </div>
    <div className="action-kit-folder">
      <div className="action-kit-folder-tab">ACTION KIT</div>
      <div className="action-kit-deliverables">
        {deliverables.map(({ icon: Icon, title, description }) => (
          <article className="action-kit-document" key={title}>
            <Icon size={19} aria-hidden="true" />
            <div>
              <h4>{title}</h4>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
      <p className="action-kit-disclosure">
        Illustrative deliverables. Actual materials depend on the opportunity, available information and agreed service scope.
      </p>
    </div>
  </section>
);
