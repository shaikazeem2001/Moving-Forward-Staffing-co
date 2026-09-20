import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/companyData';

// Realistic 3D Push Pin Component
const PushPin = () => (
  <div className="absolute -top-5 left-1/2 -translate-x-1/2 z-30 pointer-events-none drop-shadow-md">
    <svg width="34" height="46" viewBox="0 0 34 46" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="pin-head-grad" cx="35%" cy="30%" r="65%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="50%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </radialGradient>
      </defs>
      {/* Pin Shadow on Paper */}
      <ellipse cx="17" cy="43" rx="7" ry="2.5" fill="#000000" opacity="0.3" />
      {/* Pin Metallic Shaft */}
      <path d="M17 28L17 40" stroke="#64748b" strokeWidth="2.5" strokeLinecap="round" />
      {/* Lower Collar */}
      <ellipse cx="17" cy="28" rx="5.5" ry="2" fill="#94a3b8" />
      {/* Main Pin Body */}
      <path d="M12 18C12 14 22 14 22 18L20 27H14L12 18Z" fill="url(#pin-head-grad)" stroke="#94a3b8" strokeWidth="0.5" />
      {/* Top Rim */}
      <ellipse cx="17" cy="14" rx="8.5" ry="3.5" fill="url(#pin-head-grad)" stroke="#cbd5e1" strokeWidth="0.5" />
      {/* Top Knob Handle */}
      <circle cx="17" cy="10" r="4.5" fill="#ffffff" stroke="#e2e8f0" strokeWidth="0.5" />
      {/* Specular Light Highlight */}
      <ellipse cx="15.5" cy="11.5" rx="1.8" ry="0.9" fill="#ffffff" opacity="0.9" />
    </svg>
  </div>
);

// Individual Pinned Paper Testimonial Card with Realistic Flutter Animation
const PinnedPaperCard = ({ testimonial, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Slight organic angles for natural pinboard aesthetic
  const initialRotations = [-2.2, 1.8, -1.5];
  const restRotation = initialRotations[index % 3];

  return (
    <div className="relative group py-4">
      
      {/* Underneath Stacked Paper Sheet 2 (Bottom layer depth matching Image 1) */}
      <div 
        className="absolute inset-0 m-auto w-full h-full bg-[#E5E0D5] dark:bg-slate-800/90 rounded-2xl shadow-sm transition-transform duration-300 pointer-events-none"
        style={{
          transform: `rotate(${restRotation * -1.8}deg) translateY(6px) scale(0.97)`
        }}
      />

      {/* Underneath Stacked Paper Sheet 1 (Middle layer depth matching Image 1) */}
      <div 
        className="absolute inset-0 m-auto w-full h-full bg-[#EFECE4] dark:bg-slate-700/80 rounded-2xl shadow-md transition-transform duration-300 pointer-events-none"
        style={{
          transform: `rotate(${restRotation * 1.3}deg) translateY(3px) scale(0.99)`
        }}
      />

      {/* Main Pinned Paper Card */}
      <motion.div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ rotate: restRotation }}
        animate={isHovered ? {
          rotate: [
            restRotation, 
            restRotation - 2.5, 
            restRotation + 2.8, 
            restRotation - 1.8, 
            restRotation + 2.2, 
            restRotation
          ],
          y: [0, 2, -1.5, 2, -1, 0],
          scale: 1.03
        } : {
          rotate: restRotation,
          y: 0,
          scale: 1
        }}
        transition={isHovered ? {
          rotate: { repeat: Infinity, duration: 2.2, ease: "easeInOut" },
          y: { repeat: Infinity, duration: 1.8, ease: "easeInOut" },
          scale: { duration: 0.25 }
        } : {
          duration: 0.4,
          ease: "easeOut"
        }}
        style={{ transformOrigin: 'top center' }} // Pinned at top pin pivot!
        className="relative p-7 sm:p-8 rounded-2xl bg-[#FAF7F2] dark:bg-[#0f1b14] border border-stone-200/90 dark:border-emerald-800/40 text-slate-800 dark:text-slate-100 shadow-2xl flex flex-col justify-between space-y-6 select-none cursor-pointer"
      >
        
        {/* Realistic 3D Push Pin at Top Center */}
        <PushPin />

        {/* Decorative Quote Marks (Exact Image 1 aesthetic) */}
        <div className="absolute top-7 left-4 text-emerald-900/15 dark:text-emerald-400/20 text-6xl font-serif font-black select-none pointer-events-none leading-none">
          “
        </div>
        <div className="absolute bottom-12 right-4 text-emerald-900/15 dark:text-emerald-400/20 text-6xl font-serif font-black select-none pointer-events-none leading-none">
          ”
        </div>

        {/* Top Green Star Rating Pill Badge (Matching Image 1) */}
        <div className="flex justify-center z-10 pt-3">
          <div className="px-5 py-1.5 rounded-full bg-[#123324] dark:bg-emerald-950 border border-emerald-700/50 shadow-md flex items-center gap-1.5">
            {[...Array(testimonial.rating)].map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
            ))}
          </div>
        </div>

        {/* Quote Content */}
        <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 font-medium leading-relaxed text-center relative z-10 italic">
          "{testimonial.text}"
        </p>

        {/* Author Footer */}
        <div className="text-center space-y-0.5 pt-4 border-t border-stone-200/90 dark:border-slate-800/80 relative z-10">
          <h4 className="font-black text-sm sm:text-base text-[#123324] dark:text-emerald-300 tracking-tight">
            {testimonial.name}
          </h4>
          <p className="text-[11px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            {testimonial.role}
          </p>
        </div>

      </motion.div>

    </div>
  );
};

export default function PinnedTestimonials() {
  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 py-6">
      
      {/* Header */}
      <div className="text-center space-y-2">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-bold uppercase tracking-wider">
          Partner Feedback
        </span>
        <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
          What Our Partners Say
        </h2>
        <p className="text-xs font-semibold text-slate-600 dark:text-slate-400 max-w-md mx-auto">
          Hover over any pinned review note to watch it swing like real paper.
        </p>
      </div>

      {/* 3 Pinned Paper Testimonials Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 sm:gap-10 pt-4">
        {TESTIMONIALS.map((t, idx) => (
          <PinnedPaperCard key={idx} testimonial={t} index={idx} />
        ))}
      </div>

    </section>
  );
}
