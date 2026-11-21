import AccessoryProductPage from './AccessoryProductPage';
import { TOOTHPASTE_SLUG } from '../content/accessoryProducts';
import type { AccessoryKeyFact } from './AccessoryProductPage';

export { TOOTHPASTE_SLUG };

/** Key facts - taken from the product's own description. */
const KEY_FACTS: AccessoryKeyFact[] = [
  { icon: 'leaf', title: 'Екстракт от мисвак', text: 'Salvadora Persica Bark/Root Extract - същото растение като нашия мисвак.' },
  { icon: 'tooth', title: 'Флуорид, 1400 ppm', text: 'Подпомага защитата от кариес при редовно миене с четка.' },
  { icon: 'sparkle', title: 'Био мента', text: 'Свеж вкус, без изкуствени аромати.' },
];

/**
 * Lavera Complete Care's product page - styling and layout come from
 * AccessoryProductPage.tsx (shared with BambooCasePage.tsx/ScraperPage.tsx);
 * only the copy below is specific to this product. No crossSell card here:
 * unlike the bamboo case/scraper pair, this product's two offer placements
 * are the cart drawer's kit-gated upsell and the checkout review's
 * cross-sell (see CartService::kitUpsellOffer()/checkoutCrossSellOffer()),
 * neither of which is the Miswak-gated AccessoryCrossSell this page type
 * otherwise renders.
 */
export default function ToothpastePage() {
  return (
    <AccessoryProductPage
      slug={TOOTHPASTE_SLUG}
      eyebrow="Мисвак през деня. Lavera сутрин и вечер."
      keyFacts={KEY_FACTS}
    />
  );
}
