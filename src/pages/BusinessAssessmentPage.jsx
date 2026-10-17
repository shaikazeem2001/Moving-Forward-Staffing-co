import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, 
  Users, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  BarChart3, 
  Clock, 
  FileText, 
  Calendar,
  TrendingUp,
  AlertTriangle,
  Printer,
  RotateCcw,
  SkipForward,
  Mail,
  PhoneCall,
  Check,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { ASSESSMENT_QUESTIONS, COMPANY_INFO } from '../data/companyData';
import { 
  calculateAssessmentDiagnosis, 
  PILLARS 
} from '../services/assessmentScoringService';
import { 
  sendAssessmentDiagnosisEmailNotification 
} from '../services/emailNotificationService';
import { 
  appendAssessmentRecord 
} from '../services/googleSheetsService';

const GOLD = '#ffffff';
const ACCENT_MUTED = '#cbd5e1';
const NAVY = '#000000';
const CARD_BG = '#111111';
const DARK = '#0a0a0a';
const CREAM = '#f1f5f9';

const OPTIONS = [
  { label: 'Not at all', score: 0, keyTag: '1' },
  { label: 'Sometimes',  score: 1, keyTag: '2' },
  { label: 'Often',      score: 2, keyTag: '3' },
  { label: 'Definitely', score: 3, keyTag: '4' },
];

