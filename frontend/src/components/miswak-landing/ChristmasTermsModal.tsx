import { forwardRef } from 'react';
import { xmasOrnamentTerms } from '../../content/miswakLanding';

const RIBBON_CORNER_SRC = '/promo/xmas-ornament-ribbon-corner.webp';
const ORNAMENT_LILAC_SRC = '/promo/ornament-lilac.webp';
const ORNAMENT_STRIPED_SRC = '/promo/ornament-striped.webp';

/**
 * Terms for the ChristmasOrnamentPromo giveaway - native <dialog> (same
 * choice as XmasPopup.tsx) for its free focus trap, Escape handling and
 * on-close focus restore to whichever element opened it (the "Виж
 * условията" button). The parent owns the ref and calls showModal()/close().
 */
const ChristmasTermsModal = forwardRef<HTMLDialogElement>(function ChristmasTermsModal(_props, ref) {
  return (
    <dialog ref={ref} className="xmas-terms-modal" aria-labelledby="xmas-terms-modal-title">
      {/* __wrap reserves its own top padding for the ribbon (see CSS) so
          it sits fully inside the dialog's own box instead of bleeding
          past it - a negative-offset bleed outside the dialog got
          clipped unpredictably depending on how much viewport space was
          actually free above it. __card's own double-line border (see
          CSS's ::before) gives the "framed" look the rest of the way
          around, since stretching the full rectangular frame asset
          (ChristmasOrnamentPromo.tsx's .xmas-ornament-promo__frame) over
          this taller, narrower card distorted its border/bow badly. */}
      <div className="xmas-terms-modal__wrap">
        <img className="xmas-terms-modal__ribbon" src={RIBBON_CORNER_SRC} alt="" aria-hidden="true" width={400} height={247} />
        <div className="xmas-terms-modal__card">
          <button
            type="button"
            className="xmas-terms-modal__close"
            aria-label={xmasOrnamentTerms.closeAriaLabel}
            autoFocus
            onClick={(event) => (event.currentTarget.closest('dialog') as HTMLDialogElement | null)?.close()}
          >
            &times;
          </button>

          <h2 id="xmas-terms-modal-title" className="xmas-terms-modal__title">
            {xmasOrnamentTerms.title}
          </h2>

          <div className="xmas-terms-modal__gallery">
            <div className="xmas-terms-modal__photo">
              <img src={ORNAMENT_LILAC_SRC} alt={xmasOrnamentTerms.ornamentLilacAlt} width={271} height={382} />
            </div>
            <div className="xmas-terms-modal__photo">
              <img src={ORNAMENT_STRIPED_SRC} alt={xmasOrnamentTerms.ornamentStripedAlt} width={269} height={546} />
            </div>
          </div>

          {xmasOrnamentTerms.bodyParagraphs.map((paragraph) => (
            <p className="xmas-terms-modal__body" key={paragraph}>
              {paragraph}
            </p>
          ))}

          <p className="xmas-terms-modal__disclaimer">
            <strong>{xmasOrnamentTerms.disclaimer}</strong>
          </p>

          <button
            type="button"
            className="xmas-terms-modal__confirm"
            onClick={(event) => (event.currentTarget.closest('dialog') as HTMLDialogElement | null)?.close()}
          >
            {xmasOrnamentTerms.confirmLabel}
          </button>
        </div>
      </div>
    </dialog>
  );
});

export default ChristmasTermsModal;
