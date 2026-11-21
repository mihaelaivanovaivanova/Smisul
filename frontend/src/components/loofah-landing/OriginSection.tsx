import { loofahOriginBanner } from '../../content/loofahLanding';

/**
 * Shared facts — true of both varieties (same plant, same grower) — shown
 * as one designed banner image (origin + material, side by side) rather
 * than the earlier two plain fact cards.
 */
export default function OriginSection() {
  return (
    <section className="section funnel-hero-tone" id="origin-specs">
      <div className="container">
        <img
          src={loofahOriginBanner.image}
          alt={loofahOriginBanner.imageAlt}
          className="loofah-origin-banner"
          loading="lazy"
          decoding="async"
        />
      </div>
    </section>
  );
}
