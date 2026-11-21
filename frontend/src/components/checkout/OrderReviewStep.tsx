import LoadingState from '../LoadingState';
import ErrorState from '../ErrorState';
import UpsellCard from '../cart/UpsellCard';
import FreeShippingBar from '../cart/FreeShippingBar';
import { formatPrice } from '../../services/productCatalog';
import { getCartItemLabel } from '../../services/cartItemDisplay';
import { cart as cartCopy, checkout as checkoutCopy } from '../../content/copy';
import type { Cart, CartUpsellOffer } from '../../types/cart';
import type { CustomerInfo, LegalDocument, ShippingAddress, ShippingMethod, ShippingOffice } from '../../types/checkout';

interface OrderReviewStepProps {
  cart: Cart;
  customer: CustomerInfo;
  address: ShippingAddress;
  billingSameAsShipping: boolean;
  billingAddress: ShippingAddress;
  shippingMethod: ShippingMethod | null;
  office?: ShippingOffice | null;
  legalDocuments: LegalDocument[] | null;
  isLoadingLegalDocuments: boolean;
  legalDocumentsError: string | null;
  acceptedLegalDocumentIds: number[];
  onToggleLegalDocument: (documentId: number) => void;
  errors: Record<string, string>;
  /** Last-chance cross-sell offers (see CartService::upsellOffers()) — empty once none are eligible. */
  upsellOffers: CartUpsellOffer[];
  onAddUpsell: (productVariantId: number, quantity: number, isUpsell?: boolean) => Promise<void>;
  /** The Lavera toothpaste's unconditional cross-sell (see CartService::checkoutCrossSellOffer()) — independent of upsellOffers above, always empty or one offer. */
  crossSellOffers: CartUpsellOffer[];
  onAddCrossSell: (productVariantId: number, quantity: number, isUpsell?: boolean) => Promise<void>;
  /** Whole-EUR cart subtotal that unlocks free shipping — admin-configured. 0 hides the progress nudge entirely (see FreeShippingBar.tsx). */
  freeShippingThreshold: number;
}

export default function OrderReviewStep({
  cart,
  customer,
  address,
  billingSameAsShipping,
  billingAddress,
  shippingMethod,
  office,
  legalDocuments,
  isLoadingLegalDocuments,
  legalDocumentsError,
  acceptedLegalDocumentIds,
  onToggleLegalDocument,
  errors,
  upsellOffers,
  onAddUpsell,
  crossSellOffers,
  onAddCrossSell,
  freeShippingThreshold,
}: OrderReviewStepProps) {
  // For office/locker pickup, the actual delivery destination is the
  // pickup point, not whatever the customer typed in the address form
  // (which the API still collects, e.g. for billing) — showing the typed
  // address here would be misleading about where the parcel goes.
  const isOfficeDelivery = shippingMethod?.requires_office ?? false;
  return (
    <div>
      <h2 className="h6 mb-3">{checkoutCopy.review.itemsHeading}</h2>
      <ul className="list-unstyled mb-4">
        {cart.items.map((item) => (
          <li key={item.id} className="d-flex justify-content-between border-bottom py-2">
            <span>
              {getCartItemLabel(item)} × {item.quantity}
            </span>
            <span>{formatPrice(item.line_total)}</span>
          </li>
        ))}
      </ul>

      {freeShippingThreshold > 0 && (
        <div className="mb-4">
          <FreeShippingBar threshold={freeShippingThreshold} subtotal={cart.totals.subtotal} />
        </div>
      )}

      {crossSellOffers.length > 0 && (
        <div className="mb-4">
          <h2 className="h6 mb-3">{checkoutCopy.review.crossSellHeading}</h2>
          <div className="d-flex flex-column gap-2">
            {crossSellOffers.map((offer) => (
              <UpsellCard
                key={offer.variant_id}
                offer={offer}
                heading={cartCopy.kitUpsell.heading}
                onAdd={onAddCrossSell}
                className="cart-drawer-upsell--card"
              />
            ))}
          </div>
        </div>
      )}

      {upsellOffers.length > 0 && (
        <div className="mb-4">
          <h2 className="h6 mb-3">{checkoutCopy.review.upsellHeading}</h2>
          <div className="d-flex flex-column gap-2">
            {upsellOffers.map((offer) => (
              <UpsellCard key={offer.variant_id} offer={offer} onAdd={onAddUpsell} className="cart-drawer-upsell--card" />
            ))}
          </div>
        </div>
      )}

      <div className="row mb-4">
        <div className="col-12 col-sm-6">
          <h2 className="h6 mb-2">{checkoutCopy.review.customerHeading}</h2>
          <p className="mb-0 small text-muted">
            {customer.first_name} {customer.last_name}
            <br />
            {customer.email}
            <br />
            {customer.phone}
            {customer.company && (
              <>
                <br />
                {customer.company}
              </>
            )}
          </p>
        </div>
        <div className="col-12 col-sm-6">
          <h2 className="h6 mb-2">{checkoutCopy.review.addressHeading}</h2>
          {isOfficeDelivery && office ? (
            <p className="mb-0 small text-muted">
              {office.name}
              <br />
              {office.address}
              <br />
              {office.city}
            </p>
          ) : (
            <p className="mb-0 small text-muted">
              {address.address_line}
              {address.apartment && `, ${address.apartment}`}
              <br />
              {address.city}, {address.postal_code}
              <br />
              {address.country}
            </p>
          )}
        </div>
      </div>

      {!billingSameAsShipping && (
        <div className="mb-4">
          <h2 className="h6 mb-2">{checkoutCopy.review.billingAddressHeading}</h2>
          <p className="mb-0 small text-muted">
            {billingAddress.address_line}
            {billingAddress.apartment && `, ${billingAddress.apartment}`}
            <br />
            {billingAddress.city}, {billingAddress.postal_code}
            <br />
            {billingAddress.country}
          </p>
        </div>
      )}

      {shippingMethod && (
        <div className="mb-4">
          <h2 className="h6 mb-2">{checkoutCopy.review.deliveryHeading}</h2>
          <p className="mb-0 small text-muted">
            {shippingMethod.label} — {formatPrice(shippingMethod.price, shippingMethod.currency as 'EUR')}
          </p>
        </div>
      )}

      <h2 className="h6 mb-3">{checkoutCopy.legal.title}</h2>

      {isLoadingLegalDocuments && <LoadingState message={checkoutCopy.legal.loading} />}
      {!isLoadingLegalDocuments && legalDocumentsError && <ErrorState message={legalDocumentsError} />}

      {!isLoadingLegalDocuments && legalDocuments && (
        <div className="d-flex flex-column gap-2">
          {legalDocuments.map((document) => (
            <div className="form-check" key={document.id}>
              <input
                type="checkbox"
                className="form-check-input"
                id={`legal-doc-${document.id}`}
                checked={acceptedLegalDocumentIds.includes(document.id)}
                onChange={() => onToggleLegalDocument(document.id)}
              />
              <label htmlFor={`legal-doc-${document.id}`} className="form-check-label">
                {checkoutCopy.legal.acceptPrefix} {document.title}
              </label>{' '}
              <a
                href={`/legal/${document.type.replace(/_/g, '-')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="small"
              >
                ({checkoutCopy.legal.viewDocument})
              </a>
            </div>
          ))}
        </div>
      )}

      {errors.legal_document_ids && <div className="text-danger small mt-2">{errors.legal_document_ids}</div>}
    </div>
  );
}