export default function BusinessAssessmentPage({ setActiveTab, openConsultationModal }) {
  // Step 1: Context Gathering (Part 1)
  // Step 2: 16 Questions Card Deck (Part 2 - Image 3 design with card sliding physics)
  // Step 3: Lead Gate (Part 3 - Image 1 design)
  // Step 4: Full Scoring Software Results Dossier (Part 4)
  const [currentStep, setCurrentStep] = useState(1);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next');
  const [isSliding, setIsSliding] = useState(false);

  // Part 1 Context State
  const [context, setContext] = useState({
    employeeCount: '1–5',
    role: 'Owner / Founder',
    stage: 'Growing'
  });

  // Part 2 Answers State (Question ID -> Score)
  const [answers, setAnswers] = useState({});

  // Part 3 Lead Gate State
  const [lead, setLead] = useState({
    fullName: '',
    businessName: '',
    workEmail: '',
    phoneNumber: '',
    wantsContact: true
  });

  // Part 4 Scoring Engine Output State
  const [diagnosisReport, setDiagnosisReport] = useState(null);
  const [emailStatus, setEmailStatus] = useState(null);

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const currentQ = ASSESSMENT_QUESTIONS[currentQuestionIndex];

  // Context Selection handler
  const handleContextSelect = (field, value) => {
    setContext(prev => ({ ...prev, [field]: value }));
  };

  // Option selection with realistic card slide physics
  const handleAnswerSelect = (questionId, score) => {
    if (isSliding) return;
    setIsSliding(true);
    setSlideDirection('next');
    setAnswers(prev => ({ ...prev, [questionId]: score }));

    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsSliding(false);
      } else {
        setIsSliding(false);
        setCurrentStep(3); // Advance to Lead Gate
        window.scrollTo({ top: 120, behavior: 'smooth' });
      }
    }, 220);
  };

  // Skip question forward
  const handleSkipQuestion = () => {
    if (isSliding) return;
    setIsSliding(true);
    setSlideDirection('next');

    setTimeout(() => {
      if (currentQuestionIndex < totalQuestions - 1) {
        setCurrentQuestionIndex(prev => prev + 1);
        setIsSliding(false);
      } else {
        setIsSliding(false);
        setCurrentStep(3);
        window.scrollTo({ top: 120, behavior: 'smooth' });
      }
    }, 220);
  };

  // Back to previous question
  const handlePrevQuestion = () => {
    if (isSliding) return;
    if (currentQuestionIndex > 0) {
      setIsSliding(true);
      setSlideDirection('prev');
      setTimeout(() => {
        setCurrentQuestionIndex(prev => prev - 1);
        setIsSliding(false);
      }, 200);
    } else {
      setCurrentStep(1);
    }
  };

  // Keyboard shortcut listener for options (1, 2, 3, 4)
  useEffect(() => {
    if (currentStep !== 2) return;

    const handleKeyDown = (e) => {
      if (['1', '2', '3', '4'].includes(e.key)) {
        const optionIdx = parseInt(e.key, 10) - 1;
        if (OPTIONS[optionIdx]) {
          handleAnswerSelect(currentQ.id, OPTIONS[optionIdx].score);
        }
      } else if (e.key === 'ArrowRight') {
        handleSkipQuestion();
      } else if (e.key === 'ArrowLeft') {
        handlePrevQuestion();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentStep, currentQuestionIndex, isSliding, currentQ]);

  // Lead Gate Submit -> Run Assessment Scoring Software & Email Dispatch
  const handleLeadSubmit = (e) => {
    e.preventDefault();

    // 1. Run Scoring Engine
    const report = calculateAssessmentDiagnosis(answers, context, lead);
    setDiagnosisReport(report);

    // 2. Dispatch Dual Email Notification (Client + shaikazeemcse@gmail.com)
    try {
      sendAssessmentDiagnosisEmailNotification({
        userEmail: lead.workEmail,
        userName: lead.fullName,
        businessName: lead.businessName,
        reportId: report.reportId,
        healthIndex: report.healthMetrics.healthIndex,
        tierLabel: report.healthMetrics.tierLabel,
        primaryCategory: report.categoryScores.primaryCategory,
        recommendedSolution: report.recommendation.solutionTitle,
        annualCostAvoidance: report.roi.annualCostAvoidance,
        hoursReclaimable: report.roi.hoursReclaimablePerMonth
      });
      setEmailStatus('Dispatched to user and executive administration');
    } catch (err) {
      console.warn('Email dispatch notice:', err);
    }

    // Direct Gmail API OAuth2 Dispatcher (via server endpoint)
    try {
      fetch('/api/dispatch-assessment-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ lead, report })
      }).catch(() => {});
    } catch {}

    // 3. Append to Google Sheets Tracker (MFSC User Assessments Tracker)
    try {
      appendAssessmentRecord(lead, report);
    } catch (sheetErr) {
      console.warn('[Google Sheets Tracking Notice]:', sheetErr);
    }

    // 3. Trigger celebratory confetti
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.55 },
        colors: ['#ffffff', '#cbd5e1', '#94a3b8', '#000000']
      });
    } catch {}

    // 4. Move to Results Screen
    setCurrentStep(4);
    window.scrollTo({ top: 120, behavior: 'smooth' });
  };

  // Reset entire assessment
  const handleResetAssessment = () => {
    setAnswers({});
    setCurrentQuestionIndex(0);
    setCurrentStep(1);
    setDiagnosisReport(null);
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  // Calculate circular SVG progress values
  const progressRatio = (currentQuestionIndex + 1) / totalQuestions;
  const radius = 14;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progressRatio * circumference);

  return (
    <div className="min-h-screen pb-32" style={{ background: NAVY, color: CREAM }}>
      
      {/* ── HERO BANNER ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-50 pb-12 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.05) 0%, transparent 70%)`
        }} />

        <div className="max-w-4xl mx-auto px-6 relative z-10 space-y-5">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to right, transparent, rgba(255,255,255,0.25))` }} />
            <span className="font-cinzel text-xs tracking-[0.25em] uppercase font-bold" style={{ color: GOLD }}>
              Workforce Diagnostic Engine
            </span>
            <div className="h-px flex-1 max-w-[80px]" style={{ background: `linear-gradient(to left, transparent, rgba(255,255,255,0.25))` }} />
          </div>

          <h1 className="font-serif-luxury text-3xl sm:text-5xl lg:text-6xl leading-tight" style={{ color: CREAM }}>
            MFSC Business Solutions<br />
            <span style={{ color: GOLD }}>Assessment &amp; Scoring</span>
          </h1>

          <p className="text-xs sm:text-sm md:text-base leading-relaxed max-w-2xl mx-auto font-medium" style={{ color: 'rgba(232,220,200,0.85)' }}>
            <span className="font-bold tracking-wide uppercase font-cinzel text-xs block mb-1" style={{ color: GOLD }}>
              What's Keeping Your Business From Moving Forward?
            </span>
            Evaluate your organization's recruiting bench, HR compliance, operational bottlenecks, and growth scalability in 3 minutes.
          </p>

          {/* Stepper Pill Indicator */}
          <div className="max-w-md mx-auto pt-2">
            <div className="flex items-center justify-between text-[11px] font-cinzel tracking-wider uppercase mb-2 font-bold" style={{ color: GOLD }}>
              <span>Phase {currentStep} of 4</span>
              <span>
                {currentStep === 1 && '1. Business Profile'}
                {currentStep === 2 && `2. Diagnostic (${currentQuestionIndex + 1} / ${totalQuestions})`}
                {currentStep === 3 && '3. Lead Verification'}
                {currentStep === 4 && '4. Executive Diagnosis'}
              </span>
            </div>
            <div className="w-full h-1.5 rounded-full bg-slate-800/80 overflow-hidden border border-white/10">
              <motion.div 
                className="h-full rounded-full"
                style={{ background: GOLD }}
                animate={{
                  width: currentStep === 1 ? '20%' : 
                         currentStep === 2 ? `${20 + ((currentQuestionIndex + 1) / totalQuestions) * 60}%` :
                         currentStep === 3 ? '88%' : '100%'
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── INTERACTIVE BODY CONTAINER ── */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* ── PART 1: CONTEXT GATHERING ── */}
        {currentStep === 1 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-5 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border space-y-6 sm:space-y-8 relative overflow-hidden shadow-2xl"
            style={{ background: DARK, borderColor: 'rgba(255,255,255,0.15)' }}
          >
            <div className="border-b pb-4 flex items-center justify-between" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
              <div>
                <span className="font-cinzel text-xs tracking-wider uppercase block mb-1 font-bold" style={{ color: GOLD }}>
                  Phase 1 — Business Context
                </span>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl" style={{ color: CREAM }}>
                  Tell Us About Your Organization
                </h2>
              </div>
              <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 text-[11px] font-mono text-slate-300">
                <Building2 className="w-4 h-4 text-white" />
                <span>Confidential Intake</span>
              </div>
            </div>

            {/* Q1: Number of employees */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-200">
                1. How many active employees do you currently have?
              </label>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {['0', '1–5', '6–10', '11–25', '26–50', '51+'].map(count => (
                  <button
                    key={count}
                    type="button"
                    onClick={() => handleContextSelect('employeeCount', count)}
                    className={`py-3.5 rounded-xl text-xs font-cinzel font-bold tracking-wider uppercase border transition-all cursor-pointer ${
                      context.employeeCount === count
                        ? 'border-white bg-white text-black shadow-lg scale-102 font-bold'
                        : 'border-white/10 bg-[#111111] text-slate-300 hover:border-white/40'
                    }`}
                  >
                    {count}
                  </button>
                ))}
              </div>
            </div>

            {/* Q2: Role */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-200">
                2. Which role best describes your position?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {['Owner / Founder', 'Executive', 'Operations Manager', 'HR Leader', 'Other'].map(role => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => handleContextSelect('role', role)}
                    className={`py-3.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                      context.role === role
                        ? 'border-white bg-white text-black font-bold shadow-lg scale-102'
                        : 'border-white/10 bg-[#111111] text-slate-300 hover:border-white/40'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Q3: Stage */}
            <div className="space-y-3">
              <label className="block text-sm font-semibold text-slate-200">
                3. What stage best describes your business cycle?
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                {['Starting', 'Growing', 'Established', 'Restructuring', 'Rapid Scaling'].map(stage => (
                  <button
                    key={stage}
                    type="button"
                    onClick={() => handleContextSelect('stage', stage)}
                    className={`py-3.5 px-3 rounded-xl text-xs font-semibold border transition-all text-center cursor-pointer ${
                      context.stage === stage
                        ? 'border-white bg-white text-black font-bold shadow-lg scale-102'
                        : 'border-white/10 bg-[#111111] text-slate-300 hover:border-white/40'
                    }`}
                  >
                    {stage}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => {
                setCurrentStep(2);
                window.scrollTo({ top: 120, behavior: 'smooth' });
              }}
              id="begin-diagnostic-btn"
              className="w-full py-4 rounded-xl font-cinzel font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all hover:scale-102 shadow-xl mt-6 cursor-pointer"
              style={{ background: GOLD, color: NAVY }}
            >
              <span>Begin Card Diagnostic ({totalQuestions} Questions)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>
        )}

        {/* ── PART 2: STACKED CARD DECK (IMAGE 3 DESIGN WITH SLIDING PHYSICS) ── */}
        {currentStep === 2 && (
          <div className="w-full max-w-2xl mx-auto">
            
            {/* Top Navigation Bar: Circular Progress Ring + Skip/Back Buttons (Image 3 Header) */}
            <div className="flex items-center justify-between px-2 sm:px-4 py-4 mb-4 select-none">
              
              {/* Circular Progress Ring & Counter */}
              <div className="flex items-center gap-3">
                <div className="relative w-9 h-9 flex items-center justify-center">
                  <svg className="w-9 h-9 transform -rotate-90" viewBox="0 0 36 36">
                    {/* Background track */}
                    <circle
                      cx="18"
                      cy="18"
                      r={radius}
                      stroke="currentColor"
                      strokeWidth="2.5"
                      fill="transparent"
                      className="text-slate-800"
                    />
                    {/* Progress stroke */}
                    <motion.circle
                      cx="18"
                      cy="18"
                      r={radius}
                      stroke={GOLD}
                      strokeWidth="2.5"
                      strokeDasharray={circumference}
                      animate={{ strokeDashoffset }}
                      transition={{ duration: 0.3, ease: 'easeOut' }}
                      strokeLinecap="round"
                      fill="transparent"
                    />
                  </svg>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm sm:text-base font-bold tracking-tight text-white">
                    {currentQuestionIndex + 1} <span className="text-slate-500 font-normal">/</span> {totalQuestions}
                  </span>
                  <span className="hidden sm:inline-block text-[10px] font-mono tracking-widest text-white uppercase px-2 py-0.5 rounded bg-white/10 border border-white/25">
                    {currentQ.category}
                  </span>
                </div>
              </div>

              {/* Action Controls: Back + Skip (>>|) */}
              <div className="flex items-center gap-2">
                {currentQuestionIndex > 0 && (
                  <button
                    onClick={handlePrevQuestion}
                    title="Previous question"
                    className="p-2 sm:px-3 sm:py-2 rounded-full border border-slate-700/80 bg-slate-900/60 hover:bg-slate-800 text-slate-300 hover:text-white transition-all text-xs font-mono flex items-center gap-1 cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span className="hidden sm:inline">Back</span>
                  </button>
                )}

                <button
                  onClick={handleSkipQuestion}
                  id="skip-question-btn"
                  title="Skip to next question"
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-600 hover:border-white bg-slate-900 hover:bg-white/10 text-slate-300 hover:text-white transition-all flex items-center justify-center cursor-pointer shadow-md"
                >
                  <SkipForward className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* STACKED CARD CONTAINER (DOT-CANVAS + MULTI-LAYER CARDS LIKE IMAGE 3) */}
            <div className="relative py-4 px-2 sm:px-4">
              
              {/* Stacked Layer 3 (Deepest shadow card) */}
              <div 
                className="absolute inset-x-2 sm:inset-x-4 top-10 bottom-2 rounded-2xl sm:rounded-[28px] border-2 border-slate-700/60 pointer-events-none transition-all duration-300"
                style={{
                  background: '#f1efe9',
                  transform: 'translate(-4px, 6px)',
                  boxShadow: '-4px 8px 18px rgba(0,0,0,0.35)'
                }}
              />

              {/* Stacked Layer 2 (Middle shadow card) */}
              <div 
                className="absolute inset-x-2 sm:inset-x-4 top-7 bottom-5 rounded-2xl sm:rounded-[28px] border-2 border-slate-800/80 pointer-events-none transition-all duration-300"
                style={{
                  background: '#faf8f4',
                  transform: 'translate(-2px, 3px)',
                  boxShadow: '-3px 6px 14px rgba(0,0,0,0.3)'
                }}
              />

              {/* ACTIVE FOREGROUND CARD (IMAGE 3 CRISP LIGHT/HIGH-CONTRAST CARD WITH SLIDE MOTION) */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentQ.id}
                  initial={{
                    x: slideDirection === 'next' ? 240 : -240,
                    opacity: 0,
                    scale: 0.96,
                    rotate: slideDirection === 'next' ? 4 : -4
                  }}
                  animate={{
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    rotate: 0,
                    transition: {
                      type: 'spring',
                      stiffness: 340,
                      damping: 28
                    }
                  }}
                  exit={{
                    x: slideDirection === 'next' ? -380 : 380,
                    opacity: 0,
                    scale: 0.94,
                    rotate: slideDirection === 'next' ? -8 : 8,
                    transition: { duration: 0.22, ease: 'easeIn' }
                  }}
                  className="relative z-10 rounded-2xl sm:rounded-[28px] border-2 border-slate-900 bg-white text-slate-950 p-5 sm:p-8 lg:p-10 shadow-[0_24px_50px_rgba(0,0,0,0.5)] select-none"
                  style={{
                    boxShadow: '-8px 12px 24px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.1)'
                  }}
                >
                  {/* Card Header: Tech Monogram (like iHM in image 3) + Category Tag */}
                  <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                    <div className="flex items-center gap-2 sm:gap-2.5">
                      {/* Geometric tech glyph matching Image 3 style */}
                      <div className="font-mono font-black text-xs px-2.5 py-1 bg-black text-white rounded-md tracking-tighter flex items-center gap-1">
                        <span className="font-black text-[13px]">iHM</span>
                        <span className="text-[10px] text-white font-sans">MFSC</span>
                      </div>
                      <span className="text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-slate-600 font-semibold truncate max-w-[170px] sm:max-w-none">
                        // {currentQ.category} : {currentQ.subIndicator}
                      </span>
                    </div>

                    <span className="font-mono text-xs font-bold text-slate-400">
                      ID: {currentQ.id < 10 ? `0${currentQ.id}` : currentQ.id}
                    </span>
                  </div>

                  {/* Main Headline Question (Typography as in Image 3: Designer Soul. Developer Brain.) */}
                  <div className="py-5 sm:py-8">
                    <h3 className="font-serif-luxury text-xl sm:text-3xl lg:text-[34px] font-bold text-slate-900 leading-[1.25] tracking-tight">
                      "{currentQ.question}"
                    </h3>
                  </div>

                  {/* Interactive Options Scale (Grid Buttons) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {OPTIONS.map(opt => {
                      const isSelected = answers[currentQ.id] === opt.score;
                      return (
                        <button
                          key={opt.label}
                          type="button"
                          onClick={() => handleAnswerSelect(currentQ.id, opt.score)}
                          className={`p-3.5 sm:p-4 rounded-xl text-left border-2 flex items-center justify-between transition-all duration-150 cursor-pointer ${
                            isSelected
                              ? 'border-black bg-black text-white font-bold shadow-md scale-101'
                              : 'border-slate-200 bg-slate-50/70 text-slate-800 hover:border-slate-900 hover:bg-slate-100 hover:scale-101'
                          }`}
                        >
                          <div className="flex items-center gap-2.5">
                            <span className={`w-5 h-5 rounded-md flex items-center justify-center font-mono text-[11px] font-bold ${
                              isSelected ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-600'
                            }`}>
                              {opt.keyTag}
                            </span>
                            <span className="text-sm font-semibold">{opt.label}</span>
                          </div>
                          
                          <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${
                            isSelected ? 'bg-white border-white text-black' : 'border-slate-300'
                          }`}>
                            {isSelected ? <Check className="w-3 h-3 stroke-[3]" /> : null}
                          </div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Terminal Bottom Prompt (Matching Image 3 '> READY TO EXECUTE _') */}
                  <div className="mt-6 sm:mt-8 pt-4 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between text-xs font-mono text-slate-600 gap-2">
                    <div className="flex items-center gap-1.5 font-bold tracking-wider">
                      <span className="text-slate-900">&gt;</span>
                      <span className="text-slate-800 text-[11px] sm:text-xs">CLICK OPTION OR PRESS [1–4] TO ADVANCE</span>
                      <motion.span
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ repeat: Infinity, duration: 0.9 }}
                        className="inline-block w-2 h-4 bg-slate-900 ml-0.5"
                      />
                    </div>
                    <span className="text-[10px] text-slate-400 font-mono hidden sm:inline">
                      Auto-Slide Physics Active
                    </span>
                  </div>

                </motion.div>
              </AnimatePresence>

            </div>

            {/* Instruction helper text */}
            <div className="text-center pt-3 font-mono text-[11px] text-slate-400">
              Select an answer to slide the card and reveal the next diagnostic question.
            </div>

          </div>
        )}

        {/* ── PART 3: LEAD GATE (EXACT MATCH TO IMAGE 1) ── */}
        {currentStep === 3 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="w-full max-w-xl mx-auto p-5 sm:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border space-y-6 relative overflow-hidden shadow-2xl"
            style={{ 
              background: '#0d141e', 
              borderColor: 'rgba(255,255,255,0.15)',
              boxShadow: '0 25px 60px rgba(0,0,0,0.6)'
            }}
          >
            {/* Header matching Image 1 */}
            <div className="text-center space-y-2.5 pb-4">
              <div 
                className="w-12 h-12 rounded-full mx-auto flex items-center justify-center border"
                style={{ background: 'rgba(255,255,255,0.1)', borderColor: 'rgba(255,255,255,0.2)' }}
              >
                <CheckCircle2 className="w-6 h-6" style={{ color: GOLD }} />
              </div>
              
              <span className="font-cinzel text-xs tracking-[0.22em] uppercase font-bold block" style={{ color: GOLD }}>
                Diagnosis Complete
              </span>

              <h2 className="font-serif-luxury text-2xl sm:text-4xl font-normal tracking-tight" style={{ color: CREAM }}>
                YOUR RESULTS ARE READY.
              </h2>

              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                Enter your information to receive your personalized MFSC Business Solutions Diagnosis and recommended next steps.
              </p>
            </div>

            <div className="h-px w-full" style={{ background: 'rgba(255,255,255,0.1)' }} />

            {/* Form Fields matching Image 1 */}
            <form onSubmit={handleLeadSubmit} className="space-y-4">
              <div>
                <label className="block text-[10px] sm:text-[11px] font-cinzel tracking-wider uppercase mb-1.5 text-slate-300 font-bold">
                  Full Name *
                </label>
                <input 
                  type="text"
                  required
                  value={lead.fullName}
                  onChange={(e) => setLead(prev => ({ ...prev, fullName: e.target.value }))}
                  placeholder="e.g. Sarah Jenkins"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#141b27] border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white transition-all"
                  style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                />
              </div>

              <div>
                <label className="block text-[10px] sm:text-[11px] font-cinzel tracking-wider uppercase mb-1.5 text-slate-300 font-bold">
                  Business / Organization Name *
                </label>
                <input 
                  type="text"
                  required
                  value={lead.businessName}
                  onChange={(e) => setLead(prev => ({ ...prev, businessName: e.target.value }))}
                  placeholder="e.g. Gulf Coast Logistics LLC"
                  className="w-full px-4 py-3.5 rounded-xl bg-[#141b27] border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white transition-all"
                  style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] sm:text-[11px] font-cinzel tracking-wider uppercase mb-1.5 text-slate-300 font-bold">
                    Work Email *
                  </label>
                  <input 
                    type="email"
                    required
                    value={lead.workEmail}
                    onChange={(e) => setLead(prev => ({ ...prev, workEmail: e.target.value }))}
                    placeholder="sarah@gulfcoast.com"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#141b27] border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white transition-all"
                    style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                  />
                </div>
                <div>
                  <label className="block text-[10px] sm:text-[11px] font-cinzel tracking-wider uppercase mb-1.5 text-slate-300 font-bold">
                    Phone Number *
                  </label>
                  <input 
                    type="tel"
                    required
                    value={lead.phoneNumber}
                    onChange={(e) => setLead(prev => ({ ...prev, phoneNumber: e.target.value }))}
                    placeholder="251-555-0199"
                    className="w-full px-4 py-3.5 rounded-xl bg-[#141b27] border text-sm text-white placeholder-slate-500 focus:outline-none focus:border-white transition-all"
                    style={{ borderColor: 'rgba(255,255,255,0.15)' }}
                  />
                </div>
              </div>

              <div className="flex items-start gap-3 pt-2">
                <input 
                  type="checkbox"
                  id="contactCheckbox"
                  checked={lead.wantsContact}
                  onChange={(e) => setLead(prev => ({ ...prev, wantsContact: e.target.checked }))}
                  className="mt-1 w-4 h-4 rounded border-slate-700 bg-slate-800 text-white focus:ring-0 cursor-pointer"
                />
                <label htmlFor="contactCheckbox" className="text-xs text-slate-300 cursor-pointer leading-relaxed">
                  I'd like an MFSC representative to contact me about my results and strategic roadmap.
                </label>
              </div>

              <button
                type="submit"
                id="show-results-btn"
                className="w-full py-4 rounded-xl font-cinzel font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all hover:scale-102 shadow-xl mt-4 cursor-pointer"
                style={{ background: GOLD, color: NAVY }}
              >
                <span>SHOW MY RESULTS</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}

        {/* ── PART 4: FULL WORKFORCE SCORING SOFTWARE RESULTS DOSSIER ── */}
        {currentStep === 4 && diagnosisReport && (
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Dossier Header Bar */}
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-3xl border relative overflow-hidden"
              style={{ background: DARK, borderColor: 'rgba(255,255,255,0.2)' }}>
              
              <div className="absolute top-0 left-0 right-0 h-1.5" style={{ background: `linear-gradient(to right, transparent, ${GOLD}, transparent)` }} />

              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b pb-6" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded bg-white/10 border border-white/35 text-white text-[10px] font-mono font-bold uppercase tracking-wider">
                      {diagnosisReport.reportId}
                    </span>
                    <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Diagnostic Verified
                    </span>
                  </div>
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl mt-2 font-normal" style={{ color: CREAM }}>
                    Executive Workforce Diagnosis
                  </h2>
                </div>

                <div className="text-left sm:text-right text-xs text-slate-300">
                  <p className="font-bold text-white text-sm">{diagnosisReport.client.businessName}</p>
                  <p className="text-slate-400 mt-0.5">{diagnosisReport.client.employeeCount} Employees · {diagnosisReport.client.stage} Stage</p>
                  <p className="text-slate-500 font-mono text-[10px] mt-0.5">{diagnosisReport.timestamp}</p>
                </div>
              </div>

              {/* Master Dial & Primary Bottleneck Grid */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 my-6 items-center">
                
                {/* Health Index Gauge Dial (Col 5) */}
                <div className="lg:col-span-5 p-6 rounded-2xl border text-center relative overflow-hidden"
                  style={{ background: CARD_BG, borderColor: 'rgba(255,255,255,0.15)' }}>
                  
                  <span className="text-[10px] font-cinzel font-bold tracking-widest uppercase text-slate-400 block mb-2">
                    Workforce Health Index
                  </span>

                  {/* Circular Radial Meter */}
                  <div className="relative w-36 h-36 mx-auto my-2 flex items-center justify-center">
                    <svg className="w-36 h-36 transform -rotate-90" viewBox="0 0 100 100">
                      <circle
                        cx="50"
                        cy="50"
                        r="42"
                        stroke="#1e293b"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <motion.circle
                        cx="50"
                        cy="50"
                        r="42"
                        stroke={GOLD}
                        strokeWidth="8"
                        strokeDasharray={2 * Math.PI * 42}
                        initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                        animate={{ 
                          strokeDashoffset: (2 * Math.PI * 42) * (1 - diagnosisReport.healthMetrics.healthIndex / 100) 
                        }}
                        transition={{ duration: 1.2, ease: 'easeOut' }}
                        strokeLinecap="round"
                        fill="transparent"
                      />
                    </svg>

                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-4xl font-serif-luxury font-bold text-white">
                        {diagnosisReport.healthMetrics.healthIndex}
                      </span>
                      <span className="text-[10px] font-mono text-slate-400">
                        / 100 MAX
                      </span>
                    </div>
                  </div>

                  <div className="inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-cinzel mt-2 border"
                    style={{ 
                      background: 'rgba(255,255,255,0.1)', 
                      borderColor: GOLD, 
                      color: GOLD 
                    }}>
                    {diagnosisReport.healthMetrics.tierLabel}
                  </div>

                  <p className="text-xs text-slate-300 mt-3 leading-relaxed">
                    Evaluates overall recruitment efficiency, retention stability, and compliance defense against Gulf Coast industry averages.
                  </p>
                </div>

                {/* Primary Bottleneck & Tailored Recommendation (Col 7) */}
                <div className="lg:col-span-7 p-6 rounded-2xl border space-y-4"
                  style={{ background: CARD_BG, borderColor: 'rgba(255,255,255,0.15)' }}>
                  
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-cinzel font-bold tracking-wider uppercase border"
                      style={{ background: 'rgba(255,255,255,0.1)', borderColor: GOLD, color: GOLD }}>
                      #1 Priority Bottleneck: {diagnosisReport.categoryScores.primaryCategory}
                    </span>
                    <span className="text-[11px] font-mono text-slate-400">
                      Strain: {diagnosisReport.categoryScores.normalized[diagnosisReport.categoryScores.primaryCategory]}%
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif-luxury text-2xl sm:text-3xl font-medium" style={{ color: CREAM }}>
                      Recommended: <span style={{ color: GOLD }}>{diagnosisReport.recommendation.solutionTitle}</span>
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mt-2">
                      {diagnosisReport.recommendation.summary}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="pt-2 border-t border-white/10 space-y-2">
                    <span className="text-[11px] font-cinzel font-bold uppercase tracking-wider text-slate-400 block">
                      Immediate Solution Deliverables:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-200">
                      {diagnosisReport.recommendation.deliverables.map((item, idx) => (
                        <div key={idx} className="flex items-start gap-2 bg-white/5 p-2 rounded-lg border border-white/5">
                          <CheckCircle2 className="w-4 h-4 text-white shrink-0 mt-0.5" />
                          <span className="text-[11px]">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

              </div>

              {/* 4 Pillars Strain Breakdown Radar / Gauge Bars */}
              <div className="space-y-4 pt-4 border-t border-white/10">
                <div className="flex items-center justify-between">
                  <h4 className="font-cinzel text-xs tracking-wider uppercase font-bold text-slate-300">
                    Comprehensive 4-Pillar Strain Analysis
                  </h4>
                  <span className="text-[10px] font-mono text-slate-400">
                    Calculated by MFSC Scoring Software
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.keys(PILLARS).map((pillarKey, idx) => {
                    const pillar = PILLARS[pillarKey];
                    const strainPct = diagnosisReport.categoryScores.normalized[pillarKey] || 0;
                    const isPrimary = diagnosisReport.categoryScores.primaryCategory === pillarKey;

                    return (
                      <div 
                        key={pillarKey} 
                        className={`p-4 rounded-xl border transition-all ${
                          isPrimary 
                            ? 'border-white bg-white/10' 
                            : 'border-white/10 bg-[#111111]/80'
                        }`}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest block">
                              {pillar.code}
                            </span>
                            <span className="font-semibold text-xs text-slate-200">
                              {pillar.label}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-bold" style={{ color: isPrimary ? GOLD : '#94a3b8' }}>
                            {strainPct}% Strain
                          </span>
                        </div>

                        {/* Gauge bar */}
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <motion.div 
                            className="h-full rounded-full"
                            initial={{ width: 0 }}
                            animate={{ width: `${Math.max(strainPct, 6)}%` }}
                            transition={{ duration: 0.8, delay: idx * 0.1 }}
                            style={{ 
                              background: isPrimary ? GOLD : strainPct > 60 ? '#f87171' : 'rgba(255,255,255,0.25)'
                            }}
                          />
                        </div>

                        <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">
                          {pillar.description}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Acute Operational Risk Flags Section */}
              <div className="mt-8 space-y-3 pt-6 border-t border-white/10">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-amber-400" />
                  <h4 className="font-cinzel text-xs font-bold tracking-wider uppercase text-amber-300">
                    Acute Operational Risk Flags Detected ({diagnosisReport.riskFlags.length})
                  </h4>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {diagnosisReport.riskFlags.map((flag, idx) => (
                    <div key={idx} className="p-3.5 rounded-xl border border-amber-500/25 bg-amber-500/5 space-y-1">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] font-mono font-bold text-amber-400">
                          [{flag.code}]
                        </span>
                        <span className="px-2 py-0.5 rounded text-[9px] font-bold font-mono uppercase bg-amber-400/20 text-amber-300">
                          {flag.severity}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-slate-200">{flag.title}</p>
                      <p className="text-[11px] text-slate-400 leading-relaxed">{flag.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Financial & Operational ROI Projections */}
              <div className="mt-8 p-6 rounded-2xl border border-white/10 bg-white/5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <TrendingUp className="w-4 h-4 text-white" />
                    <h4 className="font-cinzel text-xs font-bold tracking-wider uppercase text-white">
                      Quantifiable Capacity &amp; Financial Impact
                    </h4>
                  </div>
                  <span className="text-[11px] font-mono text-emerald-400 font-bold">
                    Targeted MFSC ROI
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                    <span className="text-[10px] font-cinzel text-slate-400 uppercase block">Hours Reclaimable</span>
                    <span className="text-xl sm:text-2xl font-serif-luxury font-bold text-white mt-1 block">
                      ~{diagnosisReport.roi.hoursReclaimablePerMonth} hrs
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">per month / leadership</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                    <span className="text-[10px] font-cinzel text-slate-400 uppercase block">Cost Avoidance</span>
                    <span className="text-xl sm:text-2xl font-serif-luxury font-bold text-emerald-400 mt-1 block">
                      {diagnosisReport.roi.annualCostAvoidance}
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">turnover &amp; fee savings</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                    <span className="text-[10px] font-cinzel text-slate-400 uppercase block">Time-to-Fill</span>
                    <span className="text-xl sm:text-2xl font-serif-luxury font-bold text-white mt-1 block">
                      &lt; 48 Hrs
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">vs 38 days avg</span>
                  </div>

                  <div className="p-3 rounded-xl bg-slate-900/80 border border-white/10">
                    <span className="text-[10px] font-cinzel text-slate-400 uppercase block">Stability</span>
                    <span className="text-xl sm:text-2xl font-serif-luxury font-bold text-white mt-1 block">
                      98.4%
                    </span>
                    <span className="text-[10px] text-slate-400 font-mono">12-mo placement hold</span>
                  </div>
                </div>
              </div>

              {/* 30-60-90 Day Strategic Roadmap */}
              <div className="mt-8 space-y-3 pt-6 border-t border-white/10">
                <h4 className="font-cinzel text-xs font-bold tracking-wider uppercase text-slate-300">
                  Recommended 30-60-90 Day Strategic Implementation Roadmap
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {diagnosisReport.roadmap.map((item, idx) => (
                    <div key={idx} className="p-4 rounded-xl border border-white/10 bg-slate-900/60 space-y-1">
                      <span className="text-[10px] font-cinzel font-bold text-white uppercase block">
                        {item.day} — {item.phase}
                      </span>
                      <p className="text-xs text-slate-300 leading-relaxed pt-1">
                        {item.focus}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Dispatched Confirmation Pill */}
              <div className="mt-8 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-between text-xs text-emerald-300">
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    Report dispatched to <strong>{lead.workEmail}</strong> &amp; copied to <strong>shaikazeemcse@gmail.com</strong>.
                  </span>
                </div>
                <span className="hidden sm:inline font-mono text-[10px] text-emerald-400">
                  Dual Notice Active
                </span>
              </div>

              {/* Executive Action Controls */}
              <div className="pt-8 flex flex-col sm:flex-row gap-3">
                <button
                  onClick={() => {
                    if (openConsultationModal) openConsultationModal();
                    else if (setActiveTab) setActiveTab('contact');
                  }}
                  className="flex-1 py-4 px-6 rounded-xl font-cinzel font-bold text-xs tracking-wider uppercase flex items-center justify-center gap-2 transition-all hover:scale-102 shadow-xl cursor-pointer"
                  style={{ background: GOLD, color: NAVY }}
                >
                  <Calendar className="w-4 h-4" />
                  <span>Schedule Executive Consultation</span>
                </button>

                <button
                  onClick={() => window.print()}
                  className="py-4 px-5 rounded-xl font-cinzel font-bold text-xs tracking-wider uppercase border border-slate-700 hover:border-slate-500 bg-slate-900/80 hover:bg-slate-800 text-slate-200 flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Printer className="w-4 h-4 text-white" />
                  <span>Print / Save Dossier</span>
                </button>

                <button
                  onClick={handleResetAssessment}
                  className="py-4 px-5 rounded-xl font-cinzel text-xs tracking-wider uppercase border border-white/10 hover:border-white/30 text-slate-400 hover:text-white flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Retake</span>
                </button>
              </div>

            </div>
          </motion.div>
        )}

      </section>
    </div>
  );
}
