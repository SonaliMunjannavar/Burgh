import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import MenuSection from './components/MenuSection';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import Testimonials from './components/Testimonials';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

import { MenuItem, CartItem, Order, CustomerInfo, Review, ContactMessage } from './types';
import { mockReviews } from './data/menu';

export default function App() {
  // Navigation active section
  const [activeSection, setActiveSection] = useState('home');

  // Interactive Ordering States
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [activeOrder, setActiveOrder] = useState<Order | null>(null);
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);

  // Reviews State (with initialized mocks)
  const [reviews, setReviews] = useState<Review[]>(mockReviews);

  // Scroll spy to highlight active menu section in navigation
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'philosophy', 'menu', 'reviews', 'contact'];
      const offset = 120; // threshold
      
      const scrollPosition = window.scrollY;

      for (const sec of sections) {
        const el = document.getElementById(sec);
        if (el) {
          const top = el.offsetTop - offset;
          const bottom = top + el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < bottom) {
            setActiveSection(sec);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Cart Management Functions
  const handleAddToCart = (
    item: MenuItem,
    quantity: number,
    selectedCustomizations: { [optionName: string]: string[] },
    specialInstructions: string
  ) => {
    // Generate an authentic unique combination key for this item + choices
    const sortedCustomizations = Object.entries(selectedCustomizations)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([optName, choices]) => `${optName}:${[...choices].sort().join(',')}`)
      .join('|');
    
    const comboKey = `${item.id}-${sortedCustomizations}-${specialInstructions.trim()}`;

    setCart((prevCart) => {
      const existingIdx = prevCart.findIndex((cartItem) => cartItem.id === comboKey);

      if (existingIdx > -1) {
        // Increment quantity of existing matching combo
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        // Add as a brand new combinations item
        const newItem: CartItem = {
          id: comboKey,
          menuItem: item,
          quantity,
          selectedCustomizations,
          specialInstructions: specialInstructions.trim() || undefined
        };
        return [...prevCart, newItem];
      }
    });

    // Elegant automatic feedback: briefly open cart drawer so customer gets instant reassurance!
    setIsCartOpen(true);
  };

  const handleUpdateCartQuantity = (cartItemId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      handleRemoveCartItem(cartItemId);
      return;
    }
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === cartItemId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const handleRemoveCartItem = (cartItemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== cartItemId));
  };

  // Place Order Transaction Complete
  const handlePlaceOrder = (customerInfo: CustomerInfo, orderType: 'delivery' | 'pickup') => {
    // Math Summary
    const subtotal = cart.reduce((acc, item) => {
      let unitPrice = item.menuItem.price;
      if (item.menuItem.customizationOptions) {
        item.menuItem.customizationOptions.forEach((opt) => {
          const selected = item.selectedCustomizations[opt.name] || [];
          selected.forEach((selectedChoiceName) => {
            const choice = opt.choices.find((c) => c.name === selectedChoiceName);
            if (choice) {
              unitPrice += choice.priceModifier;
            }
          });
        });
      }
      return acc + (unitPrice * item.quantity);
    }, 0);

    const tax = subtotal * 0.085;
    const isDeliveryFree = subtotal >= 40.00;
    const deliveryFee = orderType === 'delivery' ? (isDeliveryFree ? 0 : 3.99) : 0;
    const total = subtotal + tax + deliveryFee;

    const newOrder: Order = {
      id: Math.floor(100000 + Math.random() * 900000).toString(), // random 6-digit order ID
      items: cart,
      customerInfo,
      type: orderType,
      status: 'received',
      subtotal,
      deliveryFee,
      tax,
      total,
      createdAt: new Date().toISOString(),
      estimatedTimeRemaining: orderType === 'delivery' ? 35 : 18
    };

    setActiveOrder(newOrder);
    setCart([]); // Clear Cart
    setIsCheckoutOpen(false);
    setIsCartOpen(false);
    setIsTrackerOpen(true); // Automatically take user to tracking page!
  };

  const handleAddReview = (newReviewData: { name: string; rating: number; comment: string }) => {
    const newReview: Review = {
      id: `rev-${Date.now()}`,
      name: newReviewData.name,
      rating: newReviewData.rating,
      comment: newReviewData.comment,
      date: new Date().toISOString().split('T')[0],
      isCustom: true
    };
    setReviews((prev) => [newReview, ...prev]);
  };

  const handleContactSubmit = (msg: ContactMessage) => {
    console.log('Contact form inquiry submitted:', msg);
  };

  const handleNavbarOrderClick = () => {
    const menuSection = document.getElementById('menu');
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="bg-zinc-950 min-h-screen text-zinc-100 selection:bg-orange-500 selection:text-white font-sans">
      
      {/* Dynamic Header Navbar */}
      <Navbar
        cartItemsCount={cart.reduce((acc, item) => acc + item.quantity, 0)}
        onCartOpen={() => setIsCartOpen(true)}
        hasActiveOrder={activeOrder !== null}
        onTrackOpen={() => setIsTrackerOpen(true)}
        activeSection={isTrackerOpen ? '' : activeSection}
      />

      <AnimatePresence mode="wait">
        {isTrackerOpen && activeOrder ? (
          /* Live Tracker View Mode */
          <motion.div
            key="tracker"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            <OrderTracker
              order={activeOrder}
              onNewOrder={() => {
                setIsTrackerOpen(false);
                setActiveOrder(null);
                // Scroll back to top smoothly
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </motion.div>
        ) : (
          /* Main Landing Page View Mode */
          <motion.div
            key="landing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
          >
            {/* 1. Hero Landing Cover */}
            <Hero onOrderClick={handleNavbarOrderClick} />

            {/* 2. Philosophy & Craft Features */}
            <Features />

            {/* 3. Catalog Menu and Customs Modal */}
            <MenuSection onAddToCart={handleAddToCart} />

            {/* 4. Testimonials reviews desk */}
            <Testimonials reviews={reviews} onAddReview={handleAddReview} />

            {/* 5. Contact, Hours & Transit grid */}
            <ContactSection onSubmitMessage={handleContactSubmit} />

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Cart side panel sliding drawer overlay */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckoutOpen={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      {/* Transaction Checkout processing Modal overlay */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cart}
        onPlaceOrder={handlePlaceOrder}
      />

    </div>
  );
}
