import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Users, Briefcase, Award, TrendingUp, CheckCircle2, ShieldCheck, ChevronRight, ExternalLink, Check, HeartPulse, HardHat, Info, BookOpen, Quote, Target, Building2, Star } from 'lucide-react';
import { COMPANY_INFO, WHO_WE_SERVE_INDUSTRIES, HOME_PILLARS, ECOSYSTEM_BENEFITS, TESTIMONIALS } from '../data/companyData';
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number';
import InteractiveDashboard from '../components/InteractiveDashboard';

export default function Home({ setActiveTab, openConsultationModal }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-24 pb-20"
    >
      
      {/* HERO SECTION WITH CRISP BACKGROUND IMAGE & BOTTOM WAVE DESIGN */}
      <section className="relative -mt-20 pt-28 lg:pt-36 pb-20 lg:pb-28 overflow-hidden bg-slate-900">
        
        {/* Crisp Background Image (No Blur) */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
          style={{ backgroundImage: `url('/TLP-Featured-Image-5.jpg')` }}
        ></div>

        {/* Clean Contrast Overlay so Text & Visual Cards Pop Over Image */}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/85 via-slate-950/75 to-slate-900/60 pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Column: Hero Copy Directly on Image */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/50 text-xs font-bold text-emerald-200 shadow-lg backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="flex items-center gap-1 text-white font-extrabold">ESTABLISHED <SlidingNumber value={2025} /></span>
                <span className="text-emerald-400">•</span>
                <span className="text-emerald-200 font-bold">Gulf Coast Workforce Partner</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white leading-[1.15]">
                Innovative Staffing & <br className="hidden sm:inline" />
                <span className="text-emerald-400">Workforce Development</span>
              </h1>

              <p className="text-slate-100 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto lg:mx-0 font-medium drop-shadow">
                Moving Forward Staffing Company provides talent acquisition, workforce strategy, and training solutions designed to help employers build strong teams while creating meaningful career opportunities for workers.
              </p>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                <a
                  href={COMPANY_INFO.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm shadow-xl shadow-emerald-950/60 hover:shadow-2xl transition-all duration-300 flex items-center justify-center gap-2 group border border-emerald-500/40"
                >
                  <span className="text-white">Join Our Ecosystem</span>
                  <ArrowRight className="w-4 h-4 text-white group-hover:translate-x-1 transition-transform" />
                </a>

                <button
                  onClick={openConsultationModal}
                  className="w-full sm:w-auto px-7 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-sm shadow-xl transition-all duration-200 flex items-center justify-center gap-2 hover:scale-105 border border-emerald-500/40"
                >
                  <Calendar className="w-4 h-4 text-white" />
                  <span className="text-white">Book Strategy Consultation</span>
                </button>
              </div>

              {/* Verified Badges */}
              <div className="pt-6 border-t border-slate-700/80 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-white font-bold">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-white">Healthcare & Construction Staffing</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-white">OSHA-Certified & Pre-Screened</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                  <span className="text-white">Alabama & Gulf Coast Region</span>
                </div>
              </div>

            </div>

            {/* Right Column - Hero Visual Card Over Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-2xl bg-slate-900/90 backdrop-blur-md p-6 border border-emerald-500/40 shadow-2xl space-y-6">
                
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <div>
                    <h3 className="text-white font-extrabold text-base">Moving Forward Staffing Co.</h3>
                    <p className="text-xs text-slate-400 font-bold">Gulf Coast Workforce Solutions</p>
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-emerald-900/80 text-emerald-200 border border-emerald-500/40 text-[10px] inline-flex items-center gap-1 font-bold">
                    Est. <SlidingNumber value={2025} />
                  </span>
                </div>

                <div className="space-y-4">
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-emerald-500/30 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
                      <HeartPulse className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Healthcare Staffing</h4>
                      <p className="text-[11px] text-slate-300 font-medium mt-0.5">Nurses, CNAs, Med Techs, Patient Care Techs for Long-Term Care & Home Health.</p>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-slate-800/80 border border-teal-500/30 flex items-start gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-700 text-white flex items-center justify-center shrink-0">
                      <HardHat className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Construction & Trades</h4>
                      <p className="text-[11px] text-slate-300 font-medium mt-0.5">OSHA-certified workers & skilled tradespeople for Gulf Coast job sites.</p>
                    </div>
                  </div>
                </div>

                <div className="pt-2 text-center">
                  <button
                    onClick={() => setActiveTab('about')}
                    className="w-full py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:scale-105"
                  >
                    <span className="text-white">Read Our Founders' Story</span>
                    <ChevronRight className="w-4 h-4 text-white" />
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>

        {/* Bottom Border SVG Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none z-30 pointer-events-none">
          <svg
            className="relative block w-full h-12 sm:h-16 lg:h-20 text-white dark:text-[#070b14] transition-colors"
            viewBox="0 0 1200 120"
            preserveAspectRatio="none"
          >
            <path
              d="M0,0 C150,90 350,-40 500,45 C650,130 900,10 1200,50 L1200,120 L0,120 Z"
              fill="currentColor"
            ></path>
          </svg>
        </div>

      </section>

      {/* WHO WE SERVE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="green-pill green-pill-emerald text-[11px]">Core Industry Focus</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Who We Serve
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium">
            Providing reliable staffing solutions tailored to your facility and job site demands across the Gulf Coast.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Healthcare Card */}
          <div className="p-8 rounded-3xl green-card border border-emerald-200 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center font-bold">
                <HeartPulse className="w-7 h-7 text-emerald-700" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Healthcare</h3>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">Long-Term Care • Assisted Living • I/DD • Home Health</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                We partner with Long-Term Care facilities, assisted living facilities, I/DD providers and home health agencies to provide skilled healthcare professionals who deliver quality patient care. Whether you need nurses, CNAs, med techs, or patient care techs we ensure reliable staffing solutions tailored to your facility's needs.
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">Professionals Provided:</div>
                <div className="flex flex-wrap gap-2">
                  {WHO_WE_SERVE_INDUSTRIES[0].roles.map((role, rIdx) => (
                    <span key={rIdx} className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] font-semibold text-emerald-800">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={openConsultationModal}
                className="w-full py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black transition-colors flex items-center justify-center gap-2 shadow-md hover:scale-105"
              >
                <span className="text-white">Request Healthcare Staffing</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Construction Card */}
          <div className="p-8 rounded-3xl green-card border border-emerald-200 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-teal-100 border border-teal-300 text-teal-800 flex items-center justify-center font-bold">
                <HardHat className="w-7 h-7 text-teal-700" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Construction</h3>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mt-1">OSHA-Certified • Skilled Trades • General Labor</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                We supply construction companies with skilled tradespeople and general laborers who are OSHA-certified workers to keep projects running smoothly and safely. From short-term labor to long-term placements, we provide dependable staffing to meet your job site demands.
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <div className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">Trades Provided:</div>
                <div className="flex flex-wrap gap-2">
                  {WHO_WE_SERVE_INDUSTRIES[1].roles.map((role, rIdx) => (
                    <span key={rIdx} className="px-2.5 py-1 rounded-lg bg-teal-50 border border-teal-200 text-[11px] font-semibold text-teal-800">
                      {role}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-4">
              <button
                onClick={openConsultationModal}
                className="w-full py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black transition-colors flex items-center justify-center gap-2 shadow-md hover:scale-105"
              >
                <span className="text-white">Request Construction Staffing</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* ABOUT SECTION WITH EXACT INTERACTIVE DASHBOARD AS SHOWN IN PICTURE */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column: About Copy (Matching Screenshot Layout Exactly) */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              About
            </h2>

            <p className="text-slate-900 dark:text-slate-100 text-sm sm:text-base leading-relaxed font-semibold">
              Established in 2025, Moving Forward Staffing Company aims to be a leader in providing highly trained professionals to job sites and facilities along the Gulf Coast. Our commitment to enhancing the workforce drives our mission. Through fair labor practices, continuous employee development, and strategic partnerships, we set new benchmarks in the industry, benefiting both workers and businesses.
            </p>

            <div className="pt-2">
              <a
                href={COMPANY_INFO.aboutLearnMoreUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-block px-7 py-3.5 rounded-lg border-2 border-slate-900 bg-emerald-700 hover:bg-emerald-800 text-white text-xs sm:text-sm font-black transition-all hover:scale-105 shadow-md"
              >
                <span className="text-white">Learn More</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Dashboard Visualization */}
          <div className="lg:col-span-6">
            <InteractiveDashboard />
          </div>

        </div>
      </section>

      {/* MISSION & WHY WE STARTED SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Mission Card */}
          <div className="lg:col-span-5 p-8 rounded-3xl bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-white space-y-6 flex flex-col justify-between shadow-xl">
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center font-bold">
                <Target className="w-6 h-6 text-white" />
              </div>
              <span className="text-emerald-400 font-extrabold text-xs uppercase tracking-wider">About Us</span>
              <h3 className="text-2xl font-black text-white">Our Mission</h3>
              <p className="text-sm sm:text-base text-emerald-100 leading-relaxed font-medium italic">
                "At Moving Forward Staffing Co., our mission is to provide our clients with quality candidates they can trust to help them deliver on their promises!"
              </p>
            </div>
            
            <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-semibold text-slate-300">Trusted Gulf Coast Staffing Partner</span>
            </div>
          </div>

          {/* Why We Started Card */}
          <div className="lg:col-span-7 p-8 rounded-3xl green-card border border-emerald-200 space-y-6 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="green-pill green-pill-emerald text-[11px]">Founders' Origin</span>
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">Why We Started.</h3>

              <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-200 leading-relaxed font-semibold">
                At Moving Forward Staffing Co., we started with a clear mission—to bridge the gap between skilled professionals and industries that need them most. As a nurse, Ebonee' saw firsthand how poorly trained staff compromised patient safety and quality of care. Meanwhile, Travis experienced the unfair wages and lack of recognition for skilled laborers in the construction industry.
              </p>

              <div className="p-5 rounded-2xl bg-emerald-50/90 dark:bg-slate-900 border border-emerald-200 space-y-2 relative">
                <Quote className="w-8 h-8 text-emerald-300 absolute top-3 right-4 opacity-50 pointer-events-none" />
                <p className="text-xs sm:text-sm text-slate-900 dark:text-slate-100 font-bold italic leading-relaxed relative z-10">
                  "We knew there had to be a better way. Instead of watching the void get filled by underqualified workers, we built a solution—a staffing agency that prioritizes expertise, fair compensation, and excellence. Today, we proudly connect healthcare and construction businesses with top-tier professionals, ensuring quality care and craftsmanship every time."
                </p>
                <div className="text-[11px] font-extrabold text-emerald-800 pt-1">
                  — Travis Wells & Ebonee' Wells, Founders
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3 FRAMEWORK PILLARS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-3 max-w-2xl mx-auto">
          <span className="green-pill green-pill-emerald text-[11px]">Advancement Framework</span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Advance, Reassess, and Mentor
          </h2>
          <p className="text-slate-600 dark:text-slate-300 text-xs sm:text-sm font-medium">
            Build a sustainable career through reliable placements, support, and continuous growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {HOME_PILLARS.map((pillar, idx) => (
            <div key={idx} className="p-8 rounded-3xl green-card border border-emerald-100 space-y-4 flex flex-col justify-between">
              <div className="space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 text-white font-extrabold text-xl flex items-center justify-center shadow-md">
                  {idx + 1}
                </div>
                <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">{pillar.title}</h3>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">{pillar.desc}</p>
              </div>

              <div className="pt-3 border-t border-slate-100">
                <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                  <span>MFSC Framework Pillar #{idx + 1}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* DEEP DIVE SECTION: JOIN THE MFSC WORKFORCE ECOSYSTEM (WHITE TEXT & NO AI ICON) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl bg-gradient-to-br from-emerald-900 via-emerald-950 to-teal-950 text-white space-y-8 relative overflow-hidden shadow-2xl">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <span className="px-3.5 py-1 rounded-full bg-emerald-800 text-white font-bold text-[11px] border border-emerald-600 inline-block">
                Ecosystem Membership
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                Want to Go Deeper? Join the MFSC Workforce Ecosystem
              </h2>
              <p className="text-white text-sm sm:text-base leading-relaxed font-medium">
                Ongoing support for building a more stable, future-ready workforce.
              </p>

              <div className="space-y-3 pt-2">
                {ECOSYSTEM_BENEFITS.map((benefit, bIdx) => (
                  <div key={bIdx} className="p-3.5 rounded-xl bg-emerald-950/80 border border-emerald-600/60 flex items-center gap-3 text-xs text-white">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span className="font-bold text-white">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={COMPANY_INFO.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-sm shadow-xl transition-all hover:scale-105 border border-emerald-500/40"
                >
                  <span className="text-white">Join Our Ecosystem</span>
                  <ExternalLink className="w-4 h-4 text-white" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 text-center">
              {/* Ecosystem Community (NO AI ICON, PURE WHITE TEXT) */}
              <div className="p-8 rounded-3xl bg-emerald-950/90 border border-emerald-600/80 space-y-4 shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-emerald-800/80 border border-emerald-600 text-white mx-auto flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-extrabold text-white">Ecosystem Community</h3>
                <p className="text-xs sm:text-sm text-white leading-relaxed font-semibold">
                  Connecting Alabama healthcare & construction employers with skilled workers through shared insights, readiness programs, and retention models.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="text-center space-y-2">
          <span className="green-pill green-pill-emerald text-[11px]">Partner Feedback</span>
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">What Our Partners Say</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <div key={idx} className="p-6 rounded-2xl green-card border border-emerald-100 space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="flex items-center gap-1 text-amber-500">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400" />
                  ))}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-200 italic leading-relaxed font-medium">"{t.text}"</p>
              </div>

              <div className="pt-4 border-t border-slate-100">
                <div className="font-extrabold text-sm text-slate-900 dark:text-white">{t.name}</div>
                <div className="text-[11px] text-emerald-700 dark:text-emerald-400 font-bold">{t.role}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FINAL CONVERTING CTA BANNER */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 sm:p-14 rounded-3xl bg-gradient-to-r from-emerald-700 via-teal-800 to-emerald-950 text-center space-y-6 shadow-2xl relative overflow-hidden text-white">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none"></div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight max-w-2xl mx-auto leading-tight">
            Ready to Build a Resilient & Sustainable Workforce?
          </h2>

          <p className="text-emerald-100 text-sm max-w-xl mx-auto leading-relaxed">
            Schedule a 1-on-1 strategy sync with Travis Wells & Ebonee' Wells to accelerate your recruitment lifecycle.
          </p>

          <div className="pt-2 flex justify-center">
            <button
              onClick={openConsultationModal}
              className="px-8 py-4 rounded-xl bg-white hover:bg-emerald-50 text-emerald-950 font-extrabold text-sm shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-emerald-700" />
              <span>Schedule Strategy Sync Now</span>
              <ArrowRight className="w-4 h-4 text-emerald-700" />
            </button>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
