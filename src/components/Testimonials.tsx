import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquarePlus, User, Quote, Send, Sparkles } from 'lucide-react';
import { Review } from '../types';

interface TestimonialsProps {
  reviews: Review[];
  onAddReview: (review: { name: string; rating: number; comment: string }) => void;
}

export default function Testimonials({ reviews, onAddReview }: TestimonialsProps) {
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoveredRating, setHoveredRating] = useState<number | null>(null);
  const [comment, setComment] = useState('');
  const [successMsg, setSuccessMsg] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onAddReview({
      name,
      rating,
      comment
    });

    // Reset Form
    setName('');
    setRating(5);
    setComment('');
    setIsFormOpen(false);
    setSuccessMsg(true);

    // Timeout success message
    setTimeout(() => {
      setSuccessMsg(false);
    }, 4000);
  };

  return (
    <section id="reviews" className="py-24 bg-zinc-950 relative overflow-hidden border-t border-zinc-900">
      {/* Background flare glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="max-w-xl text-left">
            <span className="text-orange-500 font-mono text-xs font-bold uppercase tracking-widest block mb-3">
              The Gastronomy Word
            </span>
            <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
              Loved by Foodies & Critics
            </h2>
            <div className="h-1 w-16 bg-orange-500 rounded-full mb-5" />
            <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
              Don't just take our word for it. Here is what burger enthusiasts and local culinary connoisseurs are saying about our craft kitchen.
            </p>
          </div>

          {/* Leave a review button */}
          <button
            id="reviews-toggle-form-btn"
            onClick={() => setIsFormOpen(!isFormOpen)}
            className="bg-zinc-900 hover:bg-zinc-850 text-orange-400 hover:text-orange-300 font-semibold text-xs py-3.5 px-6 rounded-xl border border-zinc-800 hover:border-zinc-700 transition-all flex items-center gap-2 cursor-pointer uppercase tracking-wider font-mono self-start md:self-end"
          >
            <MessageSquarePlus className="w-4 h-4" />
            {isFormOpen ? 'Close Review Form' : 'Write a Review'}
          </button>
        </div>

        {/* Dynamic Success Toast */}
        <AnimatePresence>
          {successMsg && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mb-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-semibold text-xs flex items-center gap-2 max-w-lg mx-auto"
            >
              <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
              Thank you! Your feedback has been published and injected into the dynamic list below.
            </motion.div>
          )}
        </AnimatePresence>

        {/* Review Submission Accordion form */}
        <AnimatePresence>
          {isFormOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-12 bg-zinc-900/40 border border-zinc-850 p-6 sm:p-8 rounded-3xl max-w-2xl mx-auto shadow-2xl"
            >
              <form onSubmit={handleSubmit} className="space-y-5">
                <h3 className="text-base font-bold font-serif text-white tracking-wide flex items-center gap-2">
                  Share Your Culinary Experience
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="E.g., Charlotte Dupont"
                      className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 transition-all"
                    />
                  </div>

                  {/* Rating Selector */}
                  <div>
                    <label className="text-xs text-zinc-500 mb-1.5 block">Your Rating</label>
                    <div className="flex items-center gap-1 bg-zinc-950 px-4 py-3 border border-zinc-800 rounded-xl h-[46px]">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRating(star)}
                          onMouseEnter={() => setHoveredRating(star)}
                          onMouseLeave={() => setHoveredRating(null)}
                          className="text-zinc-600 hover:scale-110 transition-transform cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= (hoveredRating ?? rating)
                                ? 'fill-yellow-500 text-yellow-500'
                                : 'text-zinc-700'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Comment Textarea */}
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Your Review</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us about the crunch, meat tenderness, fries quality, or overall service..."
                    className="w-full bg-zinc-950 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl p-4 text-sm text-zinc-100 placeholder-zinc-700 h-24 resize-none transition-all font-sans"
                  />
                </div>

                {/* Submit button */}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-700 hover:to-yellow-600 text-white font-bold py-3 px-6 rounded-xl text-xs uppercase tracking-wider font-mono flex items-center gap-2 cursor-pointer transition-all hover:scale-[1.02] shadow-[0_4px_12px_rgba(239,68,68,0.25)]"
                  >
                    <span>Submit Review</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Testimonial Cards Layout Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {reviews.map((rev) => (
              <motion.div
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                key={rev.id}
                className="relative bg-zinc-900/40 p-6 sm:p-8 rounded-2xl border border-zinc-800/80 flex flex-col justify-between group hover:border-zinc-700/80 transition-all hover:shadow-[0_10px_30px_rgba(0,0,0,0.3)] hover:-translate-y-0.5"
              >
                {/* Quote Icon Background ornament */}
                <Quote className="absolute right-6 top-6 w-10 h-10 text-zinc-800/20 group-hover:text-zinc-800/30 transition-colors pointer-events-none stroke-[2]" />

                <div>
                  {/* Stars Display */}
                  <div className="flex items-center gap-1 mb-5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < rev.rating ? 'fill-yellow-500 text-yellow-500' : 'text-zinc-800'
                        }`}
                      />
                    ))}
                  </div>

                  {/* Feedback text */}
                  <p className="text-zinc-300 text-xs sm:text-sm font-light leading-relaxed mb-6 italic">
                    "{rev.comment}"
                  </p>
                </div>

                {/* Critic Bio Details */}
                <div className="flex items-center gap-3.5 border-t border-zinc-900/60 pt-4">
                  <div className="bg-zinc-950 p-2.5 border border-zinc-800 rounded-xl text-orange-500">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white tracking-wide">
                      {rev.name}
                    </h4>
                    <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                      {new Date(rev.date).toLocaleDateString('en-US', {
                        month: 'short',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
