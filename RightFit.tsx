import React from 'react';
import { Check, CheckCircle2, X, XCircle } from 'lucide-react';

const fitCards = [
  {
    title: 'Amanah Careers may be right for you if',
    tone: 'positive',
    icon: Check,
    pointIcon: CheckCircle2,
    points: [
      'You have 5+ years of total professional work experience.',
      'You are an IT or technology professional.',
      'You value halal or ethically aligned employment.',
      'You prefer structured, personalised career support.',
      'You can spare a few minutes each working day to review opportunities and act when needed.',
      'You understand that your active involvement is an important part of your own career success.',
    ],
  },
  {
    title: 'Amanah Careers may not be right for you if',
    tone: 'negative',
    icon: X,
    pointIcon: XCircle,
    points: [
      'You are seeking roles outside our current technology focus.',
      'You expect someone to apply to hundreds of jobs on your behalf.',
      'You expect shortcuts, instant results or guaranteed employment.',
      'You are unable or unwilling to participate consistently in your career search.',
    ],
  },
];

export const RightFit: React.FC = () => (
  <section id="right-fit" aria-labelledby="right-fit-heading">
    <div className="right-fit-container">
      <header className="right-fit-header">
        <p className="right-fit-eyebrow">FIND YOUR FIT</p>
        <h2 id="right-fit-heading">
          Is Amanah Careers the <span className="right-fit-highlight">Right Fit</span> for You?
        </h2>
        <p className="right-fit-subtitle">
          For experienced technology professionals seeking a career move that aligns with their goals and values.
        </p>
      </header>

      <div className="right-fit-cards">
        {fitCards.map((card) => {
          const Icon = card.icon;
          const PointIcon = card.pointIcon;

          return (
            <article
              key={card.tone}
              className={`right-fit-card right-fit-card-${card.tone}`}
            >
              <div className="right-fit-card-heading">
                <span className={`right-fit-card-icon right-fit-card-icon-${card.tone}`} aria-hidden="true">
                  <Icon size={22} strokeWidth={2.2} />
                </span>
                <h3>{card.title}</h3>
              </div>
              <ul className="right-fit-list">
                {card.points.map((point) => (
                  <li key={point}>
                    <PointIcon
                      className={`right-fit-point-icon right-fit-point-icon-${card.tone}`}
                      size={19}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>

      <div className="right-fit-closing">
        <span className="right-fit-divider" aria-hidden="true" />
        <p className="right-fit-closing-title">
          Amanah Careers is not for everyone. <span>And that&apos;s intentional.</span>
        </p>
        <div className="right-fit-closing-copy">
          <p>
            A meaningful career move takes preparation and consistent action.
          </p>
        </div>
      </div>
    </div>
  </section>
);
