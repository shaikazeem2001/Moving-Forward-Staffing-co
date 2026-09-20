import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { 
  Building2, 
  CheckCircle2, 
  Award, 
  ChevronDown, 
  ChevronUp, 
  MapPin,
  ArrowRight,
  MousePointerClick,
  Sparkles,
  Layers,
  HelpCircle
} from 'lucide-react';
import { COMPANY_INFO, BUSINESS_SERVICES_SUITE, WHO_WE_SERVE_INFO, FAQS } from '../data/companyData';

export default function BusinessServices({ setActiveTab, openConsultationModal }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [activeSector, setActiveSector] = useState('talent-acquisition');

  // References for smooth scrolling to cards
  const cardsContainerRef = useRef(null);
  const cardRefs = {
    'talent-acquisition': useRef(null),
    'workforce-strategy': useRef(null),
    'workforce-development': useRef(null)
  };

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  // Sector Data without numbers or impact text
  const sectors = [
    {
      id: 'talent-acquisition',
      label: 'Talent Acquisition Solutions',
      color: '#84cc16', // Lime Green
      hoverColor: '#a3e635',
      textColor: '#0f172a',
      cardIndex: 0
    },
    {
      id: 'workforce-strategy',
      label: 'Workforce Strategy & Consulting',
      color: '#6366f1', // Indigo
      hoverColor: '#818cf8',
      textColor: '#ffffff',
      cardIndex: 1
    },
    {
      id: 'workforce-development',
      label: 'Workforce Development & Training',
      color: '#f43f5e', // Rose / Pink
      hoverColor: '#fb7185',
      textColor: '#ffffff',
      cardIndex: 2
    }
  ];

  // Images for the Picture 3 cards design
  const cardImages = [
    '/extra-images/pexels-cottonbro-6804068.jpg',
    '/extra-images/pexels-edmond-dantes-8068875.jpg',
    '/extra-images/pexels-mikhail-nilov-8101571.jpg'
  ];

  const handleSectorClick = (sectorId) => {
    setActiveSector(sectorId);
    const targetRef = cardRefs[sectorId];
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else if (cardsContainerRef.current) {
      cardsContainerRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleContactNavigation = () => {
    if (setActiveTab) {
      setActiveTab('contact');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (openConsultationModal) {
      openConsultationModal();
    }
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="space-y-16 pb-24 text-slate-900 dark:text-white"
    >
      
      {/* Header Section (Padding handled to sit cleanly below fixed navbar) */}
      <section className="relative pt-28 sm:pt-36 lg:pt-40 pb-4 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold tracking-wide">
            <Building2 className="w-4 h-4" />
            <span>Corporate Capabilities & Workforce Suite</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            Workforce Strategy, Talent Acquisition & <br className="hidden sm:inline" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 via-teal-500 to-emerald-400">
              Training Solutions
            </span>
          </h1>

          <p className="text-slate-600 dark:text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-medium">
            Help employers find and hire the right people quickly and effectively while building sustainable workforce plans that support long-term business growth.
          </p>
        </div>
      </section>

      {/* Enlarged Inverted Concentric Arc Chart Section - NO CONTAINER BACKGROUND */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 pb-8">
        <div className="flex flex-col items-center space-y-8">
          
          {/* Top Interactive Pill Selector with Ample Padding */}
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl px-2 py-2 z-20">
            {sectors.map((sector) => {
              const isSelected = activeSector === sector.id;
              return (
                <button
                  key={sector.id}
                  onClick={() => handleSectorClick(sector.id)}
                  onMouseEnter={() => setActiveSector(sector.id)}
                  className={`px-5 py-2.5 rounded-full border transition-all duration-300 flex items-center gap-3 cursor-pointer ${
                    isSelected 
                      ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 border-emerald-500 shadow-xl scale-105 font-extrabold ring-2 ring-emerald-400' 
                      : 'bg-slate-100 text-slate-800 dark:bg-slate-800/90 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:scale-105 font-bold shadow-sm'
                  }`}
                >
                  <span 
                    className="w-3.5 h-3.5 rounded-full shrink-0 shadow-sm"
                    style={{ backgroundColor: sector.color }}
                  />
                  <span className="text-xs sm:text-sm">{sector.label}</span>
                </button>
              );
            })}
          </div>

          {/* Micro-Instruction */}
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
            <MousePointerClick className="w-4 h-4 animate-bounce" />
            <span>Click any service arc below to jump down to detailed service cards</span>
          </div>

          {/* Big Inverted Concentric Arc Chart Graphic - Transparent Background */}
          <div className="w-full max-w-8xl aspect-4/3 sm:aspect-square relative flex justify-center items-center p-4 sm:p-16">
            
            <svg 
              viewBox="0 0 600 600" 
              className="w-full h-full cursor-pointer select-none overflow-visible drop-shadow-2xl"
            >
              <defs>
                {/* Glow Filter for Active Arc Segment */}
                <filter id="arc-glow-large-inverted" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="8" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>

                {/* Counter-Clockwise Text Paths for Upright Legible Curved Text */}
                {/* Outer Arc Midline (R = 482.5) */}
                <path id="text-path-outer-inv" d="M 0 482.5 A 482.5 482.5 0 0 0 482.5 0" />
                {/* Middle Arc Midline (R = 310) */}
                <path id="text-path-middle-inv" d="M 0 310 A 310 310 0 0 0 310 0" />
                {/* Inner Arc Midline (R = 140) */}
                <path id="text-path-inner-inv" d="M 0 140 A 140 140 0 0 0 140 0" />
              </defs>

              {/* 1. Outer Arc Sector - Talent Acquisition Solutions (Lime Green ON TOP) */}
              <g 
                onClick={() => handleSectorClick('talent-acquisition')}
                onMouseEnter={() => setActiveSector('talent-acquisition')}
                className="transition-all duration-300 group cursor-pointer"
              >
                <path
                  d="M 0 570 A 570 570 0 0 0 570 0 L 395 0 A 395 395 0 0 1 0 395 Z"
                  fill={activeSector === 'talent-acquisition' ? '#a3e635' : '#84cc16'}
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  className="transition-all duration-300 hover:brightness-110"
                  filter={activeSector === 'talent-acquisition' ? "url(#arc-glow-large-inverted)" : "none"}
                />
                
                {/* Service Name Text Injected Inside Outer Green Arc */}
                <text 
                  fill="#0f172a" 
                  fontSize="21" 
                  fontWeight="900" 
                  letterSpacing="0.05em"
                  className="pointer-events-none uppercase"
                >
                  <textPath href="#text-path-outer-inv" startOffset="50%" textAnchor="middle">
                    Talent Acquisition Solutions
                  </textPath>
                </text>
              </g>

              {/* 2. Middle Arc Sector - Workforce Strategy & Consulting (Indigo) */}
              <g 
                onClick={() => handleSectorClick('workforce-strategy')}
                onMouseEnter={() => setActiveSector('workforce-strategy')}
                className="transition-all duration-300 group cursor-pointer"
              >
                <path
                  d="M 0 390 A 390 390 0 0 0 390 0 L 230 0 A 230 230 0 0 1 0 230 Z"
                  fill={activeSector === 'workforce-strategy' ? '#818cf8' : '#6366f1'}
                  stroke="#ffffff"
                  strokeWidth="3.5"
                  className="transition-all duration-300 hover:brightness-110"
                  filter={activeSector === 'workforce-strategy' ? "url(#arc-glow-large-inverted)" : "none"}
                />

                {/* Service Name Text Injected Inside Middle Indigo Arc */}
                <text 
                  fill="#ffffff" 
                  fontSize="17" 
                  fontWeight="900" 
                  letterSpacing="0.04em"
                  className="pointer-events-none uppercase"
                >
                  <textPath href="#text-path-middle-inv" startOffset="50%" textAnchor="middle">
                    Workforce Strategy & Consulting
                  </textPath>
                </text>
              </g>

              {/* 3. Inner Arc Sector - Workforce Development & Training (Rose / Coral) */}
              <g 
                onClick={() => handleSectorClick('workforce-development')}
                onMouseEnter={() => setActiveSector('workforce-development')}
                className="transition-all duration-300 group cursor-pointer"
              >
                <path
                  d="M 0 225 A 225 225 0 0 0 225 0 L 0 0 Z"
                  fill={activeSector === 'workforce-development' ? '#fb7185' : '#f43f5e'}
                  stroke="#ffffff"
                  strokeWidth="0.5"
                  className="transition-all duration-300 hover:brightness-110"
                  filter={activeSector === 'workforce-development' ? "url(#arc-glow-large-inverted)" : "none"}
                />

                {/* Service Name Text Injected Inside Inner Rose Arc - Perfectly centered without overflow */}
                <text 
                  fill="#ffffff" 
                  fontSize="9.5" 
                  fontWeight="900" 
                  letterSpacing="0.02em"
                  className="pointer-events-none uppercase"
                >
                  <textPath href="#text-path-inner-inv" startOffset="50%" textAnchor="middle">
                    Workforce Development & Training
                  </textPath>
                </text>
              </g>

              {/* Clean Outer Frame Lines */}
              <line x1="0" y1="0" x2="600" y2="0" stroke="currentColor" strokeWidth="4" className="text-slate-800 dark:text-slate-200 opacity-30" />
              <line x1="0" y1="0" x2="0" y2="600" stroke="currentColor" strokeWidth="4" className="text-slate-800 dark:text-slate-200 opacity-30" />
            </svg>

          </div>

        </div>
      </section>

      {/* Picture 3 Design: Frosted Glassmorphism Cards Section */}
      <section ref={cardsContainerRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 pt-4">
        
        <div className="text-center space-y-2">
          
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Business Service Solutions
          </h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm max-w-xl mx-auto font-medium">
            Clicking any solution button connects directly to our contact & consultation form.
          </p>
        </div>

        {/* 3-Card Grid Layout (Picture 3 aesthetic) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {BUSINESS_SERVICES_SUITE.map((suite, index) => {
            const sector = sectors[index];
            const isHighlighted = activeSector === sector.id;
            const imgPath = cardImages[index];

            return (
              <motion.div
                key={suite.id}
                ref={cardRefs[sector.id]}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                className={`relative rounded-[32px] overflow-hidden flex flex-col justify-between transition-all duration-300 shadow-xl ${
                  isHighlighted 
                    ? 'ring-2 ring-emerald-400 shadow-emerald-500/20' 
                    : 'border border-slate-800/80 hover:border-slate-700'
                }`}
                style={{
                  background: 'linear-gradient(180deg, rgba(15, 23, 42, 0.95) 0%, rgba(10, 16, 26, 0.98) 50%, rgba(6, 12, 18, 1) 100%)'
                }}
              >
                
                {/* Top Half Image Header with Soft Gradient Fade Overlay */}
                <div className="relative h-56 w-full overflow-hidden">
                  <img
                    src={imgPath}
                    alt={suite.title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-110"
                  />
                  {/* Gradient overlay blending photo into dark card body */}
                  <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/60 to-[#0a101a]" />

                  {/* Top Badge Overlay */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center z-10">
                    <span className="px-3 py-1 rounded-full text-[11px] font-black tracking-wider uppercase text-white bg-slate-900/80 backdrop-blur-md border border-white/10 shadow-md">
                      Pillar 0{index + 1}
                    </span>
                    <span 
                      className="px-3.5 py-1 rounded-full text-xs font-black text-slate-900 shadow-md"
                      style={{ backgroundColor: sector.color }}
                    >
                      Core Pillar
                    </span>
                  </div>
                </div>

                {/* Card Body Content */}
                <div className="p-6 sm:p-7 space-y-6 flex-1 flex flex-col justify-between text-white">
                  
                  <div className="space-y-3">
                    <h3 className="text-xl font-black text-white tracking-tight leading-snug">
                      {suite.title}
                    </h3>
                    <p className="text-xs text-slate-300 font-medium leading-relaxed">
                      {suite.subtitle}
                    </p>
                  </div>

                  {/* Included Services Feature Pills */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-400 block">
                      Services Included
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {suite.services.map((srv, sIdx) => (
                        <span 
                          key={sIdx} 
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[11px] font-medium text-slate-200 flex items-center gap-1.5"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                          <span>{srv}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Client Outcomes */}
                  <div className="space-y-2 pt-1 border-t border-white/10">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block">
                      Client Outcome
                    </span>
                    <div className="space-y-1.5">
                      {suite.outcomes.map((out, oIdx) => (
                        <div key={oIdx} className="flex items-center gap-2 text-xs font-semibold text-slate-200">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>{out}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom White Pill CTA Button */}
                  <div className="pt-4">
                    <button
                      onClick={handleContactNavigation}
                      className="w-full py-3.5 px-6 rounded-full bg-white text-slate-950 font-black text-xs tracking-wide shadow-lg hover:bg-emerald-400 transition-all duration-300 transform hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2 group cursor-pointer"
                    >
                      <span>Inquire For Staffing Solutions</span>
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </button>
                  </div>

                </div>

              </motion.div>
            );
          })}
        </div>

      </section>

      {/* WHO WE SERVE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="p-8 sm:p-12 rounded-3xl bg-slate-900/90 dark:bg-[#0d1612]/90 border border-emerald-500/20 shadow-2xl backdrop-blur-xl space-y-8 text-center relative overflow-hidden text-white">
          
          <div className="max-w-2xl mx-auto space-y-3 relative z-10">
            <span className="px-4 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 text-[11px] font-bold tracking-wider uppercase">
              Regional Commitment
            </span>
            <h2 className="text-3xl font-black text-white tracking-tight">Who We Serve</h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed font-medium">
              "{WHO_WE_SERVE_INFO.text}"
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 relative z-10">
            {WHO_WE_SERVE_INFO.badges.map((badge, idx) => (
              <span key={idx} className="px-5 py-2.5 rounded-full bg-emerald-950/60 border border-emerald-500/40 text-emerald-300 font-extrabold text-xs shadow-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <span>{badge}</span>
              </span>
            ))}
          </div>

          <div className="pt-2 flex justify-center relative z-10">
            <button
              onClick={handleContactNavigation}
              className="px-8 py-4 rounded-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs shadow-xl flex items-center gap-2 transition-all hover:scale-105 cursor-pointer"
            >
              <span>Connect With Our Team</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* MFSC FAQS SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8 pt-4">
        <div className="text-center space-y-2">
          <span className="px-4 py-1.5 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-[11px] font-bold uppercase tracking-wider">
            Frequently Asked Questions
          </span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">MFSC FAQs</h2>
          <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">
            Everything you need to know about our workforce solutions and partner growth pathways.
          </p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 overflow-hidden transition-colors shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-bold text-slate-900 dark:text-white hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-emerald-500 shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs font-medium text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-4 bg-slate-50/50 dark:bg-slate-950/40 animate-in fade-in duration-200">
                    <p className="whitespace-pre-line">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </motion.div>
  );
}
