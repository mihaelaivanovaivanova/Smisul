import { useState } from 'react';
import { formatPrice } from '../../services/productCatalog';
import { funnelOffer } from '../../content/copy';
import { loofahCare } from '../../content/loofahLanding';
import type { Price } from '../../types/product';

interface CareSectionProps {
  fromPrice: Price | null | undefined;
}

type Usage = 'kitchen' | 'body';

const STEP_ICONS = [
  '/funnel/v2/icon-care-wet.png',
  '/funnel/v2/icon-care-use.png',
  '/funnel/v2/icon-care-dry.png',
] as const;

/**
 * "Употреба и грижа" — built to an exact design brief (two reference
 * mockups, one mobile/one desktop). A "За съдове" / "За тяло" usage toggle
 * swaps the photo and each step's body text; the step icons stay the same
 * across both tabs (per the brief's own note - real matching illustrations,
 * not the earlier placeholder glyphs). The schedule bar's replacement-
 * interval text is intentionally different per tab — the 3-4 week figure
 * is body-loofah-specific guidance, not something to carry over to the
 * kitchen sponge. The "Кога да пропуснеш ексфолирането?" panel only makes
 * sense for skin use, so it only renders on the "За тяло" tab.
 */
export default function CareSection({ fromPrice }: CareSectionProps) {
  const [usage, setUsage] = useState<Usage>('body');
  const [expanded, setExpanded] = useState(false);

  const image = loofahCare.images[usage];
  const schedule = loofahCare.schedule[usage];
  const packagesFromLabel = fromPrice ? funnelOffer.packagesFrom(formatPrice(fromPrice.amount, fromPrice.currency)) : null;

  return (
    <section className="section funnel-hero-tone loofah-care" id="how-to-use">
      <div className="container">
        <div className="loofah-care__layout">
          <div className="loofah-care__intro">
            <p className="section-eyebrow d-block">{loofahCare.eyebrow}</p>
            <h2 className="loofah-care__title mb-2">{loofahCare.title}</h2>
            <p className="section-lead lead loofah-care__subtitle">{loofahCare.subtitle}</p>
          </div>

          <div className="loofah-care__media">
            <img key={usage} src={image.src} alt={image.alt} className="loofah-care__photo" loading="lazy" decoding="async" />
          </div>

          <div className="loofah-care__right">
            <div className="loofah-care__toggle" role="tablist" aria-label={loofahCare.eyebrow}>
              <button
                type="button"
                role="tab"
                aria-selected={usage === 'kitchen'}
                className={`loofah-care__toggle-tab ${usage === 'kitchen' ? 'is-active' : ''}`}
                onClick={() => setUsage('kitchen')}
              >
                {loofahCare.tabs.kitchen}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={usage === 'body'}
                className={`loofah-care__toggle-tab ${usage === 'body' ? 'is-active' : ''}`}
                onClick={() => setUsage('body')}
              >
                {loofahCare.tabs.body}
              </button>
            </div>

            <div className="loofah-care__steps">
              {loofahCare.steps.map((step, index) => (
                <div className="loofah-care__step" key={step.number}>
                  <span className="loofah-care__step-icon" aria-hidden="true">
                    <img src={STEP_ICONS[index]} alt="" />
                  </span>
                  <div className="loofah-care__step-body">
                    <p className="loofah-care__step-title">
                      <span className="loofah-care__step-number">{step.number}</span> {step.title}
                    </p>
                    <p className="loofah-care__step-text">{usage === 'kitchen' ? step.kitchenBody : step.bodyBody}</p>
                  </div>
                </div>
              ))}

              <div className="loofah-care__schedule">
                <span className="loofah-care__schedule-item">{schedule.cleaning}</span>
                <span className="loofah-care__schedule-divider" aria-hidden="true" />
                <span className="loofah-care__schedule-item">{schedule.replace}</span>
              </div>
              <p className="loofah-care__mold-warning">{loofahCare.moldWarning}</p>

              {usage === 'body' && (
                <div className="loofah-care__expandable">
                  <button
                    type="button"
                    className="loofah-care__expandable-toggle"
                    aria-expanded={expanded}
                    onClick={() => setExpanded((current) => !current)}
                  >
                    {loofahCare.expandable.question}
                    <span aria-hidden="true">{expanded ? '−' : '+'}</span>
                  </button>
                  {expanded && <p className="loofah-care__expandable-body">{loofahCare.expandable.answer}</p>}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="loofah-care__footer">
          <a href="#pricing" className="btn btn-primary funnel-hero__cta loofah-care__cta">
            <span className="funnel-hero__cta-main">{loofahCare.ctaLabel}</span>
            {packagesFromLabel && <span className="funnel-hero__cta-sub">{packagesFromLabel}</span>}
          </a>
        </div>
      </div>
    </section>
  );
}
