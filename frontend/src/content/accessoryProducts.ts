/**
 * Slugs for the two Miswak accessory products (seeded by
 * MiswakAccessoriesSeeder.php), each on its own styled page
 * (AccessoryProductPage.tsx) rather than the default product layout.
 * Kept in one place so BambooCasePage.tsx, ScraperPage.tsx and
 * ProductPage.tsx's routing guard never drift from each other, and so
 * neither page has to import the other just to cross-sell it.
 */
export const BAMBOO_CASE_SLUG = 'bambukov-keis-za-miswak';
export const TONGUE_SCRAPER_SLUG = 'stargalka-za-ezik';

/**
 * The Lavera Complete Care toothpaste (seeded by LaveraToothpasteSeeder.php)
 * - also uses the lean AccessoryProductPage.tsx layout (see
 * ToothpastePage.tsx), but has no cross-sell card of its own (its two offer
 * placements are the cart drawer's kit-gated upsell and the checkout
 * review's cross-sell - see CartService::kitUpsellOffer()/
 * checkoutCrossSellOffer() - neither of which is an AccessoryCrossSell).
 */
export const TOOTHPASTE_SLUG = 'lavera-complete-care';
