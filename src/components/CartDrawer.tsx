import { ShoppingBag, X, Minus, Plus, Trash2, ShieldAlert, Sparkles, Receipt } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (cartItemId: string, newQuantity: number) => void;
  onRemoveItem: (cartItemId: string) => void;
  onCheckoutOpen: () => void;
}

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckoutOpen
}: CartDrawerProps) {
  
  // Math Calculations
  const calculateItemTotal = (item: CartItem) => {
    let price = item.menuItem.price;
    if (item.menuItem.customizationOptions) {
      item.menuItem.customizationOptions.forEach((opt) => {
        const selected = item.selectedCustomizations[opt.name] || [];
        selected.forEach((selectedChoiceName) => {
          const choice = opt.choices.find((c) => c.name === selectedChoiceName);
          if (choice) {
            price += choice.priceModifier;
          }
        });
      });
    }
    return price * item.quantity;
  };

  const subtotal = cartItems.reduce((acc, item) => acc + calculateItemTotal(item), 0);
  
  // Free delivery threshold details
  const deliveryThreshold = 40.00;
  const deliveryCost = 3.99;
  const isDeliveryFree = subtotal >= deliveryThreshold;
  const amountToFreeDelivery = deliveryThreshold - subtotal;
  const freeDeliveryProgress = Math.min((subtotal / deliveryThreshold) * 100, 100);

  const taxRate = 0.085; // 8.5% sales tax
  const tax = subtotal * taxRate;
  const deliveryFee = subtotal > 0 ? (isDeliveryFree ? 0 : deliveryCost) : 0;
  const total = subtotal + tax + deliveryFee;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Sliding Drawer Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[480px] bg-zinc-950 border-l border-zinc-900 z-50 flex flex-col shadow-2xl h-full"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-orange-500" />
                <h3 className="text-lg font-bold text-white uppercase font-mono tracking-wider">
                  Your Order Order ({cartItems.reduce((acc, item) => acc + item.quantity, 0)})
                </h3>
              </div>
              <button
                id="cart-drawer-close-btn"
                onClick={onClose}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800/80 p-2 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Free Delivery Gamification Header */}
            {subtotal > 0 && (
              <div className="bg-zinc-900/60 p-5 border-b border-zinc-900 shrink-0">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-zinc-300 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400/20" />
                    {isDeliveryFree ? (
                      <span className="text-emerald-400 font-bold uppercase tracking-wider">You unlocked Free Premium Delivery!</span>
                    ) : (
                      <span>Add <strong className="font-mono text-white">${amountToFreeDelivery.toFixed(2)}</strong> more for <strong className="text-yellow-400">Free Delivery</strong></span>
                    )}
                  </span>
                  <span className="text-[10px] font-mono text-zinc-500">
                    Threshold: ${deliveryThreshold.toFixed(0)}
                  </span>
                </div>
                {/* Progress bar background */}
                <div className="w-full bg-zinc-950 h-2 rounded-full overflow-hidden border border-zinc-800/60">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${freeDeliveryProgress}%` }}
                    className={`h-full rounded-full ${isDeliveryFree ? 'bg-emerald-500' : 'bg-orange-500'}`}
                  />
                </div>
              </div>
            )}

            {/* Cart Items List Container */}
            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              {cartItems.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-full text-zinc-600">
                    <ShoppingBag className="w-12 h-12" />
                  </div>
                  <div>
                    <h4 className="text-white font-serif text-lg font-bold">Your cart is currently empty</h4>
                    <p className="text-zinc-500 text-xs sm:text-sm font-light mt-1 max-w-[280px]">
                      Add mouthwatering smashed burgers and hand-cut truffle fries from our artisan menu to get started!
                    </p>
                  </div>
                  <button
                    onClick={onClose}
                    className="bg-zinc-900 hover:bg-zinc-850 text-orange-400 hover:text-orange-300 font-semibold text-xs border border-zinc-800 hover:border-zinc-700 py-2.5 px-5 rounded-xl transition-all uppercase tracking-wider cursor-pointer"
                  >
                    Browse the Menu
                  </button>
                </div>
              ) : (
                cartItems.map((item) => {
                  const customizationsList: string[] = [];
                  Object.entries(item.selectedCustomizations).forEach(([optName, choices]) => {
                    if (choices.length > 0) {
                      customizationsList.push(`${optName}: ${choices.join(', ')}`);
                    }
                  });

                  return (
                    <div
                      key={item.id}
                      className="group flex gap-4 p-4 rounded-xl bg-zinc-900/40 border border-zinc-900 hover:border-zinc-800/80 transition-all hover:shadow-lg relative overflow-hidden"
                    >
                      {/* Product thumbnail */}
                      <img
                        src={item.menuItem.image}
                        alt={item.menuItem.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-lg object-cover border border-zinc-800 shrink-0"
                      />

                      {/* Info & customs */}
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start">
                            <h4 className="text-sm font-bold text-white tracking-wide group-hover:text-orange-400 transition-colors">
                              {item.menuItem.name}
                            </h4>
                            <span className="font-mono text-sm font-extrabold text-white pl-2">
                              ${calculateItemTotal(item).toFixed(2)}
                            </span>
                          </div>

                          {/* Customizations details */}
                          {customizationsList.length > 0 && (
                            <p className="text-[10px] text-zinc-500 leading-normal mt-1 italic max-w-[280px]">
                              {customizationsList.join(' | ')}
                            </p>
                          )}

                          {/* Special notes */}
                          {item.specialInstructions && (
                            <p className="text-[10px] text-zinc-500 bg-zinc-900 border border-zinc-800 px-2 py-1 rounded mt-1.5 font-mono max-w-[280px]">
                              Note: "{item.specialInstructions}"
                            </p>
                          )}
                        </div>

                        {/* Adjusters and delete */}
                        <div className="flex items-center justify-between mt-3.5 pt-2.5 border-t border-zinc-900/60">
                          {/* Quantizer */}
                          <div className="flex items-center bg-zinc-950 border border-zinc-800 rounded-lg p-1">
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                              className="p-1 text-zinc-500 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="font-mono font-bold text-xs text-zinc-200 px-2.5 min-w-[24px] text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                              className="p-1 text-zinc-500 hover:text-white rounded hover:bg-zinc-900 cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          {/* Delete Item button */}
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="text-zinc-600 hover:text-red-400 p-1 rounded hover:bg-red-500/5 transition-all cursor-pointer"
                            title="Remove item"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Cart Billing Summary Footer */}
            {cartItems.length > 0 && (
              <div className="p-6 border-t border-zinc-900 bg-zinc-950 shrink-0 space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span className="flex items-center gap-1">
                      <Receipt className="w-3.5 h-3.5 text-zinc-500" />
                      Subtotal
                    </span>
                    <span className="font-mono">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span>Tax (8.5%)</span>
                    <span className="font-mono">${tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between items-center text-xs text-zinc-400">
                    <span>Premium Delivery</span>
                    {isDeliveryFree ? (
                      <span className="text-emerald-400 font-mono font-bold uppercase text-[10px] bg-emerald-500/10 px-1.5 py-0.5 rounded">Free</span>
                    ) : (
                      <span className="font-mono">${deliveryCost.toFixed(2)}</span>
                    )}
                  </div>
                  <div className="flex justify-between items-center text-sm text-zinc-100 border-t border-zinc-900 pt-2 font-semibold">
                    <span>Order Total</span>
                    <span className="font-mono text-yellow-400 text-lg font-black">${total.toFixed(2)}</span>
                  </div>
                </div>

                <button
                  id="cart-proceed-btn"
                  onClick={onCheckoutOpen}
                  className="w-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition-all uppercase tracking-wider text-xs cursor-pointer shadow-[0_4px_15px_rgba(239,68,68,0.25)] hover:from-red-700 hover:to-yellow-600"
                >
                  <span>Proceed to Checkout</span>
                  <Plus className="w-4 h-4 rotate-45" />
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
