<?php

namespace App\Http\Controllers\Api\V1;

use App\DataTransferObjects\Cart\AddCartItemData;
use App\DataTransferObjects\Cart\UpdateCartItemData;
use App\Http\Controllers\Controller;
use App\Http\Requests\Cart\AddCartBundleRequest;
use App\Http\Requests\Cart\AddCartItemRequest;
use App\Http\Requests\Cart\UpdateCartItemRequest;
use App\Http\Resources\Cart\CartResource;
use App\Http\Resources\Cart\CartUpsellResource;
use App\Models\Cart;
use App\Models\ProductBundle;
use App\Services\BundleService;
use App\Services\CartService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class CartController extends Controller
{
    private const GUEST_TOKEN_HEADER = 'X-Guest-Cart-Token';

    public function __construct(private readonly CartService $carts) {}

    public function show(Request $request): JsonResponse
    {
        $cart = $this->resolve($request);

        return $this->respond($cart);
    }

    public function storeItem(AddCartItemRequest $request): JsonResponse
    {
        $cart = $this->resolve($request);
        $result = $this->carts->addItem($cart, AddCartItemData::fromArray($request->validated()));

        return $this->respond($cart, $result->wasCreated ? 201 : 200);
    }

    /**
     * Adds a kit as one cart line (or onto its existing line) - all of its
     * components' stock is checked and reserved together (see
     * BundleService::addBundleToCart()). Once in the cart, a kit line is
     * updated/removed through the ordinary /items/{item} routes below.
     */
    public function storeBundle(AddCartBundleRequest $request, BundleService $bundles): JsonResponse
    {
        $cart = $this->resolve($request);
        $bundle = ProductBundle::findOrFail($request->validated('bundle_id'));
        $result = $bundles->addBundleToCart($cart, $bundle, (int) ($request->validated('quantity') ?? 1));

        return $this->respond($cart, $result->wasCreated ? 201 : 200);
    }

    public function updateItem(UpdateCartItemRequest $request, int $item): JsonResponse
    {
        $cart = $this->resolve($request);
        $this->carts->updateItemQuantity($cart, $item, UpdateCartItemData::fromArray($request->validated()));

        return $this->respond($cart);
    }

    public function destroyItem(Request $request, int $item): JsonResponse
    {
        $cart = $this->resolve($request);
        $this->carts->removeItem($cart, $item);

        return $this->respond($cart);
    }

    public function clear(Request $request): JsonResponse
    {
        $cart = $this->resolve($request);
        $this->carts->clear($cart);

        return $this->respond($cart);
    }

    /**
     * Every cross-sell card's actual offer, in order (see CartService::
     * upsellOffers()) — the only source for what UpsellCard.tsx displays
     * anywhere (cart drawer, checkout review, the bamboo case's own
     * product page), so it can never show a price the backend wouldn't
     * also honor at add time.
     */
    public function upsell(Request $request): JsonResponse
    {
        $cart = $this->resolve($request);
        $offers = $this->carts->upsellOffers($cart);

        return response()->json(['data' => CartUpsellResource::collection($offers)]);
    }

    /**
     * The Lavera toothpaste's cart-drawer offer - eligible only once a kit
     * is already in the cart (see CartService::kitUpsellOffer()). Entirely
     * independent of upsell() above: never affected by the Miswak-gated
     * list or its settings toggles.
     */
    public function kitUpsell(Request $request): JsonResponse
    {
        $cart = $this->resolve($request);
        $offers = $this->carts->kitUpsellOffer($cart);

        return response()->json(['data' => CartUpsellResource::collection($offers)]);
    }

    /**
     * The Lavera toothpaste's checkout-only cross-sell - unconditional, see
     * CartService::checkoutCrossSellOffer()'s own docblock.
     */
    public function crossSell(Request $request): JsonResponse
    {
        $cart = $this->resolve($request);
        $offers = $this->carts->checkoutCrossSellOffer($cart);

        return response()->json(['data' => CartUpsellResource::collection($offers)]);
    }

    private function resolve(Request $request): Cart
    {
        return $this->carts->resolveCart($request->user()?->id, $this->extractGuestToken($request));
    }

    private function extractGuestToken(Request $request): ?string
    {
        $token = $request->header(self::GUEST_TOKEN_HEADER);

        if ($token !== null && ! Str::isUuid($token)) {
            abort(422, 'Invalid cart token.');
        }

        return $token;
    }

    private function respond(Cart $cart, int $status = 200): JsonResponse
    {
        $cart = $cart->fresh(CartService::EAGER_LOAD) ?? $cart;

        return (new CartResource($cart))
            ->additional(['meta' => ['guest_token' => $cart->guest_token]])
            ->response()
            ->setStatusCode($status);
    }
}
