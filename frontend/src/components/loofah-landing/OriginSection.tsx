import Icon from '../icons/Icon';
import { loofahHistory, loofahProductionSteps, loofahSharedSpecs, loofahVarietySpecs } from '../../content/loofahLanding';

/**
 * History / how-it's-made / specs — the slot MiswakLandingPage.tsx fills
 * with WhatIsMiswakSection's ingredient infographic, which has no loofah
 * equivalent (single natural fiber, no bespoke artwork). Shared history +
 * production steps (same plant, same grower) plus two spec rows: facts
 * true of both varieties, then what differs between them (size/accessory)
 * - both varieties shown together on this one page, not gated by a tab.
 * Reuses AccessoryProductPage's own `.bamboo-fact` card styling (icon +
 * title + text), so no new card CSS was needed.
 */
export default function OriginSection() {
  return (
    <section className="section funnel-hero-tone" id="origin">
      <div className="container">
        <p className="section-eyebrow text-center d-block">{loofahHistory.eyebrow}</p>
        <h2 className="section-title mb-3 text-center">{loofahHistory.title}</h2>
        <p className="section-lead lead text-center mx-auto mb-5" style={{ maxWidth: '48rem' }}>
          {loofahHistory.intro}
        </p>

        <div className="row g-3 g-lg-4 mb-5">
          {loofahProductionSteps.map((step, index) => (
            <div className="col-6 col-md-4 col-lg" key={step.title}>
              <article className="bamboo-fact h-100">
                <span className="bamboo-fact__icon" aria-hidden="true">
                  {index + 1}
                </span>
                <div>
                  <h3 className="bamboo-fact__title">{step.title}</h3>
                  <p className="bamboo-fact__text">{step.body}</p>
                </div>
              </article>
            </div>
          ))}
        </div>

        <div className="row g-3 g-lg-4 mb-3 mb-lg-4">
          {loofahSharedSpecs.map((spec) => (
            <div className="col-12 col-md-6" key={spec.title}>
              <article className="bamboo-fact h-100">
                <span className="bamboo-fact__icon" aria-hidden="true">
                  <Icon name={spec.icon} />
                </span>
                <div>
                  <h3 className="bamboo-fact__title">{spec.title}</h3>
                  <p className="bamboo-fact__text">{spec.text}</p>
                </div>
              </article>
            </div>
          ))}
        </div>

        <h3 className="h5 text-center mb-3">Две разновидности</h3>
        <div className="row g-3 g-lg-4">
          {loofahVarietySpecs.map((variety) => (
            <div className="col-12 col-md-6" key={variety.typeLabel}>
              <article className="bamboo-fact h-100">
                <span className="bamboo-fact__icon" aria-hidden="true">
                  <Icon name="sparkle" />
                </span>
                <div>
                  <h3 className="bamboo-fact__title">{variety.typeLabel}</h3>
                  <p className="bamboo-fact__text mb-1">{variety.size}</p>
                  <p className="bamboo-fact__text mb-0">{variety.accessory}</p>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
