import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { mountSmisulWinter } from './smisulWinter';

/**
 * Decorative winter dressing for the Miswak landing page, replacing the
 * earlier static frost-corner images / snow-capped title / gallery snow
 * strip with one quiet snowfall + light edge-frost canvas effect (see
 * smisulWinter.ts). Portals its host to <body> rather than rendering inline
 * — `position: fixed; inset: 0` on that host already escapes any local
 * stacking context, but a body-level portal also keeps this decorative
 * layer out of .funnel-page's own `overflow-x: hidden` ancestor chain
 * entirely (see PurchasePanel.tsx's docblock for why that property is
 * worth routing around), rather than relying on `fixed` positioning alone
 * to survive it. `overflow: clip` on the host (see .smisul-winter-host)
 * keeps the frost/snow drawing confined to the host's own box without ever
 * introducing a scrollbar of its own, and the browser's real scrollbar
 * stays outside this layer since pointer-events are disabled throughout.
 *
 * z-index sits above the sticky navbar (1020) and promo bar (1015, see
 * components.css) — same reasoning WinterFrostCorners.tsx used — but below
 * the cookie banner (1050) and cart drawer (1055/1060), so real UI still
 * wins where they'd overlap; native <dialog> popups (XmasPopup,
 * ChristmasTermsModal) render in the browser's top layer regardless of
 * z-index, so they always stay above this too.
 *
 * Only ever mounted once, from MiswakLandingPage.tsx — the one active
 * Christmas landing page. Unmounting this component (route change away
 * from that page) runs mountSmisulWinter's own cleanup function via this
 * effect's return, same as any other campaign-off/teardown path.
 */
export default function SmisulWinterEffect() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }
    return mountSmisulWinter(host);
  }, []);

  return createPortal(<div ref={hostRef} className="smisul-winter-host" aria-hidden="true" />, document.body);
}
