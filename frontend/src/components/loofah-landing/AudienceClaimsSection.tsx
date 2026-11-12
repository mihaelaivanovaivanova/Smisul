import { useEffect, useState } from 'react';
import Icon from '../icons/Icon';
import { useCarouselScroll } from '../../hooks/useCarouselScroll';
import type { LoofahAudienceClaim } from '../../content/loofahLanding';

interface AudienceClaimsSectionProps {
  eyebrow: string;
  title: string;
  intro: string;
  claims: LoofahAudienceClaim[];
}

/** Title/body/sources — shared between the mobile slide and the desktop static panel, same split miswak-landing/AudienceClaimsSection.tsx uses. */
function ClaimText({ claim }: { claim: LoofahAudienceClaim }) {
  return (
    <>
      <h3 className="miswak-audience-claim__title mb-3">{claim.title}</h3>
      <p className="section-lead lead mb-2">{claim.body}</p>
      {claim.sources.length > 0 && (
        <div className="d-flex flex-wrap gap-3">
          {claim.sources.map((source) => (
            <a
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="funnel-science-card__source"
              aria-label={`${source.label}: ${claim.title}`}
            >
              {source.label}
            </a>
          ))}
        </div>
      )}
    </>
  );
}

/**
 * Model-aware clone of miswak-landing/AudienceClaimsSection.tsx's tab/
 * carousel mechanics (same pill icon-tab bar, same mobile swipe track via
 * useCarouselScroll, same static desktop two-column panel) — fed via props
 * instead of a hardcoded import, and rendering the shared Icon.tsx glyph
 * set instead of an <img> tab icon, since no bespoke icon graphics exist
 * for loofah yet (unlike Miswak's custom SVGs).
 */
export default function AudienceClaimsSection({ eyebrow, title, intro, claims }: AudienceClaimsSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const { trackRef, activeIndex: swipeIndex, scrollToCard } = useCarouselScroll('.miswak-audience-claim-slide', [claims]);

  useEffect(() => {
    setActiveIndex(swipeIndex);
  }, [swipeIndex]);

  useEffect(() => {
    setActiveIndex(0);
  }, [claims]);

  if (claims.length === 0) {
    return null;
  }

  const active = claims[Math.min(activeIndex, claims.length - 1)];

  function handleTabClick(index: number) {
    setActiveIndex(index);
    scrollToCard(index);
  }

  return (
    <section className="section funnel-hero-tone" id="audience">
      <div className="container">
        <p className="section-eyebrow text-center d-block">{eyebrow}</p>
        <h2 className="section-title mb-3 text-center">{title}</h2>
        <p className="section-lead lead text-center mx-auto mb-5">{intro}</p>

        <div className="miswak-audience-tabs" role="tablist" aria-label="Ползи">
          {claims.map((claim, index) => (
            <button
              key={claim.title}
              type="button"
              role="tab"
              aria-selected={index === activeIndex}
              aria-label={claim.title}
              className={`miswak-audience-tabs__tab ${index === activeIndex ? 'is-active' : ''}`}
              onClick={() => handleTabClick(index)}
            >
              <Icon name={claim.icon} />
            </button>
          ))}
        </div>

        <div className="miswak-audience-claim-track d-md-none" ref={trackRef}>
          {claims.map((claim) => (
            <div className="miswak-audience-claim-slide" key={claim.title}>
              <ClaimText claim={claim} />
            </div>
          ))}
        </div>

        <div className="miswak-audience-claim row g-4 align-items-start d-none d-md-flex">
          <div className="col-12">
            <ClaimText claim={active} />
          </div>
        </div>
      </div>
    </section>
  );
}
