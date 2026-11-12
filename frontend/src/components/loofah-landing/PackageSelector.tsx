import StockStatus from '../product/StockStatus';
import AddToCartButton from '../product/AddToCartButton';
import { formatPrice } from '../../services/productCatalog';
import { trackFunnelAddToCart } from '../../services/analytics';
import { funnelOffer as funnelOfferCopy } from '../../content/copy';
import type { LoofahUnifiedEntry } from '../../services/loofahOffers';

interface PackageSelectorProps {
  entries: LoofahUnifiedEntry[];
  /** Only this variety's rows are rendered - PurchasePanel's tab toggle controls it. Radio `name`/indices still refer to the full flat `entries` array, so the globally selected entry (used for stock/add-to-cart below) stays correct even while hidden rows exist off-tab. */
  activeVariety: string;
  selectedIndex: number;
  onSelect: (index: number) => void;
  freeShippingThreshold?: number;
}

/**
 * Both sponge varieties' pack tiers live in one flat `entries` array and
 * share one radio group/selection (see [[feedback_build_real_separate_entities]]
 * - this is one product line, not two separate catalogs), but only the
 * active variety's rows are rendered at a time - a tab toggle in
 * PurchasePanel switches `activeVariety`, matching the Miswak funnel/kit
 * pages' older tabbed pattern rather than stacking all 6 options in one
 * long list. Savings%/original-price are read directly off each entry
 * (already computed per-variety by resolveLoofahUnifiedEntries - never
 * recomputed across varieties, which would wrongly compare one variety's
 * pack against the other's price).
 */
export default function PackageSelector({ entries, activeVariety, selectedIndex, onSelect, freeShippingThreshold }: PackageSelectorProps) {
  if (entries.length === 0) {
    return null;
  }

  const selected = entries[Math.min(selectedIndex, entries.length - 1)];

  return (
    <div className="miswak-package-selector">
      {entries.map((entry, index) => {
        if (entry.typeLabel !== activeVariety) {
          return null;
        }

        const isSelected = index === selectedIndex;
        const { pkg, variant, price, savingsPercent, originalPrice } = entry;
        const isFreeShipping = Boolean(freeShippingThreshold) && price.amount >= freeShippingThreshold!;

        return (
          <div key={`pack-${variant.id}`}>
            <label className={`miswak-package-option ${isSelected ? 'is-selected' : ''}`}>
              {(pkg.badge || isFreeShipping) && (
                <span className="miswak-package-option__badges">
                  {isFreeShipping && (
                    <span className="miswak-package-option__badge miswak-package-option__badge--shipping">
                      {funnelOfferCopy.freeShippingBadge}
                    </span>
                  )}
                  {pkg.badge && <span className="miswak-package-option__badge">{pkg.badge}</span>}
                </span>
              )}
              <input
                type="radio"
                name="loofah-package"
                className="miswak-package-option__radio"
                checked={isSelected}
                onChange={() => onSelect(index)}
              />
              <span className="miswak-package-option__body">
                <span className="miswak-package-option__top">
                  <span className="miswak-package-option__detail">{pkg.detail}</span>
                  {savingsPercent !== null && savingsPercent > 0 && <span className="miswak-package-option__save">-{savingsPercent}%</span>}
                </span>
                <span className="miswak-package-option__price-stack">
                  <span className="miswak-package-option__price">{formatPrice(price.amount, price.currency)}</span>
                  {originalPrice && (
                    <span className="miswak-package-option__price-original">{formatPrice(originalPrice.amount, originalPrice.currency)}</span>
                  )}
                </span>
                <span className="miswak-package-option__bottom">
                  <span className="miswak-package-option__value">{pkg.value_label}</span>
                  {variant.pack_size > 1 && (
                    <span className="miswak-package-option__per-unit">
                      {funnelOfferCopy.perUnit(formatPrice(price.amount / variant.pack_size, price.currency))}
                    </span>
                  )}
                </span>
              </span>
            </label>
          </div>
        );
      })}

      <div className="miswak-package-selector__stock">
        <StockStatus inventory={selected.variant.inventory} />
      </div>

      <div className="miswak-package-selector__cta">
        <AddToCartButton
          key={selected.variant.id}
          productVariantId={selected.variant.id}
          inventory={selected.variant.inventory}
          label={selected.pkg.button_text}
          size="lg"
          hideQuantity
          onAdded={() => trackFunnelAddToCart(selected.price.amount, selected.price.currency)}
        />
      </div>
    </div>
  );
}
