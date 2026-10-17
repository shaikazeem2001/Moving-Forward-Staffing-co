import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  ArrowRight, 
  UserCheck, 
  Compass, 
  TrendingUp, 
  Award, 
  Briefcase, 
  Calendar, 
  Building2,
  ShieldCheck,
  X
} from 'lucide-react';
import { 
  BLUEPRINT_INDIVIDUAL_PATHWAY, 
  BLUEPRINT_MEMBERSHIP_TIERS, 
  COMPANY_INFO 
} from '../data/companyData';
import IndividualPathwaySerpentine from '../components/IndividualPathwaySerpentine';

const DARK = '#0a0a0c';
const CARD_BG = '#121214';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function IndividualServices({ openConsultationModal, setActiveTab }) {
  const [selectedTier, setSelectedTier] = useState(null);
  const [signupSubmitted, setSignupSubmitted] = useState(false);
  const [coachModalOpen, setCoachModalOpen] = useState(false);
  const [coachSubmitted, setCoachSubmitted] = useState(false);

  const handleSignUpClick = (tier) => {
    setSelectedTier(tier);
  };

  const closeTierModal = () => {
    setSelectedTier(null);
    setSignupSubmitted(false);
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
              Individual Solutions &bull; Job Seekers &amp; Memberships
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl leading-tight text-white tracking-tight">
            Ready To Earn More &amp;<br />
            <span className="text-zinc-400">Move To The Next Level?</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-zinc-400">
            Go from surviving to thriving by developing YOU. Your earning potential doesn't grow by accident. Gain dedicated coaching, proven development frameworks, and direct access to high-paying regional employers.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 pt-2">
            <a
              href="#pricing-tiers"
              className="luxury-btn-primary w-full sm:w-auto flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Explore Membership Tiers</span>
              <ArrowRight className="w-4 h-4" />
            </a>

            <button
              onClick={() => {
                if (openConsultationModal) openConsultationModal();
                else if (setActiveTab) setActiveTab('contact');
              }}
              className="luxury-btn-secondary w-full sm:w-auto justify-center cursor-pointer"
            >
              Book 1-on-1 Career Session
            </button>
          </div>
        </motion.div>
      </section>

      {/* ── 2. THE 4-STEP INDIVIDUAL PATHWAY (IMAGE 1 SERPENTINE NODE GRAPH) ── */}
      <IndividualPathwaySerpentine 
        pathwaySteps={BLUEPRINT_INDIVIDUAL_PATHWAY}
        openConsultationModal={openConsultationModal}
      />

      {/* ── 3. MFSC MEMBERSHIP PRICING TIERS ASYMMETRIC BENTO ── */}
      <section id="pricing-tiers" className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-12 sm:py-16">
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 space-y-4">
          <div className="flex items-center justify-center gap-3">
            <span className="luxury-pill-badge">
              Transparent Investment Tiers
            </span>
          </div>
          <h2 className="font-serif-luxury text-3xl sm:text-5xl text-white">
            MFSC Membership Pricing Tiers
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Select the membership level that matches your growth ambitions. Cancel or upgrade anytime with zero hidden contracts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 max-w-5xl mx-auto items-stretch">
          {BLUEPRINT_MEMBERSHIP_TIERS.map((tier, idx) => {
            const isPopular = tier.popular;
            const colSpan = isPopular ? 'lg:col-span-7' : 'lg:col-span-5';
            const bgClass = isPopular ? 'bg-[#141418] border-white/25 shadow-2xl' : 'bg-[#0d0d10] border-white/10';
            const isLimeGreen = idx === 1 || isPopular;

            return (
              <motion.div
                key={tier.id}
                {...fadeUp}
                whileHover={{ y: -4 }}
                className={`${colSpan} ${bgClass} rounded-2xl sm:rounded-[32px] border flex flex-col justify-between relative overflow-hidden transition-all group`}
              >
                {/* Image 2 Top Color Box Header Banner */}
                <div className={`${
                  isLimeGreen
                    ? 'bg-[#a3e635] text-black shadow-sm'
                    : 'bg-white text-black shadow-sm'
                } px-5 sm:px-8 py-3.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase`}>
                  <span>{tier.name}</span>
                  {isPopular ? (
                    <span className="text-[10px] font-black tracking-wider uppercase px-2.5 py-0.5 rounded bg-black text-[#a3e635]">
                      Most Popular
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono tracking-wider opacity-75">
                      TIER // 01
                    </span>
                  )}
                </div>

                <div className="p-5 sm:p-8 lg:p-10 pt-4 flex-1 flex flex-col justify-between space-y-6">
                  <div className="space-y-6">
                    <div>
                      <span className="font-mono text-xs tracking-wider uppercase block text-zinc-400 font-bold">
                        {tier.tagline}
                      </span>
                      <h3 className="font-serif-luxury text-2xl sm:text-3xl font-bold mt-1 text-white">
                        {tier.name}
                      </h3>
                    </div>

                    <div className="flex items-baseline gap-2">
                      <span className="font-serif-luxury text-4xl sm:text-5xl font-bold text-white">
                        {tier.price}
                      </span>
                      <span className="text-xs sm:text-sm text-zinc-400">
                        {tier.period}
                      </span>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/10">
                      <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 block mb-2 font-bold">
                        What's Included:
                      </span>
                      {tier.features.map((feat, fIdx) => (
                        <div key={fIdx} className="flex items-start gap-3 text-xs sm:text-sm text-zinc-300">
                          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-zinc-400" />
                          <span>{feat}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6 sm:pt-8 border-t border-white/10">
                    <button
                      onClick={() => handleSignUpClick(tier)}
                      className={`w-full py-3.5 sm:py-4 rounded-full font-mono font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all cursor-pointer ${
                        isPopular
                          ? 'luxury-btn-primary shadow-xl'
                          : 'luxury-btn-secondary'
                      }`}
                    >
                      <span>{tier.ctaText}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* ── 4. EMPLOYMENT ELIGIBILITY NOTE (BLACK & WHITE HIGH-CONTRAST) ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-8 py-6">
        <motion.div
          {...fadeUp}
          className="p-4 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/10 flex items-start gap-3.5 sm:gap-4 bg-white/5"
        >
          <Briefcase className="w-5 h-5 sm:w-6 sm:h-6 shrink-0 mt-1 text-white" />
          <div className="space-y-1.5">
            <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-zinc-200">
              Employment Eligibility Note
            </h4>
            <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
              Looking for your next opportunity? MFSC members can also become eligible for employment and placement opportunities with MFSC employer partners based on qualifications, readiness, availability, and employer needs.
            </p>
          </div>
        </motion.div>
      </section>

      {/* ── 5. COACH OPPORTUNITY CALLOUT (EXECUTIVE B&W BENTO) ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 py-10 sm:py-12">
        <motion.div
          {...fadeUp}
          className="p-6 sm:p-10 lg:p-14 rounded-2xl sm:rounded-[32px] border border-white/15 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 relative overflow-hidden bg-[#0c0c0e] shadow-2xl"
        >
          <div className="space-y-3 max-w-2xl text-left">
            <span className="luxury-pill-badge">
              Contractor Opportunity
            </span>
            <h3 className="font-serif-luxury text-2xl sm:text-4xl text-white">
              Mastered the game? Become an MFSC Member Success Coach and earn while helping others grow.
            </h3>
            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
              Join our ecosystem as an Independent Contractor. Leverage your career achievements to mentor the next generation of professionals.
            </p>
          </div>

          <button
            onClick={() => setCoachModalOpen(true)}
            className="w-full sm:w-auto shrink-0 luxury-btn-primary flex items-center justify-center gap-2 cursor-pointer shadow-xl"
          >
            <span>Learn More &amp; Apply</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </motion.div>
      </section>

      {/* ── MEMBERSHIP CHECKOUT / SIGN UP MODAL ── */}
      <AnimatePresence>
        {selectedTier && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/15 relative shadow-2xl bg-[#0d0d10] max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={closeTierModal}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!signupSubmitted ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-5 h-5 text-white" />
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                      Membership Checkout
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-luxury text-2xl font-bold text-white">
                      {selectedTier.name}
                    </h3>
                    <p className="text-xs text-zinc-400 font-mono mt-0.5">
                      {selectedTier.price} {selectedTier.period} &bull; Billed monthly
                    </p>
                  </div>

                  <form onSubmit={(e) => { e.preventDefault(); setSignupSubmitted(true); }} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Your Full Name *</label>
                      <input 
                        type="text"
                        required
                        placeholder="John Doe"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Email Address *</label>
                      <input 
                        type="email"
                        required
                        placeholder="john@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Phone Number *</label>
                      <input 
                        type="tel"
                        required
                        placeholder="251-555-0100"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="luxury-btn-primary w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <span>Complete Membership Enrollment</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl text-white">
                    Welcome to MFSC!
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Your enrollment in <strong className="text-white">{selectedTier.name}</strong> is confirmed. Check your email for coach assignment details and your onboarding schedule.
                  </p>
                  <button
                    onClick={closeTierModal}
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

      {/* ── COACH OPPORTUNITY INTAKE MODAL ── */}
      <AnimatePresence>
        {coachModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/85 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-lg p-5 sm:p-8 rounded-2xl sm:rounded-[28px] border border-white/15 relative shadow-2xl bg-[#0d0d10] max-h-[90vh] overflow-y-auto"
            >
              <button 
                onClick={() => { setCoachModalOpen(false); setCoachSubmitted(false); }}
                className="absolute top-5 right-5 p-2 rounded-full text-zinc-400 hover:text-white hover:bg-white/10 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {!coachSubmitted ? (
                <div className="space-y-5">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-5 h-5 text-white" />
                    <span className="font-mono text-xs tracking-[0.2em] uppercase text-zinc-400">
                      Contractor Opportunity
                    </span>
                  </div>

                  <h3 className="font-serif-luxury text-2xl font-bold text-white">
                    Become a Member Success Coach
                  </h3>

                  <p className="text-xs text-zinc-400 leading-relaxed">
                    &ldquo;You've mastered the game. Now it's time to coach the players.&rdquo; Submit your details to speak with our Talent Operations team regarding independent coaching contracts.
                  </p>

                  <form onSubmit={(e) => { e.preventDefault(); setCoachSubmitted(true); }} className="space-y-4 pt-2">
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Full Name *</label>
                      <input 
                        type="text"
                        required
                        placeholder="Coach Name"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Email Address *</label>
                      <input 
                        type="email"
                        required
                        placeholder="coach@example.com"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">Primary Industry / Area of Mastery *</label>
                      <input 
                        type="text"
                        required
                        placeholder="e.g. Healthcare Operations, Skilled Trades, Corporate HR"
                        className="w-full px-4 py-2.5 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                      />
                    </div>

                    <button
                      type="submit"
                      className="luxury-btn-primary w-full py-3.5 flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <span>Submit Coach Application</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-serif-luxury text-2xl text-white">
                    Application Received!
                  </h3>
                  <p className="text-xs text-zinc-400 max-w-sm mx-auto">
                    Thank you for stepping forward to mentor. Our team will review your background and contact you for an interview.
                  </p>
                  <button
                    onClick={() => { setCoachModalOpen(false); setCoachSubmitted(false); }}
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
