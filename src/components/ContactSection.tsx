import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send, Sparkles, AlertCircle } from 'lucide-react';
import { ContactMessage } from '../types';

interface ContactSectionProps {
  onSubmitMessage: (msg: ContactMessage) => void;
}

export default function ContactSection({ onSubmitMessage }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('Feedback');
  const [message, setMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;

    onSubmitMessage({
      name,
      email,
      subject,
      message
    });

    // Reset Form
    setName('');
    setEmail('');
    setSubject('Feedback');
    setMessage('');
    
    // Toast success
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
    }, 4500);
  };

  const businessHours = [
    { days: 'Monday – Thursday', hours: '12:00 PM – 10:00 PM' },
    { days: 'Friday – Saturday', hours: '12:00 PM – 11:30 PM', note: 'Late night sessions!' },
    { days: 'Sunday', hours: '01:00 PM – 09:00 PM' }
  ];

  return (
    <section id="contact" className="py-24 bg-zinc-900 border-t border-zinc-950 relative overflow-hidden">
      {/* Background flare ambient grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f1f23_1px,transparent_1px),linear-gradient(to_bottom,#1f1f23_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-orange-500 font-mono text-xs font-bold uppercase tracking-widest block mb-3">
            Find Our Flagship
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white tracking-tight mb-4">
            Connect & Visit Us
          </h2>
          <div className="h-1 w-16 bg-orange-500 mx-auto rounded-full mb-6" />
          <p className="text-zinc-400 text-sm sm:text-base font-light leading-relaxed">
            Have an event request, press inquiry, or simply want to chat about burgers? Slide into our inbox or drop by our Chelsea flagship diner.
          </p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Details & Map */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between h-full">
            
            {/* Direct Channels */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono">
                Diner Details
              </h3>
              
              <div className="space-y-4">
                {/* Channel: Address */}
                <div className="flex items-start gap-4">
                  <div className="bg-zinc-950 p-3 border border-zinc-800 rounded-xl text-orange-500 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-300">Flagship Location</h4>
                    <p className="text-zinc-400 text-xs mt-1 font-light leading-relaxed">
                      145 Artisan Way, Chelsea District<br />New York, NY 10001
                    </p>
                  </div>
                </div>

                {/* Channel: Phone */}
                <div className="flex items-start gap-4">
                  <div className="bg-zinc-950 p-3 border border-zinc-800 rounded-xl text-orange-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-300">Phone Hotline</h4>
                    <p className="text-zinc-400 text-xs mt-1 font-mono text-orange-500/90 font-medium">
                      +1 (212) 555-8321
                    </p>
                  </div>
                </div>

                {/* Channel: Email */}
                <div className="flex items-start gap-4">
                  <div className="bg-zinc-950 p-3 border border-zinc-800 rounded-xl text-orange-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-zinc-300">Electronic Mail</h4>
                    <p className="text-zinc-400 text-xs mt-1 font-mono hover:text-white transition-colors">
                      reservations@burghburgers.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operating Hours */}
            <div className="space-y-4 border-t border-zinc-800/80 pt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono flex items-center gap-2">
                <Clock className="w-4 h-4 text-orange-500" />
                Diner Operational Hours
              </h3>
              <div className="space-y-2.5 bg-zinc-950/60 p-4 rounded-2xl border border-zinc-850 shadow-inner">
                {businessHours.map((bh) => (
                  <div key={bh.days} className="flex justify-between items-center text-xs font-sans">
                    <span className="text-zinc-400 font-medium">{bh.days}</span>
                    <div className="text-right">
                      <span className="font-mono font-bold text-zinc-200">{bh.hours}</span>
                      {bh.note && (
                        <span className="block text-[9px] font-mono font-bold uppercase tracking-wide text-yellow-400">
                          {bh.note}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Custom Stylised Inline SVG Map representing the local transit grid */}
            <div className="border-t border-zinc-800/80 pt-6">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider font-mono mb-4">
                Transit Locator
              </h3>
              <div className="w-full h-44 rounded-2xl border border-zinc-850 bg-zinc-950/80 relative overflow-hidden flex items-center justify-center p-2 shadow-inner">
                {/* SVG vector stylized map */}
                <svg viewBox="0 0 400 200" className="w-full h-full opacity-65 relative z-0">
                  {/* Grid Lines */}
                  <line x1="50" y1="0" x2="50" y2="200" stroke="#1f1f23" strokeWidth="1" />
                  <line x1="150" y1="0" x2="150" y2="200" stroke="#1f1f23" strokeWidth="1.5" />
                  <line x1="250" y1="0" x2="250" y2="200" stroke="#1f1f23" strokeWidth="1" />
                  <line x1="350" y1="0" x2="350" y2="200" stroke="#1f1f23" strokeWidth="1" />
                  <line x1="0" y1="50" x2="400" y2="50" stroke="#1f1f23" strokeWidth="1" />
                  <line x1="0" y1="120" x2="400" y2="120" stroke="#1f1f23" strokeWidth="2" strokeDasharray="3 3" />
                  <line x1="0" y1="170" x2="400" y2="170" stroke="#1f1f23" strokeWidth="1" />

                  {/* Rivers / Parks */}
                  <rect x="0" y="0" width="40" height="200" fill="#18181b" opacity="0.3" />
                  
                  {/* Road Paths / Highways */}
                  <path d="M 0 60 Q 150 110 400 80" fill="none" stroke="#27272a" strokeWidth="4" />
                  <path d="M 120 0 L 220 200" fill="none" stroke="#27272a" strokeWidth="5" />
                  <path d="M 0 130 C 120 120 200 180 400 150" fill="none" stroke="#27272a" strokeWidth="3" />

                  {/* Chelsea Landmark Marker labels */}
                  <text x="70" y="40" fill="#52525b" fontSize="9" fontFamily="monospace">Chelsea Park</text>
                  <text x="280" y="145" fill="#52525b" fontSize="9" fontFamily="monospace">Broadway Ave</text>

                  {/* Transit Icons */}
                  <circle cx="150" cy="80" r="14" fill="#f97316" fillOpacity="0.05" stroke="#f97316" strokeWidth="0.5" />
                  <circle cx="150" cy="80" r="4" fill="#f97316" />
                </svg>

                {/* Floating location marker layout overlay */}
                <div className="absolute top-1/2 left-1/2 -translate-x-[55%] -translate-y-[65%] z-10 flex flex-col items-center bg-zinc-950 border border-orange-500/40 px-3 py-1.5 rounded-lg shadow-xl">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                    <span className="font-serif font-extrabold text-[11px] text-white">burgh.</span>
                  </div>
                  <span className="text-[7px] text-zinc-500 uppercase font-mono mt-0.5 tracking-wider">Chelsea Flagship</span>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Contact/Reservation Form */}
          <div className="lg:col-span-7 bg-zinc-950 border border-zinc-850 p-6 sm:p-8 rounded-3xl shadow-2xl">
            <h3 className="text-lg font-bold font-serif text-white tracking-wide mb-2">
              Send Us a Message
            </h3>
            <p className="text-zinc-500 text-xs font-sans mb-6">Average kitchen response time: under 2 hours</p>

            <AnimatePresence>
              {isSuccess && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="mb-6 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400 font-semibold text-xs flex items-center gap-2"
                >
                  <Sparkles className="w-4 h-4 text-emerald-400 animate-pulse" />
                  Success! Your reservation request or inquiry has been received. Chef Vance will reach out shortly.
                </motion.div>
              )}
            </AnimatePresence>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Full Name */}
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Full Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="E.g., Samantha Reed"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 transition-all"
                  />
                </div>

                {/* Email Address */}
                <div>
                  <label className="text-xs text-zinc-500 mb-1.5 block">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g., samantha@example.com"
                    className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 transition-all"
                  />
                </div>
              </div>

              {/* Inquiry Reason */}
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block">Subject of Inquiry</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl px-4 py-3 text-sm text-zinc-100 placeholder-zinc-700 transition-all cursor-pointer font-medium"
                >
                  <option value="Feedback">Diner Feedback / Review</option>
                  <option value="Event">Private Catering / Event Booking</option>
                  <option value="Allergy">Dietary & Allergen Inquiries</option>
                  <option value="Press">Press & Brand Collaborations</option>
                  <option value="Other">General Question</option>
                </select>
              </div>

              {/* Message Details */}
              <div>
                <label className="text-xs text-zinc-500 mb-1.5 block">Inquiry Message</label>
                <textarea
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what is on your mind. If requesting custom event catering, please specify guest count and dates..."
                  className="w-full bg-zinc-900 border border-zinc-800 focus:border-orange-500 focus:outline-none rounded-xl p-4 text-sm text-zinc-100 placeholder-zinc-700 h-32 resize-none transition-all font-sans"
                />
              </div>

              {/* Submit trigger */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-red-600 via-orange-500 to-yellow-500 hover:from-red-700 hover:to-yellow-600 text-white font-bold py-4 rounded-xl text-xs uppercase tracking-wider font-mono flex items-center justify-center gap-2 cursor-pointer transition-all hover:scale-[1.01] shadow-[0_4px_15px_rgba(239,68,68,0.2)]"
              >
                <span>Transmit Message</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
