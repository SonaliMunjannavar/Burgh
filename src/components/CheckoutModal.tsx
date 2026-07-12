import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CreditCard, Landmark, Truck, Compass, Check, AlertCircle } from 'lucide-react';
import { CartItem, CustomerInfo } from '../types';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onPlaceOrder: (customerInfo: CustomerInfo, orderType: 'delivery' | 'pickup') => void;
}

export default function CheckoutModal({
  isOpen,
  onClose,
  cartItems,
  onPlaceOrder
}: CheckoutModalProps) {
  const [orderType, setOrderType] = useState<'delivery' | 'pickup'>('delivery');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cash'>('card');
  
  // Contact States
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  
  // Delivery States
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [zipCode, setZipCode] = useState('');

  // Card States (Mock Credit Card UI)
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCVV, setCardCVV] = useState('');

  const [formError, setFormError] = useState('');

  // Financial Estimates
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
  const tax = subtotal * 0.085;
  const isDeliveryFree = subtotal >= 40.00;
  const deliveryFee = orderType === 'delivery' ? (isDeliveryFree ? 0 : 3.99) : 0;
  const total = subtotal + tax + deliveryFee;

  // Masking functions
  const handleCardNumberChange = (value: string) => {
    // Remove non-digit characters
    const digits = value.replace(/\D/g, '');
    // Format into clusters of 4
    const formatted = digits.match(/.{1,4}/g)?.join(' ') || digits;
    setCardNumber(formatted.substring(0, 19));
  };

  const handleExpiryChange = (value: string) => {
    const clean = value.replace(/\D/g, '');
    let formatted = clean;
    if (clean.length > 2) {
      formatted = `${clean.substring(0, 2)}/${clean.substring(2, 4)}`;
    }
    setCardExpiry(formatted.substring(0, 5));
  };

  const handleCVVChange = (value: string) => {
    const clean = value.replace(/\D/g, '');
    setCardCVV(clean.substring(0, 3));
  };

  // Form Submission Validation
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!name.trim() || !email.trim() || !phone.trim()) {
      setFormError('Please fill out all contact information fields.');
      return;
    }

    if (orderType === 'delivery' && (!address.trim() || !city.trim() || !zipCode.trim())) {
      setFormError('Please fill out all physical shipping address fields.');
      return;
    }

    if (paymentMethod === 'card') {
      if (cardNumber.replace(/\s/g, '').length < 16) {
        setFormError('Please enter a valid 16-digit credit card number.');
        return;
      }
      if (cardExpiry.length < 5) {
        setFormError('Please enter a valid card expiration date (MM/YY).');
        return;
      }
      if (cardCVV.length < 3) {
        setFormError('Please enter a valid 3-digit CVV security code.');
        return;
      }
    }

    // Success - pass up to App level
    const customerInfo: CustomerInfo = {
      name,
      email,
      phone,
      address: orderType === 'delivery' ? address : undefined,
      city: orderType === 'delivery' ? city : undefined,
      zipCode: orderType === 'delivery' ? zipCode : undefined,
      paymentMethod,
      cardDetails: paymentMethod === 'card' ? {
        number: cardNumber,
        expiry: cardExpiry,
        cvv: cardCVV
      } : undefined
    };

    onPlaceOrder(customerInfo, orderType);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 cursor-pointer"
          />

          {/* Checkout Screen Centered Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 30 }}
            className="fixed inset-x-4 top-4 bottom-4 md:inset-x-auto md:left-1/2 md:-translate-x-1/2 md:w-[760px] md:max-h-[92vh] bg-zinc-950 border border-zinc-800 rounded-3xl overflow-hidden shadow-2xl z-50 flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-zinc-900 flex items-center justify-between shrink-0">
              <div>
                <h3 className="text-xl font-bold font-serif text-white tracking-wide">
                  Complete Your Order
                </h3>
                <p className="text-xs text-zinc-500 font-sans mt-0.5">Secure Checkout powered by burgh. Gateway</p>
              </div>
              <button
                id="checkout-close-btn"
                onClick={onClose}
                className="bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 p-2 rounded-full text-zinc-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Form Scrollable */}
            <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 md:p-8 space-y-6">
              
              {/* Order Mode Toggle */}
              <div>
                <label className="text-[11px] font-bold text-zinc-500 uppercase font-mono tracking-widest block mb-3">
                  Service Method
                </label>
                <div className="grid grid-cols-2 gap-4 bg-zinc-900/60 p-1.5 rounded-xl border border-zinc-800/40">
                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('delivery');
                      setFormError('');
                    }}
                    className={`flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                      orderType === 'delivery'
                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold shadow-md'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
                    }`}
                  >
                    <Truck className="w-4 h-4" />
                    Delivery
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setOrderType('pickup');
                      setFormError('');
                    }}
                    className={`flex items-center justify-center gap-2 py-3 rounded-lg text-xs font-bold uppercase tracking-wider cursor-pointer transition-all ${
                      orderType === 'pickup'
                        ? 'bg-gradient-to-r from-red-600 to-orange-500 text-white font-bold shadow-md'
                        : 'text-zinc-400 hover:text-white hover:bg-zinc-800/40'
                    }`}
                  >
                    <Compass className="w-4 h-4" />
                    Self-Pickup
                  </button>
                </div>
              </div>

              {/* Step 1: Contact Details */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2">
                  1. Contact Information
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">Full Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.g., Marcus Vance"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-all"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">Email Address</label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="e.g., marcus@domain.com"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-all"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="text-xs text-zinc-500 mb-1.5 block">Mobile Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value.replace(/[^\d+-\s]/g, ''))}
                      placeholder="e.g., +1 (555) 019-2834"
                      className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Step 2: Delivery Details vs Pickup Notice */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2">
                  {orderType === 'delivery' ? '2. Delivery Address' : '2. Pickup Point'}
                </h4>

                {orderType === 'delivery' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-12">
                      <label className="text-xs text-zinc-500 mb-1.5 block">Street Address</label>
                      <input
                        type="text"
                        required={orderType === 'delivery'}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="E.g., 524 Gourmet Parkway, Apt 3C"
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-all"
                      />
                    </div>
                    <div className="sm:col-span-8">
                      <label className="text-xs text-zinc-500 mb-1.5 block">City</label>
                      <input
                        type="text"
                        required={orderType === 'delivery'}
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="E.g., New York"
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-all"
                      />
                    </div>
                    <div className="sm:col-span-4">
                      <label className="text-xs text-zinc-500 mb-1.5 block">Zip Code</label>
                      <input
                        type="text"
                        required={orderType === 'delivery'}
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        placeholder="E.g., 10001"
                        className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-all"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="bg-zinc-900/60 border border-zinc-800/40 p-5 rounded-2xl flex items-start gap-4">
                    <div className="p-3 bg-orange-500/10 border border-orange-500/25 text-orange-400 rounded-xl">
                      <Compass className="w-5 h-5 animate-spin" style={{ animationDuration: '6s' }} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-zinc-200"> Burgh Flagship Kitchen</p>
                      <p className="text-zinc-400 text-xs mt-1">145 Artisan Way, Chelsea District, New York</p>
                      <p className="text-yellow-400 font-semibold text-xs mt-2 font-mono uppercase tracking-wide">
                        ★ Ready for Pickup in 15-20 Minutes
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Step 3: Payment Method */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono border-b border-zinc-900 pb-2">
                  3. Payment Method
                </h4>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'card'
                        ? 'bg-orange-500/10 border-orange-500/40 text-orange-400'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700/80 hover:bg-zinc-900'
                    }`}
                  >
                    <CreditCard className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider">Credit / Debit Card</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('cash')}
                    className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === 'cash'
                        ? 'bg-orange-500/10 border-orange-500/40 text-orange-400'
                        : 'bg-zinc-900/40 border-zinc-800 text-zinc-400 hover:border-zinc-700/80 hover:bg-zinc-900'
                    }`}
                  >
                    <Landmark className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-bold uppercase tracking-wider">
                      {orderType === 'delivery' ? 'Cash on Delivery' : 'Pay at Counter'}
                    </span>
                  </button>
                </div>

                {/* Secure Card input fields */}
                {paymentMethod === 'card' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="space-y-5 overflow-hidden border border-zinc-900 bg-zinc-950/40 p-5 rounded-2xl"
                  >
                    {/* Visual credit card layout mock */}
                    <div className="w-full max-w-[340px] aspect-[1.586/1] bg-gradient-to-br from-zinc-800 via-zinc-900 to-black rounded-2xl p-5 border border-zinc-700/50 relative shadow-xl overflow-hidden shrink-0 mx-auto">
                      <div className="absolute top-0 right-0 w-36 h-36 bg-red-500/5 rounded-full blur-2xl" />
                      
                      <div className="flex justify-between items-start mb-6">
                        <span className="font-serif italic font-extrabold text-sm tracking-widest text-zinc-400">burgh.</span>
                        <div className="w-9 h-6 bg-zinc-800/80 rounded-md border border-zinc-700/50" />
                      </div>

                      {/* Chip mock */}
                      <div className="w-8 h-6 bg-yellow-500/20 border border-yellow-500/40 rounded-sm mb-4" />

                      {/* Numbers */}
                      <div className="font-mono text-base font-bold tracking-widest text-zinc-200 mb-4 h-6">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </div>

                      <div className="flex justify-between items-end">
                        <div>
                          <span className="text-[8px] uppercase tracking-wider text-zinc-600 block">Card Holder</span>
                          <span className="text-[10px] font-bold uppercase text-zinc-300 tracking-wide truncate max-w-[150px] inline-block h-4">
                            {name || 'Marcus Vance'}
                          </span>
                        </div>
                        <div className="flex gap-4">
                          <div>
                            <span className="text-[8px] uppercase tracking-wider text-zinc-600 block">Expiry</span>
                            <span className="text-[10px] font-mono font-bold text-zinc-300 tracking-wide inline-block h-4">
                              {cardExpiry || 'MM/YY'}
                            </span>
                          </div>
                          <div>
                            <span className="text-[8px] uppercase tracking-wider text-zinc-600 block">CVV</span>
                            <span className="text-[10px] font-mono font-bold text-zinc-300 tracking-wide inline-block h-4">
                              {cardCVV || '•••'}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Inputs */}
                    <div className="grid grid-cols-1 sm:grid-cols-6 gap-4">
                      <div className="sm:col-span-6">
                        <label className="text-xs text-zinc-500 mb-1.5 block">Card Number</label>
                        <input
                          type="text"
                          required={paymentMethod === 'card'}
                          value={cardNumber}
                          onChange={(e) => handleCardNumberChange(e.target.value)}
                          placeholder="4000 1234 5678 9010"
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 font-mono transition-all"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="text-xs text-zinc-500 mb-1.5 block">Expiration Date</label>
                        <input
                          type="text"
                          required={paymentMethod === 'card'}
                          value={cardExpiry}
                          onChange={(e) => handleExpiryChange(e.target.value)}
                          placeholder="MM/YY"
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 font-mono transition-all"
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="text-xs text-zinc-500 mb-1.5 block">Security Code (CVV)</label>
                        <input
                          type="password"
                          required={paymentMethod === 'card'}
                          value={cardCVV}
                          onChange={(e) => handleCVVChange(e.target.value)}
                          placeholder="123"
                          className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 font-mono transition-all"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Error messages */}
              {formError && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-400"
                >
                  <AlertCircle className="w-5 h-5 shrink-0" />
                  <span className="text-xs font-semibold">{formError}</span>
                </motion.div>
              )}
            </form>

            {/* Billing Summary & Confirmation footer controls */}
            <div className="border-t border-zinc-900 p-6 bg-zinc-950 shrink-0 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="space-y-1">
                  <p className="text-[10px] uppercase font-mono tracking-wider text-zinc-500">You are paying</p>
                  <p className="text-2xl font-mono text-yellow-400 font-black">
                    ${total.toFixed(2)}
                  </p>
                </div>
                <button
                  id="checkout-confirm-order-btn"
                  onClick={handleSubmit}
                  className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-700 hover:to-yellow-600 text-white font-bold px-10 py-4 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.02] shadow-[0_4px_20px_rgba(239,68,68,0.25)] text-sm tracking-wide uppercase font-mono"
                >
                  <span>Authorize & Place Order</span>
                  <Check className="w-4 h-4 font-black" />
                </button>
              </div>
            </div>

          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
