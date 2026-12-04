import { apiClient } from './client';

/** The whitelisted merchant-identity subset served publicly for the footer. */
export interface PublicSettings {
  company_name: string | null;
  company_name_en: string | null;
  company_manager: string | null;
  company_id: string | null;
  contact_address: string | null;
  support_phone: string | null;
  store_email: string | null;
  /** "HH:MM" — same-day dispatch cutoff for the funnel promise line; null/empty disables it. */
  same_day_dispatch_cutoff: string | null;
  /** Whole-EUR cart subtotal that unlocks free shipping (CartDrawer.tsx's progress bar); null/0 disables the bar. */
  free_shipping_threshold: number | null;
  social_instagram: string | null;
  social_facebook: string | null;
  social_tiktok: string | null;
  /** Admin-configurable via the Shipping tab's Box Now card (see ShippingSettingsPanel.tsx) — TopAnnouncementBar.tsx / BoxNowBadge.tsx. */
  box_now_banner_enabled: boolean;
  box_now_badge_enabled: boolean;
  box_now_banner_message: string | null;
  /** Admin-configurable via the General tab - see DiscountBadge.tsx, the floating promo-code counterpart to the Box Now badge above. */
  discount_badge_enabled: boolean;
  /** Admin-configurable via the General tab - see PromoStickyBar.tsx, the site-wide sticky bar under the header. */
  promo_banner_enabled: boolean;
  promo_banner_message: string | null;
  /** Admin-configurable via the General tab - one master switch for the whole Christmas promo package: XmasPopup.tsx, ChristmasOrnamentPromo.tsx and its ChristmasTermsModal.tsx. Independent of the XMAS10 discount code's own is_active flag. */
  xmas_promo_enabled: boolean;
  /** Admin-configurable via the General tab - independent master switch for the decorative snowfall/frost canvas (SmisulWinterEffect.tsx) on the Miswak page, separate from xmas_promo_enabled above. */
  winter_effect_enabled: boolean;
  /** Fallback used by <Seo> whenever a page doesn't set its own title/description/OG image. */
  default_meta_title: string | null;
  default_meta_description: string | null;
  default_og_image: string | null;
}

/** Public, unauthenticated — fetched once by the footer. */
export async function fetchPublicSettings(): Promise<PublicSettings> {
  const { data } = await apiClient.get<{ data: PublicSettings }>('/settings/public');
  return data.data;
}
