import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, Clock, User, Mail, Phone, Building, CheckCircle2, ShieldCheck, Sparkles, ArrowRight, Lock } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import AppleCalendar from './AppleCalendar';

export default function ConsultationModal({ isOpen, onClose }) {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState('business');
  const [selectedService, setSelectedService] = useState('Staffing & Recruitment Consultation');
  const [selectedDate, setSelectedDate] = useState('2026-09-22');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    notes: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingConfirmed(true);
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (err) {}
    }, 1200);
  };

  const resetAndClose = () => {
    setStep(1);
    setBookingConfirmed(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-white border border-slate-200 rounded-[32px] shadow-2xl overflow-hidden max-h-[92vh] flex flex-col text-black">
        
        {/* Header */}
        <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 border border-emerald-300 flex items-center justify-center text-emerald-800">
              <CalendarIcon className="w-5 h-5 text-emerald-700" />
            </div>
            <div>
              <h2 className="text-base sm:text-lg font-black text-black">Schedule Strategy Call</h2>
              <p className="text-xs text-black font-semibold">Moving Forward Solutions Company</p>
            </div>
          </div>

          <button
            onClick={resetAndClose}
            className="p-2 rounded-full bg-slate-200/80 text-black hover:bg-slate-300 transition-colors"
          >
            <X className="w-5 h-5 text-black" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-6 flex-1">
          
          {!bookingConfirmed ? (
            <>
              {/* Stepper Progress */}
              <div className="flex items-center justify-between px-2">
                <div className={`flex items-center gap-2 text-xs font-black ${step >= 1 ? 'text-emerald-800' : 'text-slate-400'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-emerald-700 text-white shadow-md' : 'bg-slate-200 text-black'}`}>1</span>
                  <span>Select Service</span>
                </div>
                <div className="flex-1 h-0.5 bg-slate-200 mx-3"></div>
                <div className={`flex items-center gap-2 text-xs font-black ${step >= 2 ? 'text-emerald-800' : 'text-slate-400'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-emerald-700 text-white shadow-md' : 'bg-slate-200 text-black'}`}>2</span>
                  <span>Apple Calendar UI</span>
                </div>
                <div className="flex-1 h-0.5 bg-slate-200 mx-3"></div>
                <div className={`flex items-center gap-2 text-xs font-black ${step >= 3 ? 'text-emerald-800' : 'text-slate-400'}`}>
                  <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs ${step >= 3 ? 'bg-emerald-700 text-white shadow-md' : 'bg-slate-200 text-black'}`}>3</span>
                  <span>Confirm</span>
                </div>
              </div>

              {/* Step 1: Service Selection */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h3 className="text-sm font-black text-black">What solution do you need?</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => setServiceType('business')}
                      className={`p-5 rounded-2xl border text-left transition-all ${
                        serviceType === 'business'
                          ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Building className="w-6 h-6 text-emerald-700 mb-2" />
                      <div className="font-black text-sm text-black">Business Services</div>
                      <div className="text-xs text-black font-semibold mt-1">Healthcare & Construction Staffing, Workforce Strategy</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setServiceType('individual')}
                      className={`p-5 rounded-2xl border text-left transition-all ${
                        serviceType === 'individual'
                          ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <User className="w-6 h-6 text-emerald-700 mb-2" />
                      <div className="font-black text-sm text-black">Individual Services</div>
                      <div className="text-xs text-black font-semibold mt-1">Career Coaching, Resume & Interview Prep</div>
                    </button>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="text-xs font-black text-black">Select Topic</label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-black focus:outline-none focus:border-emerald-600"
                    >
                      {serviceType === 'business' ? (
                        <>
                          <option>Staffing & Recruitment Consultation</option>
                          <option>Healthcare Staffing Strategy Sync</option>
                          <option>Construction & Trades Staffing Audit</option>
                          <option>Workforce Pipeline Planning</option>
                        </>
                      ) : (
                        <>
                          <option>1-on-1 Executive Career Coaching</option>
                          <option>Professional Resume Rewriting & Audit</option>
                          <option>Interview Preparation Mock Session</option>
                          <option>Job Matching & Direct Placement Session</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-lg shadow-emerald-700/25"
                    >
                      <span>Continue to Calendar</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Apple Calendar UI */}
              {step === 2 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <AppleCalendar
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    selectedTime={selectedTime}
                    onSelectTime={setSelectedTime}
                  />

                  <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                    <div className="text-xs font-black text-black">Your Contact Information</div>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-black mb-1 block">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Your full name"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-black mb-1 block">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="admin@company.com"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-bold text-black mb-1 block">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 (251) 000-0000"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>

                      <div>
                        <label className="text-[11px] font-bold text-black mb-1 block">Company (Optional)</label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="Company or Facility name"
                          className="w-full bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-3 rounded-full bg-slate-200 text-black text-xs font-black hover:bg-slate-300"
                    >
                      Back
                    </button>
                    
                    <button
                      type="button"
                      onClick={() => {
                        if (!formData.fullName || !formData.email || !formData.phone) {
                          alert('Please fill out your name, email, and phone number.');
                          return;
                        }
                        setStep(3);
                      }}
                      className="px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-lg"
                    >
                      <span>Review & Confirm</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation Summary */}
              {step === 3 && (
                <form onSubmit={handleSubmitBooking} className="space-y-4 animate-in fade-in duration-200">
                  
                  <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <div className="text-xs font-black text-emerald-900 uppercase tracking-wider">Strategy Call Summary</div>
                    
                    <div className="space-y-2 text-xs font-bold text-black">
                      <div className="flex justify-between border-b border-emerald-200/60 pb-1.5">
                        <span className="text-black">Service:</span>
                        <span className="font-black text-emerald-900">{selectedService}</span>
                      </div>
                      <div className="flex justify-between border-b border-emerald-200/60 pb-1.5">
                        <span className="text-black">Date & Time:</span>
                        <span className="font-black text-emerald-900">{selectedDate} at {selectedTime}</span>
                      </div>
                      <div className="flex justify-between border-b border-emerald-200/60 pb-1.5">
                        <span className="text-black">Client Name:</span>
                        <span className="font-black text-emerald-900">{formData.fullName}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-black">Contact Email:</span>
                        <span className="font-black text-emerald-900">{formData.email}</span>
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-3 rounded-full bg-slate-200 text-black text-xs font-black hover:bg-slate-300"
                    >
                      Back
                    </button>
                    
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-xl flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Confirming Reservation...</span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                          <span>Confirm Strategy Reservation</span>
                        </>
                      )}
                    </button>
                  </div>

                </form>
              )}
            </>
          ) : (
            <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-8 h-8 text-emerald-700" />
              </div>

              <h3 className="text-2xl font-black text-black">Strategy Consultation Confirmed!</h3>
              <p className="text-xs sm:text-sm text-black max-w-md mx-auto font-bold leading-relaxed">
                Thank you, <span className="text-emerald-800 font-black">{formData.fullName}</span>. Your consultation has been scheduled for <span className="text-emerald-800 font-black">{selectedDate} at {selectedTime}</span>.
              </p>

              <div className="p-4 rounded-2xl bg-slate-100 border border-slate-200 text-xs text-black font-bold max-w-md mx-auto">
                A confirmation invite has been sent to <span className="underline">{formData.email}</span>. Travis Wells & Ebonee' Wells look forward to connecting with you.
              </div>

              <div className="pt-4">
                <button
                  onClick={resetAndClose}
                  className="px-8 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-md"
                >
                  Done
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
