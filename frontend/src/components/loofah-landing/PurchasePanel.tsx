import { useEffect, useState } from 'react';
import GalleryCarousel from '../product/GalleryCarousel';
import PackageSelector from './PackageSelector';
import TrustBullets from './TrustBullets';
import StarRating from '../reviews/StarRating';
import TrustAndPaymentRow from '../funnel/TrustAndPaymentRow';
import DispatchPromise from '../funnel/DispatchPromise';
import { getGalleryMediaForVariant, formatPrice } from '../../services/productCatalog';
import { reviews as reviewsCopy } from '../../content/copy';
import { loofahProductTitle, loofahTagline, loofahTrustBullets } from '../../content/loofahLanding';
import type { LoofahUnifiedEntry } from '../../services/loofahOffers';
import type { ReviewSummary } from '../../types/review';
import type { FunnelTrustItem } from '../../types/funnel';

interface PurchasePanelProps {
  entries: LoofahUnifiedEntry[];
  selectedIndex: number;
  onSelect: (index: number) => void;
  reviewSummary: ReviewSummary | null;
  /** Same split as miswak-landing/PurchasePanel.tsx — desktop gets this inside this column, mobile gets DeliveryPaymentReturnsSection instead. */
  trustItems: FunnelTrustItem[];
  dispatchCutoff: string | null | undefined;
  freeShippingThreshold?: number;
}

/**
 * Unified purchase panel for both loofah varieties - one gallery/title/
 * price/tagline/trust-bullets. The page itself stays one funnel with
 * shared content below (per explicit request, not two tabs/pages) - but
 * the selector area switches between the two varieties via a small tab
 * toggle, the same pattern the Miswak funnel and the kit pages used
 * before UnifiedPackageSelector's later flat-list redesign, rather than
 * stacking both varieties' pack tiers in one long list. The <h1> uses a
 * fixed umbrella title (loofahProductTitle) regardless of which entry is
 * selected - same way Miswak's own <h1> never changes as its pack-size
 * selection changes - while the gallery/price/stock/add-to-cart react to
 * the selected entry's own product/variant.
 *
 * See miswak-landing/PurchasePanel.tsx's own docblock for why the gallery
 * uses plain CSS `position: sticky` rather than JS scroll math.
 */
export default function PurchasePanel({
  entries,
  selectedIndex,
  onSelect,
  reviewSummary,
  trustItems,
  dispatchCutoff,
  freeShippingThreshold,
}: PurchasePanelProps) {
  const selected = entries[Math.min(selectedIndex, entries.length - 1)];
  const varietyTabs = Array.from(new Set(entries.map((entry) => entry.typeLabel)));
  const [activeVariety, setActiveVariety] = useState(() => selected?.typeLabel ?? varietyTabs[0]);
  const [stickyTop, setStickyTop] = useState(0);

  useEffect(() => {
    function syncStickyTop() {
      const navbar = document.querySelector('.navbar-frosted');
      setStickyTop(navbar ? navbar.getBoundingClientRect().height : 0);
    }

    syncStickyTop();
    window.addEventListener('resize', syncStickyTop);
    return () => window.removeEventListener('resize', syncStickyTop);
  }, []);

  if (!selected) {
    return null;
  }

  function handleVarietyTabClick(typeLabel: string) {
    setActiveVariety(typeLabel);
    const firstIndexInVariety = entries.findIndex((entry) => entry.typeLabel === typeLabel);
    if (firstIndexInVariety !== -1) {
      onSelect(firstIndexInVariety);
    }
  }

  const images = getGalleryMediaForVariant(selected.product, selected.variant);
  const cheapestEntry = entries.reduce<LoofahUnifiedEntry | null>(
    (cheapest, entry) => (cheapest === null || entry.price.amount < cheapest.price.amount ? entry : cheapest),
    null,
  );

  return (
    <section className="section funnel-hero-tone" id="pricing">
      <div className="container">
        <div className="row g-4 g-lg-5">
          <div className="col-12 col-lg-6">
            <div className="miswak-purchase__gallery-sticky" style={{ top: stickyTop }}>
              <GalleryCarousel images={images} productName={loofahProductTitle} />
            </div>
          </div>
          <div className="col-12 col-lg-6">
            <h1 className="miswak-purchase__title">{loofahProductTitle}</h1>

            {reviewSummary && reviewSummary.review_count > 0 && (
              <div className="miswak-purchase__rating">
                <StarRating rating={reviewSummary.average_rating} size="lg" />
                <span>{reviewsCopy.reviewCount(reviewSummary.review_count)}</span>
              </div>
            )}

            {cheapestEntry && (
              <p className="miswak-purchase__from-price">
                от {formatPrice(cheapestEntry.price.amount, cheapestEntry.price.currency)}
              </p>
            )}

            <p className="miswak-purchase__tagline">{loofahTagline}</p>

            <TrustBullets items={loofahTrustBullets} />

            <div className="loofah-variety-toggle" role="tablist" aria-label="Избери разновидност">
              {varietyTabs.map((typeLabel) => (
                <button
                  key={typeLabel}
                  type="button"
                  role="tab"
                  aria-selected={activeVariety === typeLabel}
                  className={`loofah-variety-toggle__tab ${activeVariety === typeLabel ? 'is-active' : ''}`}
                  onClick={() => handleVarietyTabClick(typeLabel)}
                >
                  {typeLabel}
                </button>
              ))}
            </div>

            <PackageSelector
              entries={entries}
              activeVariety={activeVariety}
              selectedIndex={selectedIndex}
              onSelect={onSelect}
              freeShippingThreshold={freeShippingThreshold}
            />

            <div className="text-center mb-3">
              <DispatchPromise cutoff={dispatchCutoff} />
            </div>

            <div className="d-none d-lg-block miswak-purchase__trust">
              <TrustAndPaymentRow trustItems={trustItems} trustRowClassName="miswak-purchase__trust-row" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
