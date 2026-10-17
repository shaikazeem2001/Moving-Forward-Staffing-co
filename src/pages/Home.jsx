import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView, useScroll, useTransform } from 'framer-motion';
import { 
  ChevronDown, 
  Play, 
  Volume2, 
  Maximize, 
  Settings, 
  ArrowLeft, 
  ArrowRight, 
  Check,
  Laptop,
  Building2,
  TrendingUp,
  ShieldCheck,
  CheckCircle2,
  Award,
  Scale,
  HeartPulse,
  FileCheck,
  RotateCw,
  Pause,
  HardHat,
  Clock,
  ArrowUpRight,
  FileText
} from 'lucide-react';
import { BLUEPRINT_TESTIMONIALS } from '../data/companyData';
import HowWeCanHelpHelix from '../components/HowWeCanHelpHelix';

// ── KEYBOARD TYPEWRITER HOOK ──
function useTypewriter({
  text = "what do you need to move forward",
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

// ── ROLLING DIAL / ODOMETER TUMBLER DIGIT COMPONENT ──
function DialDigit({ char, isInView, delay = 0, isGold = false }) {
  const num = parseInt(char, 10);
  const isDigit = !isNaN(num) && char !== ' ';

  const textColorClass = isGold ? "text-slate-900 dark:text-white" : "text-slate-900";

  if (!isDigit) {
    return (
      <span className={`inline-flex items-center justify-center leading-none ${char === '.' ? 'w-[0.25em]' : 'w-[0.45em]'} ${textColorClass}`}>
        {char}
      </span>
    );
  }

  // 3 complete cycles of 0-9 (30 items total).
  // Travels 20 positions to land on 20 + targetDigit with mechanical momentum.
  const digitsList = [
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9,
    0, 1, 2, 3, 4, 5, 6, 7, 8, 9
  ];
  const targetIndex = 20 + num;

  return (
    <span className={`relative inline-block h-[1.25em] w-[0.62em] overflow-hidden align-middle select-none ${textColorClass}`}>
      {/* Top & bottom subtle cylinder gradient fade for 3D dial tumbler look */}
      <span className="pointer-events-none absolute inset-x-0 top-0 h-1.5 sm:h-2 bg-gradient-to-b from-white via-white/80 to-transparent z-10" />
      <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1.5 sm:h-2 bg-gradient-to-t from-white via-white/80 to-transparent z-10" />

      <motion.span
        className="flex flex-col absolute left-0 right-0 top-0 font-mono"
        initial={{ y: "0%" }}
        animate={{ y: isInView ? `-${(targetIndex / digitsList.length) * 100}%` : "0%" }}
        transition={{
          duration: 1.8 + delay * 0.12,
          ease: [0.16, 1, 0.3, 1], // Decelerating tumbler friction
        }}
      >
        {digitsList.map((d, i) => (
          <span 
            key={i} 
            className="h-[1.25em] flex items-center justify-center leading-none text-center"
          >
            {d}
          </span>
        ))}
      </motion.span>
    </span>
  );
}

function DialCounter({ text, suffix = "", isInView, highlightAfterSlash = false }) {
  const characters = text.split('');
  let pastSlash = false;

  return (
    <span className="inline-flex items-center font-mono font-bold tracking-tight">
      {characters.map((char, idx) => {
        if (char === '/') {
          pastSlash = true;
        }
        const isGold = highlightAfterSlash && (char === '/' || pastSlash);
        return (
          <DialDigit
            key={idx}
            char={char}
            isInView={isInView}
            delay={idx}
            isGold={isGold}
          />
        );
      })}
      {suffix && (
        <span className="text-slate-900 dark:text-white ml-0.5">{suffix}</span>
      )}
    </span>
  );
}

// ── AWARD WINNING STANDARDS DATA & ROLLING DIAL COMPONENT ──
const AWARD_STANDARDS = [
  {
    num: "01",
    tag: "OSHA COMPLIANCE",
    title: "OSHA 1910 / 1926",
    subtitle: "Certified Site Safety & Federal Protocol",
    description: "Strict adherence to general industry and construction safety protocols, certified PPE enforcement, and proactive on-site hazard containment across Alabama and Gulf Coast facilities.",
    authority: "U.S. Department of Labor / OSHA",
    stat: "Zero-Deficiency Protocol",
    badge: "Certified Site Safety",
    icon: ShieldCheck
  },
  {
    num: "02",
    tag: "FEDERAL CLEARANCE",
    title: "E-Verify Federal Partner",
    subtitle: "DHS & SSA Pre-Employment Verification",
    description: "Direct real-time integration with DHS and SSA databases ensuring 100% legal right-to-work verification prior to candidate assignment with comprehensive Form I-9 clearance.",
    authority: "U.S. Citizenship & Immigration (USCIS)",
    stat: "100% I-9 Clearance",
    badge: "Designated Agent",
    icon: CheckCircle2
  },
  {
    num: "03",
    tag: "TALENT GOVERNANCE",
    title: "SHRM Aligned Standards",
    subtitle: "Ethical HR Management & Retention",
    description: "Workforce governance benchmarked against Society for Human Resource Management ethics, transparent compensation structures, and proven employee retention models.",
    authority: "SHRM Standards Board",
    stat: "Top 5% Regional Retention",
    badge: "HR Best Practices",
    icon: Award
  },
  {
    num: "04",
    tag: "CIVIL RIGHTS COMPLIANCE",
    title: "Equal Opportunity Employer",
    subtitle: "Title VII Defensible Hiring Procedures",
    description: "Defensible, merit-based candidate assessment and placement frameworks guaranteeing equal access across all federally protected classes without institutional bias.",
    authority: "EEOC Regulatory Framework",
    stat: "100% Defensible Sourcing",
    badge: "Title VII Defensible",
    icon: Scale
  },
  {
    num: "05",
    tag: "CLINICAL CREDENTIALING",
    title: "Alabama Board of Nursing",
    subtitle: "Primary-Source Licensure Verification",
    description: "Continuous real-time primary-source verification of active nursing and healthcare credentials, multistate licensure validation, and zero-latency background audits.",
    authority: "State Regulatory Boards",
    stat: "< 24hr Credential Cleared",
    badge: "Primary Audited",
    icon: HeartPulse
  },
  {
    num: "06",
    tag: "LIABILITY PROTECTION",
    title: "Statutory W-2 Shield",
    subtitle: "Complete Employer of Record Protection",
    description: "Complete employer liability coverage, managing federal/state tax remittances, unemployment insurance, and robust statutory workers' compensation protection.",
    authority: "Statutory Employer Framework",
    stat: "Full Statutory Coverage",
    badge: "Comprehensive Shield",
    icon: FileCheck
  }
];

function StandardsDialWheel({
  standards,
  activeIndex,
  onSelectIndex,
  isRolling,
  setIsRolling
}) {
  const cx = -20; // Center X of arc
  const cy = 290; // Center Y of arc (half of 580)
  const radius = 295; // Radius of arc - Made bigger & clean
  const angleStep = 28; // Angular degrees between each standard

  return (
    <div 
      className="relative w-full h-[520px] sm:h-[580px] flex items-center select-none overflow-visible"
      onMouseEnter={() => setIsRolling(false)}
      onMouseLeave={() => setIsRolling(true)}
    >
      {/* SVG Arc Guide Line */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none overflow-visible">
        <path
          d={`M ${cx + radius * Math.cos((-72 * Math.PI) / 180)} ${cy + radius * Math.sin((-72 * Math.PI) / 180)} A ${radius} ${radius} 0 0 1 ${cx + radius * Math.cos((72 * Math.PI) / 180)} ${cy + radius * Math.sin((72 * Math.PI) / 180)}`}
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="2"
          strokeDasharray="4 4"
        />
      </svg>

      {/* Rotating Dial Items along the Arc */}
      <div className="relative w-full h-full">
        {standards.map((item, idx) => {
          let diff = idx - activeIndex;
          while (diff < -standards.length / 2) diff += standards.length;
          while (diff > standards.length / 2) diff -= standards.length;

          const isActive = diff === 0;
          const isNear = Math.abs(diff) <= 2;
          const angleDeg = diff * angleStep;
          const angleRad = (angleDeg * Math.PI) / 180;

          const x = cx + radius * Math.cos(angleRad);
          const y = cy + radius * Math.sin(angleRad);
          const rotDeg = angleDeg * 0.7; // Tangent rotation tilt matching curve

          const opacity = isActive ? 1 : Math.abs(diff) === 1 ? 0.45 : Math.abs(diff) === 2 ? 0.22 : 0;
          const scale = isActive ? 1.08 : 0.88;

          if (!isNear && !isActive) return null;

          return (
            <motion.div
              key={item.num}
              onClick={() => onSelectIndex(idx)}
              className="absolute left-0 top-0 cursor-pointer group"
              initial={false}
              animate={{
                x: x - 6,
                y: y - 28,
                rotate: rotDeg,
                opacity: opacity,
                scale: scale,
              }}
              transition={{
                duration: 0.75,
                ease: [0.16, 1, 0.3, 1], // Decelerating mechanical tumbler easing
              }}
              style={{
                transformOrigin: "left center",
              }}
            >
              {/* Tick Dot on Arc Line */}
              <div className="absolute -left-2.5 top-1/2 -translate-y-1/2 flex items-center justify-center">
                <div 
                  className={`rounded-full transition-all duration-300 ${
                    isActive 
                      ? "w-4 h-4 bg-slate-900 ring-4 ring-slate-300 shadow-lg" 
                      : "w-2.5 h-2.5 bg-slate-300 group-hover:bg-slate-600"
                  }`} 
                />
              </div>

              {/* Number and Label Row */}
              <div className="flex items-center gap-5 pl-5">
                {/* Dial Number (Technical monospaced typography with slashed-zero) */}
                <span 
                  className={`font-mono font-black tracking-tight transition-colors duration-300 ${
                    isActive 
                      ? "text-5xl sm:text-6xl text-slate-900 drop-shadow-sm" 
                      : "text-2xl sm:text-3xl text-slate-300 font-semibold group-hover:text-slate-500"
                  }`}
                  style={{ fontFeatureSettings: "'zero' 1" }}
                >
                  {item.num}
                </span>

                {/* Active Item Title & Subtitle Beside the Dial Number */}
                {isActive && (
                  <motion.div
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.35, delay: 0.08 }}
                    className="space-y-0.5 text-left max-w-[240px] sm:max-w-[280px]"
                  >
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-widest font-mono">
                      {item.tag}
                    </div>
                    <div className="text-base sm:text-lg font-bold text-slate-900 leading-snug font-cinzel">
                      {item.title}
                    </div>
                    <div className="text-xs text-slate-500 leading-tight hidden sm:block">
                      {item.subtitle}
                    </div>
                  </motion.div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Step Indicator (bottom-left) - Clean and Minimal */}
      <div className="absolute bottom-2 left-4 text-xs font-mono text-slate-400">
        <span className="font-bold text-slate-900 text-sm">{standards[activeIndex].num}</span> / {String(standards.length).padStart(2, '0')}
      </div>
    </div>
  );
}

// ── 3D STACKED DECK COMPONENT (IMAGE 4 DESIGN: SLIDING DOWN DECK CARDS) ──
function StandardsStackedDeck({
  standards,
  activeIndex,
  onSelectIndex
}) {
  const activeStandard = standards[activeIndex];

  // 3 preview cards stacked in 3D perspective behind the active card
  const stackOffsets = [
    { y: -36, scale: 0.88, zIndex: 1, opacity: 0.35, blur: 'blur-[1px]' },
    { y: -26, scale: 0.92, zIndex: 2, opacity: 0.55, blur: 'blur-[0.5px]' },
    { y: -14, scale: 0.96, zIndex: 3, opacity: 0.8, blur: 'blur-0' }
  ];

  return (
    <div className="space-y-6 text-left pl-0 lg:pl-2">
      {/* Section Header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-slate-900" />
          <span className="text-xs uppercase tracking-wider font-bold text-slate-700 block font-mono">
            Recognized Standards &amp; Compliance
          </span>
        </div>
        <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-slate-900 leading-tight">
          Award Winning Standards<span className="text-slate-400">.</span>
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 font-normal leading-relaxed">
          Our commitment to excellence and unwavering dedication to our clients have earned us prestigious accolades across the Gulf Coast staffing industry.
        </p>
      </div>

      {/* 3D Stacked Deck Container (Image 4 Design) */}
      <div className="relative pt-10 pb-2 select-none" style={{ perspective: '1200px' }}>
        
        {/* Background Stacked Card Layers in 3D Perspective (receding upward like Image 4) */}
        {stackOffsets.map((layer, idx) => {
          const targetIndex = (activeIndex + (idx + 1)) % standards.length;
          const previewStd = standards[targetIndex];
          const isLime = idx % 2 === 1;

          return (
            <div
              key={`stack-layer-${idx}`}
              className={`absolute left-0 right-0 top-0 h-[360px] rounded-[32px] border border-slate-200/90 bg-white shadow-lg pointer-events-none transition-all duration-500 overflow-hidden ${layer.blur}`}
              style={{
                transform: `translateY(${layer.y}px) scale(${layer.scale})`,
                zIndex: layer.zIndex,
                opacity: layer.opacity,
              }}
            >
              {/* Colored top rim of stacked card */}
              <div className={`h-2.5 w-full ${isLime ? 'bg-[#a3e635]' : 'bg-slate-900'} opacity-80`} />
              <div className="px-7 py-2.5 flex items-center justify-between border-b border-slate-100">
                <span className="text-[10px] font-mono font-bold text-slate-500">
                  STANDARD {previewStd.num}
                </span>
                <span className="text-[10px] font-mono text-slate-400 truncate max-w-[150px]">
                  {previewStd.title}
                </span>
              </div>
            </div>
          );
        })}

        {/* Foreground Active Standard Card: SLIDES DOWN on rotation (Image 4) */}
        <div className="relative z-10">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeStandard.num}
              initial={{ y: -80, opacity: 0, scale: 0.94 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 80, opacity: 0, scale: 1.02 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-[32px] border border-slate-300/80 bg-white shadow-2xl relative overflow-hidden flex flex-col justify-between"
            >
              {/* Image 2 Style Color Box Header for Active Card */}
              <div className="bg-slate-950 text-white px-4 sm:px-8 py-3.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
                <div className="flex items-center gap-2.5">
                  <span className="w-2 h-2 rounded-full bg-[#a3e635] animate-pulse" />
                  <span>STANDARD {activeStandard.num} OF 06</span>
                </div>
                <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-white text-[10px] tracking-wider border border-white/20 font-bold">
                  {activeStandard.badge}
                </span>
              </div>

              {/* Card Body Content */}
              <div className="p-5 sm:p-8 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-12 h-12 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 shrink-0 shadow-inner">
                    {React.createElement(activeStandard.icon, { className: "w-6 h-6 stroke-[2]" })}
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-cinzel leading-tight">
                      {activeStandard.title}
                    </h3>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">
                      {activeStandard.subtitle}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans pt-1">
                  {activeStandard.description}
                </p>

                <div className="pt-3 sm:pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-2 sm:gap-3">
                  <div className="text-[11px] text-slate-500 font-sans">
                    Regulatory Framework: <strong className="text-slate-900 font-semibold">{activeStandard.authority}</strong>
                  </div>
                  <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-[#a3e635]/20 text-slate-950 text-[10px] font-mono font-bold border border-[#a3e635]/40">
                    {activeStandard.stat}
                  </span>
                </div>
              </div>

              {/* Bottom Translucent Glowing Cradle Tray (Image 4 dock) */}
              <div className="h-2.5 w-full bg-gradient-to-r from-slate-200 via-amber-200/50 to-[#a3e635]/60" />
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

      {/* Direct Standards Selector Bar with 2s indicator */}
      <div className="space-y-2.5 pt-2">
        <div className="text-[11px] uppercase tracking-wider text-slate-400 font-mono font-semibold flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Direct Standards Selection &bull; 2s Cycle
          </span>
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                onSelectIndex((activeIndex - 1 + standards.length) % standards.length);
              }}
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-950 hover:text-white text-slate-700 flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              aria-label="Previous standard"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => {
                onSelectIndex((activeIndex + 1) % standards.length);
              }}
              className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-950 hover:text-white text-slate-700 flex items-center justify-center cursor-pointer transition-colors shadow-sm"
              aria-label="Next standard"
            >
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
          {standards.map((std, idx) => {
            const isCurrent = idx === activeIndex;
            return (
              <button
                key={std.num}
                onClick={() => onSelectIndex(idx)}
                className={`py-2 px-1.5 rounded-xl border text-center transition-all cursor-pointer ${
                  isCurrent
                    ? "bg-slate-950 text-white border-slate-950 shadow-md font-bold ring-1 ring-slate-900"
                    : "bg-white border-slate-200 hover:bg-slate-50 text-slate-600 shadow-xs"
                }`}
              >
                <div className="text-xs font-mono font-bold">{std.num}</div>
                <div className="text-[10px] truncate px-0.5 font-sans">
                  {std.title.split(' ')[0]}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default function Home({ setActiveTab, openConsultationModal }) {
  // Ref & InView observer for Section 2 Dial Tumbler Counters
  const metricsRef = useRef(null);
  const isMetricsInView = useInView(metricsRef, { once: true, amount: 0.1 });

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

  // Rolling Dial Wheel State for Award Winning Standards
  const [activeStandardIndex, setActiveStandardIndex] = useState(0);
  const [isDialRolling, setIsDialRolling] = useState(true);

  // Auto-roll standards dial every 2.0 seconds (Image 4 synchronized sliding deck)
  useEffect(() => {
    if (!isDialRolling) return;
    const interval = setInterval(() => {
      setActiveStandardIndex((prev) => (prev + 1) % AWARD_STANDARDS.length);
    }, 2000);
    return () => clearInterval(interval);
  }, [isDialRolling]);

  // Keyboard Typewriter for Hero Headline
  const displayText = useTypewriter({
    text: "what do you need to move forward",
    typingSpeed: 75,
    deletingSpeed: 35,
    pauseDuration: 2000,
  });

  // Practice Areas Interactive Inspection Tab
  const [selectedPracticeIndex, setSelectedPracticeIndex] = useState(0);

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

  const practiceData = [
    {
      id: "healthcare",
      code: "MFSC-MED-01",
      icon: HeartPulse,
      badge: "Clinical Backfill",
      title: "Clinical & Healthcare Staffing",
      headline: "Rapid clinical backfill with 100% Alabama Board of Nursing verified credentials.",
      roles: ["Registered Nurses (Telemetry, ER, Med-Surg)", "Licensed Practical Nurses (LPNs)", "Certified Nursing Assistants (CNAs)", "Clinical Lab & Phlebotomy Technicians"],
      metrics: [
        { label: "Dispatch Response", value: "< 4 Hours", sub: "Emergency backfill window" },
        { label: "License Verification", value: "100%", sub: "Primary-source verified" },
        { label: "Compliance Standard", value: "Audit Ready", sub: "AHCA / Joint Commission aligned" }
      ],
      description: "We deploy verified clinicians to acute hospitals, long-term care facilities, and regional healthcare networks across Mobile and Baldwin counties. Every clinician carries verified BLS/ACLS credentials, cleared 10-panel toxicology, and comprehensive background screening prior to arriving on shift."
    },
    {
      id: "construction",
      code: "MFSC-IND-02",
      icon: HardHat,
      badge: "Industrial Craft",
      title: "Commercial Construction & Skilled Trades",
      headline: "OSHA-certified commercial tradespeople ready for heavy industrial, civil, and commercial projects.",
      roles: ["Certified Journeymen Electricians", "Commercial Framing & Trim Carpenters", "HVAC Mechanics & Sheet Metal Techs", "OSHA 30 On-Site Safety Supervisors"],
      metrics: [
        { label: "Safety Standard", value: "OSHA 10 / 30", sub: "Mandatory on-site badging" },
        { label: "Talent Bench", value: "320+ Pros", sub: "Vetted industrial craftsmen" },
        { label: "Coverage", value: "100% Insured", sub: "Full workers' comp liability" }
      ],
      description: "Direct labor dispatch for Gulf Coast commercial general contractors. We supply project-tested tradespeople vetted for tool proficiency, blueprint literacy, and strict safety compliance, managing payroll tax, workers' compensation insurance, and safety certifications."
    },
    {
      id: "fractional-hr",
      code: "MFSC-FHR-03",
      icon: Scale,
      badge: "Workforce Gov",
      title: "Fractional HR & Workforce Governance",
      headline: "Senior HR executive leadership and compliance infrastructure without full-time executive overhead.",
      roles: ["Workforce Compliance & FLSA Audits", "I-9 & E-Verify Federal Alignment", "Employee Handbook & Safety Policies", "Benefits & Payroll Architecture"],
      metrics: [
        { label: "Cost Efficiency", value: "62% Savings", sub: "vs full-time HR executive hire" },
        { label: "Audit Readiness", value: "100%", sub: "DOL & EEOC defensible" },
        { label: "Contract Flexibility", value: "Monthly", sub: "Zero long-term lock-in" }
      ],
      description: "Designed for mid-market Gulf Coast enterprises scaling from 20 to 250 personnel. Our fractional executives implement rigorous onboarding protocols, defensible disciplinary frameworks, OSHA record-keeping, and scalable talent pipeline architecture."
    },
    {
      id: "career-coaching",
      code: "MFSC-EXEC-04",
      icon: Award,
      badge: "Confidential",
      title: "Executive Search & Career Advisory",
      headline: "Strategic placement and executive advocacy connecting Gulf Coast professionals with enterprise leadership.",
      roles: ["Confidential Executive Search", "Industrial & Facility Plant Managers", "Nursing Directors & Clinical Leads", "Resume Restructuring & Interview Prep"],
      metrics: [
        { label: "Retention Rate", value: "98.4%", sub: "12-month placement tenure" },
        { label: "Candidate Pipeline", value: "500+ Active", sub: "Regional Gulf Coast network" },
        { label: "Confidentiality", value: "Strict NDA", sub: "Direct executive routing" }
      ],
      description: "Advocating for ambitious professionals and employers seeking mission-critical talent. We conduct rigorous behavioral assessments, competency evaluations, and direct executive introductions that produce long-term, high-impact career alignments."
    }
  ];

  const operationalProofs = [
    {
      step: "01",
      title: "Client-Centered Scoping Protocol",
      content: "We tailor every staffing engagement and talent placement to your unique operational timelines, culture, and safety requirements. No one-size-fits-all quotas.",
      meta: "Requisition verified within 60 minutes"
    },
    {
      step: "02",
      title: "Primary-Source Credential Verification",
      content: "Every candidate undergoes comprehensive background screening, license verifications, and safety compliance checks before arriving on your job site or facility.",
      meta: "Alabama Board of Nursing & OSHA 1926 primary verification"
    },
    {
      step: "03",
      title: "24/7 Direct Operational Dispatch",
      content: "Whether responding to emergency medical shortages or rapid commercial project expansions, our 24/7 on-call dispatch team ensures dependable coverage with zero downtime.",
      meta: "< 4-hour emergency clinician dispatch window"
    },
    {
      step: "04",
      title: "Complete Employer Liability Protection",
      content: "We shoulder statutory employer liability, including W-2 payroll administration, federal/state withholding, unemployment insurance, and workers' compensation coverage.",
      meta: "Full statutory W-2 & general liability coverage"
    },
    {
      step: "05",
      title: "Founder-Direct Executive Advocacy",
      content: "Direct executive governance by Travis & Ebonee Wells. We maintain a verified 98.4% 12-month placement tenure benchmark across our healthcare and commercial network.",
      meta: "98.4% verified 12-month placement tenure"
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
          
          {/* Full-width Natural Team Photography Background (Zero Blur, Zero White Effect) */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
            <img 
              src="/extra-images/hr.jpg" 
              alt="MFSC Executive Workforce Strategy & Fractional HR Team" 
              className="w-full h-full object-cover object-center"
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

            {/* Large 98.4% Retention Metric Display with MFSC Logo Directly Below */}
            <div className="pt-2 sm:pt-4 flex flex-col items-center justify-center text-center">
              <div className="text-3xl sm:text-5xl md:text-6xl font-serif-luxury font-black text-[#FAF7F2] tracking-tight leading-none drop-shadow-[0_3px_12px_rgba(0,0,0,0.9)]">
                98.4%
              </div>
              <div className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.25em] text-[#FAF7F2]/90 font-bold mt-1.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]">
                Retention
              </div>
              
              {/* MFSC Logo with Background Below 98.4 */}
              <div className="mt-2.5 sm:mt-3.5 w-12 h-12 sm:w-16 sm:h-16 rounded-full overflow-hidden border-2 border-white/80 shadow-2xl p-0.5 bg-white flex items-center justify-center hover:scale-105 transition-transform duration-300">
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

                {/* High-Density Tabular Specification Matrix (Shadcn Card Style) */}
                <div ref={metricsRef} className="space-y-3">
                  
                  {/* Metric 1 */}
                  <div className="shadcn-card-light p-4.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 sm:w-1/3">
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500 block">
                        SPEC 01 &bull; TENURE
                      </span>
                      <div className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                        Retention Metric
                      </div>
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight sm:w-1/3">
                      <DialCounter text="98.4" suffix="%" isInView={isMetricsInView} />
                    </div>
                    <div className="text-xs text-slate-500 leading-snug sm:w-1/3 border-t sm:border-t-0 sm:border-l border-slate-100 pt-2 sm:pt-0 sm:pl-4">
                      Measured 90-day retention across medical &amp; commercial facility placements.
                    </div>
                  </div>

                  {/* Metric 2 */}
                  <div className="shadcn-card-light p-4.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 sm:w-1/3">
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500 block">
                        SPEC 02 &bull; BENCH CAPACITY
                      </span>
                      <div className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                        Active Talent Bench
                      </div>
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight sm:w-1/3">
                      <DialCounter text="540" suffix="+" isInView={isMetricsInView} />
                    </div>
                    <div className="text-xs text-slate-500 leading-snug sm:w-1/3 border-t sm:border-t-0 sm:border-l border-slate-100 pt-2 sm:pt-0 sm:pl-4">
                      Primary-source verified professionals ready for rapid on-site deployment.
                    </div>
                  </div>

                  {/* Metric 3 */}
                  <div className="shadcn-card-light p-4.5 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="space-y-1 sm:w-1/3">
                      <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-slate-500 block">
                        SPEC 03 &bull; RAPID DISPATCH
                      </span>
                      <div className="text-sm font-bold text-slate-900 uppercase tracking-wide">
                        Operational Dispatch
                      </div>
                    </div>
                    <div className="text-3xl sm:text-4xl font-black text-slate-900 font-mono tracking-tight sm:w-1/3">
                      <DialCounter text="24/7/365" highlightAfterSlash isInView={isMetricsInView} />
                    </div>
                    <div className="text-xs text-slate-500 leading-snug sm:w-1/3 border-t sm:border-t-0 sm:border-l border-slate-100 pt-2 sm:pt-0 sm:pl-4">
                      Direct on-call dispatch desk with under 4-hour emergency response window.
                    </div>
                  </div>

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
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-white" />
              <span className="text-xs uppercase tracking-wider text-zinc-400 font-mono font-semibold">
                Workforce Diagnostic Tool
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
              Identify Your Exact Workforce Bottleneck in 180 Seconds.
            </h2>
            <div className="flex flex-wrap gap-2 pt-1 text-xs text-zinc-400 font-mono">
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Clinical Coverage</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">OSHA Compliance</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Fractional HR</span>
              <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10">Retention Audit</span>
            </div>
          </div>

          <div className="w-full sm:w-auto shrink-0 flex items-center justify-center">
            <button
              onClick={() => setActiveTab('assessment')}
              className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer"
            >
              <span>RUN DIAGNOSTIC ASSESSMENT</span>
              <ArrowRight className="w-4 h-4 ml-1" />
            </button>
          </div>

        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          3. PRACTICE AREAS (IMAGE 1 3D PENCIL / HELICAL RIBBON SHOWCASE)
      ────────────────────────────────────────────────────────── */}
      <HowWeCanHelpHelix 
        practiceData={practiceData}
        selectedIndex={selectedPracticeIndex}
        onSelectIndex={setSelectedPracticeIndex}
        setActiveTab={setActiveTab}
      />

      {/* ──────────────────────────────────────────────────────────
          4. PROOF OF CRAFT (WHY MOVING FORWARD SOLUTIONS?)
      ────────────────────────────────────────────────────────── */}
      <section id="why-us-section" className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-14 bg-white text-slate-900 border-t border-slate-200/60 overflow-hidden bg-luxury-grid">
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-start">
            
            {/* Left Column: Editorial Thesis & Executive Card */}
            <div className="lg:col-span-5 space-y-6 text-left">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-slate-900" />
                <span className="text-xs uppercase tracking-wider font-bold text-slate-900 block">
                  Workforce Governance &amp; Assurance
                </span>
              </div>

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

              {/* 4 Quick Assurance Pills (Monochrome black/white theme) */}
              <div className="grid grid-cols-2 gap-2 pt-1 text-[11px] font-medium text-slate-700">
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                  <Check className="w-3.5 h-3.5 text-slate-900 shrink-0" />
                  <span>Statutory W-2 Shield</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                  <Check className="w-3.5 h-3.5 text-slate-900 shrink-0" />
                  <span>Primary-Source Audited</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                  <Check className="w-3.5 h-3.5 text-slate-900 shrink-0" />
                  <span>24/7 On-Call Dispatch</span>
                </div>
                <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200">
                  <Check className="w-3.5 h-3.5 text-slate-900 shrink-0" />
                  <span>AHCA &amp; OSHA Ready</span>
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
                          <p>{item.content}</p>
                          <div className="text-xs text-slate-800 font-semibold pt-1 font-mono flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-slate-900" />
                            <span>{item.meta}</span>
                          </div>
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
          5. MEET THE PROS / EXECUTIVE LEADERSHIP (WHITE TOP / NAVY BOTTOM)
      ────────────────────────────────────────────────────────── */}
      <section id="leadership-section" className="relative overflow-hidden">
        
        {/* TOP PORTION: Executive Founders (CRISP LIGHT SLATE WITH EDITORIAL FRAMES) */}
        <div className="py-20 sm:py-28 px-4 sm:px-8 lg:px-14 bg-[#f8fafc] text-slate-900 border-t border-slate-200/60 overflow-hidden bg-luxury-grid">
          <div className="max-w-7xl mx-auto space-y-12 relative z-10">
            
            <div className="flex flex-col sm:flex-row sm:items-end justify-between border-b border-slate-200/80 pb-4 gap-4">
              <div className="space-y-1 text-left">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-slate-900" />
                  <span className="text-xs uppercase tracking-wider text-slate-900 font-bold block">
                    Executive Leadership
                  </span>
                </div>
                <h2 className="font-serif-luxury text-3xl sm:text-5xl font-light text-slate-900">
                  Our Leadership.
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-slate-500 max-w-md text-left sm:text-right">
                Practicing healthcare and industrial leaders dedicated to client operational integrity.
              </p>
            </div>

            {/* 2 Top Leadership Cards (Asymmetric Editorial Bento Grid with Image 2 Color Box Headers) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Card 1: Travis Wells (Featured 7-Col) */}
              <div className="lg:col-span-7 bg-white rounded-[32px] border border-slate-200/90 shadow-xl overflow-hidden text-left relative group flex flex-col justify-between">
                {/* Image 2 Top Color Box Header */}
                <div className="bg-slate-900 text-white px-6 sm:px-8 py-3 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-white" />
                    <span>Founder &amp; Owner</span>
                  </div>
                  <span className="text-[10px] font-mono tracking-wider opacity-70">DIR-ID: #MFSC-TW-01</span>
                </div>

                <div className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="h-[340px] sm:h-[400px] rounded-2xl bg-slate-900 overflow-hidden relative shadow-inner border border-slate-200/80">
                    <img 
                      src="/team/Brand Identity/Team Headshots/Travis Wells.PNG" 
                      alt="Travis Wells - Founder / Owner"
                      className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="bg-black/85 backdrop-blur-md text-white border border-white/15 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold font-mono flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-zinc-300" />
                        <span>OSHA 30 Safety Director</span>
                      </span>
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/30 font-bold backdrop-blur-md">
                        15+ YRS EXP
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-baseline justify-between border-b border-slate-100 pb-2">
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight text-slate-900 font-cinzel">
                          Travis Wells
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400">Gulf Coast Workforce Director</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
                        Executive Member
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      Directs commercial construction staffing, industrial safety protocols, and trade labor deployment across Mobile and Baldwin counties. Over 15 years overseeing Gulf Coast civil and industrial craft labor.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 2: Ebonee Wells (Accent 5-Col - Image 2 LIME GREEN Color Box Header) */}
              <div className="lg:col-span-5 bg-white rounded-[32px] border border-slate-200/90 shadow-xl overflow-hidden text-left relative group flex flex-col justify-between">
                {/* Image 2 Top Color Box Header - LIME GREEN for Second Text */}
                <div className="bg-[#a3e635] text-black px-6 sm:px-8 py-3 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
                  <div className="flex items-center gap-2">
                    <HeartPulse className="w-3.5 h-3.5 text-black" />
                    <span>Co-Founder &amp; COO</span>
                  </div>
                  <span className="text-[10px] font-mono tracking-wider text-black/75">DIR-ID: #MFSC-EW-02</span>
                </div>

                <div className="p-7 sm:p-9 space-y-5 flex-1 flex flex-col justify-between">
                  <div className="h-[340px] sm:h-[400px] rounded-2xl bg-slate-900 overflow-hidden relative shadow-inner border border-slate-200/80">
                    <img 
                      src="/team/Brand Identity/Team Headshots/Ebonee Wells.PNG" 
                      alt="Ebonee Wells - Co-Founder & COO"
                      className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <span className="bg-black/85 backdrop-blur-md text-white border border-white/15 px-3 py-1.5 rounded-full text-xs uppercase tracking-wider font-semibold font-mono flex items-center gap-1.5">
                        <HeartPulse className="w-3.5 h-3.5 text-zinc-300" />
                        <span>Registered Nurse, BSN</span>
                      </span>
                      <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/20 text-white border border-white/30 font-bold backdrop-blur-md">
                        BOARD VERIFIED
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2">
                    <div className="flex items-baseline justify-between border-b border-slate-100 pb-2">
                      <div>
                        <h3 className="text-2xl font-bold tracking-tight text-slate-900 font-cinzel">
                          Ebonee Wells
                        </h3>
                        <span className="text-[11px] font-mono text-slate-400">Clinical Healthcare Director</span>
                      </div>
                      <span className="text-xs font-mono font-bold text-slate-700 uppercase tracking-wider">
                        Executive Member
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-1">
                      Practicing clinical nurse overseeing healthcare vetting rigor, nursing credentials, and fractional HR execution. Ensures every clinical placement meets Joint Commission and AHCA compliance standards.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

        {/* BOTTOM PORTION: Firm Story & Staffing Directors (PURE BLACK WITH LUXURY GRID) */}
        <div className="bg-black text-white py-20 px-4 sm:px-8 lg:px-14 border-t border-slate-800 overflow-hidden bg-luxury-grid-dark">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
            
            {/* Left Column: About Our Firm Copy & Pill Button */}
            <div className="lg:col-span-4 space-y-6 text-left">
              <div className="flex items-center gap-2">
                <span className="luxury-pill-badge">
                  Regional Footprint
                </span>
              </div>
              <h3 className="font-serif-luxury text-2xl sm:text-4xl font-light text-white leading-tight">
                Rooted in Mobile. Deployed Across the Gulf Coast.
              </h3>
              <p className="text-sm text-zinc-400 font-normal leading-relaxed">
                We're one of the leading workforce and talent strategy firms in Mobile, AL. With a solid reputation built on years of successful placements and satisfied clients, our firm has established itself as a trusted name in the industry.
              </p>
              <button
                onClick={() => setActiveTab('about')}
                className="luxury-btn-primary flex items-center gap-2 cursor-pointer"
              >
                <span>ABOUT OUR FIRM</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Columns: Dorianna & Jamiea Cards (Asymmetric Bento 7:5 with Image 2 Color Box Headers) */}
            <div className="lg:col-span-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
              
              {/* Card 3: Dorianna Cochran (7-Col) */}
              <div className="lg:col-span-7 bg-[#101014] rounded-[28px] border border-white/10 hover:border-white/25 overflow-hidden text-left relative group flex flex-col justify-between transition-all">
                {/* Image 2 Top Color Box Header */}
                <div className="bg-white text-black px-5 py-2.5 flex items-center justify-between font-mono text-[10px] font-bold tracking-widest uppercase shadow-sm">
                  <span>Director of Staffing</span>
                  <span className="text-[9px] opacity-70">HEALTHCARE LEAD</span>
                </div>

                <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="h-[280px] sm:h-[320px] rounded-2xl bg-zinc-900 overflow-hidden relative border border-white/10">
                    <img 
                      src="/team/Brand Identity/Team Headshots/Dorianna Cochran.PNG" 
                      alt="Dorianna Cochran - Director of Staffing"
                      className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-white/10">
                      Clinical Sourcing Lead
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between border-b border-white/10 pb-1.5">
                      <h4 className="text-base font-bold uppercase tracking-wider text-white font-cinzel">
                        Dorianna Cochran
                      </h4>
                      <span className="text-xs text-zinc-400 font-semibold font-mono">Operations</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                      Specializing in rapid healthcare placement, client onboarding, and clinical credential verifications across Gulf facilities.
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4: Jamiea Porter (5-Col - Image 2 LIME GREEN Color Box Header) */}
              <div className="lg:col-span-5 bg-[#101014] rounded-[28px] border border-white/10 hover:border-white/25 overflow-hidden text-left relative group flex flex-col justify-between transition-all">
                {/* Image 2 Top Color Box Header - LIME GREEN for Second Text */}
                <div className="bg-[#a3e635] text-black px-5 py-2.5 flex items-center justify-between font-mono text-[10px] font-bold tracking-widest uppercase shadow-sm">
                  <span>Lead Recruitment</span>
                  <span className="text-[9px] opacity-80">TRADE SPECIALIST</span>
                </div>

                <div className="p-6 sm:p-7 space-y-4 flex-1 flex flex-col justify-between">
                  <div className="h-[280px] sm:h-[320px] rounded-2xl bg-zinc-900 overflow-hidden relative border border-white/10">
                    <img 
                      src="/team/Brand Identity/Team Headshots/Jamiea Porter.PNG" 
                      alt="Jamiea Porter - Lead Recruitment Specialist"
                      className="w-full h-full object-cover object-top group-hover:scale-103 transition-transform duration-700" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md text-white px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border border-white/10">
                      Trade Talent Specialist
                    </div>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-baseline justify-between border-b border-white/10 pb-1.5">
                      <h4 className="text-base font-bold uppercase tracking-wider text-white font-cinzel">
                        Jamiea Porter
                      </h4>
                      <span className="text-xs text-zinc-400 font-semibold font-mono">Recruitment</span>
                    </div>
                    <p className="text-xs text-zinc-400 leading-relaxed pt-1">
                      Matching skilled construction trades and executive candidates with top Gulf Coast industrial and corporate organizations.
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>

      </section>

      {/* ──────────────────────────────────────────────────────────
          6. AWARD WINNING STANDARDS & REGULATORY COMPLIANCE (CRISP WHITE)
          Rolling Dial Wheel showing standards one by one
      ────────────────────────────────────────────────────────── */}
      <section id="standards-section" className="relative py-20 sm:py-28 px-4 sm:px-8 lg:px-14 bg-white text-slate-900 border-t border-slate-200/60 overflow-hidden bg-luxury-grid">
        <div className="max-w-7xl mx-auto space-y-12 relative z-10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Left Column: Rolling Dial Wheel matching reference design (Desktop/Tablet Large) */}
            <div className="hidden lg:block lg:col-span-6">
              <StandardsDialWheel
                standards={AWARD_STANDARDS}
                activeIndex={activeStandardIndex}
                onSelectIndex={(idx) => setActiveStandardIndex(idx)}
                isRolling={isDialRolling}
                setIsRolling={setIsDialRolling}
              />
            </div>

            {/* Right Column / Full width on mobile: 3D Stacked Deck of Cards */}
            <div className="lg:col-span-6 pl-0 lg:pl-4">
              <StandardsStackedDeck
                standards={AWARD_STANDARDS}
                activeIndex={activeStandardIndex}
                onSelectIndex={(idx) => setActiveStandardIndex(idx)}
              />
            </div>

          </div>

        </div>
      </section>

      {/* ──────────────────────────────────────────────────────────
          7. VERIFIED CLIENT TESTIMONIALS (PURE BLACK WITH LUXURY GRID)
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
