import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Phone, 
  Mail, 
  MapPin, 
  MessageSquare, 
  Building2, 
  ExternalLink, 
  Calendar as CalendarIcon, 
  ArrowRight, 
  CheckCircle2, 
  Clock,
  ShieldCheck
} from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '../components/SocialIcons';
import { COMPANY_INFO } from '../data/companyData';
import AppleCalendar from '../components/AppleCalendar';

const DARK   = '#0a0a0c';
const CARD   = '#121215';

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.7 }
};

export default function Contact({ openConsultationModal }) {
  const [selectedDate, setSelectedDate] = useState('2026-10-20');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');

  // Contact Form State
  const [formData, setFormData] = useState({
    name: '',
    businessName: '',
    email: '',
    phone: '',
    primaryChallenge: 'People (Hiring & Recruiting)',
    message: ''
  });
  const [formSubmitted, setFormSubmitted] = useState(false);

  // Mailing list state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterName, setNewsletterName] = useState('');
  const [newsletterSubmitted, setNewsletterSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    setNewsletterSubmitted(true);
  };

  return (
    <div className="min-h-screen pb-28 bg-[#000000] text-zinc-100 bg-luxury-grid-dark">

      {/* ── 1. HERO HEADER (EXECUTIVE BLACK & WHITE) ── */}
      <section className="relative pt-36 sm:pt-44 lg:pt-52 pb-16 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{
          background: `radial-gradient(ellipse 70% 50% at 50% 0%, rgba(255,255,255,0.06) 0%, transparent 70%)`
        }} />

        <motion.div {...fadeUp} className="max-w-4xl mx-auto px-6 relative z-10 space-y-6">
          <div className="flex items-center justify-center gap-3">
            <span className="luxury-pill-badge flex items-center gap-2">
              <MessageSquare className="w-3.5 h-3.5" />
              Direct Outreach &bull; Consultations
            </span>
          </div>

          <h1 className="font-serif-luxury text-4xl sm:text-6xl lg:text-7xl leading-tight text-white tracking-tight">
            Let's Find The<br />
            <span className="text-zinc-400">Right Solutions.</span>
          </h1>

          <p className="text-sm sm:text-base leading-relaxed max-w-2xl mx-auto text-zinc-400">
            Start with the problem. Find the solution. You don't have to solve it alone. Connect directly with our leadership team, book a consultation slot, or submit your strategic inquiry below.
          </p>
        </motion.div>
      </section>

      {/* ── 2. MAIN 2-COLUMN SECTION: INQUIRY FORM + CORPORATE GEO INFO ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-10 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Consultation Inquiry Form */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-7 p-5 sm:p-8 lg:p-10 rounded-2xl sm:rounded-[32px] border border-white/10 relative overflow-hidden bg-[#0c0c0e] shadow-2xl"
          >
            <div className="border-b border-white/10 pb-6 mb-6">
              <span className="font-mono text-xs tracking-wider uppercase block text-zinc-400 mb-1 font-bold">
                Consultation Intake
              </span>
              <h2 className="font-serif-luxury text-2xl sm:text-3xl text-white">
                Send A Direct Message
              </h2>
            </div>

            {!formSubmitted ? (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">
                      Your Name *
                    </label>
                    <input 
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">
                      Business Name
                    </label>
                    <input 
                      type="text"
                      value={formData.businessName}
                      onChange={(e) => setFormData(prev => ({ ...prev, businessName: e.target.value }))}
                      placeholder="Acme Inc. / Organization"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">
                      Email Address *
                    </label>
                    <input 
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="you@domain.com"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">
                      Phone Number *
                    </label>
                    <input 
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                      placeholder="251-724-3079"
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">
                    Primary Challenge *
                  </label>
                  <select
                    value={formData.primaryChallenge}
                    onChange={(e) => setFormData(prev => ({ ...prev, primaryChallenge: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-white/15 text-sm text-white focus:outline-none focus:border-white transition-colors"
                  >
                    <option value="People (Hiring & Recruiting)">People (Hiring & Candidate Recruiting)</option>
                    <option value="HR (People Management & Compliance)">HR (People Management, Onboarding & Compliance)</option>
                    <option value="Operations (Systems & Accountability)">Operations (Systems, SOPs & Accountability)</option>
                    <option value="Growth (Business Development & Contracts)">Growth (Business Development & Commercial Contracts)</option>
                    <option value="Individual Career Coaching & Membership">Individual (Career Coaching & MFSC Membership)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] font-mono tracking-wider uppercase mb-1 text-zinc-400">
                    Message / Operational Notes
                  </label>
                  <textarea 
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                    placeholder="Briefly describe your current situation or staffing timeline..."
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/15 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-white resize-none transition-colors"
                  />
                </div>

                <button
                  type="submit"
                  className="luxury-btn-primary w-full py-4 flex items-center justify-center gap-2 cursor-pointer shadow-xl"
                >
                  <span>Send Message</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="py-12 text-center space-y-4">
                <div className="w-16 h-16 rounded-full mx-auto flex items-center justify-center border border-white/20 bg-white/10 text-white">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif-luxury text-3xl text-white">
                  Message Received!
                </h3>
                <p className="text-xs sm:text-sm text-zinc-300 max-w-sm mx-auto">
                  Thank you for reaching out, <strong className="text-white">{formData.name}</strong>. An MFSC Solutions Director will review your challenge and contact you within 24 business hours.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="mt-4 px-6 py-2.5 rounded-full text-xs font-mono uppercase tracking-wider border border-white/20 text-zinc-300 hover:text-white hover:bg-white/5 cursor-pointer"
                >
                  Send Another Inquiry
                </button>
              </div>
            )}
          </motion.div>

          {/* Right Column: Corporate Information & GEO Citations */}
          <motion.div
            {...fadeUp}
            className="lg:col-span-5 space-y-6"
          >
            <div className="p-5 sm:p-8 rounded-2xl sm:rounded-[32px] border border-white/10 space-y-6 bg-[#0c0c0e] shadow-xl">
              <div>
                <span className="font-mono text-xs tracking-wider uppercase block text-zinc-400 mb-1 font-bold">
                  Corporate Headquarters
                </span>
                <h3 className="font-serif-luxury text-2xl text-white">
                  Moving Forward Solutions Company
                </h3>
                <p className="text-xs text-zinc-400 mt-1">
                  Gulf Coast Workforce &amp; Executive Talent Center
                </p>
              </div>

              <div className="space-y-4 pt-2 border-t border-white/10 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 shrink-0 mt-1 text-white" />
                  <div>
                    <strong className="text-white block font-medium">Physical Address</strong>
                    <span className="text-zinc-300 leading-relaxed block">
                      601 Bel-Air Blvd, Suite 400<br />
                      Mobile, AL 36606<br />
                      <span className="text-zinc-400 text-xs">(Located inside Bel-Air Business Solutions)</span>
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 shrink-0 mt-1 text-white" />
                  <div>
                    <strong className="text-white block font-medium">Telephone Direct</strong>
                    <a href="tel:251-724-3079" className="text-zinc-300 hover:text-white block">
                      Office: 251-724-3079
                    </a>
                    <a href="tel:251-286-4806" className="text-zinc-300 hover:text-white block">
                      Mobile: 251-286-4806
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 shrink-0 mt-1 text-white" />
                  <div>
                    <strong className="text-white block font-medium">Electronic Mail</strong>
                    <a href="mailto:admin@mfscsolutions.com" className="text-zinc-300 hover:text-white block">
                      admin@mfscsolutions.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <ExternalLink className="w-4 h-4 shrink-0 mt-1 text-white" />
                  <div>
                    <strong className="text-white block font-medium">Web Domain</strong>
                    <span className="text-zinc-300">www.mfscsolutions.com</span>
                  </div>
                </div>
              </div>

              {/* Social Channels */}
              <div className="pt-4 border-t border-white/10 flex items-center gap-3">
                <span className="text-xs font-mono uppercase tracking-wider text-zinc-400">Follow MFSC:</span>
                <a href={COMPANY_INFO.socials.facebook} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors">
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a href={COMPANY_INFO.socials.instagram} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors">
                  <InstagramIcon className="w-4 h-4" />
                </a>
                <a href={COMPANY_INFO.socials.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/5 hover:bg-white/15 text-zinc-300 hover:text-white transition-colors">
                  <LinkedinIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            {/* Assessment Quick Callout */}
            <div className="p-5 sm:p-6 rounded-2xl sm:rounded-[28px] border border-white/10 space-y-3 bg-[#0d0d10] shadow-xl">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs tracking-wider uppercase text-zinc-300 font-bold">Unsure Where To Start?</span>
              </div>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Take our 3-minute Business Solutions Assessment to pinpoint whether your core bottleneck is People, HR, Operations, or Growth.
              </p>
              <button
                onClick={() => {
                  window.location.hash = '#assessment';
                }}
                className="text-xs font-mono font-bold text-white uppercase tracking-wider hover:underline flex items-center gap-1.5 cursor-pointer"
              >
                <span>Launch Diagnostic</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── 3. INTERACTIVE CALENDAR BOOKING INTEGRATION (PURE B&W LUXURY) ── */}
      <section className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-10 py-8">
        <motion.div
          {...fadeUp}
          className="p-8 sm:p-12 rounded-[32px] border border-white/10 space-y-8 relative overflow-hidden bg-[#0a0a0c] shadow-2xl"
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 border-b border-white/10 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center border border-white/20 bg-white/5 text-white">
                <CalendarIcon className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase block text-zinc-400">
                  Self-Service Booking Engine
                </span>
                <h2 className="font-serif-luxury text-2xl sm:text-3xl text-white">
                  Schedule Strategy Consultation
                </h2>
              </div>
            </div>

            <button
              onClick={() => {
                if (openConsultationModal) openConsultationModal();
              }}
              className="luxury-btn-primary flex items-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Confirm Selected Slot ({selectedDate})</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7">
              <AppleCalendar
                selectedDate={selectedDate}
                onSelectDate={setSelectedDate}
                selectedTime={selectedTime}
                onSelectTime={setSelectedTime}
              />
            </div>

            {/* Reservation Summary */}
            <div className="lg:col-span-5 space-y-6 p-6 sm:p-8 rounded-[28px] border border-white/10 bg-[#111114] shadow-xl">
              <div>
                <span className="font-mono text-[10px] tracking-wider uppercase text-zinc-400 block mb-1 font-bold">
                  Strategy Call Details
                </span>
                <h3 className="font-serif-luxury text-2xl text-white">
                  Appointment Summary
                </h3>
              </div>

              <div className="space-y-3 border-t border-white/10 pt-4 text-xs sm:text-sm text-zinc-300">
                <div className="flex justify-between">
                  <span className="text-zinc-400">Selected Date:</span>
                  <span className="font-semibold text-white font-mono">{selectedDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Selected Time:</span>
                  <span className="font-semibold text-white font-mono">{selectedTime}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Duration:</span>
                  <span className="text-white font-mono">45 Minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-zinc-400">Format:</span>
                  <span className="text-white">Live Video or Suite 400 In-Person</span>
                </div>
              </div>

              <button
                onClick={() => {
                  if (openConsultationModal) openConsultationModal();
                }}
                className="luxury-btn-primary w-full py-3.5 flex items-center justify-center cursor-pointer shadow-lg"
              >
                Proceed to Confirmation
              </button>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
