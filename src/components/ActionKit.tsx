import { useEffect, useRef, useState } from 'react';
import { ArrowRight, CheckCircle, FileText, MessagesSquare, Network, ShieldCheck, Building2, UserRound } from 'lucide-react';
import { opportunities } from './action-kit/sampleData';
import './action-kit/action-kit.css';

const tabs = [
  { id: 'screening', title: 'Relevant Opportunities & Screening', description: 'Opportunities aligned with your values', Icon: ShieldCheck },
  { id: 'resume', title: 'ATS-Friendly Resume', description: 'From original to professionally structured', Icon: FileText },
  { id: 'networking', title: 'Strategic Networking', description: 'Relevant people for relevant vacancies', Icon: Network },
  { id: 'outreach', title: 'Personalised Outreach Messages', description: 'Ready-to-use, role-specific messages', Icon: MessagesSquare },
] as const;

type Tab = typeof tabs[number]['id'];
const assets = '/action-kit/';

const originalSrc = `${assets}original-condensed.svg`;
const refinedSrc = `${assets}structured-resume-v3.webp`;
type ImageStatus = 'loading' | 'ready' | 'failed';

function ResumePreview({ visible }: { visible: boolean }) {
  const [original, setOriginal] = useState<ImageStatus>('loading');
  const [refined, setRefined] = useState<ImageStatus>('loading');
  const [finished, setFinished] = useState(false);
  const before = useRef<HTMLImageElement>(null);
  const after = useRef<HTMLImageElement>(null);

  useEffect(() => {
    let cancelled = false;

    const decode = (
      img: HTMLImageElement | null,
      set: (value: ImageStatus) => void
    ) => {
      if (!img) return;

      const result = () => {
        if (!cancelled) {
          set(img.naturalWidth > 0 ? 'ready' : 'failed');
        }
      };

      const fail = () => {
        if (!cancelled) set('failed');
      };

      if (typeof img.decode === 'function') {
        img.decode().then(result, fail);
      } else if (img.complete) {
        result();
      } else {
        img.addEventListener('load', result, { once: true });
        img.addEventListener('error', fail, { once: true });
      }

      return () => {
        img.removeEventListener('load', result);
        img.removeEventListener('error', fail);
      };
    };

    const cleanBefore = decode(before.current, setOriginal);
    const cleanAfter = decode(after.current, setRefined);

    return () => {
      cancelled = true;
      cleanBefore?.();
      cleanAfter?.();
    };
  }, []);

  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );

  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReducedMotion(query.matches);

    query.addEventListener('change', change);

    return () => query.removeEventListener('change', change);
  }, []);

  const play =
    visible &&
    original === 'ready' &&
    refined === 'ready' &&
    !reducedMotion;

  const showFinal =
    refined === 'ready' &&
    (reducedMotion || original === 'failed' || (play && finished));

  const showOriginal = original === 'ready' && !showFinal;
  const loading = !showOriginal && !showFinal;

  return (
    <div className="ak-resume">
      <div className="ak-resume-status">
        <strong>
          {showFinal
            ? 'ATS-Friendly Resume'
            : showOriginal
              ? 'Original Resume'
              : 'Resume Preview'}
        </strong>

        <span className={showFinal ? 'ak-complete' : ''}>
          {showFinal ? (
            <>
              <CheckCircle size={15} aria-hidden="true" />
              Structured
            </>
          ) : showOriginal ? (
            'Condensed preview'
          ) : (
            ''
          )}
        </span>
      </div>

      <div
        className={`ak-paper${play ? ' ak-transform' : ''}${showFinal ? ' ak-final' : ''}`}
      >
        <img
          ref={before}
          className="ak-before-image"
          src={originalSrc}
          alt="Condensed one-page adaptation of the original two-page Data Analyst resume"
          width={612}
          height={792}
          decoding="async"
          aria-hidden={!showOriginal}
          style={{
            visibility: original === 'ready' ? 'visible' : 'hidden'
          }}
        />

        <img
          ref={after}
          className="ak-after-image"
          src={refinedSrc}
          alt="Professionally refined one-page Data and Operations Analyst resume, anonymised"
          width={2142}
          height={2772}
          decoding="async"
          aria-hidden={!showFinal}
          style={{
            visibility: refined === 'ready' ? 'visible' : 'hidden'
          }}
          onAnimationEnd={event => {
            if (event.animationName === 'ak-document-reveal') {
              setFinished(true);
            }
          }}
        />

        <div className="ak-light" aria-hidden="true" />

        {loading && (
          <div className="ak-image-status" role="status">
            {original === 'failed' && refined === 'failed'
              ? 'Resume preview unavailable.'
              : 'Preparing document preview…'}
          </div>
        )}
      </div>

      {refined === 'failed' && original === 'ready' && (
        <p className="ak-caption" role="status">
          Updated document unavailable. Original preview shown.
        </p>
      )}

      <p className="ak-caption">
        Anonymised example. Original condensed from two pages;
        refined resume includes updated content.
      </p>
    </div>
  );
}

function Vacancy({
  role,
  company,
  id
}: Pick<typeof opportunities[number], 'role' | 'company' | 'id'>) {
  return (
    <div className="ak-vacancy">
      <span className="ak-small-icon">
        <Building2 size={21} aria-hidden="true" />
      </span>

      <div>
        <span className="ak-overline">Vacancy {id}</span>
        <h4>{role}</h4>
        <p>{company}</p>
      </div>
    </div>
  );
}

