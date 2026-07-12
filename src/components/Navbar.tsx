import React, { useState, useEffect } from 'react';
import { ShoppingBag, Menu, X, Flame } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartItemsCount: number;
  onCartOpen: () => void;
  hasActiveOrder: boolean;
  onTrackOpen: () => void;
  activeSection: string;
}

export default function Navbar({
  cartItemsCount,
  onCartOpen,
  hasActiveOrder,
  onTrackOpen,
  activeSection
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Philosophy', href: '#philosophy' },
    { name: 'Menu', href: '#menu' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Contact', href: '#contact' }
  ];

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 80; // height of sticky navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        id="navbar-header"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-zinc-950/85 backdrop-blur-md border-b border-zinc-800/60 shadow-lg py-4'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#home" onClick={(e) => handleLinkClick(e, '#home')} className="flex items-center gap-2 group">
              <span className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white p-1.5 rounded-lg font-mono font-black text-lg transition-transform group-hover:scale-105 shadow-md shadow-red-950/20">
                bu
              </span>
              <span className="font-serif font-extrabold text-2xl tracking-wider text-white">
                rgh<span className="text-orange-500">.</span>
              </span>
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => {
                const isActive = activeSection === link.href.substring(1);
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className={`relative font-sans text-sm font-medium tracking-wide transition-colors py-1 ${
                      isActive ? 'text-orange-400' : 'text-zinc-300 hover:text-white'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <motion.span
                        layoutId="navIndicator"
                        className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-red-500 to-orange-500"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                  </a>
                );
              })}
            </nav>

            {/* Actions (Cart & Mobile menu trigger) */}
            <div className="flex items-center gap-4">
              {/* Active Order Tracker CTA */}
              {hasActiveOrder && (
                <button
                  id="navbar-track-btn"
                  onClick={onTrackOpen}
                  className="hidden sm:flex items-center gap-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase cursor-pointer animate-pulse"
                >
                  <Flame className="w-3.5 h-3.5 text-red-500 animate-bounce" />
                  Track Order
                </button>
              )}

              {/* Shopping Bag Button */}
              <button
                id="navbar-cart-btn"
                onClick={onCartOpen}
                className="relative bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2.5 rounded-full transition-colors text-zinc-300 hover:text-white cursor-pointer"
                aria-label="Open Cart"
              >
                <ShoppingBag className="w-5 h-5" />
                <AnimatePresence>
                  {cartItemsCount > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 bg-gradient-to-r from-red-500 to-orange-500 text-white font-mono text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border border-zinc-950"
                    >
                      {cartItemsCount}
                    </motion.span>
                  )}
                </AnimatePresence>
              </button>

              {/* Mobile Menu Toggle */}
              <button
                id="navbar-mobile-toggle"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden bg-zinc-900 border border-zinc-800 p-2.5 rounded-full text-zinc-300 hover:text-white cursor-pointer"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-[74px] left-0 w-full z-40 md:hidden bg-zinc-950 border-b border-zinc-800/80 shadow-2xl px-6 py-6"
          >
            <div className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`font-sans text-base font-semibold tracking-wide transition-colors ${
                    activeSection === link.href.substring(1) ? 'text-orange-400' : 'text-zinc-300 hover:text-white'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              {hasActiveOrder && (
                <button
                  onClick={() => {
                    onTrackOpen();
                    setIsMobileMenuOpen(false);
                  }}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold py-3 rounded-xl tracking-wider uppercase text-sm mt-2"
                >
                  <Flame className="w-4 h-4 animate-bounce" />
                  Track Active Order
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
