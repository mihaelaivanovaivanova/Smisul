import { apiClient, ensureCsrfCookie } from './client';
import { getGuestCartToken, setGuestCartToken } from '../services/guestCartToken';
import type { Cart, CartUpsellOffer } from '../types/cart';

const GUEST_TOKEN_HEADER = 'X-Guest-Cart-Token';

interface CartApiResponse {
  data: Cart;
  meta: { guest_token: string | null };
}

function guestTokenHeaders(): Record<string, string> {
  const token = getGuestCartToken();
  return token ? { [GUEST_TOKEN_HEADER]: token } : {};
}

/**
 * Every cart response reports the guest token currently in effect (or
 * null once the customer is authenticated) — persisting it here is what
 * makes the merge-on-login flow work: as long as the frontend keeps
 * sending the stored token, the backend merges it in on the first
 * authenticated cart request, then this starts reporting null and the
 * stale token is dropped automatically.
 */
function unwrap(response: CartApiResponse): Cart {
  setGuestCartToken(response.meta.guest_token);
  return response.data;
}

export async function fetchCart(): Promise<Cart> {
  const { data } = await apiClient.get<CartApiResponse>('/cart', { headers: guestTokenHeaders() });
  return unwrap(data);
}

/**
 * isUpsell is just an intent signal from a specific UI entry point (an
 * upsell card, see UpsellCard.tsx) — the backend re-validates eligibility
 * itself (cart must already contain Miswak) before ever honoring it, see
 * CartService::isEligibleForUpsellPrice().
 */
export async function addCartItem(productVariantId: number, quantity: number, isUpsell?: boolean): Promise<Cart> {
  await ensureCsrfCookie();
  const { data } = await apiClient.post<CartApiResponse>(
    '/cart/items',
    { product_variant_id: productVariantId, quantity, ...(isUpsell && { is_upsell: true }) },
    { headers: guestTokenHeaders() },
  );
  return unwrap(data);
}

/**
 * Adds a kit as ONE cart line (or increments its existing line) - the
 * backend checks and reserves every component's stock together (see
 * BundleService::addBundleToCart()). Once in the cart, a kit line is
 * updated/removed via updateCartItem/removeCartItem like any other line.
 */
export async function addCartBundle(bundleId: number, quantity: number): Promise<Cart> {
  await ensureCsrfCookie();
  const { data } = await apiClient.post<CartApiResponse>(
    '/cart/bundles',
    { bundle_id: bundleId, quantity },
    { headers: guestTokenHeaders() },
  );
  return unwrap(data);
}

export async function updateCartItem(itemId: number, quantity: number): Promise<Cart> {
  await ensureCsrfCookie();
  const { data } = await apiClient.patch<CartApiResponse>(
    `/cart/items/${itemId}`,
    { quantity },
    { headers: guestTokenHeaders() },
  );
  return unwrap(data);
}

export async function removeCartItem(itemId: number): Promise<Cart> {
  await ensureCsrfCookie();
  const { data } = await apiClient.delete<CartApiResponse>(`/cart/items/${itemId}`, {
    headers: guestTokenHeaders(),
  });
  return unwrap(data);
}

export async function clearCart(): Promise<Cart> {
  await ensureCsrfCookie();
  const { data } = await apiClient.delete<CartApiResponse>('/cart', { headers: guestTokenHeaders() });
  return unwrap(data);
}

/**
 * Every cross-sell offer eligible for this cart right now (see backend's
 * CartService::upsellOffers()) — empty whenever none are eligible. The
 * sole source of the prices UpsellCard.tsx shows (cart drawer, checkout
 * review, the bamboo case's own product page), so it can never display
 * something addItem() wouldn't also honor.
 */
export async function fetchCartUpsell(): Promise<CartUpsellOffer[]> {
  const { data } = await apiClient.get<{ data: CartUpsellOffer[] }>('/cart/upsell', { headers: guestTokenHeaders() });
  return data.data;
}

/**
 * The Lavera toothpaste's cart-drawer offer - eligible only once a kit is
 * already in the cart (see backend's CartService::kitUpsellOffer()).
 * Independent of fetchCartUpsell() above: the Miswak-gated bamboo-case/
 * tongue-scraper offers keep showing there unchanged regardless of this one.
 */
export async function fetchKitUpsell(): Promise<CartUpsellOffer[]> {
  const { data } = await apiClient.get<{ data: CartUpsellOffer[] }>('/cart/kit-upsell', { headers: guestTokenHeaders() });
  return data.data;
}

/**
 * The Lavera toothpaste's checkout-only cross-sell - unconditional, shown
 * on the review step regardless of what's in the cart (see backend's
 * CartService::checkoutCrossSellOffer()).
 */
export async function fetchCheckoutCrossSell(): Promise<CartUpsellOffer[]> {
  const { data } = await apiClient.get<{ data: CartUpsellOffer[] }>('/cart/cross-sell', { headers: guestTokenHeaders() });
  return data.data;
}
