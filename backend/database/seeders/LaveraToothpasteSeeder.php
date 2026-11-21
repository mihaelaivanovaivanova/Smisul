<?php

namespace Database\Seeders;

use App\DataTransferObjects\PriceData;
use App\DataTransferObjects\ProductVariantData;
use App\Enums\Currency;
use App\Enums\ProductStatus;
use App\Models\Media;
use App\Models\Product;
use App\Services\PriceService;
use App\Services\ProductVariantService;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

/**
 * Lavera Complete Care toothpaste - a real, resold third-party product
 * (not store-brand, unlike Miswak/loofah), chosen because its formula
 * contains Salvadora Persica Bark/Root Extract - the same plant Miswak is
 * cut from. Positioned as the "morning and evening" companion to Miswak's
 * "during the day" use, not a replacement for it.
 *
 * Same "real storefront catalog, not dev fixture data" status as
 * MiswakAccessoriesSeeder/LoofahSeeder, so this runs in production too (see
 * deployment/public_html/install.php). Its upsell_amount backs two
 * deliberately separate eligibility paths in CartService - the cart
 * drawer's kit-gated upsell and the checkout review step's unconditional
 * cross-sell - neither of which touches the existing Miswak-gated
 * UPSELL_PRODUCT_SLUGS list (bamboo case, tongue scraper).
 *
 * Re-running this seeder (with or without migrate:fresh first) is safe:
 * every write is an updateOrCreate keyed on a stable identifier (slug,
 * SKU, or media path), never a blind insert.
 */
class LaveraToothpasteSeeder extends Seeder
{
    public function run(): void
    {
        $variantService = app(ProductVariantService::class);
        $priceService = app(PriceService::class);

        $this->seedProduct($this->productDefinition(), $variantService, $priceService);
    }

    /**
     * @return array<string, mixed>
     */
    private function productDefinition(): array
    {
        return [
            // No category - same reasoning as the Miswak accessories: this
            // is an oral-care companion product, not a food/wellness
            // consumable.
            'slug' => 'lavera-complete-care',
            'name' => 'Lavera Complete Care',
            'short_description' => 'Паста за зъби с екстракт от мисвак, био мента и флуорид за ежедневна грижа сутрин и вечер, 75 мл.',
            'description' => <<<'TEXT'
            Избрахме Lavera Complete Care, защото в състава ѝ има екстракт от кората и корена на Salvadora persica — растението, от което идва и нашият мисвак. Био ментата оставя свеж вкус, а флуоридът помага за защитата от кариес при редовна употреба с четка.

            Мисвакът ти е подръка през деня и се използва самостоятелно, без паста — например след обяд в офиса или по време на път. Lavera Complete Care е за сутрешното и вечерното миене с четка, когато разчиташ на познатия ментов вкус и на защитата, която дава флуоридната паста при редовна употреба.

            Какво има в пастата и защо:
            - Екстракт от мисвак (Salvadora Persica Bark/Root Extract) — екстрактът идва от кората и корена на същото растение, от което се прави и пръчицата мисвак.
            - Флуорид, 1400 ppm F⁻ — в препоръчвания диапазон 1350–1500 ppm за ежедневна паста за възрастни; подпомага възстановяването на минералите в емайла.
            - Био мента — свеж ментов вкус; формулата съдържа и евкалиптово масло.
            - Хидратиран силициев диоксид и каолин — минерални съставки, подпомагащи механичното почистване с четка.
            - Ксилитол, сорбитол и глицерин — придават лек сладък вкус и помагат пастата да запази влагата си.
            - Sodium Coco-Sulfate — образува пяна при миене; ако пенливите пасти или ментовите аромати дразнят устата ти, обърни внимание на тази съставка.

            Защо в пастата има флуорид?:
            Флуоридът помага на емайла да възстановява минералите, които губи при киселинни атаки през деня. Използвай пастата с четка сутрин и вечер и я изплюй след миене — производителят посочва продукта само за възрастни.

            Трябва ли ми паста за пръчицата мисвак?:
            Не — пръчицата мисвак се използва самостоятелно, без паста, когато ти е удобно през деня. Lavera Complete Care е отделен продукт за сутрешното и вечерното миене с четка, с който получаваш познатия ментов вкус и защитата на флуоридната паста.

            Нашият ангажимент:
            - Веган формула, без съставки от животински произход
            - Сертифицирана натурална козметика по стандарта NATRUE
            - Без титанов диоксид
            - Биоразградима рецептура, без твърд или течен микропластик

            Материал:
            Туба 75 мл с капачка; пластмасата на опаковката е 50% рециклирана и подлежи на рециклиране.

            Често задавани въпроси:
            В: Пастата заменя ли пръчицата мисвак?
            О: Не — мисвакът остава за самостоятелна употреба през деня; пастата е за сутрешното и вечерното миене с четка.
            В: Подходяща ли е за ежедневна употреба?
            О: Да, препоръчваме употреба сутрин и вечер, като част от редовната устна хигиена.
            В: За деца ли е пастата?
            О: Не — производителят посочва, че продуктът е предназначен само за възрастни.
            TEXT,
            'variants' => [
                // 6.49 is the real, always-shown price — the product's own
                // page only ever shows this. 5.29 only ever applies through
                // an upsell card (cart drawer's kit-gated offer, or the
                // checkout review step's unconditional cross-sell — see
                // CartService::kitUpsellOffer()/checkoutCrossSellOffer()) —
                // never a real compare_at_amount sale, which would show on
                // the product page too.
                ['sku' => 'LAVERA-TOOTHPASTE-75', 'name' => '75 мл', 'pack_size' => 1, 'is_default' => true, 'amount' => 6.49, 'upsell_amount' => 5.29, 'stock' => 100],
            ],
            'seo' => [
                'meta_title' => 'Lavera Complete Care — паста за зъби с мисвак | Smisul',
                'meta_description' => 'Паста за зъби Lavera Complete Care с екстракт от мисвак, био мента и флуорид. Веган формула, сертифицирана NATRUE. 75 мл.',
                'meta_keywords' => 'паста за зъби, lavera complete care, мисвак паста, флуорид паста за зъби, natrue, smisul',
                'og_title' => 'Lavera Complete Care — паста за зъби с мисвак',
                'og_description' => 'Паста за зъби с екстракт от мисвак, био мента и флуорид — за сутрешното и вечерното миене с четка.',
            ],
            // Real product photography (database/seeders/assets/products/),
            // same convention MiswakAccessoriesSeeder.php's case/scraper use.
            'real_images' => [
                ['file' => 'lavera-toothpaste-front.png', 'alt' => 'Туба Lavera Complete Care, изглед отпред'],
                ['file' => 'lavera-toothpaste-lifestyle.png', 'alt' => 'Lavera Complete Care до пръчица мисвак на плота в банята'],
                ['file' => 'lavera-toothpaste-back.jpg', 'alt' => 'Гръб на тубата Lavera Complete Care със списък на съставките'],
            ],
        ];
    }

