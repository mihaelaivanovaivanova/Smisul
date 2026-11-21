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
use App\Support\PlaceholderMedia;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Storage;

/**
 * The two real loofah-sponge products (round kitchen scrubber, raw loofah
 * with rope) - same "real storefront catalog, not dev fixture data" status
 * as MiswakAccessoriesSeeder, so this runs in production too (see
 * deployment/public_html/install.php). Each product gets 3 pack-size
 * variants (1/2/3) so the storefront's LoofahLandingPage can offer the same
 * buy-more-save-more package selector the Miswak funnel uses.
 *
 * Real product photography (database/seeders/assets/products/), same
 * convention MiswakAccessoriesSeeder.php's case/scraper use - replaces
 * the placeholder SVG gallery this seeder shipped with initially.
 *
 * Re-running this seeder (with or without migrate:fresh first) is safe:
 * every write is an updateOrCreate keyed on a stable identifier (slug,
 * SKU, or media path), never a blind insert.
 */
class LoofahSeeder extends Seeder
{
    public function run(): void
    {
        $variantService = app(ProductVariantService::class);
        $priceService = app(PriceService::class);

        foreach ($this->productDefinitions() as $definition) {
            $this->seedProduct($definition, $variantService, $priceService);
        }
    }

    /**
     * @return list<array<string, mixed>>
     */
    private function productDefinitions(): array
    {
        return [
            [
                'slug' => 'lufa-gaba-za-sadove',
                'name' => 'Луфа гъба за съдове',
                'short_description' => '100% натурална луфа гъба за миене на съдове - измива мазнина и остатъци от храна без пластмаса и без да надрасква повърхности.',
                'description' => <<<'TEXT'
                Естествена кухненска гъба, изработена изцяло от влакната на растението луфа (Luffa) - без синтетика, без пластмаса, напълно биоразградима.

                Произход:
                Луфата е вид лоза от семейство тиквови, за която се смята, че произхожда от Югоизточна Азия. Изсушените ѝ влакнести плодове се използват като гъба в Египет и Азия от близо две хилядолетия, а в края на XIX век Япония поставя началото на търговското ѝ отглеждане за износ. Нашата луфа се отглежда и обработва в делтата на Нил, Египет - сушене на силно слънце и машинно, измиване без избелване, с ръчна проверка на всяка партида за цвят, дупки, размер и сухота, преди да бъде нарязана в крайната си форма.

                Ползи:
                - Измива чинии, тенджери и съдове без пластмасови влакна и без химия
                - По-мека от стоманена тел - подходяща и за съдове с незалепващо покритие (тествайте първо на малка площ)
                - 0% пластмаса - напълно биоразградима и компостируема
                - Бързо изсъхва между употреби, когато се съхранява правилно

                Как да използвате:
                Преди първа употреба леко накиснете гъбата във вода, за да омекне. Използвайте с течен препарат за съдове както обикновена гъба. След употреба изплакнете обилно, изстискайте излишната вода и простряйте да изсъхне напълно, преди следващата употреба.

                Грижа и съхранение:
                Съхранявайте на сухо, проветриво място между употребите - продължително задържаната влага скъсява живота на влакната. Подменяйте гъбата, когато влакната омекнат прекомерно или започнат да се разнищват (обикновено на всеки няколко седмици, в зависимост от честотата на употреба).

                Материал и размери:
                100% естествени влакна от растението луфа (Luffa aegyptiaca). Кръгла, двустранна подложка с диаметър около 10 см, с каишка от 100% памук за окачване.

                Често задавани въпроси:
                В: Безопасна ли е за съдове с незалепващо покритие?
                О: Луфата е по-мека от стоманена тел и металните гъби, но „не драска“ не е универсална гаранция за всяка повърхност - при незалепващи покрития, акрил и полирани повърхности тествайте първо на незабележимо място.

                В: Колко време издържа една гъба?
                О: При редовно изплакване и изсушаване между употреби обикновено издържа няколко седмици активна употреба. Подменяйте я, когато влакната се разнищят или омекнат прекомерно.

                В: Може ли да се компостира, когато се износи?
                О: Да - за разлика от синтетичните гъби, натуралната луфа (вкл. памучната каишка) е 100% биоразградима и подходяща за компостиране.

                В: За какво друго мога да я използвам, освен за съдове?
                О: Благодарение на естествената си структура може да се реже и използва и за други повърхности в домакинството - препоръчваме отделна гъба за кухнята и отделна за други задачи.

                В: Къде се произвежда?
                О: Отглеждаме и обработваме луфата в делтата на Нил, Египет.
                TEXT,
                'variants' => [
                    ['sku' => 'LOOFAH-ROUND-1', 'name' => '1 бр.', 'pack_size' => 1, 'is_default' => true, 'amount' => 4.49, 'stock' => 100],
                    ['sku' => 'LOOFAH-ROUND-2', 'name' => '2 бр.', 'pack_size' => 2, 'amount' => 7.99, 'stock' => 100],
                    ['sku' => 'LOOFAH-ROUND-3', 'name' => '3 бр.', 'pack_size' => 3, 'amount' => 10.99, 'stock' => 100],
                ],
                'seo' => [
                    'meta_title' => 'Луфа гъба за съдове | Smisul',
                    'meta_description' => '100% натурална луфа гъба за миене на съдове - без пластмаса, биоразградима. Открий естествена алтернатива на синтетичните гъби.',
                    'meta_keywords' => 'луфа гъба, естествена гъба за съдове, биоразградима гъба, smisul',
                    'og_title' => 'Луфа гъба за съдове',
                    'og_description' => '100% натурална луфа гъба за миене на съдове - без пластмаса, биоразградима.',
                ],
                'real_images' => [
                    ['file' => 'lufa-gaba-za-sadove-1.jpg', 'alt' => 'Кръгла луфа гъба за съдове с каишка за окачване'],
                    ['file' => 'lufa-gaba-za-sadove-2.jpg', 'alt' => 'Две кръгли луфа гъби за съдове, изглед отгоре'],
                    ['file' => 'lufa-gaba-za-sadove-3.jpg', 'alt' => 'Кръгли луфа гъби за съдове в различни размери'],
                    ['file' => 'lufa-gaba-za-sadove-4.jpg', 'alt' => 'Кръгла луфа гъба за съдове, изглед под ъгъл'],
                ],
            ],

            [
                'slug' => 'lufa-s-vazhentse',
                'name' => 'Естествена луфа с въженце',
                'short_description' => 'Естествена луфа с памучно въженце за баня и тяло - нежен пилинг, многофункционална, 100% биоразградима.',
                'description' => <<<'TEXT'
                Естествена луфа, съчетана с памучно въженце за лесно окачване и изсушаване - универсален натурален продукт за баня, тяло и домакинство.

                Произход:
                Луфата е вид лоза от семейство тиквови, за която се смята, че произхожда от Югоизточна Азия. Изсушените ѝ влакнести плодове се използват като гъба в Египет и Азия от близо две хилядолетия, а в края на XIX век Япония поставя началото на търговското ѝ отглеждане за износ. Нашата луфа се отглежда и обработва в делтата на Нил, Египет - сушене на силно слънце и машинно, измиване без избелване, с ръчна проверка на всяка партида за цвят, дупки, размер и сухота, преди да бъде нарязана в крайната си форма.

                Ползи:
                - Механично ексфолиране за по-гладка кожа - премахва мъртвите клетки от повърхността ѝ
                - Омеква и става гъвкава при накисване във вода
                - 0% пластмаса, 100% естествена и биоразградима (вкл. памучното въженце)
                - Памучно въженце за удобно окачване и пълно изсъхване между употреби

                Как да използвате:
                Преди първа употреба накиснете луфата във вода, за да омекне напълно. За тяло - с лек натиск, не повече от 2 пъти седмично; не я използвайте на лице, интимни части или наскоро обръсната кожа. При чувствителна, възпалена или изгоряла от слънцето кожа изчакайте. След употреба изплакнете обилно и окачете чрез въженцето, за да изсъхне напълно, извън влажната зона на банята.

                Грижа и съхранение:
                Винаги окачвайте луфата след употреба, извън влажната зона на банята - пълното изсъхване между употреби е решаващо, зле подсушена луфа може да поддържа бактериален растеж. Почиствайте веднъж седмично и подменяйте на около 3-4 седмици редовна употреба, по-рано при мухъл или неприятна миризма.

                Материал и размери:
                100% естествени влакна от растението луфа (Luffa aegyptiaca). Цяло парче с дължина около 18 см, с въженце от 100% памук за окачване.

                Често задавани въпроси:
                В: Колко често да се използва за тяло?
                О: Не е нужно да се използва повече от 2 пъти седмично. При чувствителна кожа започнете по-рядко и с лек натиск, за да видите как реагира кожата ви.

                В: Безопасна ли е за лице или интимни части?
                О: Не препоръчваме употреба на лицето или интимните части, нито веднага след бръснене - кожата там е по-чувствителна.

                В: Подобрява ли кръвообращението, намалява ли целулита или отделя ли колаген?
                О: Не - пилингът с луфа премахва мъртвите клетки и може да остави кожата по-гладка на допир, но няма клинични доказателства за ефект върху кръвообращението, целулита или производството на колаген. Не правим такива твърдения.

                В: Антибактериална ли е по природа?
                О: Не твърдим това - зле подсушена луфа може да поддържа бактериален растеж. Затова редовното изплакване и пълното изсъхване между употреби са важни, не самият материал.

                В: За какво друго може да се използва, освен за тяло?
                О: Благодарение на естествената си структура, луфата с въженце е подходяща и за леко почистване в домакинството, както и за груминг на домашни любимци - препоръчваме отделна гъба за всяка задача, особено за тяло.

                В: Как да я съхранявам между употреби?
                О: Окачвайте я чрез въженцето на проветриво място, извън влажната зона на банята, за да изсъхва напълно.

                В: Къде се произвежда?
                О: Отглеждаме и обработваме луфата в делтата на Нил, Египет.
                TEXT,
                'variants' => [
                    ['sku' => 'LOOFAH-RAW-1', 'name' => '1 бр.', 'pack_size' => 1, 'is_default' => true, 'amount' => 5.49, 'stock' => 100],
                    ['sku' => 'LOOFAH-RAW-2', 'name' => '2 бр.', 'pack_size' => 2, 'amount' => 9.99, 'stock' => 100],
                    ['sku' => 'LOOFAH-RAW-3', 'name' => '3 бр.', 'pack_size' => 3, 'amount' => 13.99, 'stock' => 100],
                ],
                'seo' => [
                    'meta_title' => 'Естествена луфа с въженце | Smisul',
                    'meta_description' => 'Естествена луфа с памучно въженце - нежен пилинг за тяло, многофункционална, 100% биоразградима.',
                    'meta_keywords' => 'луфа с въженце, естествена луфа за баня, пилинг гъба, smisul',
                    'og_title' => 'Естествена луфа с въженце',
                    'og_description' => 'Естествена луфа с памучно въженце за баня и тяло - нежен пилинг, 100% биоразградима.',
                ],
                'real_images' => [
                    ['file' => 'lufa-s-vazhentse-1.jpg', 'alt' => 'Три естествени луфи с въженце и текстилен етикет'],
                    ['file' => 'lufa-s-vazhentse-2.jpg', 'alt' => 'Естествена луфа с въженце, окачена в банята'],
                    ['file' => 'lufa-s-vazhentse-3.jpg', 'alt' => 'Естествена луфа с въженце, близък план'],
                    ['file' => 'lufa-s-vazhentse-4.jpg', 'alt' => 'Естествена луфа с въженце, изглед отпред'],
                    ['file' => 'lufa-s-vazhentse-5.jpg', 'alt' => 'Естествена луфа с въженце в употреба по време на баня'],
                ],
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

        if (isset($definition['real_images'])) {
            // One-time cleanup: this product was originally seeded with
            // placeholder SVGs (seedImage() below) before real photography
            // existed - remove those rows/files so the gallery doesn't show
            // both. Safe to run every time: a no-op once the placeholders
            // are gone.
            $this->removePlaceholderImages($product, $definition);

            foreach ($definition['real_images'] as $index => $image) {
                $this->seedRealImage($product, $image['file'], $image['alt'], $index, $index === 0);
            }
        } else {
            foreach ($definition['images'] as $index => $altText) {
                $this->seedImage($product, $definition, $index, $altText);
            }
        }
    }

    /**
     * @param  array<string, mixed>  $definition
     */
    private function removePlaceholderImages(Product $product, array $definition): void
    {
        $placeholders = $product->media()
            ->where('mime_type', 'image/svg+xml')
            ->where('path', 'like', "products/{$definition['slug']}-%.svg")
            ->get();

        foreach ($placeholders as $placeholder) {
            Storage::disk('public')->delete($placeholder->path);
            $placeholder->delete();
        }
    }

    /**
     * Placeholder SVG gallery image, same convention ProductSeeder uses for
     * products without real photos yet - see seedRealImage() below for the
     * real-photography counterpart this seeder now uses for both products.
     *
     * @param  array<string, mixed>  $definition
     */
    private function seedImage(Product $product, array $definition, int $index, string $altText): void
    {
        $filename = "{$definition['slug']}-{$index}.svg";
        $path = "products/{$filename}";

        Storage::disk('public')->put($path, PlaceholderMedia::productImageSvg($definition['name']));

        Media::updateOrCreate(
            ['mediable_type' => Product::class, 'mediable_id' => $product->id, 'path' => $path],
            [
                'disk' => 'public',
                'filename' => $filename,
                'mime_type' => 'image/svg+xml',
                'size' => Storage::disk('public')->size($path),
                'alt_text' => $altText,
                'sort_order' => $index,
                'is_primary' => $index === 0,
            ],
        );
    }

    /**
     * Real product photography, copied from database/seeders/assets/products/
     * - same pattern as MiswakAccessoriesSeeder.php's own seedRealImage().
     * Keyed on the real filename so updateOrCreate stays idempotent across
     * reseeds.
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
