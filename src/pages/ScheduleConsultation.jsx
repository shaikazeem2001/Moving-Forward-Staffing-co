import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, User, Building, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import AppleCalendar from '../components/AppleCalendar';
import { useAuth } from '../context/AuthContext';
import { sendCalendarInviteEmailNotification } from '../services/emailNotificationService';

const GOLD  = '#ffffff';
const NAVY  = '#000000';
const CARD  = '#111111';
const DARK  = '#0a0a0a';
const CREAM = '#f1f5f9';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function ScheduleConsultation() {
  const { addBookedConsultation } = useAuth();
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState('business');
  const [selectedService, setSelectedService] = useState('Staffing & Recruitment Strategy Session');
  const [selectedDate, setSelectedDate] = useState('2026-09-23');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', companyName: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingConfirmed(true);

      // Record in auth state
      if (addBookedConsultation) {
        addBookedConsultation({
          service: selectedService,
          serviceType,
          date: selectedDate,
          time: selectedTime,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          companyName: formData.companyName
        });
      }

      // Dispatch Calendar Invite Email Notification with .ics payload!
      sendCalendarInviteEmailNotification({
        userEmail: formData.email,
        userName: formData.fullName,
        serviceName: selectedService,
        date: selectedDate,
        time: selectedTime,
        phone: formData.phone,
        companyName: formData.companyName,
        notes: formData.notes
      });

      try {
        confetti({ particleCount: 90, spread: 80, origin: { y: 0.6 }, colors: ['#ffffff', '#a1a1aa', '#52525b', '#000000'] });
      } catch (err) {}
    }, 1200);
  };

  const inputStyle = {
    background: '#0a0a0c',
    border: '1px solid rgba(255,255,255,0.12)',
    color: '#ffffff',
    borderRadius: '14px',
    padding: '12px 16px',
    fontSize: '13px',
    fontWeight: '500',
    width: '100%',
    outline: 'none',
  };

  const selectStyle = {
    ...inputStyle,
    cursor: 'pointer',
  };

  return (
    <div className="min-h-screen pb-28 bg-black text-white">

      {/* ── HERO ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-52 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_70%_50%_at_50%_0%,rgba(255,255,255,0.06)_0%,transparent_70%)]" />

        <motion.div {...fadeUp} className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-4">
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-r from-transparent to-white/30" />
            <span className="font-mono text-xs tracking-[0.25em] uppercase flex items-center gap-2 text-zinc-400 font-semibold">
              <CalendarIcon className="w-3.5 h-3.5" />
              Executive Reservation Hub
            </span>
            <div className="h-px flex-1 max-w-[80px] bg-gradient-to-l from-transparent to-white/30" />
          </div>

          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight text-white leading-tight font-sans">
            Schedule Your Strategic<br />
            <span className="text-zinc-400">Workforce Consultation</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-zinc-400">
            Reserve a 1-on-1 strategy session with Ebonee' Wells &amp; Travis Wells from Moving Forward Staffing Company.
          </p>
        </motion.div>
      </section>

      {/* ── FORM CONTAINER ── */}
      <section className="max-w-3xl mx-auto px-4 sm:px-6">
        <div className="p-5 sm:p-10 rounded-2xl sm:rounded-[32px] border border-white/10 bg-[#0a0a0c] space-y-6 sm:space-y-8 relative overflow-hidden shadow-2xl">
          
          {!bookingConfirmed ? (
            <>
              {/* Stepper */}
              <div className="flex items-center justify-between px-2">
                {[
                  { num: 1, label: 'Select Service' },
                  { num: 2, label: 'Calendar & Info' },
                  { num: 3, label: 'Confirmation' },
                ].map(({ num, label }, i) => (
                  <React.Fragment key={num}>
                    <div className="flex items-center gap-2 text-xs font-semibold" style={{ color: step >= num ? '#ffffff' : '#71717a' }}>
                      <span className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                        step >= num 
                          ? 'bg-white text-black shadow-md' 
                          : 'bg-white/5 text-zinc-500 border border-white/10'
                      }`}>
                        {num}
                      </span>
                      <span className="hidden sm:inline font-mono tracking-wider text-[11px] uppercase">{label}</span>
                    </div>
                    {i < 2 && (
                      <div className="flex-1 h-px mx-3" style={{ background: step > num ? '#ffffff' : 'rgba(255,255,255,0.1)' }} />
                    )}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1 */}
              {step === 1 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <h3 className="text-xl font-bold text-white tracking-tight">Select Consultation Focus</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { type: 'business', icon: Building, title: 'Healthcare & Construction Staffing', sub: 'Staffing, Recruitment & Talent Pipeline' },
                      { type: 'individual', icon: User, title: 'Individual Services', sub: 'Career Coaching, Resume & Interview Prep' },
                    ].map(({ type, icon: Icon, title, sub }) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setServiceType(type)}
                        className={`p-6 rounded-2xl border text-left transition-all cursor-pointer ${
                          serviceType === type
                            ? 'bg-white/10 border-white text-white shadow-lg'
                            : 'bg-white/[0.03] border-white/10 text-zinc-300 hover:border-white/25'
                        }`}
                      >
                        <Icon className="w-6 h-6 mb-3 text-white" />
                        <div className="text-base font-bold text-white">{title}</div>
                        <div className="text-xs mt-1 text-zinc-400">{sub}</div>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2">
                    <label className="font-mono text-[10px] tracking-[0.2em] uppercase block text-zinc-400">Select Topic</label>
                    <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} style={selectStyle}>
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
                      className="flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer"
                    >
                      Continue to Calendar
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2 */}
              {step === 2 && (
                <div className="space-y-6 animate-in fade-in duration-200">
                  <AppleCalendar
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    selectedTime={selectedTime}
                    onSelectTime={setSelectedTime}
                  />

                  <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
                    <h4 className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Client Information</h4>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="font-mono text-[10px] tracking-[0.15em] uppercase mb-1.5 block text-zinc-400">Full Name *</label>
                        <input type="text" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Your full name" style={inputStyle} />
                      </div>
                      <div>
                        <label className="font-mono text-[10px] tracking-[0.15em] uppercase mb-1.5 block text-zinc-400">Email Address *</label>
                        <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="admin@company.com" style={inputStyle} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="font-mono text-[10px] tracking-[0.15em] uppercase mb-1.5 block text-zinc-400">Phone Number *</label>
                        <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 (251) 000-0000" style={inputStyle} />
                      </div>
                      <div>
                        <label className="font-mono text-[10px] tracking-[0.15em] uppercase mb-1.5 block text-zinc-400">Organization (Optional)</label>
                        <input type="text" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} placeholder="Company or Facility name" style={inputStyle} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button type="button" onClick={() => setStep(1)}
                      className="px-6 py-3 rounded-full font-semibold text-xs uppercase tracking-wide transition-all bg-white/5 hover:bg-white/10 text-white border border-white/15 cursor-pointer">
                      Back
                    </button>
                    <button type="button"
                      onClick={() => {
                        if (!formData.fullName || !formData.email || !formData.phone) {
                          alert('Please complete your name, email, and phone number.');
                          return;
                        }
                        setStep(3);
                      }}
                      className="flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer">
                      Proceed to Confirmation
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3 */}
              {step === 3 && (
                <form onSubmit={handleSubmitBooking} className="space-y-6 animate-in fade-in duration-200">
                  <div className="p-6 rounded-2xl border border-white/10 bg-white/[0.02] space-y-4">
                    <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-zinc-400">Strategy Call Summary</div>

                    {[
                      { label: 'Selected Focus',    value: selectedService },
                      { label: 'Reserved Date & Time', value: `${selectedDate} @ ${selectedTime}` },
                      { label: 'Client Name',        value: formData.fullName },
                      { label: 'Contact Email',      value: formData.email },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between items-center text-xs border-b border-white/10 pb-3 text-zinc-400">
                        <span>{label}</span>
                        <span className="font-bold text-white">{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 flex justify-between">
                    <button type="button" onClick={() => setStep(2)}
                      className="px-6 py-3 rounded-full font-semibold text-xs uppercase tracking-wide transition-all bg-white/5 hover:bg-white/10 text-white border border-white/15 cursor-pointer">
                      Back
                    </button>
                    <button type="submit" disabled={isSubmitting}
                      className="flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer disabled:opacity-50">
                      {isSubmitting ? 'Processing Confirmation...' : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Confirm Consultation Reservation
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="py-10 text-center space-y-5 animate-in zoom-in-95 duration-300">
              <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 bg-emerald-500/10 text-emerald-400">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <h3 className="text-3xl font-bold text-white tracking-tight">Consultation Confirmed!</h3>
              <p className="text-sm max-w-md mx-auto leading-relaxed text-zinc-400">
                A meeting details invite has been sent to{' '}
                <span className="font-bold text-white">{formData.email}</span>.
                Travis &amp; Ebonee look forward to meeting with you!
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
