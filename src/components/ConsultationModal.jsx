import React, { useState } from 'react';
import { X, Calendar as CalendarIcon, User, Mail, Phone, Building, CheckCircle2, ArrowRight } from 'lucide-react';
import confetti from 'canvas-confetti';
import { COMPANY_INFO } from '../data/companyData';
import AppleCalendar from './AppleCalendar';
import { useAuth } from '../context/AuthContext';
import { sendCalendarInviteEmailNotification } from '../services/emailNotificationService';

const GOLD  = '#ffffff';
const NAVY  = '#000000';
const CARD  = '#111111';
const DARK  = '#0a0a0a';
const CREAM = '#f1f5f9';

export default function ConsultationModal({ isOpen, onClose }) {
  const { addBookedConsultation } = useAuth();
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState('business');
  const [selectedService, setSelectedService] = useState('Staffing & Recruitment Consultation');
  const [selectedDate, setSelectedDate] = useState('2026-09-22');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', companyName: '', notes: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);

  if (!isOpen) return null;

  const handleSubmitBooking = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setBookingConfirmed(true);

      // Record in auth state & storage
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
        confetti({ particleCount: 80, spread: 70, origin: { y: 0.6 }, colors: ['#ffffff', '#cbd5e1', '#94a3b8'] });
      } catch (err) {}
    }, 1200);
  };

  const resetAndClose = () => {
    setStep(1);
    setBookingConfirmed(false);
    onClose();
  };

  const inputStyle = {
    background: DARK,
    border: '1px solid rgba(225,168,89,0.2)',
    color: CREAM,
    caretColor: GOLD,
    borderRadius: '12px',
    padding: '10px 14px',
    fontSize: '12px',
    fontWeight: 'bold',
    width: '100%',
    outline: 'none',
  };

  const selectStyle = { ...inputStyle, cursor: 'pointer' };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 animate-in fade-in duration-200"
      style={{ background: 'rgba(7,11,20,0.85)', backdropFilter: 'blur(12px)' }}>
      <div className="relative w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden max-h-[92vh] flex flex-col"
        style={{ background: DARK, border: '1px solid rgba(225,168,89,0.25)' }}>

        {/* Gold top rule */}
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: `linear-gradient(to right, transparent, ${GOLD}, transparent)` }} />

        {/* Header */}
        <div className="px-4 sm:px-6 py-3.5 sm:py-4 border-b flex items-center justify-between" style={{ background: CARD, borderColor: 'rgba(255,255,255,0.15)' }}>
          <div className="flex items-center gap-3">
            <div className="p-1 rounded-xl bg-white/95 border border-white/20 shadow-md flex items-center justify-center">
              <img 
                src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG" 
                alt="MFSC Logo" 
                className="h-8 w-auto object-contain"
              />
            </div>
            <div>
              <h2 className="font-serif-luxury text-base sm:text-lg" style={{ color: CREAM }}>Schedule Strategy Call</h2>
              <p className="text-xs" style={{ color: 'rgba(225,168,89,0.6)' }}>Moving Forward Solutions Company</p>
            </div>
          </div>

          <button onClick={resetAndClose}
            className="p-2 rounded-full transition-colors hover:opacity-80"
            style={{ background: 'rgba(225,168,89,0.08)', border: '1px solid rgba(225,168,89,0.2)' }}>
            <X className="w-5 h-5" style={{ color: 'rgba(232,220,200,0.7)' }} />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 sm:space-y-6 flex-1">

          {!bookingConfirmed ? (
            <>
              {/* Stepper */}
              <div className="flex items-center justify-between px-2">
                {[
                  { num: 1, label: 'Service' },
                  { num: 2, label: 'Calendar' },
                  { num: 3, label: 'Confirm' },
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
                    {i < 2 && <div className="flex-1 h-px mx-3" style={{ background: step > num ? '#ffffff' : 'rgba(255,255,255,0.1)' }} />}
                  </React.Fragment>
                ))}
              </div>

              {/* Step 1: Service Selection */}
              {step === 1 && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <h3 className="font-serif-luxury text-lg" style={{ color: CREAM }}>What solution do you need?</h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {[
                      { type: 'business',    icon: Building, title: 'Business Services',  sub: 'Healthcare & Construction Staffing, Workforce Strategy' },
                      { type: 'individual',  icon: User,     title: 'Individual Services', sub: 'Career Coaching, Resume & Interview Prep' },
                    ].map(({ type, icon: Icon, title, sub }) => (
                      <button key={type} type="button" onClick={() => setServiceType(type)}
                        className="p-5 rounded-2xl border text-left transition-all cursor-pointer"
                        style={{
                          background: serviceType === type ? 'rgba(225,168,89,0.08)' : CARD,
                          borderColor: serviceType === type ? GOLD : 'rgba(255,255,255,0.15)',
                        }}>
                        <Icon className="w-5 h-5 mb-2" style={{ color: GOLD }} />
                        <div className="font-serif-luxury text-sm" style={{ color: CREAM }}>{title}</div>
                        <div className="text-xs mt-0.5" style={{ color: 'rgba(232,220,200,0.5)' }}>{sub}</div>
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="font-cinzel text-[10px] tracking-[0.2em] uppercase block" style={{ color: 'rgba(225,168,89,0.6)' }}>Select Topic</label>
                    <select value={selectedService} onChange={(e) => setSelectedService(e.target.value)} style={selectStyle}>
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
                    <button type="button" onClick={() => setStep(2)}
                      className="flex items-center gap-2 px-6 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer">
                      Continue to Calendar
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Calendar */}
              {step === 2 && (
                <div className="space-y-5 animate-in fade-in duration-200">
                  <AppleCalendar
                    selectedDate={selectedDate}
                    onSelectDate={setSelectedDate}
                    selectedTime={selectedTime}
                    onSelectTime={setSelectedTime}
                  />

                  <div className="p-4 rounded-2xl border space-y-3" style={{ background: CARD, borderColor: 'rgba(255,255,255,0.15)' }}>
                    <div className="font-cinzel text-[10px] tracking-[0.2em] uppercase" style={{ color: 'rgba(225,168,89,0.6)' }}>Your Contact Information</div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="font-cinzel text-[10px] tracking-[0.12em] uppercase mb-1.5 block" style={{ color: 'rgba(225,168,89,0.5)' }}>Full Name *</label>
                        <input type="text" required value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} placeholder="Your full name" style={inputStyle} />
                      </div>
                      <div>
                        <label className="font-cinzel text-[10px] tracking-[0.12em] uppercase mb-1.5 block" style={{ color: 'rgba(225,168,89,0.5)' }}>Email Address *</label>
                        <input type="email" required value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} placeholder="admin@company.com" style={inputStyle} />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="font-cinzel text-[10px] tracking-[0.12em] uppercase mb-1.5 block" style={{ color: 'rgba(225,168,89,0.5)' }}>Phone Number *</label>
                        <input type="tel" required value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} placeholder="+1 (251) 000-0000" style={inputStyle} />
                      </div>
                      <div>
                        <label className="font-cinzel text-[10px] tracking-[0.12em] uppercase mb-1.5 block" style={{ color: 'rgba(225,168,89,0.5)' }}>Company (Optional)</label>
                        <input type="text" value={formData.companyName} onChange={(e) => setFormData({ ...formData, companyName: e.target.value })} placeholder="Company or Facility name" style={inputStyle} />
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 flex justify-between">
                    <button type="button" onClick={() => setStep(1)}
                      className="px-5 py-3 rounded-full font-black text-xs uppercase tracking-wide transition-all hover:opacity-80"
                      style={{ background: 'rgba(225,168,89,0.08)', color: 'rgba(232,220,200,0.7)', border: '1px solid rgba(225,168,89,0.2)' }}>
                      Back
                    </button>
                    <button type="button"
                      onClick={() => {
                        if (!formData.fullName || !formData.email || !formData.phone) {
                          alert('Please fill out your name, email, and phone number.');
                          return;
                        }
                        setStep(3);
                      }}
                      className="flex items-center gap-2 px-6 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer">
                      Review & Confirm
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation Summary */}
              {step === 3 && (
                <form onSubmit={handleSubmitBooking} className="space-y-4 animate-in fade-in duration-200">
                  <div className="p-5 rounded-2xl border space-y-3" style={{ background: CARD, borderColor: 'rgba(225,168,89,0.2)' }}>
                    <div className="font-cinzel text-[10px] tracking-[0.2em] uppercase" style={{ color: 'rgba(225,168,89,0.6)' }}>Strategy Call Summary</div>

                    {[
                      { label: 'Service',        value: selectedService },
                      { label: 'Date & Time',    value: `${selectedDate} at ${selectedTime}` },
                      { label: 'Client Name',    value: formData.fullName },
                      { label: 'Contact Email',  value: formData.email },
                    ].map(({ label, value }) => (
                      <div key={label} className="flex justify-between text-xs border-b pb-1.5" style={{ borderColor: 'rgba(225,168,89,0.1)', color: 'rgba(232,220,200,0.6)' }}>
                        <span>{label}:</span>
                        <span className="font-bold" style={{ color: GOLD }}>{value}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-4 flex justify-between">
                    <button type="button" onClick={() => setStep(2)}
                      className="px-5 py-3 rounded-full font-black text-xs uppercase tracking-wide transition-all hover:opacity-80"
                      style={{ background: 'rgba(225,168,89,0.08)', color: 'rgba(232,220,200,0.7)', border: '1px solid rgba(225,168,89,0.2)' }}>
                      Back
                    </button>
                    <button type="submit" disabled={isSubmitting}
                      className="flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer disabled:opacity-50">
                      {isSubmitting ? 'Confirming Reservation...' : (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Confirm Strategy Reservation
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </>
          ) : (
            <div className="text-center py-8 space-y-4 animate-in zoom-in-95 duration-300">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto border border-white/20 bg-white/10 text-white">
                <CheckCircle2 className="w-8 h-8 text-white" />
              </div>

              <h3 className="font-serif-luxury text-2xl text-white">Strategy Consultation Confirmed!</h3>
              <p className="text-xs sm:text-sm max-w-md mx-auto leading-relaxed text-zinc-300">
                Thank you, <span className="font-bold text-white">{formData.fullName}</span>. Your consultation has been
                scheduled for <span className="font-bold text-white">{selectedDate} at {selectedTime}</span>.
              </p>

              <div className="p-4 rounded-xl border border-white/15 bg-white/5 text-xs max-w-md mx-auto text-zinc-300">
                A confirmation invite has been sent to <span className="underline text-white font-medium">{formData.email}</span>.
                Travis Wells & Ebonee' Wells look forward to connecting with you.
              </div>

              <div className="pt-4">
                <button onClick={resetAndClose}
                  className="px-8 py-3 rounded-full font-bold text-xs uppercase tracking-wider transition-all bg-white hover:bg-zinc-200 text-black shadow-lg cursor-pointer">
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
