import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Building2, 
  Users, 
  Clock, 
  AlertTriangle, 
  BarChart3, 
  PhoneCall,
  Calendar
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import { calculateAssessmentDiagnosis } from '../services/assessmentScoringService';
import { sendAssessmentDiagnosisEmailNotification } from '../services/emailNotificationService';

export default function BusinessAssessmentModal({ isOpen, onClose, openConsultationModal }) {
  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState({
    sector: '',
    urgency: '',
    painPoint: '',
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    teamSize: '10-50 employees'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assessmentComplete, setAssessmentComplete] = useState(false);

  if (!isOpen) return null;

  const handleSelect = (field, value) => {
    setAnswers(prev => ({ ...prev, [field]: value }));
  };

  const handleNext = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else {
      handleSubmit();
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setAssessmentComplete(true);

      // Run assessment scoring engine and trigger email notifications to both user & shaikazeemcse@gmail.com
      try {
        const mockAnswers = {
          1: answers.urgency === 'immediate' ? 3 : 2,
          2: answers.painPoint === 'turnover' ? 3 : 1,
          4: answers.urgency === 'immediate' ? 3 : 1,
          9: answers.painPoint === 'compliance' ? 3 : 1,
          10: answers.sector === 'fractional-hr' ? 3 : 1,
          13: 2
        };
        const report = calculateAssessmentDiagnosis(
          mockAnswers,
          { employeeCount: answers.teamSize, role: 'Executive', stage: 'Scaling' },
          { fullName: answers.contactName, businessName: answers.companyName, workEmail: answers.email, phoneNumber: answers.phone }
        );

        sendAssessmentDiagnosisEmailNotification({
          userEmail: answers.email || 'client@business.com',
          userName: answers.contactName || 'Client Partner',
          businessName: answers.companyName || 'Valued Business',
          reportId: report.reportId,
          healthIndex: report.healthMetrics.healthIndex,
          tierLabel: report.healthMetrics.tierLabel,
          primaryCategory: report.categoryScores.primaryCategory,
          recommendedSolution: report.recommendation.solutionTitle,
          annualCostAvoidance: report.roi.annualCostAvoidance,
          hoursReclaimable: report.roi.hoursReclaimablePerMonth
        });
      } catch (err) {
        console.warn('Modal assessment scoring dispatch notice:', err);
      }

      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#ffffff', '#a1a1aa', '#52525b', '#ffffff']
        });
      } catch (err) {}
    }, 800);
  };

  const handleReset = () => {
    setCurrentStep(1);
    setAssessmentComplete(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        className="relative w-full max-w-2xl bg-gradient-to-br from-[#111111] via-[#0a0a0a] to-black border border-white/20 rounded-2xl sm:rounded-3xl shadow-2xl text-white overflow-hidden my-auto max-h-[92vh] flex flex-col"
      >
        {/* Glow Effects */}
        <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-white/5 rounded-full blur-[100px] pointer-events-none" />

        {/* Modal Header */}
        <div className="flex items-center justify-between px-4 sm:px-8 pt-5 sm:pt-6 pb-4 border-b border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <div className="p-1 sm:p-1.5 rounded-xl bg-white/95 border border-white/20 shadow-md flex items-center justify-center">
              <img 
                src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
                alt="MFSC Logo" 
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white font-cinzel">
                <span>MFSC Diagnostic Assessment</span>
              </div>
              <h2 className="font-serif-luxury text-base sm:text-xl font-normal text-white">
                Workforce Health &amp; Diagnostic Tool<span className="text-white">.</span>
              </h2>
            </div>
          </div>
          <button 
            onClick={handleReset}
            className="p-2 rounded-xl bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        {!assessmentComplete && (
          <div className="px-4 sm:px-8 pt-4">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400 mb-2">
              <span className="font-cinzel text-white">Step {currentStep} of 4</span>
              <span>{Math.round((currentStep / 4) * 100)}% Complete</span>
            </div>
            <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden border border-white/10">
              <div 
                className="h-full bg-gradient-to-r from-white to-zinc-400 transition-all duration-300 rounded-full"
                style={{ width: `${(currentStep / 4) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="p-4 sm:p-8 relative z-10 overflow-y-auto flex-1">
          <AnimatePresence mode="wait">
            {assessmentComplete ? (
              /* RESULTS SCREEN */
              <motion.div
                key="results"
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-6 text-center"
              >
                <div className="inline-flex p-4 rounded-3xl bg-white/10 border border-white/20 text-white">
                  <CheckCircle2 className="w-10 h-10" />
                </div>

                <div className="space-y-2">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-white text-xs font-bold uppercase tracking-wider font-cinzel">
                    <span>96% Strategy Fit Index</span>
                  </div>
                  <h3 className="font-serif-luxury text-2xl sm:text-3xl font-normal text-white">
                    Diagnostic Analysis Complete<span className="text-white">.</span>
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto font-normal">
                    Based on your answers, your organization will benefit significantly from MFSC's <span className="text-white font-bold underline underline-offset-4">Managed Fractional Workforce Solution</span>. We eliminate full-time overhead while delivering trial-ready, OSHA &amp; clinically vetted staff.
                  </p>
                </div>

                {/* Score Card */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl bg-slate-950/70 border border-white/10 text-left">
                  <div className="p-3 rounded-xl bg-slate-900/60">
                    <p className="font-cinzel text-[10px] font-bold text-zinc-300 uppercase">Target Sector</p>
                    <p className="text-sm font-bold text-white mt-1 capitalize">{answers.sector || 'Healthcare'}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60">
                    <p className="font-cinzel text-[10px] font-bold text-zinc-300 uppercase">Deployment Speed</p>
                    <p className="text-sm font-bold text-white mt-1 capitalize">{answers.urgency || 'Rapid 24-48h'}</p>
                  </div>
                  <div className="p-3 rounded-xl bg-slate-900/60">
                    <p className="font-cinzel text-[10px] font-bold text-zinc-300 uppercase">Core Solution</p>
                    <p className="text-sm font-bold text-white mt-1">Zero-Risk Fractional HR</p>
                  </div>
                </div>

                {/* Call to action */}
                <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
                  <button
                    onClick={() => {
                      handleReset();
                      if (openConsultationModal) openConsultationModal();
                    }}
                    className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-zinc-200 text-black font-black text-xs sm:text-sm uppercase tracking-widest shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all rounded-none"
                  >
                    <Calendar className="w-4 h-4 text-black" />
                    <span>Book Strategy Consultation</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>

                  <a
                    href={`tel:${COMPANY_INFO.phone}`}
                    className="w-full sm:w-auto px-6 py-4 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 rounded-none"
                  >
                    <PhoneCall className="w-4 h-4 text-white" />
                    <span>Direct Call: {COMPANY_INFO.phone}</span>
                  </a>
                </div>
              </motion.div>
            ) : (
              /* QUESTIONS STEPS */
              <div className="space-y-6">
                
                {/* Step 1: Industry / Sector */}
                {currentStep === 1 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h3 className="font-serif-luxury text-base sm:text-lg font-normal text-white">
                      What is your organization's primary workforce need?
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {[
                        { id: 'healthcare', title: 'Healthcare Staffing', desc: 'RN, LPN, CNA, Med Techs & clinical support' },
                        { id: 'construction', title: 'Construction Trades', desc: 'OSHA certified laborers, electricians, carpenters' },
                        { id: 'fractional-hr', title: 'Fractional HR Leadership', desc: 'Compliance audit, policy review & talent retention' },
                        { id: 'executive', title: 'Executive Talent Search', desc: 'Direct hire management & specialized operations' }
                      ].map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect('sector', item.id)}
                          className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            answers.sector === item.id 
                              ? 'bg-white/15 border-white text-white ring-1 ring-white/30' 
                              : 'bg-slate-950/60 border-slate-800 hover:border-white/40 text-slate-300'
                          }`}
                        >
                          <div className="font-bold text-sm text-white flex items-center justify-between">
                            <span>{item.title}</span>
                            {answers.sector === item.id && <CheckCircle2 className="w-4 h-4 text-white" />}
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 2: Urgency */}
                {currentStep === 2 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h3 className="font-serif-luxury text-base sm:text-lg font-normal text-white">
                      What is your target timeline for candidate placement?
                    </h3>
                    <div className="space-y-3">
                      {[
                        { id: 'immediate', title: 'Urgent / Immediate (< 48 Hours)', desc: 'Covering critical shift gaps or unexpected job site needs.' },
                        { id: 'upcoming', title: 'Near-Term (Next 2 to 4 Weeks)', desc: 'Planning upcoming project milestones or seasonal expansion.' },
                        { id: 'strategic', title: 'Strategic Quarter / Ongoing', desc: 'Building a consistent talent pipeline and fractional HR infrastructure.' }
                      ].map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect('urgency', item.id)}
                          className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            answers.urgency === item.id 
                              ? 'bg-white/15 border-white text-white ring-1 ring-white/30' 
                              : 'bg-slate-950/60 border-slate-800 hover:border-white/40 text-slate-300'
                          }`}
                        >
                          <div className="font-bold text-sm text-white flex items-center justify-between">
                            <span>{item.title}</span>
                            {answers.urgency === item.id && <CheckCircle2 className="w-4 h-4 text-white" />}
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 3: Pain Point */}
                {currentStep === 3 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h3 className="font-serif-luxury text-base sm:text-lg font-normal text-white">
                      What is the biggest operational hurdle keeping your business from moving forward?
                    </h3>
                    <div className="space-y-3">
                      {[
                        { id: 'turnover', title: 'High Turnover & Recruitment Burnout', desc: 'Wasting thousands in repeat hiring cycles with inconsistent results.' },
                        { id: 'vetting', title: 'Candidate Reliability & Credential Risk', desc: 'Under-qualified workers compromising safety, quality, and timelines.' },
                        { id: 'overhead', title: 'Fixed Overhead & Full-Time Risk', desc: 'Needing elite capability without burdensome long-term payroll lock-in.' },
                        { id: 'compliance', title: 'HR Compliance & OSHA Regulations', desc: 'Navigating Gulf Coast regional labor laws and audit requirements.' }
                      ].map(item => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelect('painPoint', item.id)}
                          className={`w-full p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                            answers.painPoint === item.id 
                              ? 'bg-white/15 border-white text-white ring-1 ring-white/30' 
                              : 'bg-slate-950/60 border-slate-800 hover:border-white/40 text-slate-300'
                          }`}
                        >
                          <div className="font-bold text-sm text-white flex items-center justify-between">
                            <span>{item.title}</span>
                            {answers.painPoint === item.id && <CheckCircle2 className="w-4 h-4 text-white" />}
                          </div>
                          <p className="text-xs text-slate-400 mt-1">{item.desc}</p>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {/* Step 4: Company Profile Details */}
                {currentStep === 4 && (
                  <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
                    <h3 className="font-serif-luxury text-base sm:text-lg font-normal text-white">
                      Where should we deliver your custom diagnostic plan?
                    </h3>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block font-cinzel text-xs font-bold text-white mb-1">Company / Facility Name</label>
                        <input
                          type="text"
                          value={answers.companyName}
                          onChange={(e) => handleSelect('companyName', e.target.value)}
                          placeholder="e.g. Coastal Health Clinic"
                          required
                          className="footer-light-input w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-cinzel text-xs font-bold text-white mb-1">Your Full Name</label>
                        <input
                          type="text"
                          value={answers.contactName}
                          onChange={(e) => handleSelect('contactName', e.target.value)}
                          placeholder="e.g. Sarah Jenkins"
                          required
                          className="footer-light-input w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-cinzel text-xs font-bold text-white mb-1">Work Email</label>
                        <input
                          type="email"
                          value={answers.email}
                          onChange={(e) => handleSelect('email', e.target.value)}
                          placeholder="name@company.com"
                          required
                          className="footer-light-input w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-white focus:outline-none"
                        />
                      </div>

                      <div>
                        <label className="block font-cinzel text-xs font-bold text-white mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={answers.phone}
                          onChange={(e) => handleSelect('phone', e.target.value)}
                          placeholder="(251) 000-0000"
                          className="footer-light-input w-full px-4 py-3 rounded-xl bg-white text-slate-900 border border-slate-300 text-xs sm:text-sm font-medium focus:ring-2 focus:ring-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Buttons */}
                <div className="pt-4 flex items-center justify-between border-t border-white/10">
                  {currentStep > 1 ? (
                    <button
                      type="button"
                      onClick={handlePrev}
                      className="px-5 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 font-bold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Back</span>
                    </button>
                  ) : <div />}

                  <button
                    type="button"
                    onClick={handleNext}
                    disabled={isSubmitting}
                    className="px-7 py-3 bg-white hover:bg-zinc-200 text-black font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-2 cursor-pointer transition-all rounded-none"
                  >
                    <span>{currentStep === 4 ? (isSubmitting ? 'Analyzing...' : 'Generate Plan') : 'Continue'}</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </button>
                </div>

              </div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
}
