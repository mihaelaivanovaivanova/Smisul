import { getVariantPrice } from './productCatalog';
import { computeOriginalPrice, computeSavingsPercent } from './funnelOffers';
import type { PackageOffer } from './funnelOffers';
import type { FunnelPackage } from '../types/funnel';
import type { Price, Product, ProductVariant } from '../types/product';

/**
 * A pack-size tier's copy, authored statically in content/loofahLanding.ts.
 * Unlike FunnelPackage (which points at a specific, already-known
 * variant_id from the admin-configured FunnelConfig), this is keyed by
 * pack_size - the one thing known at authoring time, before the seeder has
 * even run and assigned real variant ids.
 */
export interface LoofahPackageDef {
  packSize: number;
  badge?: string;
  detail: string;
  valueLabel: string;
  buttonText: string;
}

/**
 * Loofah's own package-offer resolver - the same real savings-badge math
 * as the Miswak funnel (computeSavingsPercent/computeOriginalPrice in
 * funnelOffers.ts, imported unchanged by callers), just matched by
 * pack_size instead of a live admin-configured variant_id, since there is
 * no per-loofah-model FunnelConfig to drive it from. Variants that don't
 * exist on the given product (same "drop silently" rule resolvePackageOffers
 * already uses for stale picks) are skipped.
 */
export function resolveLoofahPackageOffers(product: Product, packages: LoofahPackageDef[]): PackageOffer[] {
  return packages.flatMap((def) => {
    const variant = product.variants.find((candidate) => candidate.pack_size === def.packSize);
    const price = variant ? getVariantPrice(variant) : undefined;

    if (!variant || !price) {
      return [];
    }

    const pkg: FunnelPackage = {
      variant_id: variant.id,
      badge: def.badge,
      detail: def.detail,
      value_label: def.valueLabel,
      button_text: def.buttonText,
    };

    return [{ pkg, variant, price }];
  });
}

/** One physical sponge variety (a real, separate backend Product) and its own pack-size tiers, grouped under a shared label for the unified selector. */
export interface LoofahVarietyGroup {
  typeLabel: string;
  product: Product | null | undefined;
  packages: LoofahPackageDef[];
}

/**
 * A single row in the unified purchase-panel selector - carries which
 * variety it belongs to (for the group header) alongside the real
 * variant/price/savings, so both sponge varieties can sit in one flat,
 * single-selection list (same "one shared radio group, several kinds of
 * entry" pattern miswak-landing/UnifiedPackageSelector already uses for
 * mixing kits and packs) instead of a tab that swaps the whole page.
 */
export interface LoofahUnifiedEntry {
  typeLabel: string;
  productSlug: string;
  product: Product;
  pkg: FunnelPackage;
  variant: ProductVariant;
  price: Price;
  /** Computed against this entry's own variety's 1-pack price, never across varieties - a 3-pack of one sponge type is never discount-compared to the other type's price. */
  savingsPercent: number | null;
  originalPrice: Price | null;
}

export function resolveLoofahUnifiedEntries(groups: LoofahVarietyGroup[]): LoofahUnifiedEntry[] {
  return groups.flatMap(({ typeLabel, product, packages }) => {
    if (!product) {
      return [];
    }

    const offers = resolveLoofahPackageOffers(product, packages);

    return offers.map((offer): LoofahUnifiedEntry => ({
      typeLabel,
      productSlug: product.slug,
      product,
      pkg: offer.pkg,
      variant: offer.variant,
      price: offer.price,
      savingsPercent: computeSavingsPercent(offers, offer.variant, offer.price),
      originalPrice: computeOriginalPrice(offers, offer.variant, offer.price),
    }));
  });
}
