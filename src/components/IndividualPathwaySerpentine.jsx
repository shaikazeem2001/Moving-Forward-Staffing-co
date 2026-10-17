import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Target, 
  Briefcase, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight,
  Compass,
  Award
} from 'lucide-react';

export default function IndividualPathwaySerpentine({ pathwaySteps, openConsultationModal }) {
  const [hoveredStep, setHoveredStep] = useState(null);

  // Icon mapping for the 4 pathway milestones
  const milestoneIcons = [
    Compass,    // 01 Develop You (Foundation)
    Target,     // 02 Build Your Value (Capability)
    Briefcase,  // 03 Pursue Better Opportunities (Execution)
    TrendingUp  // 04 Grow Your Income (Results)
  ];

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-12 bg-black text-white border-t border-b border-white/10 overflow-hidden">
      {/* Subtle monochrome ambient mesh */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-white/[0.03] rounded-full blur-[140px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:28px_28px] opacity-25" />
      </div>

      <div className="max-w-6xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/15 text-zinc-300 text-xs font-mono font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            <span>Structured Career Progression</span>
          </div>

          <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight">
            The 4-Step Individual Pathway
          </h2>

          <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed max-w-2xl mx-auto">
            A proven, four-phase development roadmap engineered to elevate your professional standards, market value, and earning ceiling.
          </p>
        </div>

        {/* ── IMAGE 1 SERPENTINE / WINDING CONNECTED NODES GRAPH ── */}
        <div className="relative py-8">
          
          {/* Central Serpentine Spine SVG (Desktop & Tablet) */}
          <div className="hidden md:block absolute left-1/2 top-8 bottom-8 -translate-x-1/2 w-48 pointer-events-none">
            <svg 
              viewBox="0 0 180 720" 
              className="w-full h-full overflow-visible"
              preserveAspectRatio="none"
            >
              <defs>
                <linearGradient id="serpentineMonochrome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
                  <stop offset="35%" stopColor="#a1a1aa" stopOpacity="0.6" />
                  <stop offset="70%" stopColor="#ffffff" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#71717a" stopOpacity="0.5" />
                </linearGradient>
              </defs>

              {/* Serpentine Connecting Smooth S-Curve Body */}
              <path 
                d="M 90 60 C 160 140, 160 190, 90 260 C 20 330, 20 400, 90 470 C 160 540, 160 610, 90 680" 
                fill="none" 
                stroke="url(#serpentineMonochrome)" 
                strokeWidth="14" 
                strokeLinecap="round"
                className="opacity-75"
              />

              {/* Inner glowing core line */}
              <path 
                d="M 90 60 C 160 140, 160 190, 90 260 C 20 330, 20 400, 90 470 C 160 540, 160 610, 90 680" 
                fill="none" 
                stroke="#ffffff" 
                strokeWidth="2.5" 
                strokeDasharray="6 6"
                className="opacity-90"
              />
            </svg>
          </div>

          {/* Alternating 4 Milestones */}
          <div className="space-y-12 sm:space-y-16 relative z-10">
            {pathwaySteps.map((step, idx) => {
              const isEven = idx % 2 === 0; // 0, 2: card on left; 1, 3: card on right
              const IconComp = milestoneIcons[idx] || Sparkles;
              const isHovered = hoveredStep === idx;

              return (
                <div 
                  key={step.step}
                  onMouseEnter={() => setHoveredStep(idx)}
                  onMouseLeave={() => setHoveredStep(null)}
                  className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
                >
                  
                  {/* Left Column (Card for Even steps, empty for Odd steps on desktop) */}
                  <div className={`md:col-span-5 ${isEven ? 'order-2 md:order-1' : 'order-2 md:order-3 md:col-start-8'}`}>
                    <motion.div
                      whileHover={{ y: -4, scale: 1.01 }}
                      transition={{ duration: 0.25 }}
                      className={`p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border transition-all duration-300 text-left relative overflow-hidden backdrop-blur-md ${
                        isHovered
                          ? 'bg-zinc-900 border-white shadow-2xl shadow-white/10'
                          : 'bg-[#0c0c0e] border-white/10 hover:border-white/30'
                      }`}
                    >
                      {/* Top milestone metadata */}
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-[10px] font-mono tracking-widest uppercase font-bold text-zinc-400 bg-white/5 border border-white/10 px-2.5 py-1 rounded-full">
                          {step.subtitle}
                        </span>
                        <span className="text-xs font-mono font-bold text-white/50">
                          PHASE // {step.step}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold text-white mb-2 leading-snug">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed mb-6 font-sans">
                        {step.description}
                      </p>

                      {/* Footer Badge */}
                      <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs text-zinc-300">
                        <span className="flex items-center gap-2">
                          <CheckCircle2 className={`w-4 h-4 transition-colors ${isHovered ? 'text-white' : 'text-zinc-500'}`} />
                          <span>Verified Milestone Framework</span>
                        </span>
                        <span className="font-mono text-[10px] text-zinc-500 uppercase">
                          LEVEL {step.step}
                        </span>
                      </div>
                    </motion.div>
                  </div>

                  {/* Center Column: Node Circle on Serpentine Spine */}
                  <div className="md:col-span-2 order-1 md:order-2 flex justify-center items-center relative">
                    
                    {/* Dotted Leader Line to the active card (Image 1 style) */}
                    <div className="hidden md:block absolute w-full h-[2px] pointer-events-none">
                      <div className={`w-full border-t-2 border-dashed transition-colors duration-300 ${
                        isHovered ? 'border-white' : 'border-zinc-700'
                      }`} />
                    </div>

                    {/* Central Circular Node */}
                    <motion.div
                      animate={isHovered ? { scale: 1.15 } : { scale: 1 }}
                      transition={{ type: "spring", stiffness: 350, damping: 25 }}
                      className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex flex-col items-center justify-center border-2 transition-all duration-300 relative z-20 cursor-pointer shadow-xl ${
                        isHovered
                          ? 'bg-white text-black border-white shadow-[0_0_30px_rgba(255,255,255,0.4)]'
                          : 'bg-black text-white border-white/30 hover:border-white'
                      }`}
                    >
                      <IconComp className={`w-6 h-6 sm:w-7 sm:h-7 stroke-[2] ${isHovered ? 'text-black' : 'text-white'}`} />
                      <span className={`text-[9px] font-mono font-bold tracking-wider mt-0.5 ${isHovered ? 'text-zinc-800' : 'text-zinc-400'}`}>
                        {step.step}
                      </span>
                    </motion.div>

                  </div>

                  {/* Spacer Column for Opposite Side on Desktop */}
                  <div className={`hidden md:block md:col-span-5 ${isEven ? 'order-3' : 'order-1 md:col-start-1'}`} />

                </div>
              );
            })}
          </div>

        </div>

        <div className="pt-8 text-center px-4 sm:px-0">
          <button
            onClick={openConsultationModal}
            className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs font-mono uppercase tracking-widest inline-flex items-center gap-2 shadow-xl hover:shadow-white/20 transition-all cursor-pointer"
          >
            <span>START YOUR INDIVIDUAL PATHWAY</span>
            <ArrowRight className="w-4 h-4 ml-1" />
          </button>
        </div>

      </div>
    </section>
  );
}