    /**
     * @param  array<string, mixed>  $definition
     */
    private function seedProduct(array $definition, ProductVariantService $variantService, PriceService $priceService): void
    {
        $product = Product::updateOrCreate(
            ['slug' => $definition['slug']],
            [
                'name' => $definition['name'],
                'short_description' => $definition['short_description'],
                'description' => $definition['description'],
                'status' => ProductStatus::Published,
                'published_at' => now(),
            ],
        );

        foreach ($definition['variants'] as $sortOrder => $variantDefinition) {
            $variant = $product->variants()->where('sku', $variantDefinition['sku'])->first();

            if ($variant === null) {
                $variant = $variantService->create($product, new ProductVariantData(
                    sku: $variantDefinition['sku'],
                    name: $variantDefinition['name'],
                    packSize: $variantDefinition['pack_size'],
                    isDefault: $variantDefinition['is_default'] ?? false,
                    sortOrder: $sortOrder,
                ));
            }

            $priceService->setPrice($variant, new PriceData(
                currency: Currency::EUR->value,
                amount: $variantDefinition['amount'],
                compareAtAmount: $variantDefinition['compare_at_amount'] ?? null,
                upsellAmount: $variantDefinition['upsell_amount'] ?? null,
            ));

            $variant->inventory()->update([
                'quantity_on_hand' => $variantDefinition['stock'],
                'backorders_allowed' => $variantDefinition['backorders_allowed'] ?? false,
            ]);
        }

        if (isset($definition['seo'])) {
            $product->seo()->updateOrCreate([], $definition['seo']);
        }

        foreach ($definition['real_images'] as $index => $image) {
            $this->seedRealImage($product, $image['file'], $image['alt'], $index, $index === 0);
        }
    }

    /**
     * Real product photography, copied from database/seeders/assets/products/
     * and keyed on the real filename so updateOrCreate stays idempotent
     * across reseeds.
     */
    private function seedRealImage(Product $product, string $sourceFilename, string $altText, int $sortOrder, bool $isPrimary): void
    {
        $sourcePath = __DIR__."/assets/products/{$sourceFilename}";
        $contents = file_get_contents($sourcePath);
        $path = "products/{$sourceFilename}";

        Storage::disk('public')->put($path, $contents);

        Media::updateOrCreate(
            ['mediable_type' => Product::class, 'mediable_id' => $product->id, 'path' => $path],
            [
                'disk' => 'public',
                'filename' => $sourceFilename,
                'mime_type' => $this->imageMimeTypeFor($sourceFilename),
                'size' => Storage::disk('public')->size($path),
                'alt_text' => $altText,
                'sort_order' => $sortOrder,
                'is_primary' => $isPrimary,
            ],
        );
    }

    private function imageMimeTypeFor(string $path): string
    {
        return match (strtolower(pathinfo($path, PATHINFO_EXTENSION))) {
            'png' => 'image/png',
            'webp' => 'image/webp',
            default => 'image/jpeg',
        };
    }
}
