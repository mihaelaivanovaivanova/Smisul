<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(AdminSeeder::class);
        $this->call(SettingsSeeder::class);
        $this->call(ShippingProviderSettingsSeeder::class);
        $this->call(ContentBlockSeeder::class);

        // Hosted installs use Composer --no-dev, so Faker-backed factories
        // are unavailable there. Keep the full development seeder runnable
        // in that environment too, while remaining safe to re-run.
        $testCustomer = User::query()->firstOrNew(['email' => 'customer@example.com']);
        $testCustomer->forceFill([
            'first_name' => 'Test',
            'last_name' => 'Customer',
            'password' => 'password',
            'email_verified_at' => now(),
            'gdpr_consent_at' => now(),
        ])->save();

        $this->call(CategorySeeder::class);
        $this->call(ProductSeeder::class);
        $this->call(PromotionSeeder::class);
        $this->call(LegalDocumentSeeder::class);
        $this->call(FunnelSeeder::class);
        $this->call(MiswakAccessoriesSeeder::class);
        // Kits reference real variants from both FunnelSeeder (Miswak
        // packs) and MiswakAccessoriesSeeder - must run after them.
        $this->call(ProductBundleSeeder::class);
        // Independent product line (no shared variants with Miswak) - order
        // relative to the kits above doesn't matter.
        $this->call(LoofahSeeder::class);
        // Independent product (no shared variants with Miswak/the kits/
        // loofah) - order relative to any of the above doesn't matter.
        $this->call(LaveraToothpasteSeeder::class);
        $this->call(ReviewSeeder::class);
        $this->call(LoofahReviewSeeder::class);
    }
}
