import { motion } from 'motion/react';
import { Flame, CookingPot, Wheat, ShieldCheck } from 'lucide-react';

export default function Features() {
  const craftFeatures = [
    {
      icon: Flame,
      title: 'Plancha Smashed to Order',
      description: 'We smash our premium grass-fed dry-aged Angus beef onto a seasoned 400°F cast-iron plancha. This caramelizes the natural sugars, creating a savory outer crust with gorgeous, crispy lace edges.',
      color: 'from-orange-500/10 to-red-500/5',
      borderColor: 'group-hover:border-orange-500/40'
    },
    {
      icon: Wheat,
      title: 'House-Baked Cloud Brioche',
      description: 'Baked fresh daily using unbleached organic flour, farm eggs, and high-fat pasture butter. We toast each bun on our plancha in custom clarified butter to ensure it withstands the juiciest premium patties.',
      color: 'from-yellow-500/10 to-orange-500/5',
      borderColor: 'group-hover:border-yellow-500/40'
    },
    {
      icon: CookingPot,
      title: 'Small Batch Signature Glazes',
      description: 'We do not buy bottled ingredients. From our 12-hour slow-cooked smoky bourbon bacon jam to our fermented Altiplano habanero relish and black truffle aioli, every single sauce is emulsified entirely from scratch.',
      color: 'from-red-500/10 to-orange-500/5',
      borderColor: 'group-hover:border-red-500/40'
    },
    {
      icon: ShieldCheck,
      title: 'Ethical Local Sourcing',
      description: 'We partner directly with sustainable family-owned pastures. Our beef contains zero hormones, zero antibiotics, and zero fillers. Our tomatoes and lettuce are harvested weekly from local hydroponic organic gardens.',
      color: 'from-emerald-500/10 to-teal-500/5',
      borderColor: 'group-hover:border-emerald-500/30'
    }
  ];

  return (
    <section id="philosophy" className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      {/* Decorative grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-red-500 font-mono text-xs font-bold uppercase tracking-widest block mb-3">
            Our Kitchen Manifesto
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-5">
            Artisanal Integrity in Every Bite
          </h2>
          <div className="h-1 w-16 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-400 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 text-base sm:text-lg font-light leading-relaxed">
            At burgh, we do not believe in shortcuts or quick-frozen ingredients. We respect the culinary history of the American burger, crafting each layer with premium local materials.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {craftFeatures.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div
                key={feat.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`group relative bg-zinc-900/40 p-8 sm:p-10 rounded-2xl border border-zinc-800/80 hover:bg-zinc-900/60 transition-all duration-300 flex flex-col sm:flex-row items-start gap-6 hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:-translate-y-1`}
              >
                {/* Background glow overlay */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feat.color} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none`} />

                {/* Icon Container */}
                <div className="bg-zinc-950 p-4 rounded-xl border border-zinc-800/80 text-orange-400 group-hover:text-yellow-400 group-hover:border-orange-500/30 transition-colors shrink-0">
                  <Icon className="w-7 h-7" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-white tracking-wide mb-3 group-hover:text-orange-400 transition-colors">
                    {feat.title}
                  </h3>
                  <p className="text-zinc-400 text-sm leading-relaxed font-light">
                    {feat.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
