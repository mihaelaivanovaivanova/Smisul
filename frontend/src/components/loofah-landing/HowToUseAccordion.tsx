import { useEffect, useRef, useState } from 'react';
import Icon from '../icons/Icon';
import { formatPrice } from '../../services/productCatalog';
import { funnelOffer } from '../../content/copy';
import type { LoofahHowToUseStep } from '../../content/loofahLanding';
import type { Price } from '../../types/product';

interface HowToUseAccordionProps {
  title: string;
  subtitle: string;
  steps: LoofahHowToUseStep[];
  ctaPrimaryLabel: string;
  fromPrice: Price | null | undefined;
}

/**
 * Model-aware clone of miswak-landing/HowToUseAccordion.tsx's numbered-
 * accordion-timeline mechanics (hover-to-open on desktop, click everywhere,
 * grid-rows collapse animation) — fed via props instead of a hardcoded
 * copy.ts import, since each loofah model has its own care steps. No video
 * side column (unlike Miswak's demo clip) - no demo footage exists for
 * loofah yet, and the component would just render an empty column without
 * fabricating a placeholder.
 */
export default function HowToUseAccordion({ title, subtitle, steps, ctaPrimaryLabel, fromPrice }: HowToUseAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => clearHoverTimeout, []);

  function clearHoverTimeout() {
    if (hoverTimeoutRef.current !== null) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  }

  function handleItemMouseEnter(index: number) {
    if (!window.matchMedia('(hover: hover)').matches) {
      return;
    }
    clearHoverTimeout();
    hoverTimeoutRef.current = setTimeout(() => setOpenIndex(index), 150);
  }

  const packagesFromLabel = fromPrice ? funnelOffer.packagesFrom(formatPrice(fromPrice.amount, fromPrice.currency)) : null;

  return (
    <section className="section funnel-hero-tone" id="how-to-use">
      <div className="container">
        <h2 className="section-title mb-2 text-center">{title}</h2>
        <p className="section-lead lead text-center mb-2">{subtitle}</p>
        <div className="miswak-howtouse__divider" aria-hidden="true">
          <Icon name="leaf" />
        </div>

        <div className="miswak-howtouse__layout">
          <div className="miswak-howtouse-accordion mx-auto">
            <div className="miswak-howtouse-accordion__line" aria-hidden="true" />
            {steps.map((step, index) => {
              const isOpen = openIndex === index;
              const panelId = `loofah-howtouse-panel-${index}`;

              return (
                <div
                  className={`miswak-howtouse-accordion__item ${isOpen ? 'is-active' : ''}`}
                  key={step.title}
                  onMouseEnter={() => handleItemMouseEnter(index)}
                  onMouseLeave={clearHoverTimeout}
                >
                  <button
                    type="button"
                    className="miswak-howtouse-accordion__toggle"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenIndex(isOpen ? null : index)}
                  >
                    <span className="miswak-howtouse-accordion__number" aria-hidden="true">
                      {index + 1}
                    </span>
                    <span className="miswak-howtouse-accordion__label">{step.title}</span>
                    <Icon name="chevron-right" className="miswak-howtouse-accordion__chevron" />
                  </button>
                  <div
                    className={`miswak-howtouse-accordion__body-wrap ${isOpen ? 'is-open' : ''}`}
                    id={panelId}
                    aria-hidden={!isOpen}
                  >
                    <div className="miswak-howtouse-accordion__body">
                      <div className="miswak-howtouse-accordion__body-inner">{step.body}</div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="text-center mt-4">
          <div className="d-flex flex-column align-items-stretch gap-2 mx-auto" style={{ maxWidth: '26rem' }}>
            <a href="#pricing" className="btn btn-primary funnel-hero__cta w-100">
              <span className="funnel-hero__cta-main">{ctaPrimaryLabel}</span>
              {packagesFromLabel && <span className="funnel-hero__cta-sub">{packagesFromLabel}</span>}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
