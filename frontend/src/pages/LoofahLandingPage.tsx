import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useProduct } from '../hooks/useProduct';
import { useSettings } from '../hooks/useSettings';
import { useAsync } from '../hooks/useAsync';
import { useReviewIntent } from '../hooks/useReviewIntent';
import { fetchProductReviews, fetchReviewSummary } from '../api/reviews';
import { fetchPublicSettings } from '../api/settings';
import { resolveLoofahUnifiedEntries } from '../services/loofahOffers';
import { formatPrice, getPrimaryImage } from '../services/productCatalog';
import { trackFunnelViewContent } from '../services/analytics';
import LoadingState from '../components/LoadingState';
import Seo from '../components/Seo';
import PurchasePanel from '../components/loofah-landing/PurchasePanel';
import AudienceClaimsSection from '../components/loofah-landing/AudienceClaimsSection';
import OriginSection from '../components/loofah-landing/OriginSection';
import HowToUseAccordion from '../components/loofah-landing/HowToUseAccordion';
import ComparisonSection from '../components/funnel/sections/ComparisonSection';
import FaqSection from '../components/funnel/sections/FaqSection';
import FunnelTestimonialsSection from '../components/funnel/sections/FunnelTestimonialsSection';
import DeliveryPaymentReturnsSection from '../components/funnel/sections/DeliveryPaymentReturnsSection';
import UgcVideoSection from '../components/miswak-landing/UgcVideoSection';
import UgcGallerySection from '../components/miswak-landing/UgcGallerySection';
import ExpertsSection from '../components/miswak-landing/ExpertsSection';
import StickyMobileBuyBar from '../components/funnel/StickyMobileBuyBar';
import StickyDesktopBuyBar from '../components/funnel/StickyDesktopBuyBar';
import BoxNowBadge from '../components/funnel/BoxNowBadge';
import ReviewsSection from '../components/reviews/ReviewsSection';
import NotFoundPage from './NotFoundPage';
import {
  loofahAudienceClaims,
  loofahAudienceHeader,
  loofahComparison,
  loofahFaq,
  loofahHowToUse,
  loofahProductTitle,
  loofahSeo,
  loofahVarieties,
} from '../content/loofahLanding';
import { LOOFAH_BATH_SLUG, LOOFAH_KITCHEN_SLUG } from '../content/loofahProducts';
import { breadcrumbLabels, funnelOffer, reviews as reviewsCopy, states } from '../content/copy';
import { buildBreadcrumbJsonLd } from '../services/structuredData';

interface LoofahLandingPageProps {
  /** Whichever loofah slug the visitor's URL matched (see ProductPage.tsx's guard clause) - decides only the default pre-selected entry, not a page mode: both varieties are always shown together here. */
  initialSlug: string;
}

const KITCHEN_PACK_COUNT = loofahVarieties.find((variety) => variety.slug === LOOFAH_KITCHEN_SLUG)?.packages.length ?? 0;

/**
 * Loofah-sponge funnel, cloned from MiswakLandingPage.tsx's structure/hook
 * pattern (same purchase panel + informational sections + sticky chrome
 * order) for the new loofah product line. ONE unified page: both real
 * varieties (round kitchen scrubber, raw loofah with rope - two separate
 * backend Products) are presented together as two varieties of "the
 * sponge" in a single purchase-panel selector, not as two tabs/pages with
 * separate content - per explicit request. Every informational section
 * below the purchase panel is shared content covering household, bathing
 * and other cosmetic benefits together; only the purchase panel's gallery/
 * price/stock/reviews react to which specific entry is selected.
 *
 * Section order (see the approved plan for the full per-section rationale):
 *  1 Purchase panel (unified variety+pack selector)            -> PurchasePanel
 *  2 Delivery/payment/returns (mobile only)                    -> DeliveryPaymentReturnsSection
 *  3 Testimonials carousel (selected variety's own reviews)    -> FunnelTestimonialsSection
 *  4 UGC video carousel (empty until real clips supplied)      -> UgcVideoSection
 *  5 Audience claims (merged: household + bathing + cosmetic)  -> AudienceClaimsSection
 *  6 Comparison table (merged, placeholder photos)             -> ComparisonSection
 *  7 Origin/history/production + both varieties' specs         -> OriginSection
 *  8 How-to-use accordion (one generic ritual, both uses)      -> HowToUseAccordion
 *  9 Expert endorsements (empty until real quotes supplied)    -> ExpertsSection
 * 10 UGC photo gallery (empty until real photos supplied)      -> UgcGallerySection
 * 11 Full reviews list (selected variety's own reviews)        -> ReviewsSection
 * 12 FAQ (merged)                                              -> FaqSection
 *
 * Media mentions / expert citation cards / social-comment screenshots are
 * deliberately omitted — no real press coverage, citation graphics or
 * screenshots exist for loofah yet, same "no fabricated substitute" rule
 * Miswak's own empty-array sections already follow.
 */
