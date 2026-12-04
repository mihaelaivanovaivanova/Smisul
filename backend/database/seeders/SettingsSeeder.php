<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingsSeeder extends Seeder
{
    /**
     * Seeds the editable admin settings with sane defaults. Payments and
     * Shipping are intentionally absent - those sections of the admin
     * Settings UI are read-only, computed from env/config (see
     * Admin\SettingController::providerStatus()), not stored here.
     */
    public function run(): void
    {
        $defaults = [
            ['key' => 'general.store_name', 'group' => 'general', 'type' => 'string', 'label' => 'Store name', 'value' => 'Smisul'],
            ['key' => 'general.store_email', 'group' => 'general', 'type' => 'string', 'label' => 'Store contact email', 'value' => 'contact@smisul.bg'],
            ['key' => 'general.support_phone', 'group' => 'general', 'type' => 'string', 'label' => 'Support phone', 'value' => '+359 876 291 040'],
            ['key' => 'general.contact_address', 'group' => 'general', 'type' => 'string', 'label' => 'Contact address', 'value' => 'гр. Варна 9000, ул. „Баба Тонка“ № 7, ет. 2, ап. 4'],
            // Legal merchant identity shown in the storefront footer once
            // filled in (see SettingService::publicSettings) - BG shops are
            // expected to display фирма/ЕИК publicly.
            ['key' => 'general.company_name', 'group' => 'general', 'type' => 'string', 'label' => 'Company legal name', 'value' => '„ФИЛЧЕВ УЕБ“ ЕООД'],
            ['key' => 'general.company_name_en', 'group' => 'general', 'type' => 'string', 'label' => 'Company legal name (English)', 'value' => 'Filchev Web LTD'],
            ['key' => 'general.company_manager', 'group' => 'general', 'type' => 'string', 'label' => 'Company manager', 'value' => 'Владимир Стоянов Филчев'],
            ['key' => 'general.company_id', 'group' => 'general', 'type' => 'string', 'label' => 'Company ID (ЕИК)', 'value' => '208699419'],
            // Same-day dispatch promise on the funnel page ("Поръчай до
            // 14:00 - изпращаме още днес"). HH:MM, weekdays only; empty
            // string/null disables the line entirely. Only promise what
            // operations can actually keep.
            ['key' => 'general.same_day_dispatch_cutoff', 'group' => 'general', 'type' => 'string', 'label' => 'Same-day dispatch cutoff (HH:MM, empty = off)', 'value' => '14:00'],
            // "Spend €X more for free shipping" progress bar in the cart
            // drawer (CartDrawer.tsx) - whole EUR amount the cart subtotal
            // must reach; 0 disables the bar entirely.
            ['key' => 'general.free_shipping_threshold', 'group' => 'general', 'type' => 'integer', 'label' => 'Free shipping threshold (EUR, 0 = disabled)', 'value' => '22'],
            // Social profiles for the footer - icons render only for the
            // ones that are filled in.
            ['key' => 'general.social_instagram', 'group' => 'general', 'type' => 'string', 'label' => 'Instagram URL', 'value' => 'https://www.instagram.com/smisulbg/'],
            ['key' => 'general.social_facebook', 'group' => 'general', 'type' => 'string', 'label' => 'Facebook URL', 'value' => 'https://www.facebook.com/profile.php?id=61592064470767'],
            ['key' => 'general.social_tiktok', 'group' => 'general', 'type' => 'string', 'label' => 'TikTok URL', 'value' => 'https://www.tiktok.com/@smisul.bg?_r=1&_t=ZN-99FwnvYu3tu'],
            // Box Now marketing chrome (TopAnnouncementBar.tsx / BoxNowBadge.tsx)
            // — rendered generically here (group "general", so the admin save
            // endpoint accepts them) but the admin UI surfaces them inside the
            // Shipping tab's Box Now card, not the General tab, and filters
            // these keys out of the generic General list — see SettingsPage.tsx.
            ['key' => 'general.box_now_banner_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show Box Now top banner', 'value' => '1'],
            ['key' => 'general.box_now_badge_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show Box Now floating badge', 'value' => '1'],
            ['key' => 'general.box_now_banner_message', 'group' => 'general', 'type' => 'string', 'label' => 'Box Now top banner message', 'value' => 'Безплатна доставка с Box Now до края на септември!'],
            // Floating discount-code badge (DiscountBadge.tsx) - same
            // always-on-corner mechanism as the Box Now badge above, its own
            // independent toggle since the two promos run on their own
            // schedules and an admin may want only one showing at a time.
            ['key' => 'general.discount_badge_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show discount code floating badge', 'value' => '0'],
            // Sticky promo banner (PromoStickyBar.tsx) - site-wide, stuck
            // just under the navbar while scrolling (unlike the Box Now top
            // banner above, which just scrolls away with the page).
            ['key' => 'general.promo_banner_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show sticky promo banner under header', 'value' => '1'],
            ['key' => 'general.promo_banner_message', 'group' => 'general', 'type' => 'string', 'label' => 'Sticky promo banner message', 'value' => '!!! -10% на всички продукти с промо код BLACKN10 !!!'],

            // One master switch for the whole Christmas promo package: the
            // discount popup (XmasPopup.tsx, shown once 2.5s after load),
            // the ornament giveaway block on the Miswak page
            // (ChristmasOrnamentPromo.tsx) and its "Виж условията" terms
            // modal (ChristmasTermsModal.tsx, only reachable through the
            // block's own button, so it needs no separate flag). Independent
            // of the XMAS10 discount code's own is_active flag (Admin ->
            // Discount Codes): turning this off only hides these, the code
            // (if still active there) stays redeemable for anyone who
            // already has it.
            ['key' => 'general.xmas_promo_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show Christmas promo (discount popup, gift block & terms)', 'value' => '1'],

            // Independent of xmas_promo_enabled above — this is just the
            // decorative snowfall + edge-frost canvas on the Miswak page
            // (SmisulWinterEffect.tsx), so it can be turned off on its own
            // (e.g. if it's distracting or causes issues on some device)
            // without also hiding the discount popup/gift block/terms.
            ['key' => 'general.winter_effect_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show winter snowfall effect (Miswak page)', 'value' => '1'],

            // Per-product upsell visibility (cart drawer, checkout review,
            // and the bamboo case's own product page — see CartService::
            // upsellOffers()) — independent of upsell_amount/stock, so an
            // admin can hide an out-of-stock upsell product without losing
            // its configured upsell price.
            ['key' => 'general.upsell_bamboo_case_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show bamboo case in upsell (cart/checkout)', 'value' => '1'],
            ['key' => 'general.upsell_tongue_scraper_enabled', 'group' => 'general', 'type' => 'boolean', 'label' => 'Show tongue scraper in upsell (cart/checkout)', 'value' => '1'],

            ['key' => 'email.from_name', 'group' => 'email', 'type' => 'string', 'label' => 'Email "from" name', 'value' => 'Smisul'],
            ['key' => 'email.from_address', 'group' => 'email', 'type' => 'string', 'label' => 'Email "from" address', 'value' => null],

            // Fallback used by the frontend's <Seo> component whenever a
            // page doesn't set its own title/description/OG image - mirrors
            // the homepage's own copy (see frontend/src/content/copy.ts's
            // homeTitle/homeDescription) so a page that forgets to
            // customize these still shows real brand copy, not an empty tag.
            ['key' => 'seo.default_meta_title', 'group' => 'seo', 'type' => 'string', 'label' => 'Default meta title', 'value' => 'Smisul - естествени продукти с ясен смисъл'],
            ['key' => 'seo.default_meta_description', 'group' => 'seo', 'type' => 'string', 'label' => 'Default meta description', 'value' => 'Открий Smisul: естествени продукти с ясен произход, семпъл състав и грижа във всеки детайл.'],
            ['key' => 'seo.default_og_image', 'group' => 'seo', 'type' => 'string', 'label' => 'Default social share image URL', 'value' => rtrim((string) config('app.frontend_url'), '/').'/funnel/miswak-closeup.jpg'],

            ['key' => 'media.max_upload_size_mb', 'group' => 'media', 'type' => 'integer', 'label' => 'Max upload size (MB)', 'value' => '10'],

            ['key' => 'system.maintenance_mode', 'group' => 'system', 'type' => 'boolean', 'label' => 'Maintenance mode', 'value' => '0'],
        ];

        foreach ($defaults as $setting) {
            Setting::query()->firstOrCreate(['key' => $setting['key']], $setting);
        }
    }
}
