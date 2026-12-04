<?php

namespace Tests\Feature;

use App\Models\Setting;
use Illuminate\Foundation\Testing\RefreshDatabase;
use PHPUnit\Framework\Attributes\Test;
use Tests\TestCase;

class PublicSettingsTest extends TestCase
{
    use RefreshDatabase;

    #[Test]
    public function it_returns_exactly_the_whitelisted_merchant_keys(): void
    {
        $response = $this->getJson('/api/v1/settings/public');

        $response->assertOk();
        $this->assertSame(
            [
                'company_name',
                'company_name_en',
                'company_manager',
                'company_id',
                'contact_address',
                'support_phone',
                'store_email',
                'same_day_dispatch_cutoff',
                'free_shipping_threshold',
                'social_instagram',
                'social_facebook',
                'social_tiktok',
                'box_now_banner_enabled',
                'box_now_badge_enabled',
                'box_now_banner_message',
                'discount_badge_enabled',
                'promo_banner_enabled',
                'promo_banner_message',
                'xmas_promo_enabled',
                'winter_effect_enabled',
                'default_meta_title',
                'default_meta_description',
                'default_og_image',
            ],
            array_keys($response->json('data')),
        );
    }

    #[Test]
    public function filled_settings_are_returned_and_unfilled_ones_are_null(): void
    {
        Setting::query()->where('key', 'general.company_name')->update(['value' => 'Смисъл ЕООД']);
        Setting::query()->where('key', 'general.company_id')->update(['value' => null]);

        $response = $this->getJson('/api/v1/settings/public');

        $response->assertOk();
        $response->assertJsonPath('data.company_name', 'Смисъл ЕООД');
        $response->assertJsonPath('data.company_id', null);
    }

    #[Test]
    public function the_free_shipping_threshold_comes_back_as_a_real_integer_not_a_string(): void
    {
        Setting::query()->create([
            'key' => 'general.free_shipping_threshold',
            'group' => 'general',
            'type' => 'integer',
            'label' => 'Free shipping threshold (EUR, 0 = disabled)',
            'value' => '25',
        ]);

        $response = $this->getJson('/api/v1/settings/public');

        $response->assertOk();
        $this->assertSame(25, $response->json('data.free_shipping_threshold'));
    }

    #[Test]
    public function non_whitelisted_settings_never_leak(): void
    {
        Setting::query()->create([
            'key' => 'general.store_name',
            'group' => 'general',
            'type' => 'string',
            'label' => 'Store name',
            'value' => 'Smisul',
        ]);

        $response = $this->getJson('/api/v1/settings/public');

        $response->assertOk();
        $this->assertArrayNotHasKey('store_name', $response->json('data'));
    }
}
