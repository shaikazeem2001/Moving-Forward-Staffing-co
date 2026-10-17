import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Users, 
  FileText, 
  Settings, 
  TrendingUp, 
  CheckCircle2, 
  ArrowRight, 
  Calendar, 
  AlertCircle,
  ShieldCheck,
  ChevronRight,
  CreditCard,
  X
} from 'lucide-react';
import { 
  BLUEPRINT_BUSINESS_CATEGORIES, 
  COMPANY_INFO, 
  FAQS 
} from '../data/companyData';
import { useAuth } from '../context/AuthContext';

const DARK = '#0a0a0c';
const CARD_BG = '#121214';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function BusinessServices({ setActiveTab, openConsultationModal }) {
  const { openPaymentForService } = useAuth();
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);
  const [membershipModalOpen, setMembershipModalOpen] = useState(false);
  const [membershipTierSelected, setMembershipTierSelected] = useState('Employer Membership');
  const [membershipSubmitted, setMembershipSubmitted] = useState(false);

  const handleAction = (ctaType, serviceName) => {
    if (ctaType === 'signup') {
      setMembershipTierSelected(serviceName);
      setMembershipModalOpen(true);
    } else {
      if (openConsultationModal) {
        openConsultationModal();
      } else if (setActiveTab) {
        setActiveTab('contact');
      }
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="min-h-screen pb-28 bg-[#000000] text-zinc-100 bg-luxury-grid-dark"
    >
      {/* ── 1. HERO BANNER (EXECUTIVE BLACK & WHITE) ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-52 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)`
        }} />

        <motion.div {...fadeUp} className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-3">
            <span className="luxury-pill-badge">
              Business Solutions &bull; Employers &amp; Executives
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl leading-tight text-white tracking-tight">
            You Have A Business To Grow.<br />
            <span className="text-zinc-400">We Have Solutions To Help Grow It.</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-zinc-400">
            Start with the problem. Find the solution. You don't have to solve it alone. From ongoing candidate pipelines to fractional HR and operational leadership, discover the right pathway for your organization.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <button
              onClick={() => {
                if (setActiveTab) setActiveTab('assessment');
              }}
              className="luxury-btn-primary w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Take The 3-Minute Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              onClick={() => {
                if (openConsultationModal) openConsultationModal();
                else if (setActiveTab) setActiveTab('contact');
              }}
              className="luxury-btn-secondary w-full sm:w-auto justify-center cursor-pointer"
            >
              Book A Strategy Consult
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── 1B. EXECUTIVE COLLABORATIVE ROUNDTABLE SHOWCASE ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 -mt-4 mb-6">
        <div className="relative rounded-2xl sm:rounded-[32px] overflow-hidden border border-white/10 shadow-2xl bg-[#0a0a0c] grid grid-cols-1 lg:grid-cols-12 items-center">
          <div className="lg:col-span-7 h-[260px] sm:h-[400px] relative overflow-hidden">
            <img 
              src="/extra-images/pexels-edmond-dantes-8068875.jpg" 
              alt="MFSC Executive Strategic Workforce Collaboration"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-transparent to-[#0a0a0c]/90 hidden lg:block" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent lg:hidden" />
            
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/15 text-white text-[11px] font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span>Executive Workforce Operations // Gulf Coast</span>
            </div>
          </div>

          <div className="lg:col-span-5 p-5 sm:p-8 lg:p-10 space-y-4 text-left">
            <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-zinc-400 block">
              Strategic Advisory &bull; Enterprise Solutions
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif-luxury font-light text-white leading-snug">
              Collaborative Talent Bench &amp; Fractional Leadership
            </h2>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              We deploy vetted healthcare, industrial, and HR professionals directly into your leadership meetings, project sites, and facility shifts with 100% employer liability protection.
            </p>
            <div className="pt-2 flex flex-wrap gap-2 text-[10px] font-mono text-zinc-400">
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">Full W-2 Shield</span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">Zero Placement Friction</span>
              <span className="px-2.5 py-1 rounded bg-white/5 border border-white/10">Rapid 48hr Response</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. PROBLEM-TO-SOLUTION SERVICES ASYMMETRIC BENTO GRID ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-12 space-y-12 sm:space-y-16">
        
        {/* Category Navigation Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
          {BLUEPRINT_BUSINESS_CATEGORIES.map((cat, idx) => (
            <button
              key={cat.id}
              onClick={() => {
                setActiveCategoryIndex(idx);
                const el = document.getElementById(cat.id);
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`px-3.5 sm:px-5 py-2 sm:py-2.5 rounded-full text-[11px] sm:text-xs font-mono font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                activeCategoryIndex === idx
                  ? 'border-white bg-white text-black shadow-lg'
                  : 'border-white/10 bg-white/5 text-zinc-300 hover:border-white/30 hover:bg-white/10'
              }`}
            >
              <span className="opacity-60 mr-1.5">{cat.categoryNumber}.</span>
              {cat.categoryTitle}
            </button>
          ))}
        </div>

        {/* Detailed Category Sections */}
        <div className="space-y-10 sm:space-y-16">
          {BLUEPRINT_BUSINESS_CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.id}
              id={cat.id}
              {...fadeUp}
              className="p-5 sm:p-8 lg:p-12 rounded-2xl sm:rounded-[32px] border border-white/10 relative overflow-hidden space-y-6 sm:space-y-8 bg-[#0a0a0c] shadow-2xl"
            >
              {/* Category Header Row */}
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 border-b border-white/10 pb-6">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs font-mono font-bold bg-white/10 text-white">
                      {cat.categoryNumber}
                    </span>
                    <span className="font-mono text-xs tracking-[0.2em] uppercase font-bold text-zinc-400">
                      Category {idx + 1}
                    </span>
                    <span className="luxury-pill-badge">
                      SPEC // {cat.id.toUpperCase()}
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-2xl sm:text-4xl text-white">
                    {cat.categoryTitle}
                  </h2>
                </div>

                {/* Problem Statement Box */}
                <div className="p-4 sm:p-5 rounded-2xl border border-white/10 flex items-start gap-3.5 max-w-lg bg-white/5 relative overflow-hidden">
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-zinc-300" />
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider block text-zinc-400 mb-0.5 font-bold">
                      The Operational Pain Point
                    </span>
                    <p className="text-xs sm:text-sm text-zinc-200 italic font-medium leading-relaxed">
                      &ldquo;{cat.problem}&rdquo;
                    </p>
                  </div>
                </div>
              </div>

              {/* Asymmetric Bento Solutions Grid under this Category */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {cat.solutions.map((sol, sIdx) => {
                  // Asymmetric Bento sizing: alternate 7:5 and 5:7
                  const isTwoSolutions = cat.solutions.length === 2;
                  const colSpanClass = isTwoSolutions 
                    ? (idx % 2 === 0 ? (sIdx === 0 ? 'lg:col-span-7' : 'lg:col-span-5') : (sIdx === 0 ? 'lg:col-span-5' : 'lg:col-span-7'))
                    : 'lg:col-span-12 max-w-3xl mx-auto w-full';

                  // Image 2 color box logic: Second text / card receives lime green background
                  const isSecondCard = isTwoSolutions ? (sIdx === 1) : (idx % 2 === 1);

                  return (
                    <div
                      key={sol.id}
                      className={`${colSpanClass} rounded-2xl sm:rounded-[28px] border border-white/10 flex flex-col justify-between relative overflow-hidden bg-[#111114] hover:border-white/25 transition-all group`}
                    >
                      {/* Image 2 Top Color Box Header Banner */}
                      <div className={`${
                        isSecondCard 
                          ? 'bg-[#a3e635] text-black shadow-sm' 
                          : 'bg-white text-black shadow-sm'
                      } px-5 sm:px-8 py-3.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase`}>
                        <span>{sol.badge}</span>
                        <span className="text-[10px] opacity-75 font-mono font-semibold tracking-wider">{sol.tier}</span>
                      </div>

                      <div className="p-5 sm:p-8 pt-4 flex-1 flex flex-col justify-between space-y-6">
                        <div className="space-y-4">
                          <h3 className="font-serif-luxury text-xl sm:text-3xl font-bold text-white group-hover:text-zinc-200 transition-colors">
                            {sol.name}
                          </h3>

                          <p className="text-xs sm:text-sm leading-relaxed text-zinc-400">
                            {sol.description}
                          </p>

                          <div className="space-y-2.5 pt-4 border-t border-white/10">
                            <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1 font-bold">
                              Key Deliverables
                            </span>
                            {sol.deliverables.map((item, dIdx) => (
                              <div key={dIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-zinc-400" />
                                <span>{item}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div className="pt-6 border-t border-white/10 flex flex-col gap-2.5">
                          <button
                            onClick={() => handleAction(sol.ctaType, sol.name)}
                            className="luxury-btn-primary w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                          >
                            {sol.ctaType === 'signup' ? (
                              <span>{sol.ctaText}</span>
                            ) : (
                              <>
                                <Calendar className="w-4 h-4" />
                                <span>{sol.ctaText}</span>
                              </>
                            )}
                            <ArrowRight className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              openPaymentForService({
                                id: sol.name.toLowerCase().replace(/[^a-z0-9]/g, '-'),
                                title: sol.name,
                                subtitle: sol.description,
                                price: 1850,
                                frequency: 'Monthly Retainer'
                              });
                              if (setActiveTab) {
                                setActiveTab('payment');
                                window.location.hash = 'payment';
                                window.scrollTo({ top: 0, behavior: 'smooth' });
                              }
                            }}
                            className="w-full py-2.5 px-3 rounded-full border border-white/15 hover:bg-white/10 text-zinc-300 hover:text-white font-mono text-[11px] uppercase tracking-wider flex items-center justify-center gap-2 transition-all cursor-pointer"
                          >
                            <CreditCard className="w-3.5 h-3.5" />
                            <span>Retain &amp; Pay ($1,850)</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── 3. BOTTOM CALLOUT (BLACK & WHITE HIGH-CONTRAST) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-8">
        <motion.div
          {...fadeUp}
          className="p-6 sm:p-10 lg:p-14 rounded-2xl sm:rounded-[32px] border border-white/15 text-center space-y-6 relative overflow-hidden bg-[#0c0c0e] shadow-2xl"
        >
          <div className="max-w-2xl mx-auto space-y-3">
            <h2 className="font-serif-luxury text-2xl sm:text-5xl text-white">
              What's Keeping Your Business From Moving Forward?
            </h2>
            <p className="text-xs sm:text-base text-zinc-400 leading-relaxed">
              Every business has challenges. People. HR. Operations. Growth. Take our quick 3-minute diagnostic assessment to identify your exact operational bottlenecks and receive a tailored MFSC solution roadmap.
            </p>
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                if (setActiveTab) setActiveTab('assessment');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="luxury-btn-primary w-full sm:w-auto inline-flex items-center justify-center gap-3 cursor-pointer"
            >
              <span>Take Our 3-Minute Business Solutions Assessment</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── EMPLOYER MEMBERSHIP SIGN UP MODAL ── */}
      <AnimatePresence>
        {membershipModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/15 relative shadow-2xl bg-[#0d0d10] max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => { setMembershipModalOpen(false); setMembershipSubmitted(false); }}
                className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!membershipSubmitted ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <Building2 className="w-5 h-5 text-white" />
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                      Employer Membership Intake
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    {membershipTierSelected} Sign-Up
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    Gain ongoing priority access to screened candidate pipelines tailored to your facility or commercial job site. Complete the intake form below to start your membership.
                  </p>

                  <form onSubmit={(e) => { e.preventDefault(); setMembershipSubmitted(true); }} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Company Name *</label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Mobile Regional Hospital"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Contact Name *</label>
                        <input 
                          type="text"
                          required
                          placeholder="Contact Name"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Phone *</label>
                        <input 
                          type="tel"
                          required
                          placeholder="251-555-0100"
                          className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Work Email *</label>
                      <input 
                        type="email"
                        required
                        placeholder="hr@company.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="luxury-btn-primary w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <span>Proceed to Membership Activation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl text-white">
                    Membership Request Received!
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    An MFSC Account Executive will contact you within 24 business hours to finalize your employer requisition profile and coordinate candidate pipeline dispatch.
                  </p>
                  <button
                    onClick={() => { setMembershipModalOpen(false); setMembershipSubmitted(false); }}
                    className="mt-4 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/20 text-zinc-300 hover:text-white hover:bg-white/5 cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
