import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Flame, Compass, CheckCircle2, Clock, MapPin, Sparkles, HelpCircle } from 'lucide-react';
import { Order } from '../types';

interface OrderTrackerProps {
  order: Order | null;
  onNewOrder: () => void;
}

type StepStatus = 'received' | 'preparing' | 'cooking' | 'delivering' | 'completed';

export default function OrderTracker({ order, onNewOrder }: OrderTrackerProps) {
  const [currentStep, setCurrentStep] = useState<StepStatus>('received');
  const [minutesRemaining, setMinutesRemaining] = useState(30);

  // Status mapping
  const steps: { status: StepStatus; label: string; desc: string; icon: string }[] = [
    {
      status: 'received',
      label: 'Order Confirmed',
      desc: 'Our kitchen received your order and is verifying options.',
      icon: '📝'
    },
    {
      status: 'preparing',
      label: 'Kitchen Preparation',
      desc: 'Chef Vance is preparing the hand-shaped patties and fresh toppings.',
      icon: '🔪'
    },
    {
      status: 'cooking',
      label: 'Sizzling on Plancha',
      desc: 'Your premium patties are caramelizing on our screaming hot 400°F grill.',
      icon: '🔥'
    },
    {
      status: 'delivering',
      label: order?.type === 'delivery' ? 'Out for Delivery' : 'Ready at Counter',
      desc: order?.type === 'delivery'
        ? 'Our premium rider is en-route to your door.'
        : 'Your order is hot, boxed, and waiting for you at our Chelsea counter.',
      icon: order?.type === 'delivery' ? '🚴' : '🛍️'
    },
    {
      status: 'completed',
      label: 'Order Fulfilled',
      desc: 'Order complete! Prepare yourself for gourmet burger perfection.',
      icon: '🍔'
    }
  ];

  // Helper to determine the index of the step
  const getStepIndex = (status: StepStatus) => {
    return steps.findIndex((s) => s.status === status);
  };

  // Simulate real-time tracking updates
  useEffect(() => {
    if (!order) return;

    // Start with order initial estimates
    setMinutesRemaining(order.type === 'delivery' ? 35 : 18);
    setCurrentStep('received');

    // Interval to advance steps every 12 seconds
    const statusSequence: StepStatus[] = ['received', 'preparing', 'cooking', 'delivering', 'completed'];
    let sequenceIdx = 0;

    const statusInterval = setInterval(() => {
      sequenceIdx++;
      if (sequenceIdx < statusSequence.length) {
        const nextStatus = statusSequence[sequenceIdx];
        setCurrentStep(nextStatus);

        // Reduce remaining time correspondingly
        setMinutesRemaining((prev) => {
          const diff = Math.ceil(prev / (statusSequence.length - sequenceIdx + 1));
          return Math.max(nextStatus === 'completed' ? 0 : 2, prev - diff);
        });
      } else {
        clearInterval(statusInterval);
      }
    }, 15000); // 15 seconds per stage for prototype speed demonstration

    // Countdown clock ticks down actual minutes (simulated faster, 1 min off every 6 seconds)
    const timeInterval = setInterval(() => {
      setMinutesRemaining((prev) => {
        if (prev <= 1) return 1;
        return prev - 1;
      });
    }, 6000);

    return () => {
      clearInterval(statusInterval);
      clearInterval(timeInterval);
    };
  }, [order]);

  if (!order) return null;

  const currentIdx = getStepIndex(currentStep);

  return (
    <section className="min-h-screen py-24 bg-zinc-950 relative overflow-hidden flex items-center">
      {/* Background decoration */}
      <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-red-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-zinc-900/60 rounded-3xl border border-zinc-800 p-6 sm:p-10 shadow-2xl space-y-8"
        >
          {/* Header tracking title */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 border-b border-zinc-800 pb-6">
            <div>
              <span className="text-orange-500 font-mono text-[10px] font-bold uppercase tracking-widest bg-orange-500/10 px-2.5 py-1 rounded">
                Live Order Tracker
              </span>
              <h2 className="font-serif text-3xl font-bold text-white tracking-wide mt-2">
                Order #{order.id}
              </h2>
              <p className="text-xs text-zinc-500 font-sans mt-1">Placed on {new Date(order.createdAt).toLocaleTimeString()}</p>
            </div>

            {/* Countdown card */}
            <div className="bg-zinc-950 border border-zinc-800 p-4 rounded-2xl flex items-center gap-4 shrink-0">
              <div className="bg-orange-500/10 border border-orange-500/20 text-orange-500 p-3 rounded-xl">
                <Clock className="w-6 h-6 animate-pulse" />
              </div>
              <div>
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block">Est. Arrival</span>
                <span className="text-2xl font-mono text-white font-black tracking-tight">
                  {currentStep === 'completed' ? (
                    <span className="text-emerald-400">Delivered!</span>
                  ) : (
                    <span>~{minutesRemaining} <strong className="text-sm font-semibold text-zinc-400">mins</strong></span>
                  )}
                </span>
              </div>
            </div>
          </div>

          {/* Interactive Timeline Progress */}
          <div className="space-y-6">
            <h3 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">
              Cooking Progression
            </h3>

            <div className="relative pl-8 sm:pl-10 space-y-8 py-2">
              {/* Vertical bar line */}
              <div className="absolute left-3.5 sm:left-4.5 top-5 bottom-5 w-[2px] bg-zinc-800">
                {/* Glowing completed line */}
                <motion.div
                  className="bg-gradient-to-b from-red-600 via-orange-500 to-yellow-500 w-full"
                  initial={{ height: 0 }}
                  animate={{ height: `${(currentIdx / (steps.length - 1)) * 100}%` }}
                  transition={{ duration: 0.5 }}
                />
              </div>

              {steps.map((step, idx) => {
                const isPassed = idx < currentIdx;
                const isCurrent = idx === currentIdx;
                const isFuture = idx > currentIdx;

                return (
                  <div key={step.status} className="relative flex gap-4 items-start">
                    
                    {/* Circle Bullet icon */}
                    <div className="absolute -left-8 sm:-left-10 mt-0.5 z-10">
                      {isPassed ? (
                        <div className="w-8 h-8 rounded-full bg-orange-500 border-2 border-zinc-950 flex items-center justify-center text-zinc-950 text-xs font-bold shadow-md">
                          <CheckCircle2 className="w-4 h-4 text-zinc-950 stroke-[3]" />
                        </div>
                      ) : isCurrent ? (
                        <div className="w-8 h-8 rounded-full bg-orange-500/20 border-2 border-orange-500 flex items-center justify-center text-orange-500 text-sm shadow-[0_0_15px_rgba(249,115,22,0.4)] animate-bounce">
                          <span className="absolute inset-0 rounded-full bg-orange-500/30 animate-ping" />
                          <span className="relative z-10">{step.icon}</span>
                        </div>
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-zinc-900 border-2 border-zinc-800 flex items-center justify-center text-zinc-600 text-xs font-bold">
                          {idx + 1}
                        </div>
                      )}
                    </div>

                    {/* Step descriptions */}
                    <div className="flex-1">
                      <h4 className={`text-base font-bold tracking-wide transition-colors ${
                        isPassed ? 'text-zinc-400' : isCurrent ? 'text-orange-400' : 'text-zinc-600'
                      }`}>
                        {step.label}
                      </h4>
                      <p className={`text-xs sm:text-sm font-light leading-relaxed mt-1 transition-colors ${
                        isPassed ? 'text-zinc-500' : isCurrent ? 'text-zinc-300' : 'text-zinc-700'
                      }`}>
                        {step.desc}
                      </p>
                    </div>

                  </div>
                );
              })}
            </div>
          </div>

          {/* Details Summary Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-zinc-800">
            {/* Delivery address details */}
            <div className="space-y-3 bg-zinc-950 p-5 rounded-2xl border border-zinc-800/80">
              <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                {order.type === 'delivery' ? 'Shipment Location' : 'Counter Pickup Location'}
              </h4>
              <div className="text-xs text-zinc-300 space-y-1 font-sans">
                {order.type === 'delivery' ? (
                  <>
                    <p className="font-bold text-zinc-100">{order.customerInfo.name}</p>
                    <p>{order.customerInfo.address}</p>
                    <p>{order.customerInfo.city}, {order.customerInfo.zipCode}</p>
                    <p className="pt-1 text-zinc-500">Tel: {order.customerInfo.phone}</p>
                  </>
                ) : (
                  <>
                    <p className="font-bold text-zinc-100">burgh Flagship Kitchen</p>
                    <p>145 Artisan Way, Chelsea District</p>
                    <p>New York, NY 10001</p>
                    <p className="pt-1 text-zinc-500">Tel: +1 (212) 555-8321</p>
                  </>
                )}
              </div>
            </div>

            {/* Receipt Summary details */}
            <div className="space-y-3 bg-zinc-950 p-5 rounded-2xl border border-zinc-800/80 flex flex-col justify-between">
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-zinc-400 uppercase tracking-widest font-mono">
                  Your Ordered Items
                </h4>
                <div className="text-xs text-zinc-400 max-h-24 overflow-y-auto space-y-1.5 pr-2">
                  {order.items.map((item) => (
                    <div key={item.id} className="flex justify-between font-mono text-[11px]">
                      <span>{item.quantity}x {item.menuItem.name}</span>
                      <span className="text-zinc-300">${(item.menuItem.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="border-t border-zinc-900 pt-2.5 flex justify-between items-center text-xs">
                <span className="text-zinc-500 font-mono">Total Charged:</span>
                <span className="font-mono font-bold text-yellow-400 text-sm">${order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* New order trigger button */}
          <div className="pt-4 flex justify-end">
            <button
              id="tracker-new-order-btn"
              onClick={onNewOrder}
              className="bg-zinc-900 border border-zinc-800 hover:border-zinc-700 hover:bg-zinc-850 text-zinc-300 hover:text-white font-semibold text-xs py-3.5 px-6 rounded-xl transition-all cursor-pointer uppercase tracking-wider font-mono flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400/20" />
              Place Another Order
            </button>
          </div>

        </motion.div>
      </div>
    </section>
  );
}
