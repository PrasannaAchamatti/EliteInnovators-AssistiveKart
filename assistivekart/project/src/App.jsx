import { Routes, Route, useLocation } from 'react-router-dom';
import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AccessibilityWidget from './components/AccessibilityWidget';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetails from './pages/ProductDetails';
import CategoriesPage from './pages/CategoriesPage';
import Wishlist from './pages/Wishlist';
import Cart from './pages/Cart';
import Orders from './pages/Orders';
import OrderTracking from './pages/OrderTracking';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQs from './pages/FAQs';
import PrivacyPolicy from './pages/PrivacyPolicy';
import Terms from './pages/Terms';
import AccessibilityInfo from './pages/AccessibilityInfo';
import ReturnsRefunds from './pages/ReturnsRefunds';
import NotFound from './pages/NotFound';
import { CartProvider } from './hooks/useCartContext';
import { WishlistProvider } from './hooks/useWishlistContext';
import { AuthProvider } from './hooks/useAuthContext';
import AuthModal from './components/AuthModal';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (document.body) document.body.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

import AdminApp from './admin/App';
import DeliveryApp from './delivery/App';

function MainLayout() {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#F8FBFF] text-[#0F172A] selection:bg-[#99F6E4] selection:text-[#0F172A]">
      {/* Fixed decorative blurred blobs so glass-card elements have real depth/color to blur against, like the reference screenshot */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-teal-300/30 blur-[100px]" />
        <div className="absolute top-1/4 -right-40 w-[32rem] h-[32rem] rounded-full bg-emerald-200/40 blur-[110px]" />
        <div className="absolute bottom-0 left-1/4 w-[26rem] h-[26rem] rounded-full bg-teal-200/30 blur-[100px]" />
        <div className="absolute bottom-1/3 -right-20 w-80 h-80 rounded-full bg-amber-100/30 blur-[90px]" />
      </div>

      <div className="relative z-10 flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/orders/:orderRef" element={<OrderTracking />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/faqs" element={<FAQs />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/accessibility" element={<AccessibilityInfo />} />
            <Route path="/returns-refunds" element={<ReturnsRefunds />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
      <AccessibilityWidget />
      <AuthModal />
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <WishlistProvider>
          <Routes>
            <Route path="/admin/*" element={<AdminApp />} />
            <Route path="/delivery/*" element={<DeliveryApp />} />
            <Route path="*" element={<MainLayout />} />
          </Routes>
        </WishlistProvider>
      </CartProvider>
    </AuthProvider>
  );
}
