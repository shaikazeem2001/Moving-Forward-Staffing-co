import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Check, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  Scale, 
  UserCheck, 
  Award,
  ChevronRight
} from 'lucide-react';

export default function WhyMovingForwardSections({ operationalProofs, openConsultationModal }) {
  const [activeSection, setActiveSection] = useState(0);
  const [hoveredPill, setHoveredPill] = useState(null);

  // 5 Distinct Vertical Pillar Sections (Image 4 segmented architecture)
  // Pure Black & White Executive Palette
  const sections = [
    {
      id: "section-1",
      stepNumber: "01",
      numDisplay: "1",
      category: "PROTOCOL & FIT",
      title: "CLIENT-CENTERED SCOPING",
      headline: "Tailored Shift Scoping",
      description: "We tailor every staffing engagement directly to your operational timelines, safety protocols, and shift schedules. No one-size-fits-all quotas.",
      meta: "Requisition verified within 60 minutes",
      theme: {
        bg: "from-[#111114] via-[#0c0c0e] to-[#070708]",
        border: "border-white/10",
        borderActive: "border-white",
        numBg: "bg-zinc-900",
        numText: "text-white",
        accentGlow: "rgba(255, 255, 255, 0.12)",
        badgeBg: "bg-white/10",
        pillHover: "hover:border-white/50 hover:bg-white/5"
      },
      pills: [
        "Requisition Verified < 60 Min",
        "Custom Shift Architecture",
        "Zero Cookie-Cutter Quotas",
        "Direct Culture Matching",
        "Dedicated Account Advocate"
      ],
      metric: "< 60m SLA",
      icon: UserCheck
    },
    {
      id: "section-2",
      stepNumber: "02",
      numDisplay: "2",
      category: "ASSURANCE & AUDIT",
      title: "PRIMARY-SOURCE VERIFICATION",
      headline: "100% Board Verification",
      description: "Every candidate undergoes multi-tier primary-source credential verification, license validation, and 10-panel toxicology before arriving on shift.",
      meta: "Alabama Board of Nursing & OSHA 1926 verified",
      theme: {
        bg: "from-[#141418] via-[#0e0e11] to-[#08080a]",
        border: "border-white/10",
        borderActive: "border-white",
        numBg: "bg-zinc-900",
        numText: "text-white",
        accentGlow: "rgba(255, 255, 255, 0.12)",
        badgeBg: "bg-white/10",
        pillHover: "hover:border-white/50 hover:bg-white/5"
      },
      pills: [
        "AL Board of Nursing Audited",
        "OSHA 1926 Safety Certified",
        "10-Panel Toxicology Cleared",
        "Primary-Source Direct Audits",
        "50-State Background Screening"
      ],
      metric: "100% Verified",
      icon: ShieldCheck
    },
    {
      id: "section-3",
      stepNumber: "03",
      numDisplay: "3",
      category: "DISPATCH COMMAND",
      title: "24/7 DIRECT DISPATCH",
      headline: "Rapid Emergency Response",
      description: "Immediate response for acute medical staffing shortages and fast-track commercial project expansions with zero downtime.",
      meta: "< 4-Hour emergency clinician dispatch window",
      theme: {
        bg: "from-[#16161b] via-[#0f0f13] to-[#09090b]",
        border: "border-white/10",
        borderActive: "border-white",
        numBg: "bg-zinc-900",
        numText: "text-white",
        accentGlow: "rgba(255, 255, 255, 0.12)",
        badgeBg: "bg-white/10",
        pillHover: "hover:border-white/50 hover:bg-white/5"
      },
      pills: [
        "< 4-Hour Emergency Window",
        "24/7/365 On-Call Dispatch",
        "Gulf Coast Regional Reserve",
        "Zero Operational Downtime",
        "Rapid Backfill Guarantees"
      ],
      metric: "< 4hr Response",
      icon: Clock
    },
    {
      id: "section-4",
      stepNumber: "04",
      numDisplay: "4",
      category: "STATUTORY PROTECTION",
      title: "EMPLOYER LIABILITY SHIELD",
      headline: "Full Employer Protection",
      description: "We assume statutory employer liability, including W-2 payroll administration, federal/state withholding, unemployment, and workers' compensation.",
      meta: "Full statutory W-2 & general liability coverage",
      theme: {
        bg: "from-[#131317] via-[#0d0d10] to-[#08080a]",
        border: "border-white/10",
        borderActive: "border-white",
        numBg: "bg-zinc-900",
        numText: "text-white",
        accentGlow: "rgba(255, 255, 255, 0.12)",
        badgeBg: "bg-white/10",
        pillHover: "hover:border-white/50 hover:bg-white/5"
      },
      pills: [
        "Statutory W-2 Payroll Shield",
        "100% General Liability & Comp",
        "FLSA & DOL Defensible Audits",
        "AHCA & OSHA Joint Alignment",
        "Complete Legal Indemnification"
      ],
      metric: "100% Insured",
      icon: Scale
    },
    {
      id: "section-5",
      stepNumber: "05",
      numDisplay: "5",
      category: "LEADERSHIP & ROI",
      title: "FOUNDER-DIRECT ADVOCACY",
      headline: "Proven 98.4% Retention",
      description: "Direct executive governance by Travis & Ebonee Wells. We maintain a verified 98.4% 12-month placement tenure benchmark across our network.",
      meta: "98.4% placement tenure benchmark",
      theme: {
        bg: "from-[#15151a] via-[#0f0f13] to-[#09090c]",
        border: "border-white/10",
        borderActive: "border-white",
        numBg: "bg-zinc-900",
        numText: "text-white",
        accentGlow: "rgba(255, 255, 255, 0.12)",
        badgeBg: "bg-white/10",
        pillHover: "hover:border-white/50 hover:bg-white/5"
      },
      pills: [
        "98.4% 12-Month Retention Rate",
        "500+ Active Regional Bench",
        "62% Cost Optimization vs FTE",
        "Direct Co-Founder Governance",
        "Quarterly Executive Reviews"
      ],
      metric: "98.4% Retention",
      icon: Award
    }
  ];

  return (
    <section id="why-us-section" className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-14 bg-black text-slate-100 border-t border-b border-white/10 overflow-hidden">
      {/* Ambient monochrome back-lighting */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 right-1/4 w-[600px] h-[600px] bg-white/[0.04] rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-white/[0.03] rounded-full blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(#27272a_1px,transparent_1px)] [background-size:32px_32px] opacity-20" />
      </div>

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Top Header & Executive Co-Founders Thesis */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end border-b border-white/10 pb-10">
          <div className="lg:col-span-7 space-y-4 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/15 text-white text-xs font-mono font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span>Workforce Governance &amp; Assurance</span>
            </div>
            
            <h2 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl font-light text-white leading-tight">
              Why Moving Forward Solutions?
            </h2>

            <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed max-w-2xl">
              At Moving Forward Solutions Company, we understand that choosing the right staffing and workforce partner is crucial for achieving successful outcomes. Our firm is structured across five dedicated operational pillars.
            </p>
          </div>

          {/* Co-Founder Quote Badge (Monochrome Luxury) */}
          <div className="lg:col-span-5 text-left">
            <div className="p-6 rounded-2xl bg-zinc-950 border border-white/15 relative overflow-hidden shadow-2xl space-y-3">
              <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-white shadow-[0_0_8px_#ffffff]" />
              <p className="text-xs sm:text-sm italic text-zinc-300 leading-relaxed font-serif-luxury pl-2">
                &ldquo;No one-size-fits-all quotas. We align our talent pipeline directly with your operational safety protocols, license compliance, and shift schedules.&rdquo;
              </p>
              <div className="text-xs text-zinc-400 font-medium pl-2 flex items-center justify-between border-t border-white/10 pt-2.5">
                <span className="font-semibold text-white">— Travis &amp; Ebonee Wells</span>
                <span className="text-[10px] font-mono text-zinc-300 font-bold uppercase tracking-wider">Co-Founders</span>
              </div>
            </div>
          </div>
        </div>

        {/* ── IMAGE 4 SEGMENTED 5-COLUMN PILLAR SHOWCASE (MONOCHROME BLACK & WHITE) ── */}
        <div className="relative">
          
          {/* Desktop 5-Column Flex Layout (Smooth Motion Graphics & Expandable Focus) */}
          <div className="hidden lg:flex items-stretch gap-3 min-h-[640px]">
            {sections.map((sec, index) => {
              const isSelected = activeSection === index;

              return (
                <motion.div
                  key={sec.id}
                  onClick={() => setActiveSection(index)}
                  onMouseEnter={() => setActiveSection(index)}
                  animate={{
                    flex: isSelected ? 1.7 : 1,
                  }}
                  transition={{ duration: 0.45, ease: [0.25, 1, 0.5, 1] }}
                  className={`group relative rounded-3xl border transition-all duration-300 p-6 sm:p-7 flex flex-col justify-between cursor-pointer overflow-hidden backdrop-blur-md bg-gradient-to-b ${sec.theme.bg} ${
                    isSelected
                      ? `border-white shadow-2xl ring-1 ring-white/30`
                      : `border-white/10 hover:border-white/30`
                  }`}
                  style={{
                    boxShadow: isSelected ? `0 20px 40px -10px ${sec.theme.accentGlow}` : undefined
                  }}
                >
                  {/* Subtle top indicator highlight */}
                  <div className={`absolute top-0 left-0 right-0 h-1 transition-opacity duration-300 ${
                    isSelected ? 'bg-gradient-to-r from-transparent via-white to-transparent opacity-100' : 'opacity-0'
                  }`} />

                  {/* Top Section: Number Circle & Category Tag */}
                  <div className="space-y-6 text-left">
                    <div className="flex items-center justify-between">
                      {/* Circle Number (Exact Image 4 Style) */}
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center border transition-all duration-300 ${
                        isSelected 
                          ? 'border-white bg-white text-black shadow-lg shadow-white/20' 
                          : 'border-white/20 bg-zinc-900 text-white group-hover:border-white/50'
                      }`}>
                        <span className="text-xl font-bold font-mono">
                          {sec.numDisplay}
                        </span>
                      </div>

                      <span className="text-[10px] font-mono tracking-widest text-zinc-400 uppercase px-2.5 py-1 rounded-full bg-white/5 border border-white/10">
                        {sec.stepNumber}
                      </span>
                    </div>

                    {/* Stacked Large Bold Header (Exact Image 4 Style) */}
                    <div className="space-y-2">
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-zinc-400 block">
                        {sec.category}
                      </span>
                      <h3 className="font-cinzel text-lg sm:text-xl lg:text-2xl font-bold text-white tracking-tight leading-snug">
                        {sec.title}
                      </h3>
                    </div>

                    {/* Expandable statement when active */}
                    <p className={`text-xs sm:text-sm text-zinc-400 leading-relaxed transition-all duration-300 ${
                      isSelected ? 'line-clamp-none text-zinc-300' : 'line-clamp-2'
                    }`}>
                      {sec.description}
                    </p>
                  </div>

                  {/* Middle / Bottom: Pills with Dot Glyphs (Image 4 Pill Tags) */}
                  <div className="space-y-2.5 pt-6 text-left border-t border-white/10">
                    <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                      Operational Assurance
                    </div>

                    <div className="flex flex-col gap-2">
                      {sec.pills.map((pill, pIdx) => {
                        const isPillHovered = hoveredPill === `${sec.id}-${pIdx}`;

                        return (
                          <div
                            key={pIdx}
                            onMouseEnter={() => setHoveredPill(`${sec.id}-${pIdx}`)}
                            onMouseLeave={() => setHoveredPill(null)}
                            className={`flex items-center gap-2.5 px-3.5 py-2 rounded-full border transition-all duration-200 text-xs font-medium ${
                              isPillHovered || isSelected
                                ? 'bg-zinc-900 border-white text-white'
                                : 'bg-black/40 border-white/10 text-zinc-400'
                            }`}
                          >
                            {/* Inner Dot Glyph (Image 4 dot style) */}
                            <span className={`w-2 h-2 rounded-full transition-all duration-200 shrink-0 ${
                              isPillHovered || isSelected ? 'bg-white scale-110 shadow-[0_0_8px_#ffffff]' : 'bg-zinc-600'
                            }`} />
                            <span className="truncate">{pill}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Footer Meta Metric */}
                  <div className="pt-4 flex items-center justify-between border-t border-white/10 mt-4 text-left">
                    <span className="text-[11px] font-mono text-zinc-400 truncate">
                      {sec.meta}
                    </span>
                    <span className="text-xs font-bold font-mono text-white shrink-0 bg-white/10 px-2.5 py-1 rounded-md border border-white/20">
                      {sec.metric}
                    </span>
                  </div>

                </motion.div>
              );
            })}
          </div>

          {/* Mobile & Tablet Responsive View */}
          <div className="lg:hidden space-y-4">
            {sections.map((sec, index) => {
              const isSelected = activeSection === index;

              return (
                <div
                  key={sec.id}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden bg-gradient-to-b ${sec.theme.bg} ${
                    isSelected ? 'border-white shadow-xl' : 'border-white/10'
                  }`}
                >
                  <button
                    onClick={() => setActiveSection(isSelected ? -1 : index)}
                    className="w-full p-5 flex items-center justify-between text-left cursor-pointer"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-11 h-11 rounded-full flex items-center justify-center border font-bold font-mono ${
                        isSelected ? 'border-white bg-white text-black' : 'border-white/20 bg-zinc-900 text-white'
                      }`}>
                        {sec.numDisplay}
                      </div>

                      <div className="space-y-0.5">
                        <div className="text-[10px] font-mono font-bold text-zinc-400 uppercase tracking-wider">
                          {sec.category}
                        </div>
                        <h4 className="text-sm font-bold text-white font-cinzel">
                          {sec.title}
                        </h4>
                      </div>
                    </div>

                    <ChevronRight className={`w-5 h-5 text-zinc-400 transition-transform duration-300 ${
                      isSelected ? 'rotate-90 text-white' : ''
                    }`} />
                  </button>

                  <AnimatePresence>
                    {isSelected && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="px-5 pb-6 pt-1 space-y-4 border-t border-white/10 text-left"
                      >
                        <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed pt-2">
                          {sec.description}
                        </p>

                        <div className="space-y-2">
                          {sec.pills.map((pill, pIdx) => (
                            <div
                              key={pIdx}
                              className="flex items-center gap-2.5 px-3 py-2 rounded-full border border-white/10 bg-black/50 text-xs text-zinc-300"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0 shadow-[0_0_6px_#ffffff]" />
                              <span>{pill}</span>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2 flex items-center justify-between text-xs font-mono">
                          <span className="text-zinc-400">{sec.meta}</span>
                          <span className="text-white font-bold">{sec.metric}</span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

        </div>

        {/* Bottom CTA Strip */}
        <div className="p-6 sm:p-8 rounded-2xl bg-zinc-950 border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6 text-left">
          <div className="space-y-1">
            <h4 className="text-base sm:text-lg font-bold text-white font-cinzel">
              Ready to deploy verified talent with 100% employer liability shield?
            </h4>
            <p className="text-xs sm:text-sm text-zinc-400">
              Schedule an executive consultation directly with our founders to review your shift requirements.
            </p>
          </div>

          <button
            onClick={openConsultationModal}
            className="w-full sm:w-auto justify-center px-8 py-3.5 rounded-xl bg-white hover:bg-zinc-200 text-black text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 shrink-0 shadow-xl transition-all cursor-pointer hover:scale-103"
          >
            <span>BOOK EXECUTIVE CONSULT</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </section>
  );
}
