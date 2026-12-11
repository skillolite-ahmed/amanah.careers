import React, { useEffect, useRef } from 'react';
import { BriefcaseBusiness, Building2, CheckCircle2, Compass, XCircle } from 'lucide-react';

const leftPoints = [
  'Applying without sufficient company or role research.',
  'Spending time on opportunities that may not align with your goals or values.',
  'Managing the career search without coordinated support.',
];

const rightPoints = [
  const rightPoints = [
  "Relevant opportunities researched around your experience, skills and career goals.",
  "Every identified vacancy is screened through research into the company's activities and the role's responsibilities against halal employment principles.",
  "Strategic networking, personalised preparation and coordinated career support.",
];

const researchDimensions = [
  {
    icon: Compass,
    title: 'Career Fit',
    points: 'Technical experience · Career goals · Professional preferences',
  },
  {
    icon: Building2,
    title: 'Company Research',
    points: 'Business activities · Revenue sources · Potential areas of concern',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Role Research',
    points: 'Job responsibilities · Products and projects · Direct involvement',
  },
];

const illustrationDocuments = {
  volume: [
    { x: 5, y: 38, rotation: -18, fromX: -24, fromY: 16 },
    { x: 18, y: 6, rotation: 13, fromX: -14, fromY: -22 },
    { x: 34, y: 40, rotation: -10, fromX: -17, fromY: 20 },
    { x: 46, y: 5, rotation: 16, fromX: 12, fromY: -20 },
    { x: 64, y: 38, rotation: -13, fromX: 17, fromY: 22 },
    { x: 79, y: 9, rotation: 12, fromX: 21, fromY: -15 },
    { x: 12, y: 15, rotation: 8, fromX: -21, fromY: -10 },
    { x: 25, y: 47, rotation: -12, fromX: -12, fromY: 13 },
    { x: 38, y: 18, rotation: 7, fromX: 8, fromY: -19 },
    { x: 53, y: 44, rotation: -8, fromX: 13, fromY: 16 },
    { x: 67, y: 12, rotation: -12, fromX: 21, fromY: -17 },
    { x: 76, y: 45, rotation: 10, fromX: 16, fromY: 12 },
    { x: 29, y: 13, rotation: -7, fromX: -12, fromY: -18 },
    { x: 58, y: 20, rotation: 9, fromX: 16, fromY: -13 },
  ],
  relevant: Array.from({ length: 10 }, (_, index) => index),
};

const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (value: number) => 1 - (1 - value) ** 3;
const CHALLENGE_DURATION = 4200;
const digitCycles = Array.from({ length: 11 }, (_, cycle) =>
  Array.from({ length: 10 }, (_, digit) => ({ key: `${cycle}-${digit}`, digit })),
).flat();

const RollingDigits: React.FC<{ volume: boolean }> = ({ volume }) => {
  const places = volume ? [100, 10, 1] : [10, 1];
  const finalValue = volume ? 100 : 20;

  return (
    <span className="challenge-counter" data-value={finalValue} aria-hidden="true">
      {places.map((place) => (
        <span
          className={`challenge-digit ${volume && place === 100 ? 'challenge-digit-hundreds' : ''}`}
          data-place={place}
          key={place}
        >
          <span className="challenge-digit-reel" style={{ transform: `translateY(-${Math.floor(finalValue / place) * (100 / 110)}%)` }}>
            {digitCycles.map(({ key, digit }) => <span className="challenge-digit-cell" key={key}>{digit}</span>)}
          </span>
        </span>
      ))}
      {volume && <span className="challenge-counter-plus">+</span>}
    </span>
  );
};

const ChallengeIllustration: React.FC<{ structured: boolean }> = ({ structured }) => {
  const volume = !structured;
  const documents = volume ? illustrationDocuments.volume : illustrationDocuments.relevant;
  const label = volume ? 'Applications' : 'Relevant Opportunities';
  const description = volume
    ? 'A conceptual volume-driven search with 100 or more applications.'
    : 'A conceptual, considered search with 20 relevant opportunities.';

  return (
    <div
      className={`challenge-illustration ${volume ? 'challenge-illustration-volume' : 'challenge-illustration-relevant'}`}
      role="img"
      aria-label={description}
    >
      <div className="challenge-illustration-category" aria-hidden="true">
        {volume ? 'VOLUME-DRIVEN SEARCH' : 'RELEVANCE-DRIVEN SEARCH'}
      </div>
      <div className="challenge-illustration-layout" aria-hidden="true">
        <div className="challenge-counter-group">
          <RollingDigits volume={volume} />
          <span className="challenge-counter-label">{label}</span>
        </div>
        <div className="challenge-documents" data-document-kind={volume ? 'volume' : 'relevant'}>
          {documents.map((document, index) => {
            const position = typeof document === 'number' ? null : document;
            return (
              <span
                className="challenge-document"
                data-from-x={position?.fromX ?? 0}
                data-from-y={position?.fromY ?? 0}
                data-rotation={position?.rotation ?? 0}
                key={index}
                style={position ? { left: `${position.x}%`, top: `${position.y}%`, zIndex: index + 1, transform: `rotate(${position.rotation}deg)` } : undefined}
              >
                <span className="challenge-document-fold" />
                <span className="challenge-document-accent" />
                <span className="challenge-document-line" />
                <span className="challenge-document-line challenge-document-line-short" />
                <span className="challenge-document-line" />
                {!volume && <span className="challenge-document-relevance" />}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const useChallengeIllustrations = () => {
  const firstPanel = useRef<HTMLDivElement>(null);
  const secondPanel = useRef<HTMLDivElement>(null);
  const frame = useRef(0);

  useEffect(() => {
    const panels = [firstPanel.current, secondPanel.current];
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const startedAt: Array<number | null> = [null, null];
    const visible = [false, false];
    const completed = [false, false];
    const setDigits = (panel: HTMLElement, value: number, volume: boolean) => {
      const counter = panel.querySelector<HTMLElement>('.challenge-counter');
      if (!counter) return;
      counter.dataset.value = String(Math.floor(value));
      panel.querySelectorAll<HTMLElement>('.challenge-digit').forEach((digit) => {
        const place = Number(digit.dataset.place);
        // Roll higher places only as their preceding digit approaches a carry.
        const slot = place === 1 ? value : Math.floor(value / place) + Math.max(0, value % place - (place - 1));
        const reel = digit.firstElementChild as HTMLElement | null;
        if (reel) reel.style.transform = `translateY(-${slot * (100 / 110)}%)`;
      });
      if (volume) {
        const plus = panel.querySelector<HTMLElement>('.challenge-counter-plus');
        if (plus) plus.style.opacity = value >= 100 ? '1' : '0';
      }
    };

    const updateIllustration = (index: number, elapsed: number) => {
      const panel = panels[index];
      if (!panel) return;
      const volume = index === 0;
      const max = volume ? 100 : 20;
      const progress = clamp((elapsed - 400) / (volume ? 2100 : 2900));
      setDigits(panel, 1 + (max - 1) * easeOut(progress), volume);
      const documents = panel.querySelectorAll<HTMLElement>('.challenge-document');
      documents.forEach((document, documentIndex) => {
        const startAt = 400 + documentIndex * (volume ? 130 : 230);
        const entrance = easeOut(clamp((elapsed - startAt) / (volume ? 480 : 540)));
        if (volume) {
          const fromX = Number(document.dataset.fromX);
          const fromY = Number(document.dataset.fromY);
          const rotation = Number(document.dataset.rotation);
          document.style.transform = `translate3d(${fromX * (1 - entrance)}px, ${fromY * (1 - entrance)}px, 0) rotate(${rotation}deg) scale(${0.91 + entrance * 0.09})`;
        } else {
          document.style.transform = `translate3d(0, ${(1 - entrance) * 10}px, 0) scale(${0.94 + entrance * 0.06})`;
          const illumination = easeOut(clamp((elapsed - 2700 - documentIndex * 100) / 550));
          document.style.setProperty('--document-glow', String(illumination * 0.22));
        }
        document.style.opacity = String(entrance);
      });
      panel.style.setProperty('--challenge-light', String(easeOut(clamp((elapsed - 300) / 3500))));
    };

    const stopFrame = () => {
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
    const finish = (index: number) => {
      completed[index] = true;
      updateIllustration(index, CHALLENGE_DURATION);
    };
    const animate = (now: number) => {
      frame.current = 0;
      if (document.hidden || reducedMotion.matches) return;
      let active = false;
      for (let index = 0; index < panels.length; index += 1) {
        const start = startedAt[index];
        if (!visible[index] || start === null || completed[index]) continue;
        const elapsed = now - start;
        if (elapsed >= CHALLENGE_DURATION) finish(index);
        else {
          updateIllustration(index, elapsed);
          active = true;
        }
      }
      if (active) frame.current = requestAnimationFrame(animate);
    };
    const schedule = () => {
      if (!frame.current && !document.hidden && !reducedMotion.matches &&
          visible.some((isVisible, index) => isVisible && !completed[index])) {
        frame.current = requestAnimationFrame(animate);
      }
    };
    const startVisiblePanels = () => {
      if (document.hidden || reducedMotion.matches) return;
      const now = performance.now();
      visible.forEach((isVisible, index) => {
        if (isVisible && startedAt[index] === null && !completed[index]) {
          // The same observer callback starts both desktop panels together.
          // Stacked mobile panels start independently when they enter view.
          startedAt[index] = now;
          updateIllustration(index, 0);
        }
      });
      schedule();
    };
    const handleReducedMotion = () => {
      if (!reducedMotion.matches) return;
      stopFrame();
      panels.forEach((_, index) => finish(index));
    };
    if (reducedMotion.matches || !('IntersectionObserver' in window)) {
      panels.forEach((_, index) => finish(index));
      return;
    }
    // Keep the final state available without JS. Initialise the reveal only
    // for supported, non-reduced-motion browsers.
    panels.forEach((_, index) => updateIllustration(index, 0));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const index = Number((entry.target as HTMLElement).dataset.illustrationIndex);
        visible[index] = entry.isIntersecting && entry.intersectionRatio >= 0.2;
      });
      startVisiblePanels();
      if (!visible.some(Boolean)) stopFrame();
    }, { threshold: 0.2 });
    panels.forEach((panel) => { if (panel) observer.observe(panel); });
    const handleVisibility = () => {
      if (document.hidden) stopFrame();
      else startVisiblePanels();
    };
    reducedMotion.addEventListener('change', handleReducedMotion);
    document.addEventListener('visibilitychange', handleVisibility);
    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener('change', handleReducedMotion);
      document.removeEventListener('visibilitychange', handleVisibility);
      stopFrame();
    };
  }, []);
  return [firstPanel, secondPanel];
};

const ComparisonCard: React.FC<{
  label: string;
  context: string;
  title: string;
  points: string[];
  note: string;
  structured: boolean;
  illustrationIndex: number;
  illustrationRef: React.Ref<HTMLDivElement>;
}> = ({ label, context, title, points, note, structured, illustrationIndex, illustrationRef }) => (
  <article className={`comparison-card ${structured ? 'comparison-focused' : 'comparison-unfocused'}`}>
    <div className="comparison-content">
      <div className="comparison-labels">
        <span className="comparison-label">{label}</span>
        <span className="comparison-context">{context}</span>
      </div>
      <h3 className="comparison-title">{title}</h3>
      <div className={`comparison-visual ${structured ? 'comparison-visual-structured' : 'comparison-visual-unfocused'}`}>
        <div
          className="comparison-visual-content"
          data-illustration-index={illustrationIndex}
          ref={illustrationRef}
        >
          <ChallengeIllustration structured={structured} />
        </div>
      </div>
      <ul className="comparison-points">
        {points.map((point) => (
          <li key={point}>
            {structured
              ? <CheckCircle2 className="comparison-point-icon comparison-point-positive" aria-hidden="true" />
              : <XCircle className="comparison-point-icon comparison-point-neutral" aria-hidden="true" />}
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </div>
    <p className="comparison-note">{note}</p>
  </article>
);

export const About: React.FC = () => {
  const illustrationPanels = useChallengeIllustrations();

  return (
    <section id="problem" className="py-24 bg-white border-t border-[#E5EAF0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="comparison-heading max-w-3xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider bg-[#1269A8]/10 text-[#1269A8]">
            The Challenge
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#152D46] tracking-tight">
            Finding a Job Is One Thing. Finding the Right One Is Another.
          </h2>
          <p className="text-base sm:text-lg text-[#526477] leading-relaxed">
           For professionals seeking halal employment, understanding whether a company's business activities and a specific role's responsibilities align with halal principles can be challenging. At the same time, finding opportunities that match their skills, experience and career aspirations adds another challenge.
          </p>
        </div>

        <div className="comparison-grid">
          <ComparisonCard
            label="WITHOUT A CLEAR STRATEGY"
            context="ACTIVITY WITHOUT DIRECTION"
            title="More applications. Less clarity."
            points={leftPoints}
            note="Effort matters. Direction makes it more purposeful."
            structured={false}
            illustrationIndex={0}
            illustrationRef={illustrationPanels[0]}
          />
          <ComparisonCard
            label="WITH AMANAH CAREERS"
            context="A MORE FOCUSED APPROACH"
            title="Relevant. Researched. Purposefully prepared."
            points={rightPoints}
            note="Relevance. Values. Direction."
            structured
            illustrationIndex={1}
            illustrationRef={illustrationPanels[1]}
          />
        </div>

        <p className="challenge-disclosure">
          Conceptual example only. Actual opportunity availability and screening outcomes vary.
        </p>

        <div className="research-dimensions">
          <header className="research-dimensions-heading">
            <span>Three dimensions of opportunity research</span>
            <h3>Informed Career Decisions</h3>
          </header>
          <div className="research-dimensions-grid">
            {researchDimensions.map(({ icon: Icon, title, points }, index) => (
              <article className="research-dimension-card" key={title}>
                <span className="research-dimension-number">0{index + 1}</span>
                <span className="research-dimension-icon" aria-hidden="true"><Icon size={20} /></span>
                <h4>{title}</h4>
                <p>{points}</p>
              </article>
            ))}
          </div>
          <p className="research-dimensions-note">Research <span>·</span> Relevance <span>·</span> Values</p>
        </div>
      </div>
    </section>
  );
};
