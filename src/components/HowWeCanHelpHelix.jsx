import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HeartPulse, 
  HardHat, 
  Scale, 
  Award, 
  ShieldCheck, 
  Clock, 
  Check, 
  ArrowRight, 
  Sparkles,
  ChevronRight
} from 'lucide-react';

export default function HowWeCanHelpHelix({ practiceData, selectedIndex, onSelectIndex, setActiveTab }) {
  const [hoveredNode, setHoveredNode] = useState(null);

  // 6 Flanking Service Nodes (matching Image 1 layout in Black & White theme)
  const nodes = [
    // LEFT SIDE (3 items)
    {
      id: "left-1",
      practiceIndex: 0, // Healthcare
      side: "left",
      tier: 1,
      code: "MFSC-MED-01",
      title: "Clinical & Healthcare",
      subtitle: "RNs, LPNs, Telemetry & CNAs",
      icon: HeartPulse,
    },
    {
      id: "left-2",
      practiceIndex: 2, // Fractional HR
      side: "left",
      tier: 2,
      code: "MFSC-FHR-03",
      title: "Fractional HR & Governance",
      subtitle: "FLSA Audits, Handbooks & I-9",
      icon: Scale,
    },
    {
      id: "left-3",
      practiceIndex: 0, // Statutory W-2 Shield
      side: "left",
      tier: 3,
      code: "MFSC-W2-05",
      title: "Statutory Employer Shield",
      subtitle: "W-2 Payroll, 100% Insured",
      icon: ShieldCheck,
    },

    // RIGHT SIDE (3 items)
    {
      id: "right-1",
      practiceIndex: 1, // Construction & Trades
      side: "right",
      tier: 1,
      code: "MFSC-IND-02",
      title: "Commercial Construction",
      subtitle: "Electricians, Carpenters & HVAC",
      icon: HardHat,
    },
    {
      id: "right-2",
      practiceIndex: 3, // Executive Search
      side: "right",
      tier: 2,
      code: "MFSC-EXEC-04",
      title: "Executive Search & Advisory",
      subtitle: "Plant Managers & C-Suite",
      icon: Award,
    },
    {
      id: "right-3",
      practiceIndex: 1, // 24/7 Dispatch
      side: "right",
      tier: 3,
      code: "MFSC-DSP-06",
      title: "24/7 Rapid Dispatch",
      subtitle: "< 4-Hour Emergency Window",
      icon: Clock,
    },
  ];

  const currentPractice = practiceData[selectedIndex] || practiceData[0];

  return (
    <section className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-14 bg-black text-slate-100 border-t border-b border-white/10 overflow-hidden">
      {/* Ambient background glow in pure monochrome */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[850px] bg-white/[0.04] rounded-full blur-[150px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:28px_28px] opacity-25" />
      </div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-white/10 pb-8 gap-6">
          <div className="space-y-3 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-white text-xs font-mono font-semibold uppercase tracking-wider shadow-inner">
              <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
              <span>Practice Areas &amp; Deployment Matrix</span>
            </div>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight">
              How We Can Help.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-lg text-left sm:text-right font-normal leading-relaxed">
            Gulf Coast specialized workforce infrastructure. Select any operational division along the central execution axis to inspect live specifications and SLA metrics.
          </p>
        </div>

        {/* ── IMAGE 1 CENTRAL HELIX & FLANKING NODES SHOWCASE (BLACK & WHITE THEME) ── */}
        <div className="relative py-6 sm:py-10">
          
          {/* Main Grid: Left Nodes, Center Pencil Helix, Right Nodes */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center min-h-[580px]">
            
            {/* ── LEFT COLUMN: 3 Service Nodes (Image 1 Left Side) ── */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-5 sm:space-y-8 z-20">
              {nodes.filter(n => n.side === "left").map((node) => {
                const isSelected = selectedIndex === node.practiceIndex;
                const IconComponent = node.icon;

                return (
                  <div key={node.id} className="relative group text-left">
                    <button
                      onClick={() => onSelectIndex(node.practiceIndex)}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`w-full p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 text-left cursor-pointer relative overflow-hidden backdrop-blur-md ${
                        isSelected
                          ? 'bg-zinc-900 border-white shadow-2xl shadow-white/10'
                          : 'bg-[#0e0e11] border-white/10 hover:border-white/30 hover:bg-zinc-900/80'
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isSelected && (
                        <div className="absolute top-0 bottom-0 left-0 w-1.5 bg-white rounded-r-full shadow-[0_0_8px_#ffffff]" />
                      )}

                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isSelected
                            ? 'bg-white text-black border-white shadow-md shadow-white/20 scale-105'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 group-hover:text-white group-hover:border-zinc-700'
                        }`}>
                          <IconComponent className="w-6 h-6 stroke-[2]" />
                        </div>

                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                              {node.code}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-white tracking-tight truncate font-cinzel">
                            {node.title}
                          </h4>
                          <p className="text-xs text-zinc-400 truncate">
                            {node.subtitle}
                          </p>
                        </div>

                        <ChevronRight className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                          isSelected ? 'text-white translate-x-1' : 'text-zinc-600 group-hover:text-zinc-400'
                        }`} />
                      </div>
                    </button>

                    {/* Desktop Connector Line extending to central pencil (Image 1 Style) */}
                    <div className="hidden lg:block absolute -right-6 top-1/2 -translate-y-1/2 w-6 h-[2px] pointer-events-none">
                      <div className={`w-full h-full transition-all duration-300 ${
                        isSelected ? 'bg-white shadow-[0_0_8px_#ffffff]' : 'bg-zinc-800'
                      }`} />
                      {isSelected && (
                        <motion.div
                          animate={{ x: [0, 24] }}
                          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                          className="w-2 h-2 rounded-full bg-white absolute -top-[3px] shadow-[0_0_8px_#ffffff]"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* ── CENTER COLUMN: 3D PRECISION STYLUS & HELICAL RIBBON (SILVER/PLATINUM MONOCHROME) ── */}
            <div className="lg:col-span-4 relative flex flex-col items-center justify-center py-2 sm:py-4 select-none">
              
              {/* Back ambient radial glow */}
              <div className="absolute w-48 sm:w-64 h-[300px] sm:h-[480px] bg-white/[0.05] rounded-full blur-[75px] pointer-events-none" />

              {/* Animated Floating Container */}
              <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="relative w-[210px] sm:w-[280px] lg:w-[320px] h-[340px] sm:h-[440px] lg:h-[520px] flex items-center justify-center"
              >
                {/* ── SVG 3D PENCIL / STYLUS & HELICAL RIBBON MODEL (BLACK & WHITE THEME) ── */}
                <svg 
                  viewBox="0 0 320 540" 
                  className="w-full h-full overflow-visible drop-shadow-[0_25px_45px_rgba(0,0,0,0.95)]"
                >
                  <defs>
                    {/* Pencil Shaft Facet Gradients */}
                    <linearGradient id="pencilFacetLeft" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#121216" />
                      <stop offset="100%" stopColor="#202028" />
                    </linearGradient>
                    <linearGradient id="pencilFacetCenter" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#2c2c36" />
                      <stop offset="50%" stopColor="#444452" />
                      <stop offset="100%" stopColor="#262630" />
                    </linearGradient>
                    <linearGradient id="pencilFacetRight" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#121216" />
                      <stop offset="100%" stopColor="#08080a" />
                    </linearGradient>

                    {/* Top Eraser & Ferrule Collar (Chrome Titanium) */}
                    <linearGradient id="ferruleMetal" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#27272a" />
                      <stop offset="35%" stopColor="#71717a" />
                      <stop offset="70%" stopColor="#e4e4e7" />
                      <stop offset="100%" stopColor="#3f3f46" />
                    </linearGradient>
                    <linearGradient id="eraserGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#18181b" />
                      <stop offset="50%" stopColor="#3f3f46" />
                      <stop offset="100%" stopColor="#18181b" />
                    </linearGradient>

                    {/* Sharpened Wood Cone Gradient (Monochrome Ash Wood) */}
                    <linearGradient id="woodConeGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3f3f46" />
                      <stop offset="40%" stopColor="#a1a1aa" />
                      <stop offset="70%" stopColor="#71717a" />
                      <stop offset="100%" stopColor="#27272a" />
                    </linearGradient>

                    {/* Graphite Lead Tip */}
                    <linearGradient id="leadTipGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#09090b" />
                      <stop offset="50%" stopColor="#3f3f46" />
                      <stop offset="100%" stopColor="#09090b" />
                    </linearGradient>

                    {/* 3D Helical Ribbon (Liquid Mirror Silver / Platinum Chrome) */}
                    <linearGradient id="ribbonFrontGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#3f3f46" />
                      <stop offset="20%" stopColor="#a1a1aa" />
                      <stop offset="55%" stopColor="#ffffff" />
                      <stop offset="85%" stopColor="#d4d4d8" />
                      <stop offset="100%" stopColor="#27272a" />
                    </linearGradient>

                    {/* 3D Helical Ribbon Active Shimmer (Ultra-Bright Platinum) */}
                    <linearGradient id="ribbonActiveGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#71717a" />
                      <stop offset="30%" stopColor="#ffffff" />
                      <stop offset="60%" stopColor="#ffffff" />
                      <stop offset="85%" stopColor="#e4e4e7" />
                      <stop offset="100%" stopColor="#52525b" />
                    </linearGradient>

                    {/* 3D Helical Ribbon Back Face (Deep Shadow Behind) */}
                    <linearGradient id="ribbonBackGrad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#09090b" />
                      <stop offset="50%" stopColor="#18181b" />
                      <stop offset="100%" stopColor="#09090b" />
                    </linearGradient>

                    <filter id="ribbonGlow" x="-20%" y="-20%" width="140%" height="140%">
                      <feDropShadow dx="0" dy="4" stdDeviation="5" floodColor="#000000" floodOpacity="0.8" />
                    </filter>
                  </defs>

                  {/* ── 1. RIBBON BACK SEGMENTS ── */}
                  <path 
                    d="M 215 130 C 235 145, 120 185, 105 180" 
                    fill="none" 
                    stroke="url(#ribbonBackGrad)" 
                    strokeWidth="32" 
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <path 
                    d="M 215 235 C 235 250, 120 290, 105 285" 
                    fill="none" 
                    stroke="url(#ribbonBackGrad)" 
                    strokeWidth="32" 
                    strokeLinecap="round"
                    opacity="0.95"
                  />
                  <path 
                    d="M 215 340 C 235 355, 120 395, 105 390" 
                    fill="none" 
                    stroke="url(#ribbonBackGrad)" 
                    strokeWidth="32" 
                    strokeLinecap="round"
                    opacity="0.95"
                  />

                  {/* ── 2. CENTRAL PENCIL SHAFT BODY ── */}
                  {/* Top Eraser Crown */}
                  <path 
                    d="M 125 50 C 125 35, 195 35, 195 50 L 195 62 L 125 62 Z" 
                    fill="url(#eraserGradient)" 
                  />

                  {/* Metallic Collar / Ferrule with Rings */}
                  <rect x="122" y="62" width="76" height="32" rx="2" fill="url(#ferruleMetal)" />
                  <line x1="122" y1="72" x2="198" y2="72" stroke="#09090b" strokeWidth="1.5" />
                  <line x1="122" y1="82" x2="198" y2="82" stroke="#09090b" strokeWidth="1.5" />

                  {/* Main Shaft Facets */}
                  <rect x="124" y="94" width="22" height="326" fill="url(#pencilFacetLeft)" />
                  <rect x="146" y="94" width="28" height="326" fill="url(#pencilFacetCenter)" />
                  <rect x="174" y="94" width="22" height="326" fill="url(#pencilFacetRight)" />

                  <line x1="146" y1="94" x2="146" y2="420" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                  <line x1="174" y1="94" x2="174" y2="420" stroke="rgba(0,0,0,0.6)" strokeWidth="1.5" />

                  {/* ── 3. LOWER SHARPENED CONE & LEAD TIP ── */}
                  <polygon 
                    points="124,420 196,420 160,505" 
                    fill="url(#woodConeGradient)" 
                  />
                  <path 
                    d="M 124 420 Q 135 430, 146 420 Q 160 430, 174 420 Q 185 430, 196 420" 
                    fill="#18181b" 
                  />
                  <polygon 
                    points="152,485 168,485 160,518" 
                    fill="url(#leadTipGradient)" 
                  />
                  <polygon 
                    points="158,485 162,485 160,518" 
                    fill="#ffffff" 
                    opacity="0.8"
                  />

                  {/* ── 4. RIBBON FRONT SEGMENTS (SILVER/PLATINUM CHROME) ── */}
                  {/* Loop 1: Clinical Healthcare */}
                  <g filter="url(#ribbonGlow)" className="cursor-pointer" onClick={() => onSelectIndex(0)}>
                    <path 
                      d="M 100 120 C 130 110, 185 130, 220 155 L 210 185 C 175 160, 125 140, 92 150 Z" 
                      fill={selectedIndex === 0 ? "url(#ribbonActiveGrad)" : "url(#ribbonFrontGrad)"} 
                    />
                    <path 
                      d="M 100 120 C 130 110, 185 130, 220 155" 
                      fill="none" 
                      stroke="#ffffff" 
                      strokeWidth="1.5" 
                      opacity={selectedIndex === 0 ? "1" : "0.8"} 
                    />
                    <text 
                      x="154" 
                      y="148" 
                      transform="rotate(11 154 148)" 
                      fill="#09090b" 
                      fontSize="10" 
                      fontWeight="bold" 
                      fontFamily="sans-serif"
                      letterSpacing="0.8"
                      textAnchor="middle"
                    >
                      CLINICAL HEALTHCARE
                    </text>
                  </g>

                  {/* Loop 2: Commercial Craft */}
                  <g filter="url(#ribbonGlow)" className="cursor-pointer" onClick={() => onSelectIndex(1)}>
                    <path 
                      d="M 100 225 C 130 215, 185 235, 220 260 L 210 290 C 175 265, 125 245, 92 255 Z" 
                      fill={selectedIndex === 1 ? "url(#ribbonActiveGrad)" : "url(#ribbonFrontGrad)"} 
                    />
                    <path 
                      d="M 100 225 C 130 215, 185 235, 220 260" 
                      fill="none" 
                      stroke="#ffffff" 
                      strokeWidth="1.5" 
                      opacity={selectedIndex === 1 ? "1" : "0.8"} 
                    />
                    <text 
                      x="154" 
                      y="253" 
                      transform="rotate(11 154 253)" 
                      fill="#09090b" 
                      fontSize="10" 
                      fontWeight="bold" 
                      fontFamily="sans-serif"
                      letterSpacing="0.8"
                      textAnchor="middle"
                    >
                      COMMERCIAL CRAFT
                    </text>
                  </g>

                  {/* Loop 3: Fractional Gov */}
                  <g filter="url(#ribbonGlow)" className="cursor-pointer" onClick={() => onSelectIndex(2)}>
                    <path 
                      d="M 100 330 C 130 320, 185 340, 220 365 L 210 395 C 175 370, 125 350, 92 360 Z" 
                      fill={selectedIndex === 2 ? "url(#ribbonActiveGrad)" : "url(#ribbonFrontGrad)"} 
                    />
                    <path 
                      d="M 100 330 C 130 320, 185 340, 220 365" 
                      fill="none" 
                      stroke="#ffffff" 
                      strokeWidth="1.5" 
                      opacity={selectedIndex === 2 ? "1" : "0.8"} 
                    />
                    <text 
                      x="154" 
                      y="358" 
                      transform="rotate(11 154 358)" 
                      fill="#09090b" 
                      fontSize="10" 
                      fontWeight="bold" 
                      fontFamily="sans-serif"
                      letterSpacing="0.8"
                      textAnchor="middle"
                    >
                      FRACTIONAL GOV
                    </text>
                  </g>

                  {/* Loop 4: Executive Search */}
                  <g filter="url(#ribbonGlow)" className="cursor-pointer" onClick={() => onSelectIndex(3)}>
                    <path 
                      d="M 105 415 C 128 410, 170 422, 195 440 L 188 460 C 168 446, 128 434, 100 440 Z" 
                      fill={selectedIndex === 3 ? "url(#ribbonActiveGrad)" : "url(#ribbonFrontGrad)"} 
                    />
                    <text 
                      x="148" 
                      y="436" 
                      transform="rotate(8 148 436)" 
                      fill="#09090b" 
                      fontSize="9" 
                      fontWeight="bold" 
                      fontFamily="sans-serif"
                      letterSpacing="0.6"
                      textAnchor="middle"
                    >
                      EXECUTIVE SEARCH
                    </text>
                  </g>

                </svg>

                {/* Ground reflection */}
                <div className="absolute -bottom-4 w-32 h-6 bg-gradient-to-r from-transparent via-white/25 to-transparent rounded-full blur-md" />
              </motion.div>

              {/* Central Badge below Spire */}
              <div className="mt-2 text-center">
                <span className="text-[11px] font-mono tracking-widest text-zinc-300 uppercase bg-zinc-900 border border-white/10 px-3.5 py-1 rounded-full shadow-inner">
                  CORE INFRASTRUCTURE AXIS
                </span>
              </div>
            </div>

            {/* ── RIGHT COLUMN: 3 Service Nodes (Image 1 Right Side) ── */}
            <div className="lg:col-span-4 flex flex-col justify-between space-y-5 sm:space-y-8 z-20">
              {nodes.filter(n => n.side === "right").map((node) => {
                const isSelected = selectedIndex === node.practiceIndex;
                const IconComponent = node.icon;

                return (
                  <div key={node.id} className="relative group text-left">
                    {/* Desktop Connector Line extending from central column */}
                    <div className="hidden lg:block absolute -left-6 top-1/2 -translate-y-1/2 w-6 h-[2px] pointer-events-none">
                      <div className={`w-full h-full transition-all duration-300 ${
                        isSelected ? 'bg-white shadow-[0_0_8px_#ffffff]' : 'bg-zinc-800'
                      }`} />
                      {isSelected && (
                        <motion.div
                          animate={{ x: [24, 0] }}
                          transition={{ repeat: Infinity, duration: 1.2, ease: "linear" }}
                          className="w-2 h-2 rounded-full bg-white absolute -top-[3px] shadow-[0_0_8px_#ffffff]"
                        />
                      )}
                    </div>

                    <button
                      onClick={() => onSelectIndex(node.practiceIndex)}
                      onMouseEnter={() => setHoveredNode(node.id)}
                      onMouseLeave={() => setHoveredNode(null)}
                      className={`w-full p-3.5 sm:p-5 rounded-xl sm:rounded-2xl border transition-all duration-300 text-left cursor-pointer relative overflow-hidden backdrop-blur-md ${
                        isSelected
                          ? 'bg-zinc-900 border-white shadow-2xl shadow-white/10'
                          : 'bg-[#0e0e11] border-white/10 hover:border-white/30 hover:bg-zinc-900/80'
                      }`}
                    >
                      {/* Active indicator bar */}
                      {isSelected && (
                        <div className="absolute top-0 bottom-0 right-0 w-1.5 bg-white rounded-l-full shadow-[0_0_8px_#ffffff]" />
                      )}

                      <div className="flex items-center gap-4">
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 ${
                          isSelected
                            ? 'bg-white text-black border-white shadow-md shadow-white/20 scale-105'
                            : 'bg-zinc-900 border-zinc-800 text-zinc-400 group-hover:text-white group-hover:border-zinc-700'
                        }`}>
                          <IconComponent className="w-6 h-6 stroke-[2]" />
                        </div>

                        <div className="space-y-1 flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-mono font-bold text-white uppercase tracking-wider">
                              {node.code}
                            </span>
                          </div>
                          <h4 className="text-sm sm:text-base font-bold text-white tracking-tight truncate font-cinzel">
                            {node.title}
                          </h4>
                          <p className="text-xs text-zinc-400 truncate">
                            {node.subtitle}
                          </p>
                        </div>

                        <ChevronRight className={`w-4 h-4 shrink-0 transition-transform duration-300 ${
                          isSelected ? 'text-white translate-x-1' : 'text-zinc-600 group-hover:text-zinc-400'
                        }`} />
                      </div>
                    </button>
                  </div>
                );
              })}
            </div>

          </div>

        </div>

        {/* ── INTERACTIVE LIVE SPECIFICATION MATRIX & DETAIL DOCK (MONOCHROME B&W) ── */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPractice.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-3xl bg-zinc-950 border border-white/10 shadow-2xl text-left relative overflow-hidden space-y-6 sm:space-y-8"
          >
            {/* Top White Accent Bar */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-white to-transparent opacity-90" />

            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/10">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <span className="text-xs text-white font-bold tracking-wider uppercase font-mono flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                    <span>SPEC-REF: #{currentPractice.code}</span>
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/10 text-white border border-white/20 font-semibold flex items-center gap-1.5 font-mono">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    <span>Active Talent Bench Deployed</span>
                  </span>
                </div>
                <h3 className="font-serif-luxury text-2xl sm:text-3xl lg:text-4xl font-light text-white leading-tight">
                  {currentPractice.headline}
                </h3>
              </div>

              <button
                onClick={() => setActiveTab(selectedIndex === 3 ? 'individual-services' : 'business-services')}
                className="w-full sm:w-auto justify-center px-6 sm:px-8 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 self-stretch sm:self-start lg:self-auto shrink-0 shadow-xl transition-all cursor-pointer hover:scale-103"
              >
                <span>INSPECT FULL PROSPECTUS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed max-w-4xl">
              {currentPractice.description}
            </p>

            {/* Candidate Roles Deployed */}
            <div className="space-y-3">
              <span className="text-xs text-zinc-400 uppercase tracking-wider block font-semibold font-mono">
                Verified Candidate Titles Deployed in Gulf Coast Region
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3">
                {currentPractice.roles.map((role, rIdx) => (
                  <div key={rIdx} className="flex items-center gap-2.5 text-xs font-semibold text-zinc-200 bg-white/5 px-3.5 py-2.5 rounded-xl border border-white/10">
                    <Check className="w-4 h-4 text-white stroke-[2.5] shrink-0" />
                    <span className="truncate">{role}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* SLA Metrics Row */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 pt-2">
              {currentPractice.metrics.map((m, mIdx) => (
                <div key={mIdx} className="p-3.5 sm:p-4.5 rounded-xl sm:rounded-2xl bg-white/5 border border-white/10 space-y-1 hover:border-white/30 transition-colors">
                  <div className="text-[11px] text-zinc-400 uppercase tracking-wider font-semibold font-mono">{m.label}</div>
                  <div className="text-2xl sm:text-3xl font-bold text-white font-mono">{m.value}</div>
                  <div className="text-xs text-zinc-400 leading-tight">{m.sub}</div>
                </div>
              ))}
            </div>

          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
