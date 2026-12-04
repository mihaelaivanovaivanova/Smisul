import { Outlet } from 'react-router-dom';
import Navbar from '../Navbar';
import Footer from '../Footer';
import CookieBanner from '../CookieBanner';
import CookiePreferencesModal from '../CookiePreferencesModal';
import AnalyticsLoader from '../AnalyticsLoader';
import LegalDocumentUpdateModal from '../LegalDocumentUpdateModal';
import TopAnnouncementBar from '../TopAnnouncementBar';
import PromoStickyBar from '../PromoStickyBar';
import CartDrawer from '../cart/CartDrawer';
import XmasPopup from '../XmasPopup';

export default function PublicLayout() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <LegalDocumentUpdateModal />
      <TopAnnouncementBar />
      <Navbar />
      <PromoStickyBar />
      <main className="flex-grow-1">
        <Outlet />
      </main>
      <Footer />
      <CookieBanner />
      <CookiePreferencesModal />
      <AnalyticsLoader />
      <CartDrawer />
      <XmasPopup />
    </div>
  );
}
