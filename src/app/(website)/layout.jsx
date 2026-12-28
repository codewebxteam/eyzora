import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import BottomBar from '../../components/layout/BottomBar';
import WhatsAppWidget from '../../components/layout/WhatsAppWidget';
import CartDrawer from '../../components/layout/CartDrawer';
import SearchOverlay from '../../components/layout/SearchOverlay';
import QuickViewModal from '../../components/common/QuickViewModal';
import AuthModal from '../../components/common/AuthModal';
import ToastNotification from '../../components/common/ToastNotification';

export default function WebsiteGroupLayout({ children }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#16261E] pb-24 text-[#F3EADB] lg:pb-0">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <BottomBar />
      <WhatsAppWidget />
      <CartDrawer />
      <SearchOverlay />
      <QuickViewModal />
      <AuthModal />
      <ToastNotification />
    </div>
  );
}
