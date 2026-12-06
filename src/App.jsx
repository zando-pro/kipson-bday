import { AnimatePresence } from 'framer-motion';
import { useStore, productById } from './context/StoreContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TrustStrip from './components/TrustStrip';
import Categories from './components/Categories';
import Shop from './components/Shop';
import CustomOrder from './components/CustomOrder';
import About from './components/About';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import WhatsAppFloat from './components/WhatsAppFloat';
import CartDrawer from './components/CartDrawer';
import WishlistDrawer from './components/WishlistDrawer';
import ProductModal from './components/ProductModal';
import Toast from './components/Toast';

export default function App() {
  const { cartOpen, wishlistOpen, activeProductId } = useStore();
  const activeProduct = activeProductId ? productById[activeProductId] : null;

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustStrip />
        <Categories />
        <Shop />
        <CustomOrder />
        <About />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
      <WhatsAppFloat />

      <AnimatePresence>{cartOpen && <CartDrawer key="cart" />}</AnimatePresence>
      <AnimatePresence>{wishlistOpen && <WishlistDrawer key="wishlist" />}</AnimatePresence>
      <AnimatePresence>
        {activeProduct && <ProductModal key={activeProduct.id} product={activeProduct} />}
      </AnimatePresence>
      <Toast />
    </>
  );
}