export default function LoofahLandingPage({ initialSlug }: LoofahLandingPageProps) {
  const kitchen = useProduct(LOOFAH_KITCHEN_SLUG);
  const bath = useProduct(LOOFAH_BATH_SLUG);
  const [selectedIndex, setSelectedIndex] = useState(() => (initialSlug === LOOFAH_BATH_SLUG ? KITCHEN_PACK_COUNT : 0));
  const { funnelContent } = useSettings();
  const { data: publicSettings } = useAsync(fetchPublicSettings, [], '');
  const dispatchCutoff = publicSettings?.same_day_dispatch_cutoff ?? null;
  const freeShippingThreshold = publicSettings?.free_shipping_threshold ?? 0;
  const location = useLocation();
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);
  const [showDesktopBar, setShowDesktopBar] = useState(false);
  const [showMobileBar, setShowMobileBar] = useState(false);

  const { writePrompt, openReviewWizard, knownReviewerIdentity } = useReviewIntent();

  const isLoading = kitchen.isLoading || bath.isLoading;
  const productsBySlug: Record<string, typeof kitchen.product> = {
    [LOOFAH_KITCHEN_SLUG]: kitchen.product,
    [LOOFAH_BATH_SLUG]: bath.product,
  };
  const entries = resolveLoofahUnifiedEntries(
    loofahVarieties.map((variety) => ({
      typeLabel: variety.typeLabel,
      product: productsBySlug[variety.slug],
      packages: variety.packages,
    })),
  );
  const selected = entries[Math.min(selectedIndex, entries.length - 1)];
  const activeProduct = selected?.product;

  const { data: socialProof } = useAsync(
    () =>
      activeProduct
        ? Promise.all([fetchReviewSummary(activeProduct.slug), fetchProductReviews(activeProduct.slug, 'helpful', 1)])
        : Promise.resolve(null),
    [activeProduct?.slug],
    reviewsCopy.loadError,
  );
  const reviewSummary = socialProof && socialProof[0].review_count > 0 ? socialProof[0] : null;
  const topReviews = socialProof?.[1].data ?? [];

  useEffect(() => {
    if (!location.hash || isLoading) {
      return;
    }
    document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth' });
  }, [location.hash, isLoading]);

  useEffect(() => {
    if (!activeProduct || !selected) {
      return;
    }
    trackFunnelViewContent(activeProduct.name, selected.price.amount, selected.price.currency);
  }, [activeProduct, selected]);

  // Same simplified "hidden while #pricing or #faq-and-below is in view"
  // rule MiswakLandingPage.tsx uses for its own sticky bars.
  useEffect(() => {
    if (isLoading) {
      return;
    }

    const pricing = document.getElementById('pricing');
    const faq = document.getElementById('faq');
    if (!pricing || !faq) {
      return;
    }

    let pricingVisible = true;
    let faqReached = false;
    const update = () => {
      const visible = !pricingVisible && !faqReached;
      setShowDesktopBar(visible);
      setShowMobileBar(visible);
    };

    const pricingObserver = new IntersectionObserver(([entry]) => {
      pricingVisible = entry.isIntersecting;
      update();
    });
    const faqObserver = new IntersectionObserver(([entry]) => {
      faqReached = entry.boundingClientRect.top <= 0;
      update();
    });

    pricingObserver.observe(pricing);
    faqObserver.observe(faq);

    return () => {
      pricingObserver.disconnect();
      faqObserver.disconnect();
    };
  }, [isLoading]);

  useEffect(() => {
    document.body.classList.add('has-funnel-buy-bar');
    return () => document.body.classList.remove('has-funnel-buy-bar');
  }, []);

  if (isLoading) {
    return <LoadingState message={states.loadingDefault} />;
  }

  if (!activeProduct) {
    return <NotFoundPage />;
  }

  function handleFaqToggle(index: number) {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  }

  const fromPrice = selected
    ? entries.reduce((min, entry) => (entry.price.amount < min.amount ? entry.price : min), selected.price)
    : null;
  const fromPriceLabel = fromPrice ? funnelOffer.fromPrice(formatPrice(fromPrice.amount, fromPrice.currency)) : null;
  const barImage = getPrimaryImage(activeProduct);
  const trustItems = funnelContent?.final_cta.trust_items ?? [];

  const breadcrumbItems = [
    { label: breadcrumbLabels.home, to: '/' },
    { label: loofahProductTitle },
  ];

  return (
    <div className="funnel-page">
      <Seo
        title={loofahSeo.metaTitle}
        description={loofahSeo.metaDescription}
        ogImage={barImage?.url ?? null}
        ogType="product"
        jsonLd={[buildBreadcrumbJsonLd(breadcrumbItems)]}
      />

      <PurchasePanel
        entries={entries}
        selectedIndex={Math.min(selectedIndex, entries.length - 1)}
        onSelect={setSelectedIndex}
        reviewSummary={reviewSummary}
        trustItems={trustItems}
        dispatchCutoff={dispatchCutoff}
        freeShippingThreshold={freeShippingThreshold}
      />

      <DeliveryPaymentReturnsSection trustItems={trustItems} className="d-lg-none" />

      <FunnelTestimonialsSection topReviews={topReviews} />

      <UgcVideoSection videos={[]} />

      <AudienceClaimsSection
        eyebrow={loofahAudienceHeader.eyebrow}
        title={loofahAudienceHeader.title}
        intro={loofahAudienceHeader.intro}
        claims={loofahAudienceClaims}
      />

      <ComparisonSection
        content={loofahComparison}
        ctaPrimaryLabel="Избери пакет"
        fromPrice={fromPrice}
        leftImageSrc="/loofah/compare-loofah-placeholder.svg"
        leftImageAlt={loofahComparison.miswak_label}
        rightImageSrc="/loofah/compare-alt-placeholder.svg"
        rightImageAlt={loofahComparison.brush_label}
      />

      <OriginSection />

      <HowToUseAccordion
        title={loofahHowToUse.title}
        subtitle={loofahHowToUse.subtitle}
        steps={loofahHowToUse.steps}
        ctaPrimaryLabel="Избери пакет"
        fromPrice={fromPrice}
      />

      <ExpertsSection experts={[]} />

      <UgcGallerySection photos={[]} />

      <section className="section" id="reviews-full">
        <div className="container">
          <ReviewsSection
            productSlug={activeProduct.slug}
            productName={activeProduct.name}
            productImageUrl={barImage?.url}
            writePrompt={writePrompt}
            openWizard={openReviewWizard}
            knownReviewerIdentity={knownReviewerIdentity}
          />
        </div>
      </section>

      <FaqSection content={loofahFaq} activeFaqIndex={activeFaqIndex} onToggle={handleFaqToggle} />

      {publicSettings?.box_now_badge_enabled !== false && <BoxNowBadge />}
      {/* DiscountBadge (BLACKN10 corner badge) temporarily disabled by request - re-enable by restoring `{publicSettings?.discount_badge_enabled === true && <DiscountBadge />}` here. */}
      <StickyMobileBuyBar visible={showMobileBar} fromPriceLabel={fromPriceLabel} />
      <StickyDesktopBuyBar
        visible={showDesktopBar}
        barImage={barImage}
        productName={activeProduct.name}
        fromPriceLabel={fromPriceLabel}
        reviewSummary={reviewSummary}
        ctaLabel="Поръчай"
      />
    </div>
  );
}
