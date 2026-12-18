import { useEffect, useRef } from "react";
import { BrowserRouter, Link, Routes, Route, useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Home from "@/pages/Home";
import About from "@/pages/About";
import Craftsmanship from "@/pages/Craftsmanship";
import Collections from "@/pages/Collections";
import ProductDetail from "@/pages/ProductDetail";
import Account from "@/pages/Account";
import OrderStatus from "@/pages/OrderStatus";
import Contact from "@/pages/Contact";
import Cart from "@/pages/Cart";
import Checkout from "@/pages/Checkout";
import { CartProvider } from "@/cart/CartContext";
import AdminApp from "@/admin/AdminApp";

function ScrollToTop() {
  const { pathname } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    if (previousPath.current === pathname) return;
    previousPath.current = pathname;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.getElementById("storefront-content")?.focus({ preventScroll: true });
  }, [pathname]);

  return null;
}

function Storefront() {
  return (
    <CartProvider>
    <div className="storefront min-h-screen flex flex-col">
      <a className="skip-link" href="#storefront-content">Skip to content</a>
      <Header />
      <main className="flex-1" id="storefront-content" tabIndex={-1}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/account" element={<Account />} />
          <Route path="/order/:reference" element={<OrderStatus />} />
          <Route path="/track" element={<OrderStatus />} />
          <Route path="/about" element={<About />} />
          <Route path="/craftsmanship" element={<Craftsmanship />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/product/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={
            <section className="store shop-section collection-page">
              <h1>Page unavailable</h1>
              <Link className="solid" to="/collections">Shop bedding</Link>
            </section>
          } />
        </Routes>
      </main>
      <Footer />
    </div>
    </CartProvider>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/admin/*" element={<AdminApp />} />
        <Route path="*" element={<Storefront />} />
      </Routes>
    </BrowserRouter>
  );
}
