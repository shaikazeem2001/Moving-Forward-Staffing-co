import React, { useState } from 'react';
import { Calendar as CalendarIcon, Clock, User, Mail, Phone, Building, CheckCircle2, ShieldCheck, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import AppleCalendar from '../components/AppleCalendar';

export default function ScheduleConsultation() {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState('business');
  const [selectedService, setSelectedService] = useState('Staffing & Recruitment Strategy Session');
  const [selectedDate, setSelectedDate] = useState('2026-09-23');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingConfirmed(true);
      try {
        confetti({
          particleCount: 90,
          spread: 80,
          origin: { y: 0.6 }
        });
      } catch (err) {}
    }, 1200);
  };

  return (
    <div className="space-y-12 pb-20 text-black">
      
      {/* Header */}
      <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-6 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-black text-emerald-900 shadow-sm">
            <CalendarIcon className="w-4 h-4 text-emerald-700" />
            <span>Executive Reservation Hub</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            Schedule Your Strategic <br />
            <span className="text-gradient-green">Workforce Consultation</span>
          </h1>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
            Reserve a 1-on-1 strategy session with Ebonee' Wells & Travis Wells from Moving Forward Staffing Company.
          </p>
        </div>
      </section>

      {/* Main Form Container (Apple UI) */}
      <section className="max-w-3xl mx-auto px-4">
        <div className="p-8 sm:p-10 rounded-[32px] bg-white border border-slate-200/90 shadow-2xl space-y-8">
          
          {!bookingConfirmed ? (
            <>
              {/* Stepper Header */}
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
                  <span>Confirmation</span>
                </div>
              </div>

              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-6">
                  <h3 className="text-sm font-black text-black">Select Consultation Focus</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <button
                      type="button"
                      onClick={() => setServiceType('business')}
                      className={`p-6 rounded-2xl border text-left transition-all ${
                        serviceType === 'business'
                          ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <Building className="w-6 h-6 text-emerald-700 mb-3" />
                      <div className="font-black text-base text-black">Healthcare & Construction Staffing</div>
                      <div className="text-xs text-black font-semibold mt-1">Staffing, Recruitment & Talent Pipeline</div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setServiceType('individual')}
                      className={`p-6 rounded-2xl border text-left transition-all ${
                        serviceType === 'individual'
                          ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20 shadow-md'
                          : 'bg-white border-slate-200 hover:border-slate-300'
                      }`}
                    >
                      <User className="w-6 h-6 text-emerald-700 mb-3" />
                      <div className="font-black text-base text-black">Individual Services</div>
                      <div className="text-xs text-black font-semibold mt-1">Career Coaching, Resume & Interview Prep</div>
                    </button>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-black text-black">Select Topic</label>
                    <select
                      value={selectedService}
                      onChange={(e) => setSelectedService(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3 text-xs font-bold text-black focus:outline-none focus:border-emerald-600"
                    >
                      {serviceType === 'business' ? (
                        <>
                          <option>Staffing & Recruitment Strategy Session</option>
                          <option>Healthcare Staffing Facility Sync</option>
                          <option>Construction & Skilled Trades Placement Audit</option>
                          <option>Workforce Pipeline Architecture</option>
                        </>
                      ) : (
                        <>
                          <option>Executive Career Mapping & Resume Strategy</option>
                          <option>Interview Preparation Mock Session</option>
                          <option>Direct Job Placement Matching Session</option>
                        </>
                      )}
                    </select>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-8 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-lg"
                    >
                      <span>Continue to Calendar</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-6">
                  <AppleCalendar
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    selectedTime={selectedTime}
                    onSelectTime={setSelectedTime}
                  />

                  <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                    <h4 className="text-xs font-black text-black uppercase tracking-wider">Client Information</h4>
                    
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-black mb-1 block">Full Name *</label>
                        <input
                          type="text"
                          required
                          value={formData.fullName}
                          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                          placeholder="Your full name"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-black mb-1 block">Email Address *</label>
                        <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          placeholder="admin@company.com"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-xs font-bold text-black mb-1 block">Phone Number *</label>
                        <input
                          type="tel"
                          required
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          placeholder="+1 (251) 000-0000"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-black mb-1 block">Organization Name (Optional)</label>
                        <input
                          type="text"
                          value={formData.companyName}
                          onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                          placeholder="Company or Facility name"
                          className="w-full bg-white border border-slate-200 rounded-xl px-4 py-3 text-xs font-bold text-black placeholder-slate-400 focus:outline-none focus:border-emerald-600"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-6 py-3 rounded-full bg-slate-200 text-black text-xs font-black hover:bg-slate-300"
                    >
                      Back
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        if (!formData.fullName || !formData.email || !formData.phone) {
                          alert('Please complete your name, email, and phone number.');
                          return;
                        }
                        setStep(3);
                      }}
                      className="px-8 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-lg"
                    >
                      <span>Proceed to Confirmation</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <form onSubmit={handleSubmitBooking} className="space-y-6">
                  <div className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-3">
                    <div className="flex justify-between items-center text-xs border-b border-emerald-200 pb-3">
                      <span className="text-black font-bold">Selected Focus</span>
                      <span className="font-black text-emerald-900 text-sm">{selectedService}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs border-b border-emerald-200 pb-3">
                      <span className="text-black font-bold">Reserved Date & Time</span>
                      <span className="font-black text-emerald-900">{selectedDate} @ {selectedTime}</span>
                    </div>
                    <div className="flex justify-between items-center text-xs">
                      <span className="text-black font-bold">Client Name</span>
                      <span className="font-black text-emerald-900">{formData.fullName}</span>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-6 py-3 rounded-full bg-slate-200 text-black text-xs font-black hover:bg-slate-300"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="px-8 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-xl flex items-center gap-2"
                    >
                      {isSubmitting ? (
                        <span>Processing Confirmation...</span>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-white" />
                          <span>Confirm Consultation Reservation</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="py-10 text-center space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 mx-auto flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-700" />
              </div>

              <div>
                <h3 className="text-2xl font-black text-black">Consultation Confirmed!</h3>
                <p className="text-xs sm:text-sm text-black font-bold mt-2 max-w-md mx-auto">
                  A meeting details invite has been sent to <span className="text-emerald-800 font-black">{formData.email}</span>. Travis & Ebonee look forward to meeting with you!
                </p>
              </div>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
