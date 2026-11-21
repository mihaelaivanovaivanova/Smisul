import { useLayoutEffect, useRef, useState } from 'react';
import Icon from '../icons/Icon';
import { loofahJourney } from '../../content/loofahLanding';

const STEPS = loofahJourney.steps;

/**
 * "Пътят на едно влакно" — an interactive origin/production story built to
 * an exact design brief supplied for this build: one large photo (left on
 * desktop, above on mobile) paired with five accordion rows (only the
 * active one expanded), connected by a thin vertical line threaded
 * through the row numbers with a small leaf marking whichever is active.
 *
 * The line's geometry is computed analytically rather than measured mid-
 * transition (which would race the CSS collapse/expand animation and read
 * a stale position): every collapsed row header is the same fixed height
 * by design (only the body below it changes), so each row's own vertical
 * center is `index * rowHeight + rowHeight / 2`, plus the active row's
 * own expanded body height for every row *after* it. rowHeight and each
 * row's full expanded height are both read once via refs/ResizeObserver,
 * never while a transition is mid-flight.
 *
 * All rows start closed, showing loofahJourney.defaultImage; clicking a
 * row's header opens it (and shows that row's own photo), clicking the
 * open row's header again closes it back to the default photo. At most
 * one row is open at a time (activeIndex), same accordion mechanic as
 * before, just nullable now instead of defaulting to the first row.
 */
export default function ProductionJourneySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [linePos, setLinePos] = useState({ top: 0, height: 0 });
  const [leafTop, setLeafTop] = useState(0);
  const [lineReady, setLineReady] = useState(false);
  const [lineSettled, setLineSettled] = useState(false);

  const headerRef = useRef<HTMLButtonElement | null>(null);
  const bodyInnerRefs = useRef<(HTMLDivElement | null)[]>([]);

  const recomputeLine = () => {
    const rowHeight = headerRef.current?.offsetHeight ?? 0;
    const activeBodyHeight = activeIndex !== null ? bodyInnerRefs.current[activeIndex]?.scrollHeight ?? 0 : 0;
    const centerOf = (index: number) =>
      index * rowHeight + rowHeight / 2 + (activeIndex !== null && index > activeIndex ? activeBodyHeight : 0);
    const first = centerOf(0);
    const last = centerOf(STEPS.length - 1);
    setLinePos({ top: first, height: Math.max(last - first, 0) });
    if (activeIndex !== null) {
      setLeafTop(centerOf(activeIndex));
    }
  };

  useLayoutEffect(() => {
    recomputeLine();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  useLayoutEffect(() => {
    const handleResize = () => recomputeLine();
    window.addEventListener('resize', handleResize);
    // Draws the line in once, ~700ms, shortly after first paint; every
    // later move (clicking a different step) then uses the quicker
    // 250-300ms transition instead (see .is-settled in loofah-landing.css).
    const drawIn = window.setTimeout(() => setLineReady(true), 50);
    const settle = window.setTimeout(() => setLineSettled(true), 800);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.clearTimeout(drawIn);
      window.clearTimeout(settle);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const active = activeIndex !== null ? STEPS[activeIndex] : null;
  const displayImage = active?.image ?? loofahJourney.defaultImage;
  const displayImageAlt = active?.imageAlt ?? loofahJourney.defaultImageAlt;
  const displayKey = active?.number ?? 'default';

  return (
    <section className="section funnel-hero-tone loofah-journey" id="origin">
      <div className="container">
        <div className="loofah-journey__intro">
          <p className="section-eyebrow d-block">{loofahJourney.eyebrow}</p>
          <h2 className="loofah-journey__title mb-3">{loofahJourney.title}</h2>
          <p className="section-lead lead mb-4 mb-lg-5">{loofahJourney.intro}</p>
        </div>

        <div className="loofah-journey__layout">
          <div className="loofah-journey__media">
            <div className="loofah-journey__photo-frame">
              {displayImage ? (
                <img
                  key={displayKey}
                  src={displayImage}
                  alt={displayImageAlt ?? ''}
                  className="loofah-journey__photo"
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div key={displayKey} className="loofah-journey__photo loofah-journey__photo--placeholder" aria-hidden="true">
                  <span>Снимка предстои</span>
                </div>
              )}
              {active ? (
                <span className="loofah-journey__photo-tag">
                  {active.number} / {active.overlayLabel}
                </span>
              ) : null}
            </div>
          </div>

          <div className="loofah-journey__steps">
            <svg
              className={`loofah-journey__line ${lineReady ? 'is-ready' : ''} ${lineSettled ? 'is-settled' : ''}`}
              style={{ top: `${linePos.top}px`, height: lineReady ? `${linePos.height}px` : 0 }}
              viewBox="0 0 20 200"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M10 0 C15 18 5 32 10 50 C15 68 5 82 10 100 C15 118 5 132 10 150 C15 168 5 182 10 200"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                vectorEffect="non-scaling-stroke"
              />
            </svg>
            <span
              className={`loofah-journey__leaf ${lineSettled ? 'is-settled' : ''} ${active ? 'is-visible' : ''}`}
              style={{ top: `${leafTop}px` }}
              aria-hidden="true"
            >
              <Icon name="leaf" />
            </span>

            {STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <div className="loofah-journey__row" key={step.number}>
                  <button
                    type="button"
                    ref={index === 0 ? headerRef : undefined}
                    className={`loofah-journey__row-header ${isActive ? 'is-active' : ''}`}
                    aria-expanded={isActive}
                    onClick={() => setActiveIndex((current) => (current === index ? null : index))}
                  >
                    <span className="loofah-journey__number">{step.number}</span>
                    <span className="loofah-journey__row-title">{step.title}</span>
                    <span className="loofah-journey__toggle" aria-hidden="true">
                      {isActive ? '−' : '+'}
                    </span>
                  </button>
                  <div className={`loofah-journey__row-body ${isActive ? 'is-open' : ''}`}>
                    <div
                      className="loofah-journey__row-body-inner"
                      ref={(el) => {
                        bodyInnerRefs.current[index] = el;
                      }}
                    >
                      <p className="loofah-journey__row-text">{step.body}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <p className="loofah-journey__closing">{loofahJourney.closing}</p>
      </div>
    </section>
  );
}
