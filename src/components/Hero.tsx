import { motion } from 'motion/react';
import { ArrowRight, Star, ShieldCheck, Flame } from 'lucide-react';

const heroBurgerImg = '/src/assets/images/burger_hero_1783792778634.jpg';

interface HeroProps {
  onOrderClick: () => void;
}

export default function Hero({ onOrderClick }: HeroProps) {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-24 pb-16 overflow-hidden bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-black"
    >
      {/* Background ambient lighting effects */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Typography Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 bg-gradient-to-r from-red-500/10 via-orange-500/10 to-yellow-500/10 border border-orange-500/20 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wider text-orange-400 uppercase mb-6"
            >
              <Flame className="w-3.5 h-3.5 fill-red-500/20 text-red-500" />
              Craft Burger Perfection
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white tracking-tight leading-none mb-6"
            >
              Gourmet Smashed Burgers <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-400 bg-clip-text text-transparent italic">Crafted</span> with Passion.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-zinc-400 text-lg sm:text-xl font-light tracking-wide leading-relaxed max-w-2xl mb-8"
            >
              At <span className="text-zinc-100 font-semibold">burgh</span>, we elevate the humble burger into fine culinary art. Double-smashed dry-aged beef, molten aged cheddar, and house bacon jam stacked meticulously on cloud-soft brioche.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto mb-10"
            >
              <button
                id="hero-order-btn"
                onClick={onOrderClick}
                className="group bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-700 hover:to-yellow-600 text-white font-bold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-all hover:scale-[1.02] shadow-[0_4px_20px_rgba(239,68,68,0.25)] cursor-pointer text-base tracking-wide"
              >
                Order Online
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              
              <a
                href="#menu"
                className="border border-zinc-800 hover:border-zinc-700 bg-zinc-900/40 hover:bg-zinc-900 text-zinc-100 font-semibold px-8 py-4 rounded-xl flex items-center justify-center gap-2 transition-colors cursor-pointer text-base"
                onClick={(e) => {
                  e.preventDefault();
                  const menuSec = document.getElementById('menu');
                  if (menuSec) {
                    menuSec.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }
                }}
              >
                Explore Menu
              </a>
            </motion.div>

            {/* Micro highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.4 }}
              className="grid grid-cols-3 gap-6 sm:gap-12 border-t border-zinc-900 pt-8 w-full"
            >
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-red-500">100%</span>
                <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1">Grass-fed Prime Beef</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-orange-500">Zero</span>
                <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1">Preservatives / Additives</span>
              </div>
              <div className="flex flex-col">
                <span className="text-2xl sm:text-3xl font-serif font-bold text-yellow-400">4.9★</span>
                <span className="text-zinc-500 text-xs sm:text-sm font-medium mt-1">5,000+ Diner Reviews</span>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Hero Burger Image Showcase */}
          <div className="lg:col-span-5 flex justify-center relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1, type: 'spring', damping: 25 }}
              className="relative w-full max-w-[420px] aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-zinc-800/80 group"
            >
              {/* Image Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60 z-10" />
              <div className="absolute -inset-1 bg-gradient-to-tr from-orange-500/20 to-transparent blur-xl opacity-50 group-hover:opacity-70 transition-opacity pointer-events-none" />

              <motion.img
                animate={{
                  y: [0, -10, 0],
                }}
                transition={{
                  duration: 6,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                src={heroBurgerImg}
                alt="burgh Signature Gourmet Smashed Burger"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover relative z-0 scale-105 group-hover:scale-110 transition-transform duration-700"
              />

              {/* Floating review preview */}
              <div className="absolute bottom-4 left-4 right-4 bg-zinc-950/80 backdrop-blur-md border border-zinc-800/80 p-3 rounded-2xl flex items-center gap-3 z-20">
                <div className="flex -space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-[11px] text-zinc-300 font-medium">
                  "Unmatched smokiness & crunch!" — Chef Vance
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
