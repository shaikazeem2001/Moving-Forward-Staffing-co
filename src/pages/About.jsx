import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Target, 
  Compass, 
  Award, 
  ShieldCheck, 
  MapPin, 
  Briefcase, 
  Users, 
  ArrowRight, 
  CheckCircle2, 
  TrendingUp, 
  X 
} from 'lucide-react';
import { 
  COMPANY_INFO, 
  TEAM_MEMBERS, 
  BLUEPRINT_ECOSYSTEM_OPPORTUNITIES 
} from '../data/companyData';
import TeamSection from '../components/TeamSection';

const GOLD = '#ffffff';
const NAVY = '#000000';
const CARD_BG = '#111111';
const DARK = '#0a0a0a';
const CREAM = '#f1f5f9';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function About({ openConsultationModal, setActiveTab }) {
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [oppSubmitted, setOppSubmitted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      style={{ background: NAVY, color: CREAM }}
      className="min-h-screen pb-28 bg-luxury-grid-dark"
    >
      {/* ── 1. HERO HEADER (EXACT BLUEPRINT PAGE 2) ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-52 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(225,168,89,0.08) 0%, transparent 70%)`
        }} />

        <motion.div {...fadeUp} className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to right, transparent, rgba(225,168,89,0.5))` }} />
            <span className="font-cinzel text-xs tracking-[0.25em] uppercase" style={{ color: GOLD }}>
              About Moving Forward Solutions Co.
            </span>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to left, transparent, rgba(225,168,89,0.5))` }} />
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl leading-tight" style={{ color: CREAM }}>
            Driven by Purpose.<br />
            <span style={{ color: GOLD }}>Fueled by Excellence.</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto" style={{ color: 'rgba(232,220,200,0.7)' }}>
            Moving Forward Solutions Company (MFSC) is an innovative workforce strategy, staffing, and talent solutions firm dedicated to bridging the gap between ambitious job seekers and forward-thinking businesses across Mobile, AL and the Gulf Coast region.
          </p>

          <p className="flex items-center justify-center gap-2 text-xs font-cinzel tracking-[0.15em] uppercase" style={{ color: GOLD }}>
            <MapPin className="w-3.5 h-3.5" />
            {COMPANY_INFO.fullAddress}
          </p>
        </motion.div>
      </section>

      {/* ── 2. BRAND FOUNDATIONS (UNEVEN ORGANIC BENTO GRID - IMAGE 5 "HUTFY/DIM MOOD" STYLE) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-12">
        <div className="space-y-6">

          {/* ROW 1: Uneven Bento Split (4 cols vs 8 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Bento Card A (Left, Asymmetric Compact: 4 cols) */}
            <motion.div
              {...fadeUp}
              className="lg:col-span-4 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/15 text-zinc-300 font-mono text-[10px] tracking-widest uppercase">
                    Workforce Metric
                  </span>
                  <TrendingUp className="w-4 h-4 text-zinc-400" />
                </div>
                <div>
                  <div className="text-4xl sm:text-5xl font-bold tracking-tight text-white font-sans">
                    98.4%
                  </div>
                  <p className="text-xs text-zinc-400 uppercase tracking-widest mt-1 font-mono">
                    Retention &amp; Placement Rate
                  </p>
                </div>
                <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal pt-2">
                  Crafted for operational continuity. We engineer tailored clinical, industrial, and executive staffing that eliminates attrition and accelerates regional business performance.
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 mt-6">
                <span className="text-[10px] uppercase font-mono tracking-wider text-zinc-500 block mb-1">
                  Corporate Motto
                </span>
                <p className="font-serif-luxury text-base text-zinc-200 italic">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </p>
              </div>
            </motion.div>

            {/* Bento Card B (Right, Asymmetric Expansive Hero: 8 cols) */}
            <motion.div
              {...fadeUp}
              className="lg:col-span-8 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              {/* Image 2 Top Color Box Header - Pillar 01 */}
              <div className="bg-white text-black px-4 sm:px-8 py-3 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
                <div className="flex items-center gap-2">
                  <Target className="w-4 h-4 text-black" />
                  <span>Our Mission // Pillar 01</span>
                </div>
                <span className="text-[10px] font-mono tracking-wider text-black/60">MFSC EST. 2026</span>
              </div>

              <div className="p-5 sm:p-8 lg:p-12 relative z-10 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight leading-tight">
                    We engineer purposeful workforce momentum.
                  </h2>

                  {/* Embedded Architecture/Workforce Image Window (Image 5 style) */}
                  <div className="w-full h-52 sm:h-64 rounded-2xl sm:rounded-[24px] overflow-hidden relative border border-white/10 my-4 shadow-inner">
                    <img
                      src="/extra-images/pexels-cottonbro-6804068.jpg"
                      alt="Workforce Collaboration"
                      className="w-full h-full object-cover grayscale contrast-125 opacity-75 group-hover:scale-105 group-hover:opacity-90 transition-all duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute bottom-4 left-4 sm:left-6 right-4 sm:right-6 flex items-center justify-between">
                      <span className="text-xs font-mono tracking-wider text-zinc-300 uppercase truncate">
                        Gulf Coast Regional Workforce Hub
                      </span>
                      <span className="text-[10px] sm:text-[11px] font-mono text-zinc-400 bg-black/60 backdrop-blur-md px-2.5 sm:px-3 py-1 rounded-full border border-white/10 shrink-0">
                        Suite 400 Mobile AL
                      </span>
                    </div>
                  </div>

                  <p className="text-sm sm:text-base text-zinc-300 italic leading-relaxed">
                    &ldquo;{COMPANY_INFO.mission}&rdquo;
                  </p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* ROW 2: Uneven Bento Split (5 cols vs 7 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Bento Card C (Left, Asymmetric Vision: 5 cols - LIME GREEN for Second Text / Pillar 02) */}
            <motion.div
              {...fadeUp}
              className="lg:col-span-5 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              {/* Image 2 Top Color Box Header - LIME GREEN for Second Text */}
              <div className="bg-[#a3e635] text-black px-4 sm:px-8 py-3 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-black" />
                  <span>Our Vision // Pillar 02</span>
                </div>
                <span className="text-[10px] font-mono tracking-wider text-black/70">ECOSYSTEM STRATEGY</span>
              </div>

              <div className="p-5 sm:p-8 lg:p-10 relative z-10 space-y-5 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight">
                    A Thriving, Connected Ecosystem.
                  </h3>

                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed font-normal">
                    &ldquo;{COMPANY_INFO.vision}&rdquo;
                  </p>
                </div>

                <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-center gap-3">
                  <button
                    onClick={openConsultationModal}
                    className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-lg hover:-translate-y-0.5"
                  >
                    Schedule Consultation
                  </button>
                  <button
                    onClick={() => {
                      const el = document.getElementById('team-showcase');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/20 font-medium text-xs uppercase tracking-wider transition-all duration-200 cursor-pointer"
                  >
                    Meet Leadership
                  </button>
                </div>
              </div>
            </motion.div>

            {/* Bento Card D (Right, Asymmetric R.E.A.L. Values Matrix: 7 cols) */}
            <motion.div
              {...fadeUp}
              className="lg:col-span-7 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-white/20 transition-all duration-300"
            >
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <span className="px-3.5 py-1 rounded-full bg-white/5 border border-white/15 text-zinc-300 font-mono text-[10px] tracking-widest uppercase">
                    Core Philosophy
                  </span>
                  <span className="font-mono text-xs text-zinc-500">4 Core Standards</span>
                </div>

                <div>
                  <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                    The R.E.A.L. Values Framework
                  </h3>
                  <p className="text-xs text-zinc-400 mt-1">
                    The foundational standards that guide every client interaction, candidate evaluation, and operational decision.
                  </p>
                </div>

                {/* Uneven 4-box asymmetric matrix */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {COMPANY_INFO.values.map((val) => (
                    <div 
                      key={val.title}
                      className="p-5 rounded-2xl bg-white/[0.03] border border-white/10 space-y-2.5 hover:bg-white/[0.06] hover:border-white/25 transition-all duration-200"
                    >
                      <div className="flex items-center justify-between">
                        <span className="w-8 h-8 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-xs font-bold font-mono text-white">
                          {val.title[0]}
                        </span>
                        <span className="font-mono text-[9px] uppercase tracking-wider text-zinc-500">
                          STANDARD
                        </span>
                      </div>
                      <h4 className="text-base font-semibold text-white tracking-wide">
                        {val.title}
                      </h4>
                      <p className="text-xs text-zinc-400 leading-relaxed">
                        {val.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

          </div>

        </div>
      </section>

      {/* ── 3. MEET THE TEAM (EXACT BLUEPRINT: TRAVIS, EBONEE, DORIANNA, JAMIEA, JACRETIA) ── */}
      <section id="team-showcase" className="py-12">
        <TeamSection openConsultationModal={openConsultationModal} />
      </section>

      {/* ── 4. ECOSYSTEM OPPORTUNITIES (JOIN THE TEAM) (ASIMMETRIC BENTO CARDS) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-r from-transparent to-white/30" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase text-zinc-400 font-semibold">
              Join Our Workforce Ecosystem
            </span>
            <div className="h-px flex-1 max-w-[60px] bg-gradient-to-l from-transparent to-white/30" />
          </div>
          <h2 className="text-2xl sm:text-5xl font-bold tracking-tight text-white font-sans">
            Ecosystem Opportunities
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            We are actively expanding our contractor and advisory network. Leverage your experience to coach individuals or connect businesses with tailored workforce solutions.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {BLUEPRINT_ECOSYSTEM_OPPORTUNITIES.map((opp, oppIdx) => {
            const isSecond = oppIdx === 1;
            return (
              <motion.div
                key={opp.role}
                {...fadeUp}
                whileHover={{ y: -4 }}
                className={`rounded-2xl sm:rounded-[32px] border border-white/10 bg-[#0a0a0c] shadow-2xl flex flex-col justify-between relative overflow-hidden group hover:border-white/25 transition-all duration-300 ${
                  oppIdx === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                }`}
              >
                {/* Image 2 Top Color Box Header */}
                <div className={`${isSecond ? 'bg-[#a3e635] text-black shadow-sm' : 'bg-white text-black'} px-4 sm:px-8 py-3 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase`}>
                  <span>{opp.type}</span>
                  <span className="text-[10px] font-mono tracking-wider opacity-70">
                    ROLE // 0{oppIdx + 1}
                  </span>
                </div>

                <div className="p-5 sm:p-8 lg:p-10 relative z-10 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="space-y-4">
                    <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                      {opp.role}
                    </h3>

                    <p className="font-serif-luxury text-base sm:text-lg italic text-zinc-300">
                      &ldquo;{opp.tagline}&rdquo;
                    </p>

                    <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                      {opp.description}
                    </p>

                    <div className="space-y-2.5 pt-4 border-t border-white/10">
                      <span className="text-[11px] font-mono uppercase tracking-wider text-zinc-400 block mb-1">
                        Opportunity Highlights:
                      </span>
                      {opp.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-center gap-2.5 text-xs text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-8 mt-8 border-t border-white/10">
                    <button
                      onClick={() => setSelectedOpportunity(opp)}
                      className="w-full py-3.5 rounded-full font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all hover:bg-zinc-200 cursor-pointer bg-white text-black shadow-lg"
                    >
                      <span>Apply for {opp.role}</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── OPPORTUNITY APPLICATION MODAL ── */}
      <AnimatePresence>
        {selectedOpportunity && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-8 sm:p-10 rounded-[32px] border border-white/15 bg-[#0a0a0c] relative shadow-2xl"
            >
              <button 
                onClick={() => { setSelectedOpportunity(null); setOppSubmitted(false); }}
                className="absolute top-6 right-6 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!oppSubmitted ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400 font-semibold">
                      Ecosystem Intake
                    </span>
                  </div>

                  <h3 className="text-2xl font-bold text-white tracking-tight">
                    {selectedOpportunity.role}
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed italic">
                    "{selectedOpportunity.tagline}"
                  </p>

                  <form onSubmit={(e) => { e.preventDefault(); setOppSubmitted(true); }} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1.5 text-zinc-300">Full Name *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Your Name"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1.5 text-zinc-300">Email Address *</label>
                      <input 
                        type="email"
                        required
                        placeholder="you@domain.com"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1.5 text-zinc-300">Phone Number *</label>
                      <input 
                        type="tel"
                        required
                        placeholder="251-555-0199"
                        className="w-full px-4 py-3 rounded-xl bg-white/[0.04] border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 rounded-full font-semibold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all hover:bg-zinc-200 bg-white text-black mt-2 shadow-lg cursor-pointer"
                    >
                      <span>Submit Application</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl" style={{ color: CREAM }}>
                    Application Received!
                  </h3>
                  <p className="text-xs text-slate-300 max-w-sm mx-auto">
                    Thank you for applying for the <strong className="text-white">{selectedOpportunity.role}</strong> position. Our leadership team will review your submission and reach out soon.
                  </p>
                  <button
                    onClick={() => { setSelectedOpportunity(null); setOppSubmitted(false); }}
                    className="mt-4 px-6 py-2.5 rounded-xl text-xs font-cinzel uppercase tracking-wider border border-white/20 text-slate-300 hover:text-white"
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
