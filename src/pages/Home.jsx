import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  ChevronDown, 
  ArrowLeft, 
  ArrowRight, 
  Check,
  Laptop,
  Building2,
  TrendingUp,
  ArrowUpRight
} from 'lucide-react';
import { BLUEPRINT_TESTIMONIALS } from '../data/companyData';

// ── KEYBOARD TYPEWRITER HOOK ──
function useTypewriter({
  text = "What Do You Need To Move Forward",
  typingSpeed = 75,
  deletingSpeed = 35,
  pauseDuration = 2000,
}) {
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    let timeout;

    if (isPaused) {
      // Blinking cursor pause for 2 full seconds once text is typed
      timeout = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseDuration);
      return () => clearTimeout(timeout);
    }

    if (!isDeleting) {
      if (displayText.length < text.length) {
        timeout = setTimeout(() => {
          setDisplayText(text.slice(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Complete sentence typed: trigger 2-second pause with cursor blinking
        setIsPaused(true);
      }
    } else {
      if (displayText.length > 0) {
        timeout = setTimeout(() => {
          setDisplayText(text.slice(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        // Deletion complete: pause briefly before typing again
        timeout = setTimeout(() => {
          setIsDeleting(false);
        }, 400);
      }
    }

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, isPaused, text, typingSpeed, deletingSpeed, pauseDuration]);

  return displayText;
}

// ── HERO DUAL ACTION BUTTON WITH HOVER CYCLING ICONS (💻, 🏬, 📈) ──
function HeroActionButton({ label, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const [iconIndex, setIconIndex] = useState(0);

  const hoverIcons = [
    { id: 'laptop', Icon: Laptop },      // 💻
    { id: 'building', Icon: Building2 },  // 🏬
    { id: 'trending', Icon: TrendingUp },  // 📈
  ];

  useEffect(() => {
    if (!isHovered) {
      setIconIndex(0);
      return;
    }
    const timer = setInterval(() => {
      setIconIndex((prev) => (prev + 1) % hoverIcons.length);
    }, 550);
    return () => clearInterval(timer);
  }, [isHovered]);

  const CurrentIcon = hoverIcons[iconIndex].Icon;

  return (
    <button
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative min-h-[48px] h-12 sm:h-13 px-5 sm:px-8 w-full sm:w-auto bg-[#a3e635] hover:bg-[#14532d] text-slate-950 hover:text-white font-bold text-xs tracking-wider uppercase rounded-full border border-lime-400 hover:border-[#14532d] shadow-[0_10px_25px_-5px_rgba(163,230,53,0.35)] hover:shadow-[0_12px_28px_-5px_rgba(20,83,45,0.4)] transition-all duration-300 flex items-center justify-center gap-2.5 cursor-pointer group hover:scale-[1.02] active:scale-[0.98] shrink-0 text-center"
    >
      <span className="truncate sm:whitespace-nowrap transition-colors duration-300">{label}</span>
      {/* Fixed icon container: preserves exact width so gap never increases or decreases */}
      <span className="w-5 h-5 flex items-center justify-center shrink-0">
        <AnimatePresence mode="wait">
          {isHovered ? (
            <motion.span
              key={iconIndex}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center justify-center text-white"
            >
              <CurrentIcon className="w-4 h-4 text-white stroke-[2.4]" />
            </motion.span>
          ) : (
            <motion.span
              key="default-arrow"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.9 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.15 }}
              className="inline-flex items-center justify-center text-slate-950"
            >
              <ArrowUpRight className="w-4 h-4 text-slate-950 stroke-[2.4]" />
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}

export default function Home({ setActiveTab, openConsultationModal }) {
  // Scroll parallax for Hero pinning and smooth card slide-over transition
  const spacerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: spacerRef,
    offset: ["start start", "end start"]
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.94]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.4]);
  const heroOverlayOpacity = useTransform(scrollYProgress, [0, 0.8], [0, 0.45]);

  const [currentScrollY, setCurrentScrollY] = useState(0);
  useEffect(() => {
    const onScroll = () => setCurrentScrollY(window.scrollY);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keyboard Typewriter for Hero Headline
  const displayText = useTypewriter({
    text: "What Do You Need To Move Forward",
    typingSpeed: 75,
    deletingSpeed: 35,
    pauseDuration: 2000,
  });

  // Accordion State for Operational Proof
  const [openAccordion, setOpenAccordion] = useState(0);

  // Client Reviews Carousel State
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const reviews = BLUEPRINT_TESTIMONIALS;

  const handleNextReview = () => {
    setCurrentReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const handlePrevReview = () => {
    setCurrentReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const operationalProofs = [
    {
      step: "01",
      title: "Client-Centered Scoping Protocol",
      content: "We tailor every staffing engagement and talent placement to your unique operational timelines, culture, and safety requirements. No one-size-fits-all quotas."
    },
    {
      step: "02",
      title: "Primary-Source Credential Verification",
      content: "Every candidate undergoes comprehensive background screening, license verifications, and safety compliance checks before arriving on your job site or facility."
    }
  ];

  return (
    <div className="select-none bg-white text-slate-900 font-sans">
      
      {/* ──────────────────────────────────────────────────────────
          1. HERO SECTION: FIXED TO VIEWPORT BEHIND SLIDING CONTENT
          Stays anchored centered while Section 2 slides UP over it
      ────────────────────────────────────────────────────────── */}
      <div 
        className={`fixed inset-0 top-0 left-0 w-full h-screen z-0 overflow-hidden flex items-center justify-center transition-opacity duration-300 ${
          currentScrollY > 1200 ? 'opacity-0 pointer-events-none' : 'opacity-100 pointer-events-auto'
        }`}
      >
        <motion.div 
          style={{ scale: heroScale, opacity: heroOpacity }}
          className="w-full h-full flex items-center justify-center pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-8 lg:px-14 text-slate-900 origin-center"
        >
          {/* Subtle Parallax Dimming Overlay as Next Section Slides Over */}
          <motion.div 
            style={{ opacity: heroOverlayOpacity }} 
            className="absolute inset-0 bg-black pointer-events-none z-20" 
          />
          
          {/* Full-width Natural Team Photography Background with #162144 65% Overlay */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            <img 
              src="/extra-images/hr.jpg" 
              alt="MFSC Executive Workforce Strategy & Fractional HR Team" 
              className="w-full h-full object-cover object-center"
            />
            {/* Color Overlay: #162144 at 65% opacity */}
            <div 
              className="absolute inset-0 bg-[#162144]/65 pointer-events-none" 
              style={{ backgroundColor: 'rgba(22, 33, 68, 0.65)' }} 
            />
          </div>

          <div className="max-w-4xl mx-auto w-full relative z-10 flex flex-col items-center text-center space-y-5 sm:space-y-7">
            
            {/* Clean Executive Eyebrow (Cream Color with Subtle Shadow) */}
            <div className="text-sm sm:text-lg md:text-xl font-cinzel font-bold tracking-wider text-[#FAF7F2] flex items-center justify-center gap-2 drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)]">
              <span className="w-2 h-2 rounded-full bg-[#FAF7F2] shadow-xs" />
              <span>&ldquo;Workforce Strategy &amp; Fractional HR&rdquo;</span>
            </div>

            {/* Typing Headline with Blinking Keyboard Cursor (Cream Color) */}
            <div className="min-h-[70px] sm:min-h-[110px] md:min-h-[130px] flex items-center justify-center text-center w-full px-1">
              <h1 className="font-serif-luxury text-2xl xs:text-3xl sm:text-5xl md:text-6xl lg:text-[4rem] text-[#FAF7F2] font-bold leading-[1.18] sm:leading-[1.14] tracking-tight text-center max-w-3xl mx-auto drop-shadow-[0_3px_14px_rgba(0,0,0,0.9)]">
                <span>{displayText}</span>
                <span 
                  className="inline-block w-[3px] sm:w-[4px] h-[0.88em] bg-[#FAF7F2] ml-1.5 align-baseline animate-cursor-blink shadow-xs" 
                  aria-hidden="true"
                />
              </h1>
            </div>

            {/* Centered Subtitle (Cream Color) */}
            <p className="text-xs sm:text-lg md:text-xl text-[#FAF7F2]/95 font-medium leading-relaxed max-w-2xl mx-auto text-center drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] px-2">
              Connecting ambitious talent with forward-thinking organizations. We build sustainable careers and deploy dependable workforce strategies.
            </p>

            {/* Centered Trust Indicators Micro-Row (Cream Color + Lime Accents) */}
            <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-6 text-xs sm:text-sm font-semibold text-[#FAF7F2] pt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)] px-2">
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-lime-400 stroke-[3] shrink-0" />
                <span>Statutory Employer Shield</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-lime-400 stroke-[3] shrink-0" />
                <span>Primary-Source Verification</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-lime-400 stroke-[3] shrink-0" />
                <span>24/7 Direct Coverage</span>
              </div>
            </div>

            {/* Centered Dual Action Buttons: Lime Green -> Dark Green on Hover */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 w-full max-w-md sm:max-w-none px-2">
              <HeroActionButton
                label="For Businesses: Explore Solutions"
                onClick={() => setActiveTab('business-services')}
              />
              <HeroActionButton
                label="For Individuals: Develop Yourself"
                onClick={() => setActiveTab('individual-services')}
              />
            </div>

            {/* MFSC Logo and Scroll Down Indicator */}
            <div className="pt-2 sm:pt-4 flex flex-col items-center justify-center text-center">
              {/* MFSC Official Brand Logo */}
              <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/80 shadow-2xl p-0.5 bg-white flex items-center justify-center hover:scale-105 transition-transform duration-300">
                <img 
                  src="/team/Brand%20Identity/Logo%20Family/MFSC%20LOGO%20WITH%20BACKGROUND%202.PNG" 
                  alt="MFSC Official Logo" 
                  className="w-full h-full object-contain rounded-full"
                />
              </div>

              {/* Subtle Scroll Cue Pill */}
              <button
                type="button"
                onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
                className="mt-3.5 inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/50 hover:bg-black/75 backdrop-blur-md border border-white/20 text-[#FAF7F2] text-[11px] font-mono tracking-wider uppercase transition-all duration-300 hover:scale-105 cursor-pointer drop-shadow-md"
                aria-label="Scroll to next section"
              >
                <span>Scroll down</span>
                <ChevronDown className="w-3.5 h-3.5 text-lime-400 animate-bounce" />
              </button>
            </div>

          </div>
        </motion.div>
      </div>

      {/* Spacer to give the document scroll height for the 100vh hero */}
      <div ref={spacerRef} className="h-screen min-h-[100dvh] w-full pointer-events-none" />

      {/* ──────────────────────────────────────────────────────────
          SLIDING CONTENT CONTAINER: Slides up to the top over fixed hero
      ────────────────────────────────────────────────────────── */}
      <div className="relative z-10 bg-white rounded-t-[36px] sm:rounded-t-[56px] shadow-[0_-30px_90px_rgba(0,0,0,0.45)] border-t border-slate-200/90">
        {/* Subtle Luxury Pull-Tab Indicator (Clickable to smoothly slide up) */}
        <div 
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
          className="pt-3 pb-1 flex justify-center cursor-pointer group"
          title="Click to scroll to next section"
        >
          <div className="w-12 h-1.5 rounded-full bg-slate-300/80 group-hover:bg-slate-400 group-hover:scale-x-110 transition-all duration-300" />
        </div>

        {/* ──────────────────────────────────────────────────────────
            2. COMMITTED TO HELPING OUR CLIENTS SUCCEED (ASYMMETRIC EDITORIAL SPREAD)
        ────────────────────────────────────────────────────────── */}
        <section className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-14 bg-white text-slate-900 overflow-hidden bg-luxury-grid">
          {/* Subtle Ambient Radial Highlight */}
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{
              background: 'radial-gradient(ellipse 60% 45% at 20% 40%, rgba(225,168,89,0.06) 0%, transparent 60%)'
            }}
          />

          <div className="max-w-7xl mx-auto relative z-10">
            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
              
              {/* Left Column: Framed Operational Photography with Editorial Corner Brackets & Badge */}
              <div className="lg:col-span-5 space-y-3">
                <div className="relative rounded-2xl overflow-hidden border border-slate-200 shadow-2xl group">
                  {/* Editorial Corner Crosshairs */}
                  <div className="editorial-corner-tl" />
                  <div className="editorial-corner-br" />

                  {/* Top-Right Micro Tag */}
                  <div className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md px-3 py-1 rounded-full border border-slate-200/90 shadow-sm text-[10px] font-mono font-bold text-slate-800 uppercase tracking-wider">
                    REF: #MFSC-ADV-2026
                  </div>

                  <img 
                    src="/extra-images/pexels-cottonbro-6804068.jpg" 
                    alt="Client Consultation & Strategy Meeting"
                    className="w-full h-[420px] sm:h-[490px] object-cover group-hover:scale-103 transition-transform duration-700" 
                  />

                  {/* Floating Glassmorphic On-Site Badge Over Image */}
                  <div className="absolute bottom-4 left-4 right-4 bg-black/90 backdrop-blur-md border border-white/15 p-4 rounded-xl text-white shadow-2xl flex items-center justify-between">
                    <div className="space-y-0.5 text-left">
                      <div className="text-[10px] font-mono uppercase tracking-wider text-zinc-300 font-bold flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        <span>VERIFIED ON-SITE DEPLOYMENT</span>
                      </div>
                      <div className="text-xs font-bold text-white font-cinzel">
                        Mobile Regional Operations Center
                      </div>
                    </div>
                    <span className="text-[10px] font-mono px-2.5 py-1 rounded bg-white/10 text-white border border-white/20 font-bold shrink-0">
                      E-VERIFY &bull; OSHA
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Column: High-Density Typography & Tabular Operational Specs */}
              <div className="lg:col-span-7 space-y-8 text-left">
                
                <div className="space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-slate-900" />
                    <span className="text-xs text-slate-900 uppercase tracking-wider font-bold">
                      Client Advocacy &amp; Workforce Governance
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-slate-900 leading-tight">
                    Committed To Helping Our Clients Succeed.
                  </h2>
                  <p className="text-base sm:text-lg text-slate-600 font-normal leading-relaxed pt-1">
                    Our client's success is our top priority, and we strive to deliver exceptional staffing support, candidate advocacy, and tailored workforce counsel every step of the way. Trust us to be your reliable workforce partner, committed to achieving your operational goals.
                  </p>
                </div>

                <div className="pt-2 flex flex-wrap gap-4 items-center">
                  <button
                    onClick={() => setActiveTab('business-services')}
                    className="px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer"
                  >
                    <span>Explore Business Solutions</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={openConsultationModal}
                    className="px-6 py-3 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-900 font-mono text-xs uppercase tracking-wider flex items-center gap-2 border border-slate-200 transition-all cursor-pointer"
                  >
                    <span>Schedule Consultation</span>
                  </button>
                </div>

              </div>

            </div>
          </div>
        </section>

      {/* ──────────────────────────────────────────────────────────
          2B. INTERACTIVE DIAGNOSTIC ASSESSMENT STRIP (PURE BLACK THEME)
      ────────────────────────────────────────────────────────── */}
      <section className="relative py-14 px-4 sm:px-8 lg:px-14 bg-black text-white border-t border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-8">
          
          <div className="space-y-3 text-left max-w-2xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              Identify Your Exact Workforce Bottleneck in 180 Seconds.
            </h2>
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-zinc-400 font-mono">
              <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">Onboarding Efficiency</span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">Turnover Metrics</span>
              <span className="px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10">Managerial Bandwidth</span>
            </div>
          </div>

          <div className="w-full sm:w-auto shrink-0 flex items-center justify-center">
            <button
              onClick={() => setActiveTab('assessment')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <span>Workforce Stability Assessment</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          3. PROOF OF CRAFT (WHY MOVING FORWARD SOLUTIONS?)
      ────────────────────────────────────────────────────────── */}
      <section id="why-us-section" className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-14 bg-white text-slate-900 border-t border-slate-200/60 overflow-hidden bg-luxury-grid">
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
            
            {/* Left Column: Editorial Thesis & Executive Card */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-slate-900 leading-tight">
                Why Moving Forward Solutions?
              </h2>

              <p className="text-sm sm:text-base text-slate-600 font-normal leading-relaxed">
                At Moving Forward Solutions Company, we understand that choosing the right staffing and workforce partner is crucial for achieving successful outcomes in your facilities and projects. We firmly believe that our firm stands out from the rest for the following reasons.
              </p>

              {/* Founder Quote Card with Architectural Accent */}
              <div className="shadcn-card-light p-6 space-y-3 relative overflow-hidden bg-slate-50 border border-slate-200 rounded-2xl shadow-sm">
                <div className="absolute top-0 left-0 bottom-0 w-1.5 bg-slate-900" />
                <p className="text-xs sm:text-sm italic text-slate-700 leading-relaxed font-serif-luxury pl-2">
                  &ldquo;No one-size-fits-all quotas. We align our talent pipeline directly with your operational safety protocols, license compliance, and shift schedules.&rdquo;
                </p>
                <div className="text-xs text-slate-500 font-medium pl-2 flex items-center justify-between border-t border-slate-200 pt-2">
                  <span>— Travis &amp; Ebonee Wells</span>
                  <span className="text-[10px] font-mono text-slate-900 font-bold uppercase">Co-Founders</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={openConsultationModal}
                  className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs uppercase tracking-wider flex items-center gap-2 shadow-md transition-all cursor-pointer"
                >
                  <span>Book Consultation With Leadership</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right Column: Operational Proof Checklist & Accordion */}
            <div className="lg:col-span-7 space-y-3.5">
              {operationalProofs.map((item, index) => {
                const isOpen = openAccordion === index;
                return (
                  <div 
                    key={index} 
                    className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                      isOpen 
                        ? 'border-slate-900 bg-slate-50 shadow-md' 
                        : 'border-slate-200 bg-white hover:border-slate-400 shadow-sm'
                    }`}
                  >
                    <button
                      onClick={() => setOpenAccordion(isOpen ? -1 : index)}
                      className="w-full p-5 sm:p-6 flex items-center justify-between text-left group cursor-pointer"
                      aria-expanded={isOpen}
                    >
                      <div className="flex items-center gap-4">
                        <span className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-bold font-mono transition-colors shrink-0 ${
                          isOpen ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'
                        }`}>
                          {item.step}
                        </span>
                        <span className="text-sm sm:text-base font-bold text-slate-900">
                          {item.title}
                        </span>
                      </div>
                      <ChevronDown 
                        className={`w-4 h-4 text-slate-500 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180 text-slate-900' : ''
                        }`} 
                      />
                    </button>

                    <AnimatePresence>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden px-6 pb-6 pt-0 text-sm text-slate-600 leading-relaxed space-y-2.5 border-t border-slate-200 mt-1 pt-3.5 sm:ml-12"
                        >
                          {item.meta && (
                            <div className="text-xs text-slate-800 font-semibold pt-1 font-mono flex items-center gap-1.5">
                              <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                              <span>{item.meta}</span>
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>

          </div>
        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          4. VERIFIED CLIENT TESTIMONIALS (PURE BLACK WITH LUXURY GRID)
      ────────────────────────────────────────────────────────── */}
      <section className="relative py-24 sm:py-32 px-4 sm:px-8 lg:px-14 bg-black text-white border-t border-slate-800 text-center overflow-hidden bg-luxury-grid-dark">
        <div className="max-w-4xl mx-auto space-y-10 relative z-10">
          
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 bg-white/5 px-3.5 py-1 rounded-full border border-white/15">
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              <span className="text-[11px] uppercase tracking-wider text-zinc-300 font-mono font-semibold">
                Client Partner Feedback
              </span>
            </div>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-tight">
              What Our Partners Say
            </h2>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={currentReviewIndex}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.3 }}
              className="p-5 sm:p-10 lg:p-12 space-y-6 text-left max-w-3xl mx-auto shadow-2xl relative overflow-hidden rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-full border border-white/20 overflow-hidden shrink-0 shadow-md">
                    <img 
                      src={reviews[currentReviewIndex].avatar} 
                      alt={reviews[currentReviewIndex].author}
                      className="w-full h-full object-cover" 
                    />
                  </div>
                  <div>
                    <div className="text-base font-bold text-white tracking-wide">
                      {reviews[currentReviewIndex].author}
                    </div>
                    <div className="text-xs text-zinc-400 font-mono">
                      {reviews[currentReviewIndex].title}
                    </div>
                  </div>
                </div>

                <div className="text-white text-sm tracking-widest hidden sm:block">
                  &#9733;&#9733;&#9733;&#9733;&#9733;
                </div>
              </div>

              <p className="text-base sm:text-lg text-zinc-200 leading-relaxed font-serif-luxury italic">
                &ldquo;{reviews[currentReviewIndex].quote}&rdquo;
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-xs text-zinc-400 pt-2 border-t border-white/5 font-mono gap-1">
                <span>Verified Gulf Coast Client Partner</span>
                <span className="text-white font-semibold">Long-Term Placement Tenancy</span>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-2 flex items-center justify-center gap-6">
            <button
              onClick={handlePrevReview}
              className="w-11 h-11 rounded-full bg-white/5 hover:bg-white hover:text-black text-white flex items-center justify-center transition-all cursor-pointer border border-white/10 shadow-md"
              aria-label="Previous Review"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>

            <span className="text-xs text-zinc-400 font-mono">
              {String(currentReviewIndex + 1).padStart(2, '0')} / {String(reviews.length).padStart(2, '0')}
            </span>

            <button
              onClick={handleNextReview}
              className="w-11 h-11 rounded-full bg-white/5 hover:bg-white hover:text-black text-white flex items-center justify-center transition-all cursor-pointer border border-white/10 shadow-md"
              aria-label="Next Review"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </div>
      </section>

      {/* End of sliding content container */}
      </div>

    </div>
  );
}
