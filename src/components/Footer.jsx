import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Briefcase, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Clock, 
  User, 
  Bell, 
  ExternalLink,
  BarChart3,
  Calendar,
  Building2,
  GraduationCap,
  Award,
  ChevronRight
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from './SocialIcons';
import { COMPANY_INFO } from '../data/companyData';
import BusinessAssessmentModal from './BusinessAssessmentModal';

export default function Footer({ setActiveTab, openConsultationModal }) {
  const [fullName, setFullName] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [isAssessmentModalOpen, setIsAssessmentModalOpen] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (emailInput.trim() && fullName.trim()) {
      setSubscribed(true);
      try {
        confetti({
          particleCount: 60,
          spread: 60,
          origin: { y: 0.8 },
          colors: ['#e1a859', '#c99346', '#ffffff']
        });
      } catch (err) {}
      setFullName('');
      setEmailInput('');
      setTimeout(() => setSubscribed(false), 6000);
    }
  };

  const navLinkClick = (id) => {
    setActiveTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAssessment = () => {
    navLinkClick('assessment');
  };

  return (
    <footer className="bg-black border-t border-slate-800/90 text-white relative overflow-hidden select-none">
      
      {/* Subtle Ambient Glow in Background */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">

        {/* ──────────────────────────────────────────────────────────
            1. AUDIENCE MESSAGING MATRIX GATEWAY (IMAGE 5 UNEVEN BENTO GRID)
        ────────────────────────────────────────────────────────── */}
        <div className="mb-14 grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Employers & Business Owners Card (Asymmetric 7 cols - Image 2 Color Box Header) */}
          <div className="lg:col-span-7 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-white/25 transition-all duration-300">
            {/* Image 2 Top Color Box Header */}
            <div className="bg-white text-black px-4 sm:px-8 py-3.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
              <div className="flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-black" />
                <span>Employers &amp; Business Owners</span>
              </div>
              <span className="text-[10px] font-mono tracking-wider text-black/60 hidden sm:inline-block">B2B WORKFORCE</span>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 relative z-10 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-white/10 text-white font-mono text-[10px] uppercase font-bold inline-block border border-white/15">
                  Corporate Enterprise Solutions
                </span>
                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight leading-tight">
                  &ldquo;What&apos;s keeping your business from moving forward?&rdquo;
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal max-w-xl">
                  Move from problem to solution with tailored healthcare staffing, OSHA-certified construction crews, and fractional HR growth partners.
                </p>
              </div>

              <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={openConsultationModal}
                  className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all cursor-pointer hover:-translate-y-0.5"
                >
                  <Calendar className="w-4 h-4 text-black" />
                  <span>Book A Consult</span>
                </button>
                
                <button
                  onClick={handleOpenAssessment}
                  className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/20 font-medium text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  <BarChart3 className="w-4 h-4 text-zinc-300" />
                  <span>Take Assessment</span>
                </button>
              </div>
            </div>
          </div>

          {/* Job Seekers & Individuals Card (Asymmetric 5 cols - Image 2 Color Box Header with LIME GREEN Background) */}
          <div className="lg:col-span-5 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl relative overflow-hidden flex flex-col justify-between group hover:border-white/25 transition-all duration-300">
            {/* Image 2 Top Color Box Header - LIME GREEN for Second Text */}
            <div className="bg-[#a3e635] text-black px-4 sm:px-8 py-3.5 flex items-center justify-between font-mono text-[11px] font-bold tracking-widest uppercase shadow-sm">
              <div className="flex items-center gap-2.5">
                <GraduationCap className="w-4 h-4 text-black" />
                <span>Job Seekers &amp; Talent</span>
              </div>
              <span className="text-[10px] font-mono tracking-wider text-black/70 hidden sm:inline-block">CAREER TIER</span>
            </div>

            <div className="p-5 sm:p-8 lg:p-10 relative z-10 space-y-5 flex-1 flex flex-col justify-between">
              <div className="space-y-4">
                <span className="px-3 py-1 rounded-full bg-[#a3e635]/15 text-[#a3e635] font-mono text-[10px] uppercase font-bold inline-block border border-[#a3e635]/30">
                  Direct Talent Placement
                </span>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight leading-tight">
                  &ldquo;Ready for your next career tier?&rdquo;
                </h3>
                <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal">
                  Go from surviving to thriving. Access high-paying clinical &amp; trade opportunities, resume branding, and career mentorship.
                </p>
              </div>

              <div className="pt-4 sm:pt-6 flex flex-col sm:flex-row items-center gap-3">
                <button
                  onClick={() => navLinkClick('job-board')}
                  className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg transition-all cursor-pointer hover:-translate-y-0.5"
                >
                  <Briefcase className="w-4 h-4 text-black" />
                  <span>Explore Job Board</span>
                </button>

                <button
                  onClick={() => navLinkClick('individual-services')}
                  className="w-full sm:w-auto justify-center px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/20 font-medium text-xs uppercase tracking-wider flex items-center gap-2 transition-all cursor-pointer"
                >
                  <span>Membership Tiers</span>
                  <ChevronRight className="w-4 h-4 text-zinc-300" />
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* ──────────────────────────────────────────────────────────
            2. FOOTER CONVERSION UNIT (MAILING LIST - CLEAN MONOCHROME)
        ────────────────────────────────────────────────────────── */}
        <div className="mb-16">
          <div className="relative rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] border border-white/10 shadow-2xl p-5 sm:p-10 lg:p-14 overflow-hidden backdrop-blur-xl">
            
            <div className="relative z-10 max-w-3xl mx-auto text-center space-y-5">
              
              {/* Clean Badge Tag */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/15 text-zinc-300 text-xs font-mono uppercase tracking-widest">
                <Bell className="w-3.5 h-3.5 text-zinc-300" />
                <span>Join Our Talent &amp; Employer Mailing List</span>
              </div>

              {/* Exact Blueprint Headline */}
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white tracking-tight leading-tight font-sans">
                Be The First To Know About New Job Listings &amp; Events.
              </h2>

              {/* Subtext */}
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal max-w-2xl mx-auto">
                Get instant notifications for healthcare and skilled trades job openings, regional hiring events, and workforce strategy insights delivered right to your inbox. Unsubscribe anytime.
              </p>

              {/* High-Contrast Conversion Form */}
              <form onSubmit={handleSubscribe} className="pt-3 max-w-2xl mx-auto space-y-3">
                <div className="flex flex-col sm:flex-row gap-3">
                  
                  {/* Full Name Field */}
                  <div className="relative flex-1">
                    <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 z-10" />
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Full Name"
                      required
                      className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/[0.05] text-white placeholder:text-zinc-500 border border-white/15 text-xs sm:text-sm font-medium focus:outline-none focus:border-white transition-all"
                    />
                  </div>

                  {/* Email Field */}
                  <div className="relative flex-1">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500 z-10" />
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      placeholder="Email Address"
                      required
                      className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/[0.05] text-white placeholder:text-zinc-500 border border-white/15 text-xs sm:text-sm font-medium focus:outline-none focus:border-white transition-all"
                    />
                  </div>

                  {/* Pure White Subscribe Button */}
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-zinc-200 text-black rounded-full text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all shadow-xl flex items-center justify-center gap-2 cursor-pointer shrink-0"
                  >
                    <span>Subscribe</span>
                    <ArrowRight className="w-4 h-4 text-black" />
                  </motion.button>
                </div>

                {subscribed && (
                  <motion.div
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-3.5 rounded-2xl bg-white/[0.04] border border-white/20 text-white text-xs font-medium flex items-center justify-center gap-2 shadow-lg"
                  >
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Thank you for subscribing! You are on the priority talent &amp; employer notification list.</span>
                  </motion.div>
                )}
              </form>

            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────
            3. R.E.A.L. CORE VALUES BANNER (CLEAN MONOCHROME STRIP)
        ────────────────────────────────────────────────────────── */}
        <div className="mb-14 p-4 sm:p-8 rounded-2xl sm:rounded-[28px] bg-[#0a0a0c] border border-white/10 shadow-xl">
          <div className="text-center mb-6">
            <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-zinc-400">
              Our Guiding Standard
            </span>
            <h4 className="text-lg sm:text-xl font-bold text-white uppercase tracking-wider mt-1">
              The R.E.A.L. Core Values
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-left">
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition-colors">
              <span className="font-mono text-white font-bold text-xs uppercase tracking-wider block">
                R — Reliability
              </span>
              <p className="text-[11px] text-zinc-400 mt-1.5 leading-snug font-normal">
                Delivering on our promises with consistency, transparency, and integrity.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition-colors">
              <span className="font-mono text-white font-bold text-xs uppercase tracking-wider block">
                E — Excellence
              </span>
              <p className="text-[11px] text-zinc-400 mt-1.5 leading-snug font-normal">
                Maintaining high standards across execution, candidate quality, and strategy.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition-colors">
              <span className="font-mono text-white font-bold text-xs uppercase tracking-wider block">
                A — Authenticity
              </span>
              <p className="text-[11px] text-zinc-400 mt-1.5 leading-snug font-normal">
                Building genuine, long-term relationships with clients and job seekers.
              </p>
            </div>
            <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-white/25 transition-colors">
              <span className="font-mono text-white font-bold text-xs uppercase tracking-wider block">
                L — Leadership
              </span>
              <p className="text-[11px] text-zinc-400 mt-1.5 leading-snug font-normal">
                Guiding individuals toward growth and businesses toward operational stability.
              </p>
            </div>
          </div>
        </div>

        {/* ──────────────────────────────────────────────────────────
            4. MAIN FOOTER CONTENT GRID (LUXURY NAVY & GOLD)
        ────────────────────────────────────────────────────────── */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-10 mb-14">
          
          {/* Brand & Mission (Col 1: 4 columns) */}
          <div className="lg:col-span-4 space-y-5">
            <div 
              className="flex items-center gap-3 cursor-pointer group" 
              onClick={() => navLinkClick('home')}
            >
              <div className="p-2 sm:p-2.5 rounded-2xl bg-white/95 border border-white/20 shadow-xl inline-block group-hover:scale-105 transition-transform">
                <img
                  src="/team/Brand Identity/Logo Family/MFSC LOGO WITHOUT BACKGROUND 2.PNG"
                  alt="Moving Forward Solutions Co. Logo"
                  className="h-14 sm:h-16 w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-mono text-xs font-semibold uppercase tracking-widest text-zinc-400 block">
                  MFSC
                </span>
                <span className="text-sm sm:text-base font-bold text-white tracking-tight leading-tight block">
                  Moving Forward Solutions Co.
                </span>
                <span className="text-[11px] font-normal text-zinc-400 italic block mt-0.5">
                  &ldquo;{COMPANY_INFO.tagline}&rdquo;
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed font-normal pr-2">
              Moving Forward Solutions Company is an innovative workforce strategy, staffing, and talent solutions firm dedicated to bridging the gap between ambitious job seekers and forward-thinking businesses across Mobile, AL and the Gulf Coast region.
            </p>

            {/* Social Follow Us */}
            <div className="pt-2">
              <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-400 block mb-2.5">
                Follow Us
              </span>
              <div className="flex items-center gap-3">
                <a
                  href={COMPANY_INFO.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-black hover:bg-white transition-all shadow-sm cursor-pointer"
                  aria-label="LinkedIn"
                  title="LinkedIn"
                >
                  <LinkedinIcon className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-black hover:bg-white transition-all shadow-sm cursor-pointer"
                  aria-label="Facebook"
                  title="Facebook"
                >
                  <FacebookIcon className="w-4 h-4" />
                </a>
                <a
                  href={COMPANY_INFO.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="w-10 h-10 rounded-full bg-white/[0.04] border border-white/10 flex items-center justify-center text-zinc-300 hover:text-black hover:bg-white transition-all shadow-sm cursor-pointer"
                  aria-label="Instagram"
                  title="Instagram"
                >
                  <InstagramIcon className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Schedule & Operational Hours */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-white font-semibold text-xs tracking-widest uppercase border-b border-white/10 pb-2">
              Schedule
            </h3>
            <div className="space-y-3.5 text-xs text-zinc-300 font-normal">
              <div>
                <p className="font-mono text-zinc-400 font-medium uppercase text-[10px] tracking-wider">Office Hours</p>
                <p className="font-semibold text-white mt-0.5">Monday – Friday</p>
                <p className="text-zinc-500 text-[11px]">8:00 AM – 5:00 PM</p>
              </div>
              <div>
                <p className="font-mono text-zinc-400 font-medium uppercase text-[10px] tracking-wider">Weekend Support</p>
                <p className="font-semibold text-white mt-0.5">Saturday – Sunday</p>
                <p className="text-zinc-500 text-[11px]">By Appointment</p>
              </div>
              <div className="pt-1">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-zinc-300 text-[10px] font-mono tracking-wider">
                  <Clock className="w-3 h-3 text-white" />
                  <span>24/7 On-Call Staffing</span>
                </span>
              </div>
            </div>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-white font-semibold text-xs tracking-widest uppercase border-b border-white/10 pb-2">
              Address & Contact
            </h3>
            
            <div className="space-y-3.5 text-xs text-zinc-300 font-normal">
              <div>
                <p className="font-mono text-zinc-400 font-medium uppercase text-[10px] tracking-wider">Headquarters</p>
                <a 
                  href="https://maps.google.com/?q=601+Bel+Air+Blvd,+Mobile,+AL+36606" 
                  target="_blank" 
                  rel="noreferrer"
                  className="flex items-start gap-2 mt-1 hover:text-white transition-colors"
                >
                  <MapPin className="w-4 h-4 text-zinc-400 shrink-0 mt-0.5" />
                  <span className="leading-snug text-zinc-300">{COMPANY_INFO.fullAddress}</span>
                </a>
              </div>

              <div>
                <p className="font-mono text-zinc-400 font-medium uppercase text-[10px] tracking-wider">Direct Lines</p>
                <div className="space-y-1 mt-1">
                  <div className="flex items-center gap-2">
                    <Phone className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                    <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-zinc-300 transition-colors font-semibold text-white">
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500">
                    <Phone className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                    <span>Alt: {COMPANY_INFO.altPhone}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="font-mono text-zinc-400 font-medium uppercase text-[10px] tracking-wider">Email Inquiry</p>
                <div className="flex items-center gap-2 mt-1">
                  <Mail className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-white transition-colors underline decoration-zinc-700">
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>

              <div className="pt-1">
                <a
                  href={COMPANY_INFO.zohoRecruitUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/15 text-[11px] font-medium text-zinc-300 hover:text-black hover:bg-white transition-all uppercase tracking-wider font-mono"
                >
                  <span>Zoho Recruit Jobs Portal</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </div>

          {/* Core Structure & Workforce Solutions */}
          <div className="lg:col-span-3 grid grid-cols-2 gap-5">
            
            {/* 7-Page Architecture */}
            <div>
              <h3 className="font-mono text-white font-semibold text-xs tracking-widest uppercase border-b border-white/10 pb-2 mb-3">
                Pages
              </h3>
              <ul className="space-y-2 text-xs font-medium text-zinc-400">
                <li>
                  <button onClick={() => navLinkClick('home')} className="hover:text-white transition-colors text-left cursor-pointer">
                    1. Home
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('about')} className="hover:text-white transition-colors text-left cursor-pointer">
                    2. About Us
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('business-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    3. Business Solutions
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('individual-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    4. Individual Solutions
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('resources-events')} className="hover:text-white transition-colors text-left cursor-pointer">
                    5. Resources &amp; Events
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('assessment')} className="text-white hover:text-zinc-300 transition-colors text-left font-semibold cursor-pointer flex items-center gap-1">
                    <span>6. Assessment Tool</span>
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('contact')} className="hover:text-white transition-colors text-left cursor-pointer">
                    7. Contact &amp; Intake
                  </button>
                </li>
              </ul>
            </div>

            {/* Solutions & Capabilities */}
            <div>
              <h3 className="font-mono text-white font-semibold text-xs tracking-widest uppercase border-b border-white/10 pb-2 mb-3">
                Solutions
              </h3>
              <ul className="space-y-2 text-xs font-medium text-zinc-400">
                <li>
                  <button onClick={() => navLinkClick('business-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    Healthcare Staffing
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('business-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    Construction Trades
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('business-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    Fractional HR
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('individual-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    Career Coaching
                  </button>
                </li>
                <li>
                  <button onClick={() => navLinkClick('individual-services')} className="hover:text-white transition-colors text-left cursor-pointer">
                    Resume Branding
                  </button>
                </li>
              </ul>
            </div>

          </div>

        </div>

        {/* ──────────────────────────────────────────────────────────
            5. BOTTOM BAR
        ────────────────────────────────────────────────────────── */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-zinc-400 font-normal text-center md:text-left">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.name}. All rights reserved.</p>
          
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span className="flex items-center gap-1.5 text-zinc-300 font-medium">
              <ShieldCheck className="w-4 h-4 text-white" />
              <span>Equal Opportunity Employer</span>
            </span>
            <span className="text-zinc-500">Mobile, AL • USA • Gulf Coast</span>
          </div>
        </div>

      </div>

      {/* Interactive Business Assessment Diagnostic Modal */}
      <BusinessAssessmentModal
        isOpen={isAssessmentModalOpen}
        onClose={() => setIsAssessmentModalOpen(false)}
        openConsultationModal={openConsultationModal}
      />

    </footer>
  );
}
