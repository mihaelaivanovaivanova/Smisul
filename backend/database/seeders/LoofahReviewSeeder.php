<?php

namespace Database\Seeders;

use App\Enums\Currency;
use App\Enums\OrderStatus;
use App\Enums\ReviewStatus;
use App\Enums\Role;
use App\Enums\ShippingCarrier;
use App\Enums\ShippingDeliveryType;
use App\Models\Order;
use App\Models\Product;
use App\Models\Review;
use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

/**
 * Real customer reviews for the two loofah products - same role and same
 * backing-User/Order construction pattern as ReviewSeeder.php (Miswak's
 * own testimonials), see that file's docblock for why: the funnel's
 * social-proof blocks read from the real reviews API, so a fresh install
 * needs real approved rows behind them, and fakerphp/faker is unavailable
 * under the production `composer install --no-dev` install path - every
 * value below is fixed, no fake() calls.
 *
 * Each review is seeded for BOTH products, by request - every reviewer
 * shows up in both varieties' testimonial carousel/reviews list, not just
 * whichever product their comment happens to reference.
 *
 * Idempotent: authors are matched by email and reviews by (user, product)
 * - re-running updates the text/rating in place instead of duplicating.
 */
class LoofahReviewSeeder extends Seeder
{
    private const SLUGS = ['lufa-gaba-za-sadove', 'lufa-s-vazhentse'];

    /**
     * @var list<array{first_name: string, last_name: string, email: string, rating: int, title: string, body: string, helpful_count: int, days_ago: int}>
     */
    private const REVIEWS = [
        [
            'first_name' => 'Мирослава',
            'last_name' => 'Иванова',
            'email' => 'miroslava.loofah.demo@example.com',
            'rating' => 5,
            'title' => 'Голяма и качествена',
            'body' => 'Гъбата е с много добро качество и доста по-голяма от други, които съм ползвала!',
            'helpful_count' => 6,
            'days_ago' => 8,
        ],
        [
            'first_name' => 'Кристина',
            'last_name' => 'Станева',
            'email' => 'kristina.loofah.demo@example.com',
            'rating' => 5,
            'title' => 'Чисти дори загорели тави',
            'body' => 'Идеална е за ежедневна употреба. Откакто ги открих, използвам само тях за миене на съдовете. Супер чистят дори загорели тави!',
            'helpful_count' => 10,
            'days_ago' => 15,
        ],
        [
            'first_name' => 'Даниела',
            'last_name' => 'Кръстева',
            'email' => 'daniela.loofah.demo@example.com',
            'rating' => 5,
            'title' => 'Бърза доставка',
            'body' => 'Бърза доставка и добро качество!',
            'helpful_count' => 4,
            'days_ago' => 5,
        ],
        [
            'first_name' => 'Симона',
            'last_name' => 'Хаджийска',
            'email' => 'simona.loofah.demo@example.com',
            'rating' => 4,
            'title' => 'Супер за ексфолиране',
            'body' => 'Само луфа използвам за баня. В началото е доста твърда, за това трябва да се накисне добре и става супер за ексфолиране.',
            'helpful_count' => 7,
            'days_ago' => 22,
        ],
        [
            'first_name' => 'Мария',
            'last_name' => 'Игнатова',
            'email' => 'mariya.loofah.demo@example.com',
            'rating' => 5,
            'title' => 'Малката за съдове, голямата за баня',
            'body' => 'С малката мия съдове, а голямата използвам за къпане. Изцяло естествен продукт - това е най-важното!',
            'helpful_count' => 9,
            'days_ago' => 30,
        ],
    ];

    public function run(): void
    {
        $products = Product::query()->whereIn('slug', self::SLUGS)->get();

        foreach (self::REVIEWS as $entry) {
            $user = User::query()->firstWhere('email', $entry['email']) ?? $this->createDemoUser($entry);

            foreach ($products as $product) {
                $defaultVariant = $product->variants()->firstWhere('is_default', true);

                $review = Review::query()
                    ->where('user_id', $user->id)
                    ->where('product_id', $product->id)
                    ->first();

                if ($review === null) {
                    $order = $this->createDemoOrder($user);

                    $review = (new Review)->forceFill([
                        'user_id' => $user->id,
                        'order_id' => $order->id,
                        'product_id' => $product->id,
                    ]);
                }

                $review->forceFill([
                    'product_variant_id' => $defaultVariant?->id,
                    'rating' => $entry['rating'],
                    'title' => $entry['title'],
                    'body' => $entry['body'],
                    'status' => ReviewStatus::Approved,
                    'verified_purchase' => true,
                    'helpful_count' => $entry['helpful_count'],
                    'created_at' => now()->subDays($entry['days_ago']),
                ])->save();
            }
        }
    }

    /**
     * @param  array{first_name: string, last_name: string, email: string}  $entry
     */
    private function createDemoUser(array $entry): User
    {
        $user = User::create([
            'first_name' => $entry['first_name'],
            'last_name' => $entry['last_name'],
            'email' => $entry['email'],
            'phone' => null,
            // Never meant to be logged into - random and discarded, not a
            // shared/guessable default.
            'password' => Str::random(32),
            'newsletter_subscription' => false,
            'marketing_consent' => false,
            'gdpr_consent_at' => now(),
        ]);

        $user->forceFill([
            'role' => Role::Customer,
            'email_verified_at' => now(),
        ])->save();

        return $user;
    }

    private function createDemoOrder(User $user): Order
    {
        // A single fixed demo shipping address - never shown to a real
        // customer, only used to satisfy the order's own NOT NULL columns
        // and the review's one-review-per-order constraint.
        return Order::create([
            'order_number' => 'DEMO-'.now()->format('ymd').'-'.Str::upper(Str::random(6)),
            'user_id' => $user->id,
            'guest_access_token' => null,
            'status' => OrderStatus::Delivered,
            'currency' => Currency::EUR->value,
            'customer_first_name' => $user->first_name,
            'customer_last_name' => $user->last_name,
            'customer_email' => $user->email,
            'customer_phone' => '+359000000000',
            'shipping_country' => 'Bulgaria',
            'shipping_city' => 'София',
            'shipping_postal_code' => '1000',
            'shipping_address_line' => 'demo',
            'billing_same_as_shipping' => true,
            'billing_country' => 'Bulgaria',
            'billing_city' => 'София',
            'billing_postal_code' => '1000',
            'billing_address_line' => 'demo',
            'shipping_carrier' => ShippingCarrier::BoxNow,
            'shipping_delivery_type' => ShippingDeliveryType::Locker,
            'shipping_method_label' => ShippingCarrier::BoxNow->label(),
            'shipping_price' => 0,
            'subtotal' => 9.99,
            'discount_total' => 0,
            'tax_total' => 0,
            'grand_total' => 9.99,
        ]);
    }
}