function ScreeningPreview() {
  return (
    <div className="ak-scenes">
      <h3>Halal-screened opportunities.</h3>

      {opportunities.map(job => (
        <article
          className="ak-screen-card ak-reveal"
          key={job.id}
        >
          <Vacancy {...job} />

          <span className="ak-verified">
            <CheckCircle size={18} aria-hidden="true" />
            Halal Verified
          </span>
        </article>
      ))}
    </div>
  );
}

function NetworkingPreview() {
  return (
    <div className="ak-scenes">
      <h3>Relevant opportunities. Relevant people.</h3>

      {opportunities.map(job => (
        <article className="ak-match" key={job.id}>
          <Vacancy {...job} />

          <span className="ak-connector" aria-hidden="true">
            <ArrowRight size={21} />
          </span>

          <div className="ak-recruiter ak-reveal">
            <span className="ak-small-icon">
              <UserRound size={20} aria-hidden="true" />
            </span>

            <div>
              <h4>{job.recruiter}</h4>
              <p>{job.designation}</p>
            </div>
          </div>
        </article>
      ))}

      <p className="ak-caption">
        Illustrative contacts. Availability varies by opportunity.
      </p>
    </div>
  );
}

function OutreachPreview() {
  return (
    <div className="ak-scenes">
      <h3>Personalised for each opportunity.</h3>

      {opportunities.map(job => (
        <article className="ak-message ak-reveal" key={job.id}>
          <div className="ak-message-header">
            <span className="ak-small-icon">
              <MessagesSquare size={20} aria-hidden="true" />
            </span>

            <div>
              <h4>To {job.recruiter}</h4>
              <p>{job.role} · {job.company}</p>
            </div>
          </div>

          <p className="ak-message-body">
            {job.message.split(job.role).map((part, i) => (
              <span key={i}>
                {i > 0 && <mark>{job.role}</mark>}
                {part}
              </span>
            ))}
          </p>

          <span className="ak-overline">
            Ready-to-use draft
          </span>
        </article>
      ))}

      <p className="ak-caption">
        Illustrative messages. Reviewed and sent by you.
      </p>
    </div>
  );
}

export function ActionKit() {
  const [active, setActive] = useState<Tab>('screening');
  const [visible, setVisible] = useState(false);
  const [revision, setRevision] = useState(0);

  const panel = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  useEffect(() => {
    const element = panel.current;

    if (!element) return;

    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      entries => {
        if (entries.some(entry => entry.isIntersecting)) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
        rootMargin: '-70px 0px 0px 0px'
      }
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  const select = (id: Tab) => {
    setVisible(true);
    setActive(id);
    setRevision(n => n + 1);
  };

  return (
    <section
      id="action-kit"
      className="section ak-section"
      aria-labelledby="action-kit-title"
    >
      <div className="container">
        <header className="section-heading centered">
          <span className="eyebrow">
            The Amanah Careers Action Kit
          </span>

          <h2 id="action-kit-title">
            Prepared for Your Next Opportunity.
          </h2>

          <p className="section-lead">
            Explore examples of the practical resources we prepare
            to support your career search.
          </p>
        </header>

        <div className="ak-shell">
          <div
            className="ak-tabs"
            role="tablist"
            aria-label="Action Kit examples"
          >
            {tabs.map(({ id, title, description, Icon }, i) => (
              <button
                key={id}
                ref={el => {
                  tabRefs.current[i] = el;
                }}
                id={`ak-tab-${id}`}
                type="button"
                role="tab"
                aria-selected={active === id}
                aria-controls="ak-panel"
                tabIndex={active === id ? 0 : -1}
                className="ak-tab"
                onClick={() => select(id)}
                onKeyDown={event => {
                  const delta =
                    event.key === 'ArrowRight' ||
                    event.key === 'ArrowDown'
                      ? 1
                      : event.key === 'ArrowLeft' ||
                          event.key === 'ArrowUp'
                        ? -1
                        : 0;

                  let next = delta
                    ? (i + delta + tabs.length) % tabs.length
                    : i;

                  if (event.key === 'Home') {
                    next = 0;
                  } else if (event.key === 'End') {
                    next = tabs.length - 1;
                  } else if (!delta) {
                    return;
                  }

                  event.preventDefault();
                  select(tabs[next].id);
                  tabRefs.current[next]?.focus();
                }}
              >
                <Icon size={23} aria-hidden="true" />

                <span>
                  <strong>{title}</strong>
                  <small>{description}</small>
                </span>

                <ArrowRight
                  className="ak-tab-arrow"
                  size={16}
                  aria-hidden="true"
                />
              </button>
            ))}
          </div>

          <div
            className="ak-panel"
            ref={panel}
            id="ak-panel"
            role="tabpanel"
            aria-labelledby={`ak-tab-${active}`}
            tabIndex={0}
          >
            <div
              key={`${active}-${revision}`}
              className={`ak-demo${visible ? ' ak-play' : ''}`}
              data-demo={active}
            >
              {active === 'resume' ? (
                <ResumePreview visible={visible} />
              ) : active === 'screening' ? (
                <ScreeningPreview />
              ) : active === 'networking' ? (
                <NetworkingPreview />
              ) : (
                <OutreachPreview />
              )}
            </div>
          </div>
        </div>

        <p className="fine-print centered ak-disclosure">
          Illustrative deliverables. Actual materials depend on
          the opportunity, available information and agreed service scope.
        </p>
      </div>
    </section>
  );
}
