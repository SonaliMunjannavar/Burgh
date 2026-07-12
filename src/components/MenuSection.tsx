import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Leaf, Flame, Plus, Minus, Check, X, ShieldAlert, ChevronRight } from 'lucide-react';
import { MenuItem, CustomizationOption, Choice } from '../types';
import { menuItems } from '../data/menu';

interface MenuSectionProps {
  onAddToCart: (
    item: MenuItem,
    quantity: number,
    selectedCustomizations: { [optionName: string]: string[] },
    specialInstructions: string
  ) => void;
}

type CategoryType = 'all' | 'burgers' | 'sides' | 'drinks' | 'sweets';

export default function MenuSection({ onAddToCart }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryType>('all');
  const [selectedDiet, setSelectedDiet] = useState<'all' | 'vegetarian' | 'spicy' | 'gluten-free'>('all');
  
  // Selected item for customization modal
  const [customizingItem, setCustomizingItem] = useState<MenuItem | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedCustomizations, setSelectedCustomizations] = useState<{ [optionName: string]: string[] }>({});
  const [specialInstructions, setSpecialInstructions] = useState('');

  // Categories list
  const categories: { id: CategoryType; label: string }[] = [
    { id: 'all', label: 'All Items' },
    { id: 'burgers', label: 'Signature Burgers' },
    { id: 'sides', label: 'Artisanal Sides' },
    { id: 'drinks', label: 'Craft Drinks' },
    { id: 'sweets', label: 'Desserts & Sweets' }
  ];

  // Diet filters list
  const dietFilters: {
    id: 'all' | 'vegetarian' | 'spicy' | 'gluten-free';
    label: string;
    icon: any;
    color: string;
  }[] = [
    { id: 'all', label: 'Full Menu', icon: null, color: '' },
    { id: 'vegetarian', label: 'Vegetarian', icon: Leaf, color: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20' },
    { id: 'spicy', label: 'Spicy', icon: Flame, color: 'text-red-400 bg-red-500/10 border-red-500/20' },
    { id: 'gluten-free', label: 'Gluten-Free', icon: Sparkles, color: 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20' }
  ];

  // Filter items based on category and diets
  const filteredItems = menuItems.filter((item) => {
    // 1. Category Filter
    if (activeCategory !== 'all' && item.category !== activeCategory) {
      return false;
    }
    // 2. Diet/Tag Filter
    if (selectedDiet === 'vegetarian') {
      return item.tags.some(tag => tag.toLowerCase().includes('vegetarian') || tag.toLowerCase().includes('vegan'));
    }
    if (selectedDiet === 'spicy') {
      return item.tags.some(tag => tag.toLowerCase().includes('spicy'));
    }
    if (selectedDiet === 'gluten-free') {
      // items that have 'Gluten-Free' in tags OR are customizable to be Gluten-Free
      const hasTag = item.tags.some(tag => tag.toLowerCase().includes('gluten-free'));
      const canBeGF = item.customizationOptions?.some(opt => opt.choices.some(c => c.name.toLowerCase().includes('gluten-free')));
      return hasTag || canBeGF;
    }
    return true;
  });

  // Handle open customization modal
  const handleOpenCustomizer = (item: MenuItem) => {
    setCustomizingItem(item);
    setQuantity(1);
    setSpecialInstructions('');
    
    // Set default values for required customizations
    const initialCustoms: { [optionName: string]: string[] } = {};
    if (item.customizationOptions) {
      item.customizationOptions.forEach((opt) => {
        if (opt.required && opt.choices.length > 0) {
          // Select first choice by default
          initialCustoms[opt.name] = [opt.choices[0].name];
        } else {
          initialCustoms[opt.name] = [];
        }
      });
    }
    setSelectedCustomizations(initialCustoms);
  };

  // Toggle multiple choice customization (like toppings or sauces)
  const handleToggleMultipleChoice = (optionName: string, choiceName: string) => {
    setSelectedCustomizations((prev) => {
      const current = prev[optionName] || [];
      const updated = current.includes(choiceName)
        ? current.filter((item) => item !== choiceName)
        : [...current, choiceName];
      return { ...prev, [optionName]: updated };
    });
  };

  // Select single choice customization (like bun type or patty doneness)
  const handleSelectSingleChoice = (optionName: string, choiceName: string) => {
    setSelectedCustomizations((prev) => ({
      ...prev,
      [optionName]: [choiceName]
    }));
  };

  // Calculate customized unit price
  const calculateItemUnitPrice = (item: MenuItem) => {
    let price = item.price;
    if (!item.customizationOptions) return price;

    item.customizationOptions.forEach((opt) => {
      const selected = selectedCustomizations[opt.name] || [];
      selected.forEach((selectedChoiceName) => {
        const choice = opt.choices.find((c) => c.name === selectedChoiceName);
        if (choice) {
          price += choice.priceModifier;
        }
      });
    });

    return price;
  };

  const handleConfirmAddToCart = () => {
    if (!customizingItem) return;
    onAddToCart(customizingItem, quantity, selectedCustomizations, specialInstructions);
    setCustomizingItem(null);
  };

  return (
    <section id="menu" className="py-24 bg-zinc-900 border-t border-zinc-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-500 font-mono text-xs font-bold uppercase tracking-widest block mb-3">
            Handcrafted Menu
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Explore Our Culinary Art
          </h2>
          <div className="h-1 w-16 bg-orange-500 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            Every burger is hand-smashed, grilled to perfection, and served on buns baked daily. Toggle through categories or filter by dietary requirements below.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8 border-b border-zinc-800 pb-6">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategory(cat.id);
                setSelectedDiet('all'); // reset dietary filter on category change
              }}
              className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold tracking-wide transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white shadow-md scale-[1.03] font-bold'
                  : 'bg-zinc-950 hover:bg-zinc-800/80 text-zinc-400 hover:text-white border border-zinc-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Dietary Requirement Filters */}
        <div className="flex flex-wrap justify-center items-center gap-3 mb-12 bg-zinc-950/40 p-3 rounded-2xl border border-zinc-800/40 max-w-2xl mx-auto">
          <span className="text-zinc-500 text-xs font-mono uppercase tracking-widest px-2">Filters:</span>
          {dietFilters.map((diet) => {
            const Icon = diet.icon;
            const isSelected = selectedDiet === diet.id;
            
            if (diet.id === 'all') {
              return (
                <button
                  key={diet.id}
                  onClick={() => setSelectedDiet('all')}
                  className={`px-4 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border transition-all ${
                    isSelected
                      ? 'bg-zinc-800 text-white border-zinc-700'
                      : 'bg-transparent text-zinc-400 border-transparent hover:text-zinc-200'
                  }`}
                >
                  All Dietary
                </button>
              );
            }

            return (
              <button
                key={diet.id}
                onClick={() => setSelectedDiet(diet.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer border flex items-center gap-1.5 transition-all ${
                  isSelected
                    ? diet.id === 'spicy'
                      ? 'bg-red-500/10 text-red-400 border-red-500/30 shadow-sm'
                      : diet.id === 'vegetarian'
                      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-sm'
                      : 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30 shadow-sm'
                    : 'bg-zinc-900/30 text-zinc-400 border-zinc-800 hover:bg-zinc-900/60 hover:text-zinc-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {diet.label}
              </button>
            );
          })}
        </div>

        {/* Menu Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                className="group flex flex-col bg-zinc-950 rounded-2xl overflow-hidden border border-zinc-800/70 hover:border-zinc-700/80 hover:shadow-[0_12px_40px_rgba(0,0,0,0.5)] transition-all flex-grow h-full"
              >
                {/* Product Image */}
                <div className="relative h-56 w-full overflow-hidden shrink-0">
                  <img
                    src={item.image}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Decorative Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-60" />

                  {/* Top-Right Tags */}
                  <div className="absolute top-3 right-3 flex flex-col gap-1.5 items-end">
                    {item.tags.map((tag) => {
                      const isVegetarian = tag.toLowerCase().includes('vegetarian') || tag.toLowerCase().includes('vegan');
                      const isSpicy = tag.toLowerCase().includes('spicy');
                      return (
                        <span
                          key={tag}
                          className={`px-2.5 py-1 rounded-md text-[10px] font-bold tracking-wider uppercase shadow-md ${
                            isVegetarian
                              ? 'bg-emerald-500 text-zinc-950'
                              : isSpicy
                              ? 'bg-red-500 text-white'
                              : 'bg-orange-500 text-white'
                          }`}
                        >
                          {tag}
                        </span>
                      );
                    })}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col justify-between flex-1">
                  <div>
                    <h3 className="text-xl font-bold text-white tracking-wide mb-2 group-hover:text-orange-400 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-zinc-400 text-xs sm:text-sm font-light leading-relaxed line-clamp-3 mb-6">
                      {item.description}
                    </p>
                  </div>

                  {/* Card Actions */}
                  <div className="flex items-center justify-between border-t border-zinc-900 pt-4 mt-auto">
                    <span className="font-mono text-xl font-extrabold text-white">
                      ${item.price.toFixed(2)}
                    </span>
                    
                    <button
                      id={`menu-btn-${item.id}`}
                      onClick={() => handleOpenCustomizer(item)}
                      className="bg-zinc-900 hover:bg-gradient-to-r hover:from-red-600 hover:to-orange-500 text-zinc-300 hover:text-white font-semibold text-xs sm:text-sm py-2 px-4 rounded-xl border border-zinc-800 hover:border-orange-500 transition-all flex items-center gap-1 cursor-pointer hover:shadow-[0_4px_12px_rgba(239,68,68,0.25)]"
                    >
                      <span>{item.customizable ? 'Customize' : 'Order Now'}</span>
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-20 bg-zinc-950/20 rounded-3xl border border-zinc-800/40">
            <p className="text-zinc-500 font-mono text-sm mb-2">No menu matches found</p>
            <p className="text-zinc-400 text-base">Try adjusting your filters or search categories.</p>
          </div>
        )}

      </div>

      {/* Item Customizer Modal/Drawer Overlay */}
      <AnimatePresence>
        {customizingItem && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              exit={{ opacity: 0 }}
              onClick={() => setCustomizingItem(null)}
              className="fixed inset-0 bg-black z-50 cursor-pointer"
            />

            {/* Modal Container */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="fixed inset-x-4 top-10 bottom-10 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[680px] md:max-h-[85vh] bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col"
            >
              {/* Header */}
              <div className="relative h-48 md:h-56 w-full shrink-0">
                <img
                  src={customizingItem.image}
                  alt={customizingItem.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/40 to-transparent" />
                
                <button
                  id="customizer-close-btn"
                  onClick={() => setCustomizingItem(null)}
                  className="absolute top-4 right-4 bg-zinc-950/80 border border-zinc-800 p-2 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="absolute bottom-4 left-6">
                  <span className="bg-gradient-to-r from-red-600 to-orange-500 text-white font-mono text-[10px] font-bold px-2.5 py-1 rounded uppercase tracking-wider block w-fit mb-2">
                    {customizingItem.category}
                  </span>
                  <h3 className="text-2xl md:text-3xl font-serif font-bold text-white tracking-wide">
                    {customizingItem.name}
                  </h3>
                </div>
              </div>

              {/* Scrollable Customization Form */}
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                <div>
                  <p className="text-zinc-400 text-sm leading-relaxed mb-4">
                    {customizingItem.description}
                  </p>

                  {/* Nutrition Summary (if exists) */}
                  {customizingItem.nutrition && (
                    <div className="grid grid-cols-4 gap-2 bg-zinc-900/60 p-3 rounded-xl border border-zinc-800/40 text-center">
                      <div className="flex flex-col">
                        <span className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider">Calories</span>
                        <span className="text-white font-mono font-bold text-sm">{customizingItem.nutrition.calories}kcal</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider">Protein</span>
                        <span className="text-white font-mono font-bold text-sm">{customizingItem.nutrition.protein}g</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider">Carbs</span>
                        <span className="text-white font-mono font-bold text-sm">{customizingItem.nutrition.carbs}g</span>
                      </div>
                      <div className="flex flex-col">
                        <span className="text-zinc-500 text-[10px] uppercase font-mono tracking-wider">Fat</span>
                        <span className="text-white font-mono font-bold text-sm">{customizingItem.nutrition.fat}g</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Customization Options mapping */}
                {customizingItem.customizationOptions?.map((opt) => (
                  <div key={opt.id} className="border-t border-zinc-900 pt-6">
                    <div className="flex items-center justify-between mb-3.5">
                      <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider font-mono">
                        {opt.name}
                      </h4>
                      {opt.required ? (
                        <span className="text-[10px] font-bold text-red-500 bg-red-500/15 border border-red-500/20 px-2 py-0.5 rounded uppercase font-mono">
                          Required
                        </span>
                      ) : (
                        <span className="text-[10px] font-medium text-zinc-500 uppercase font-mono">
                          Optional
                        </span>
                      )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {opt.choices.map((choice) => {
                        const isSelected = (selectedCustomizations[opt.name] || []).includes(choice.name);
                        
                        return (
                          <button
                            key={choice.name}
                            onClick={() => {
                              if (opt.type === 'single') {
                                handleSelectSingleChoice(opt.name, choice.name);
                              } else {
                                handleToggleMultipleChoice(opt.name, choice.name);
                              }
                            }}
                            className={`flex items-center justify-between p-3.5 rounded-xl border text-left cursor-pointer transition-all ${
                              isSelected
                                ? 'bg-orange-500/10 border-orange-500/40 text-orange-400'
                                : 'bg-zinc-900/40 border-zinc-800 text-zinc-300 hover:border-zinc-700/80 hover:bg-zinc-900'
                            }`}
                          >
                            <span className="text-xs font-semibold">{choice.name}</span>
                            <span className="text-xs font-mono text-zinc-400">
                              {choice.priceModifier > 0 ? `+$${choice.priceModifier.toFixed(2)}` : 'Included'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {/* Kitchen Special Notes */}
                <div className="border-t border-zinc-900 pt-6">
                  <h4 className="text-sm font-semibold text-zinc-100 uppercase tracking-wider font-mono mb-3">
                    Special Kitchen Request
                  </h4>
                  <textarea
                    value={specialInstructions}
                    onChange={(e) => setSpecialInstructions(e.target.value)}
                    placeholder="E.g., No sauce, extra crispy, gluten sensitive alert..."
                    className="w-full bg-zinc-900/60 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl p-3 text-sm text-zinc-100 placeholder-zinc-600 resize-none h-20 transition-all font-sans"
                  />
                </div>

                {/* Allergens warning */}
                {customizingItem.allergens && (
                  <div className="flex items-start gap-2.5 bg-red-500/5 border border-red-500/10 p-3.5 rounded-xl">
                    <ShieldAlert className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                    <div>
                      <p className="text-red-400 font-bold text-xs font-mono uppercase tracking-wide">Allergen Notice</p>
                      <p className="text-zinc-500 text-[11px] leading-relaxed mt-0.5">
                        Contains: {customizingItem.allergens.join(', ')}. Our kitchen processes dairy, wheat, eggs, sesame, and soy.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Checkout / Footer Controls */}
              <div className="border-t border-zinc-900 p-6 bg-zinc-950 flex items-center justify-between gap-4 shrink-0">
                {/* Quantity adjustments */}
                <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-xl p-1.5 shrink-0">
                  <button
                    onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono font-bold text-white px-4 text-center min-w-[36px]">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(prev => prev + 1)}
                    className="p-1.5 text-zinc-400 hover:text-white rounded-lg hover:bg-zinc-800 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                {/* Total Price and Action */}
                <button
                  id="customizer-add-to-cart-btn"
                  onClick={handleConfirmAddToCart}
                  className="flex-1 bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white font-bold py-4 px-6 rounded-xl flex items-center justify-between gap-2 cursor-pointer hover:from-red-700 hover:to-yellow-600 hover:shadow-[0_4px_20px_rgba(239,68,68,0.25)] transition-all"
                >
                  <span className="text-sm font-bold tracking-wide uppercase">Add to Order</span>
                  <span className="font-mono text-base font-extrabold flex items-center gap-1.5">
                    ${(calculateItemUnitPrice(customizingItem) * quantity).toFixed(2)}
                    <ChevronRight className="w-4 h-4" />
                  </span>
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </section>
  );
}
