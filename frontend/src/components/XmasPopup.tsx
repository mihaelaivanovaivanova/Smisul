import { useEffect, useRef, useState } from 'react';
import { fetchPublicSettings } from '../api/settings';
import { useAsync } from '../hooks/useAsync';
import { xmasPopup } from '../content/copy';
import logoMark from '../assets/logo/smisul-logo-full.svg';

const WINTER_ART_SRC = '/promo/xmas-popup-winter-art.webp';

const POPUP_DELAY_MS = 2500;

/**
 * Christmas discount popup - ported from the approved
 * smisul-xmas-popup-festive.html reference (native <dialog>, same markup/
 * CSS/behavior; only the demo "Покажи коледния попъп" trigger button and
 * its page background were demo-only scaffolding and are left out here).
 *
 * Mounted once in PublicLayout, outside the <Outlet>, so this component
 * itself never remounts on client-side navigation between pages - the
 * 2500ms timer this schedules on mount therefore only ever fires once per
 * real page load, exactly like TopAnnouncementBar/PromoStickyBar above it.
 * No visit-frequency/cooldown logic by design - not asked for.
 *
 * Admin-configurable via Settings -> General ("Show Christmas promo
 * (discount popup, gift block & terms)" / general.xmas_promo_enabled) -
 * the same master switch ChristmasOrnamentPromo.tsx checks, independent
 * of the XMAS10 discount code's own is_active flag under Discount Codes.
 */
export default function XmasPopup() {
  const { data: publicSettings } = useAsync(fetchPublicSettings, [], '');
  const dialogRef = useRef<HTMLDialogElement>(null);
  const codeRef = useRef<HTMLElement>(null);
  const [copyLabel, setCopyLabel] = useState(xmasPopup.copyLabelDefault);
  const [status, setStatus] = useState(xmasPopup.statusDefault);

  const isEnabled = publicSettings?.xmas_promo_enabled !== false;

  useEffect(() => {
    if (!isEnabled) {
      return;
    }

    const timer = setTimeout(() => {
      const dialog = dialogRef.current;
      if (dialog && !dialog.open) {
        dialog.showModal();
      }
    }, POPUP_DELAY_MS);

    return () => clearTimeout(timer);
  }, [isEnabled]);

  if (!isEnabled) {
    return null;
  }

  const handleCopy = async () => {
    const code = codeRef.current?.textContent ?? xmasPopup.code;

    try {
      await navigator.clipboard.writeText(code);
      setCopyLabel(xmasPopup.copyLabelCopied);
      setStatus(xmasPopup.statusCopied);
    } catch {
      const node = codeRef.current;
      if (node) {
        const selection = window.getSelection();
        const range = document.createRange();
        range.selectNodeContents(node);
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setStatus(xmasPopup.statusSelected);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="xmas-popup"
      aria-labelledby="xmas-popup-title"
      aria-describedby="xmas-popup-offer"
    >
      <div className="xmas-popup__card">
        <img className="xmas-popup__winter-art" alt="" src={WINTER_ART_SRC} />
        <button
          type="button"
          className="xmas-popup__close"
          aria-label={xmasPopup.closeAriaLabel}
          autoFocus
          onClick={() => dialogRef.current?.close()}
        >
          &times;
        </button>
        <div>
          <img className="xmas-popup__mark" width={660} height={368} alt="Смисъл" src={logoMark} />
          <h1 id="xmas-popup-title" className="xmas-popup__title">
            {xmasPopup.titleStart}
            <em>{xmasPopup.titleEmphasis}</em>
          </h1>
          <p id="xmas-popup-offer" className="xmas-popup__offer-line">
            <strong className="xmas-popup__offer">{xmasPopup.offer}</strong> {xmasPopup.offerSuffix}
          </p>
        </div>
        <div>
          <button
            type="button"
            className="xmas-popup__copy"
            aria-label={xmasPopup.copyAriaLabel}
            onClick={() => void handleCopy()}
          >
            <strong ref={codeRef}>{xmasPopup.code}</strong>
            <span>{copyLabel}</span>
          </button>
        </div>
        <p className="xmas-popup__status" role="status">
          {status}
        </p>
      </div>
    </dialog>
  );
}
