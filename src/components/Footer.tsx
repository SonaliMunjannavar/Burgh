import React from 'react';
import { Instagram, Facebook, Twitter, Flame } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const handleFooterLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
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
  };

  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-16 text-zinc-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          
          {/* Column 1: Brand details */}
          <div className="md:col-span-5 space-y-4">
            <a href="#home" onClick={(e) => handleFooterLinkClick(e, '#home')} className="flex items-center gap-2 group w-fit">
              <span className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white p-1.5 rounded-lg font-mono font-black text-sm transition-transform group-hover:scale-105">
                bu
              </span>
              <span className="font-serif font-extrabold text-xl tracking-wider text-white">
                rgh<span className="text-orange-500">.</span>
              </span>
            </a>
            <p className="text-zinc-500 text-xs sm:text-sm font-light leading-relaxed max-w-sm">
              Crafting premium, flame-grilled double smashed Angus beef burgers, organic house-baked brioche buns, and botanical small-batch syrups from scratch in our open kitchen.
            </p>
            {/* Social handles */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="#"
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2 rounded-full text-zinc-400 hover:text-white transition-all cursor-pointer"
                aria-label="Instagram handle"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2 rounded-full text-zinc-400 hover:text-white transition-all cursor-pointer"
                aria-label="Facebook handle"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2 rounded-full text-zinc-400 hover:text-white transition-all cursor-pointer"
                aria-label="Twitter handle"
              >
                <Twitter className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Quick Navigation
            </h4>
            <div className="flex flex-col gap-2.5 text-xs sm:text-sm font-medium">
              <a
                href="#home"
                onClick={(e) => handleFooterLinkClick(e, '#home')}
                className="hover:text-orange-400 transition-colors w-fit cursor-pointer"
              >
                Home Base
              </a>
              <a
                href="#philosophy"
                onClick={(e) => handleFooterLinkClick(e, '#philosophy')}
                className="hover:text-orange-400 transition-colors w-fit cursor-pointer"
              >
                Our Kitchen Philosophy
              </a>
              <a
                href="#menu"
                onClick={(e) => handleFooterLinkClick(e, '#menu')}
                className="hover:text-orange-400 transition-colors w-fit cursor-pointer"
              >
                Artisanal Menu
              </a>
              <a
                href="#reviews"
                onClick={(e) => handleFooterLinkClick(e, '#reviews')}
                className="hover:text-orange-400 transition-colors w-fit cursor-pointer"
              >
                Customer Testimonials
              </a>
              <a
                href="#contact"
                onClick={(e) => handleFooterLinkClick(e, '#contact')}
                className="hover:text-orange-400 transition-colors w-fit cursor-pointer"
              >
                Reach Us & Hours
              </a>
            </div>
          </div>

          {/* Column 3: Standards / Certified list */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-xs font-bold text-white uppercase tracking-widest font-mono">
              Culinary Standards
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs font-medium bg-zinc-900/50 border border-zinc-900 p-3 rounded-xl">
                <Flame className="w-4 h-4 text-red-500" />
                <span>Certified 100% Prime Angus Beef</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium bg-zinc-900/50 border border-zinc-900 p-3 rounded-xl">
                <Flame className="w-4 h-4 text-red-500" />
                <span>Zero Hormones or Artificial Fillers</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-medium bg-zinc-900/50 border border-zinc-900 p-3 rounded-xl">
                <Flame className="w-4 h-4 text-red-500" />
                <span>Direct Partnerships with Local Pastures</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright line */}
        <div className="border-t border-zinc-900 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-zinc-600 text-[11px] sm:text-xs">
          <p>© {currentYear} burgh Burgers Inc. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-zinc-400 transition-colors cursor-pointer">Privacy Policy</a>
            <a href="#" className="hover:text-zinc-400 transition-colors cursor-pointer">Terms of Service</a>
            <a href="#" className="hover:text-zinc-400 transition-colors cursor-pointer">Allergen Matrix</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
