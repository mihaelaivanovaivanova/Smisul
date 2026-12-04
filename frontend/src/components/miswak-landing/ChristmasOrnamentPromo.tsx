import { useRef } from 'react';
import { fetchPublicSettings } from '../../api/settings';
import { useAsync } from '../../hooks/useAsync';
import { xmasOrnamentPromo } from '../../content/miswakLanding';
import ChristmasTermsModal from './ChristmasTermsModal';

const ORNAMENT_BOX_SRC = '/promo/xmas-ornament-box.webp';
const ORNAMENT_FRAME_SRC = '/promo/xmas-ornament-frame.webp';

/**
 * Giveaway callout between TrustBullets and UnifiedPackageSelector on the
 * Miswak landing page (see PurchasePanel.tsx) - purely informational, does
 * not select a package or add anything to the cart. The decorative frame
 * is a separate absolutely-positioned overlay (transparent center) rather
 * than the block's own border, so its ribbon/snow corner can bleed above
 * the content without affecting layout; its own z-index sits above the
 * content's so the ribbon stays visible in front of __image, never behind
 * it, while __text has a higher z-index still so the frame never covers
 * the title/body on narrow stacked layouts.
 *
 * Admin-configurable via Settings -> General ("Show Christmas promo
 * (discount popup, gift block & terms)" / general.xmas_promo_enabled) -
 * the same master switch XmasPopup.tsx checks; ChristmasTermsModal.tsx is
 * only reachable through this block's own button, so hiding the block
 * also takes the terms modal with it - no separate flag needed for it.
 */
export default function ChristmasOrnamentPromo() {
  const { data: publicSettings } = useAsync(fetchPublicSettings, [], '');
  const termsDialogRef = useRef<HTMLDialogElement>(null);

  if (publicSettings?.xmas_promo_enabled === false) {
    return null;
  }

  return (
    <div className="xmas-ornament-promo">
      <img className="xmas-ornament-promo__frame" src={ORNAMENT_FRAME_SRC} alt="" aria-hidden="true" width={1400} height={467} />
      <div className="xmas-ornament-promo__content">
        <div className="xmas-ornament-promo__text">
          <h3 className="xmas-ornament-promo__title">{xmasOrnamentPromo.title}</h3>
          <p className="xmas-ornament-promo__body">{xmasOrnamentPromo.body}</p>
          <button
            type="button"
            className="xmas-ornament-promo__link"
            onClick={() => termsDialogRef.current?.showModal()}
          >
            {xmasOrnamentPromo.termsLinkLabel}
          </button>
        </div>
        <img className="xmas-ornament-promo__image" src={ORNAMENT_BOX_SRC} alt="" width={900} height={675} />
      </div>

      <ChristmasTermsModal ref={termsDialogRef} />
    </div>
  );
}
