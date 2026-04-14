import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import ProductDetails from './pages/ProductDetails';
import OrderSuccess from './pages/OrderSuccess';

import WhatsAppWidget from './components/WhatsAppWidget';
import ScrollProgress from './components/ScrollProgress';
import { NotificationProvider } from './context/NotificationContext';
import { useEffect } from 'react';



// SEO and Scroll helper
const RouteHelper = () => {
  const { pathname } = useLocation();
  
  useEffect(() => {
    window.scrollTo(0, 0);
    
    // Simple dynamic title management
    const baseTitle = "Dhanunjaytrends | Luxury Handwoven Sarees";
    if (pathname === "/") {
      document.title = baseTitle;
    } else if (pathname.startsWith("/product/")) {
      document.title = "View Product - Dhanunjaytrends";
    } else if (pathname === "/checkout") {
      document.title = "Checkout - Dhanunjaytrends";
    } else if (pathname === "/order-success") {
      document.title = "Order Successful - Dhanunjaytrends";
    }
  }, [pathname]);
  
  return null;
};

const AnnouncementBar = () => (
  <div className="bg-primary-dark text-gold py-2 px-4 text-center text-[10px] uppercase tracking-[0.3em] font-bold z-[60] relative">
      Free worldwide shipping on orders above ₹25,000 • Authentic Handloom
  </div>
);

const AppContent = () => {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen">
      <ScrollProgress />
      <AnnouncementBar />
      <RouteHelper />
      <Navbar onCartOpen={() => setIsCartOpen(true)} />


      
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/product/:id" element={<ProductDetails />} />
          <Route path="/order-success" element={<OrderSuccess />} />
        </Routes>

      </main>

      <Footer />
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
      <WhatsAppWidget />
    </div>
  );
};


const App = () => {
  return (
    <NotificationProvider>
      <CartProvider>
        <Router>
          <AppContent />
        </Router>
      </CartProvider>
    </NotificationProvider>
  );
};


export default App;

