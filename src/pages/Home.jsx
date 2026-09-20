import React, { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowRight, Calendar, Users, Briefcase, Award, TrendingUp, CheckCircle2, ShieldCheck, ChevronRight, ExternalLink, Check, HeartPulse, HardHat, Info, BookOpen, Quote, Target, Building2, Star, Compass, Wrench, XCircle } from 'lucide-react';
import { FacebookIcon, InstagramIcon, LinkedinIcon } from '../components/SocialIcons';
import { COMPANY_INFO, WHO_WE_SERVE_INDUSTRIES, HOME_PILLARS, ECOSYSTEM_BENEFITS, TESTIMONIALS, TEAM_MEMBERS } from '../data/companyData';
import { SlidingNumber } from '@/components/animate-ui/primitives/texts/sliding-number';
import InteractiveDashboard from '../components/InteractiveDashboard';
import TeamSection from '../components/TeamSection';
import Spotlight from '../components/ui/spotlight';
import BlurFade from '../components/ui/blur-fade';
import ShimmerButton from '../components/ui/shimmer-button';
import { CardContainer, CardBody, CardItem } from '../components/ui/3d-card';
import PinnedTestimonials from '../components/PinnedTestimonials';

export default function Home({ setActiveTab, openConsultationModal }) {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  return (
    <motion.div 
      ref={containerRef}
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="relative space-y-24 pb-20 text-slate-900 dark:text-white"
    >
      
      {/* 1. SHIFT FRACTIONAL STYLE HERO SECTION (EXACT MATCH TO USER'S SCREENSHOT) */}
      <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-16 overflow-hidden bg-[#FAF7F2] dark:bg-[#070b14] green-grid-bg transition-colors duration-300">
        
        {/* Aceternity Spotlight Beam Effect */}
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20 pointer-events-none" fill="emerald" />

        {/* Subtle Ambient Background Gradients */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-emerald-500/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center space-y-6">
          
          {/* Top Pill Badge (Exact Shift Fractional Style) */}
          <motion.div 
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-5 py-4 rounded-full border border-emerald-500/40 bg-emerald-50/90 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 text-[11px] sm:text-xs font-black uppercase tracking-wider shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-600 animate-pulse"></span>
            <span>GET THE BEST-IN-CLASS HR & WORKFORCE CAPABILITY WITHOUT COMMITTING TO A FULL-TIME HIRE</span>
          </motion.div>

          {/* Main Headline (Exact Shift Fractional Style) */}
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight text-slate-900 dark:text-white leading-[1.08] max-w-5xl mx-auto"
          >
            <span className="text-emerald-600 dark:text-emerald-400">Uncompromised</span> HR and Recruiting, Without the Wrong Hire
          </motion.h1>

          {/* Action Buttons (Solid Color Primary Button for Maximum Contrast) */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <button
              onClick={openConsultationModal}
              className="w-full sm:w-auto px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-200 border border-emerald-600 flex items-center justify-center gap-2 cursor-pointer"
            >
              <span className="text-white">BOOK A DISCOVERY CALL</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => setActiveTab('contact')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl border-2 border-slate-900 dark:border-white bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-black text-xs sm:text-sm uppercase tracking-wider hover:scale-105 transition-all duration-200 shadow-md"
            >
              GET IN TOUCH
            </button>
          </motion.div>

          {/* Subtitle Paragraph (Exact Shift Fractional Style) */}
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-slate-700 dark:text-slate-300 text-xs sm:text-sm max-w-3xl mx-auto font-semibold leading-relaxed pt-2"
          >
            Moving Forward Solutions Co. provides HR and recruiting as a managed fractional service for growing businesses. You get a fractional HR lead backed by a bench of experienced HR professionals, deployed as needed. Pay only for productive work delivered - and cancel anytime.
          </motion.p>

          {/* Text Link with Arrow (Exact Shift Fractional Style) */}
          <motion.div 
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="pt-1"
          >
            <button
              onClick={() => setActiveTab('about')}
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-slate-900 dark:text-white underline underline-offset-4 hover:text-emerald-700 dark:hover:text-emerald-400 transition-colors"
            >
              <span>Explore How It Works</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </motion.div>

          {/* HERO TEAM MEMBER HEADSHOTS GALLERY (EXACT MATCH TO SHIFT FRACTIONAL SCREENSHOT) */}
          <div className="relative pt-12 sm:pt-16 pb-6">
            
            {/* Floating Starburst Ribbon Badge (Exact Shift Fractional Style) */}
            <motion.div 
              whileHover={{ rotate: 0, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="absolute top-4 right-1/4 sm:right-1/3 z-40 cursor-pointer hidden sm:block"
              onClick={openConsultationModal}
            >
              <div className="relative w-24 sm:w-28 h-24 sm:h-28 bg-emerald-600 text-white font-black text-[9px] uppercase tracking-wider text-center flex items-center justify-center p-3 rounded-full border-4 border-white dark:border-slate-900 shadow-2xl rotate-12">
                <span>GET THE FREE WORKFORCE GUIDE</span>
              </div>
            </motion.div>

            {/* Team Headshot Multi-Card Grid Container */}
            <div className="flex flex-wrap items-end justify-center gap-3 sm:gap-5 max-w-6xl mx-auto relative z-10">
              
              {/* Card 1: Far Left Photo */}
              <div className="hidden md:block overflow-hidden rounded-3xl border-4 border-white dark:border-slate-800 shadow-xl group">
                <img
                  src="/team/Brand Identity/Team Headshots/3 (2).PNG"
                  alt="Moving Forward Staffing Team Member"
                  className="w-44 sm:w-52 lg:w-56 h-64 sm:h-72 lg:h-76 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card 2: Left-Center Photo (Executive Group Photo) */}
              <div className="overflow-hidden rounded-3xl border-4 border-white dark:border-slate-800 shadow-xl group">
                <img
                  src="/team/Brand Identity/Team Headshots/1 (1).PNG"
                  alt="Moving Forward Staffing Executive Leadership Team"
                  className="w-48 sm:w-60 lg:w-68 h-76 sm:h-88 lg:h-96 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card 3: Center Featured Photo */}
              <div className="overflow-hidden rounded-3xl border-4 border-white dark:border-slate-800 shadow-2xl group relative z-20">
                <img
                  src="/team/Brand Identity/Team Headshots/5 (1).PNG"
                  alt="Moving Forward Staffing Team Specialist"
                  className="w-56 sm:w-72 lg:w-80 h-88 sm:h-[420px] lg:h-[460px] object-cover object-top group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Card 4: Right-Center Stacked Photos */}
              <div className="flex flex-col gap-3">
                <div className="overflow-hidden rounded-3xl border-4 border-white dark:border-slate-800 shadow-lg group">
                  <img
                    src="/team/Brand Identity/Team Headshots/7 (1).PNG"
                    alt="Moving Forward Staffing Healthcare Specialist"
                    className="w-48 sm:w-60 lg:w-64 h-40 sm:h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="overflow-hidden rounded-3xl border-4 border-white dark:border-slate-800 shadow-lg group">
                  <img
                    src="/team/Brand Identity/Team Headshots/14.PNG"
                    alt="Moving Forward Staffing Trades Specialist"
                    className="w-48 sm:w-60 lg:w-64 h-40 sm:h-48 object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>

              {/* Card 5: Bottom/Far Right Photo (Image 12 Enlarged Box for Both People) */}
              <div className="overflow-hidden rounded-3xl border-4 border-white dark:border-slate-800 shadow-xl group">
                <img
                  src="/team/Brand Identity/Team Headshots/12.PNG"
                  alt="Moving Forward Staffing Operations Specialists"
                  className="w-64 sm:w-76 lg:w-84 h-72 sm:h-84 lg:h-96 object-cover object-center group-hover:scale-105 transition-transform duration-300"
                />
              </div>

            </div>

          </div>

        </div>

        {/* LARGER BOLDER FLOWING SVG WAVE BORDER DIVIDER */}
        <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none pointer-events-none z-10">
          <svg 
            className="relative block w-full h-24 sm:h-36 lg:h-52 text-white dark:text-[#070b14]" 
            viewBox="0 0 1200 120" 
            preserveAspectRatio="none"
          >
            <path 
              d="M0,25 C180,110 360,-20 540,75 C720,150 960,10 1200,55 L1200,120 L0,120 Z" 
              fill="currentColor"
            ></path>
          </svg>
        </div>

      </section>

      {/* SHIFT FRACTIONAL DESIGN: SECTION 1 - GROWING BUSINESSES OUTGROW IMPROVISED HR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Heading & Copy */}
          <div className="lg:col-span-6 space-y-6">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.1] tracking-tight">
              Growing Businesses <br />
              <span className="text-emerald-700 dark:text-emerald-400">Outgrow Improvised HR</span>
            </h2>

            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-semibold leading-relaxed">
              Most founders and operators do not ignore HR. They simply grow faster than their people infrastructure. Then something shifts:
            </p>

            <div className="p-4.5 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/30 border-l-4 border-emerald-600 text-slate-800 dark:text-slate-200 text-xs sm:text-sm font-bold shadow-sm">
              At this stage, the obvious move is "hire an HR person." That is often the beginning of the HR hire trap.
            </div>
          </div>

          {/* Right Column: Image with 4 Floating Callout Speech Bubbles */}
          <div className="lg:col-span-6 relative pt-8 pb-8">
            
            {/* Featured Photo in Rounded Box */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img
                src="/extra-images/pexels-edmond-dantes-8068875.jpg"
                alt="Business leader facing HR challenges"
                className="w-full h-[440px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Floating Callout Bubble 1 (Top Right) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute -top-3 -right-2 sm:-right-4 max-w-[200px] sm:max-w-[230px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                Managers need support and consistency starts to matter.
              </p>
            </motion.div>

            {/* Floating Callout Bubble 2 (Mid Left) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute top-1/4 -left-4 sm:-left-6 max-w-[200px] sm:max-w-[230px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                People decisions feel heavier and harder to unwind.
              </p>
            </motion.div>

            {/* Floating Callout Bubble 3 (Bottom Right) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute bottom-20 -right-4 sm:-right-6 max-w-[200px] sm:max-w-[230px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                Leadership spends too much time thinking about HR.
              </p>
            </motion.div>

            {/* Floating Callout Bubble 4 (Bottom Left) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute -bottom-4 left-4 sm:left-8 max-w-[200px] sm:max-w-[230px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                Hiring and terminations carry real risk.
              </p>
            </motion.div>

          </div>

        </div>
      </section>

      {/* SHIFT FRACTIONAL DESIGN: SECTION 2 - 4 PAIN POINTS CARDS GRID WITH MAGIC UI BLURFADE & ACETERNITY 3D CARDS */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <BlurFade delay={0.15} inView>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Card 1 */}
            <CardContainer className="inter-var w-full">
              <CardBody className="bg-white dark:bg-slate-900/90 relative group/card border-slate-200/90 dark:border-slate-800 w-full h-full rounded-3xl p-7 border flex flex-col justify-between space-y-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardItem translateZ="40" className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                  <Wrench className="w-7 h-7" />
                </CardItem>
                <CardItem translateZ="30" className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  DIY becomes risky and distracting
                </CardItem>
              </CardBody>
            </CardContainer>

            {/* Card 2 */}
            <CardContainer className="inter-var w-full">
              <CardBody className="bg-white dark:bg-slate-900/90 relative group/card border-slate-200/90 dark:border-slate-800 w-full h-full rounded-3xl p-7 border flex flex-col justify-between space-y-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardItem translateZ="40" className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                  <Target className="w-7 h-7" />
                </CardItem>
                <CardItem translateZ="30" className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  A junior hire is often too narrow for judgment-heavy situations
                </CardItem>
              </CardBody>
            </CardContainer>

            {/* Card 3 */}
            <CardContainer className="inter-var w-full">
              <CardBody className="bg-white dark:bg-slate-900/90 relative group/card border-slate-200/90 dark:border-slate-800 w-full h-full rounded-3xl p-7 border flex flex-col justify-between space-y-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardItem translateZ="40" className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                  <TrendingUp className="w-7 h-7" />
                </CardItem>
                <CardItem translateZ="30" className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  A senior hire is expensive and rarely fully utilized
                </CardItem>
              </CardBody>
            </CardContainer>

            {/* Card 4 */}
            <CardContainer className="inter-var w-full">
              <CardBody className="bg-white dark:bg-slate-900/90 relative group/card border-slate-200/90 dark:border-slate-800 w-full h-full rounded-3xl p-7 border flex flex-col justify-between space-y-6 shadow-lg hover:shadow-2xl transition-all duration-300">
                <CardItem translateZ="40" className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 flex items-center justify-center text-emerald-700 dark:text-emerald-400 shrink-0">
                  <XCircle className="w-7 h-7" />
                </CardItem>
                <CardItem translateZ="30" className="text-base font-extrabold text-slate-900 dark:text-white leading-snug">
                  Consultants provide advice without ownership
                </CardItem>
              </CardBody>
            </CardContainer>

          </div>
        </BlurFade>

        {/* Center Callout Under Cards */}
        <div className="text-center pt-10">
          <p className="text-sm sm:text-base font-bold text-slate-700 dark:text-slate-300">
            This gap is exactly why <span className="text-slate-900 dark:text-white font-black underline underline-offset-4 decoration-emerald-600">Moving Forward Solutions Co.</span> exists.
          </p>
        </div>
      </section>

      {/* SHIFT FRACTIONAL DESIGN: SECTION 3 - MANAGED HR & RECRUITING FUNCTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Image with 3 Floating Callout Speech Bubbles */}
          <div className="lg:col-span-6 relative order-2 lg:order-1 pt-8 pb-8">
            
            {/* Photo */}
            <div className="relative mx-auto max-w-md lg:max-w-none rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800">
              <img
                src="/extra-images/pexels-mikhail-nilov-8101571.jpg"
                alt="Team high fiving after successful placement"
                className="w-full h-[440px] sm:h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-transparent pointer-events-none"></div>
            </div>

            {/* Floating Bubble 1 (Top Left) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute top-4 -left-4 sm:-left-6 max-w-[210px] sm:max-w-[240px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                A fractional HR lead who owns outcomes
              </p>
            </motion.div>

            {/* Floating Bubble 2 (Mid Right) */}
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute top-1/2 -right-4 sm:-right-6 -translate-y-1/2 max-w-[210px] sm:max-w-[240px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                Access to a bench of HR and recruiting professionals
              </p>
            </motion.div>

            {/* Floating Bubble 3 (Bottom Left) */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              whileHover={{ scale: 1.25, zIndex: 50 }}
              whileTap={{ scale: 0.96 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 400, damping: 20 }}
              className="absolute -bottom-4 left-4 sm:left-8 max-w-[210px] sm:max-w-[240px] p-4 rounded-2xl bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-2 border-emerald-500/30 dark:border-slate-800 shadow-xl z-20 cursor-pointer hover:shadow-2xl hover:border-emerald-600 transition-colors"
            >
              <p className="text-[11px] sm:text-xs font-bold text-slate-800 dark:text-slate-100 leading-snug">
                Support that scales up and down as your business demands
              </p>
            </motion.div>

          </div>

          {/* Right Column: Heading & Content */}
          <div className="lg:col-span-6 space-y-6 order-1 lg:order-2">
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white leading-[1.15] tracking-tight">
              A Managed HR and Recruiting Function, <br />
              <span className="text-emerald-700 dark:text-emerald-400">Delivered Seamlessly</span>
            </h2>

            <p className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-semibold leading-relaxed">
              Moving Forward Solutions Co. manages your HR and recruiting function on a fractional basis.
            </p>

            <p className="text-slate-600 dark:text-slate-400 text-xs sm:text-sm font-semibold leading-relaxed">
              This is not staffing, and it is not advisory only. We run the function with clear scope and accountability. We own delivery and outcomes, not just hours.
            </p>

            <div className="pt-2">
              <button
                onClick={openConsultationModal}
                className="px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2"
              >
                <span>BOOK A DISCOVERY CALL</span>
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

        </div>
      </section>

      {/* 2. WHO WE SERVE SECTION */}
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
              <div className="w-14 h-14 rounded-2xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 text-emerald-800 dark:text-emerald-300 flex items-center justify-center font-bold">
                <HeartPulse className="w-7 h-7 text-emerald-700 dark:text-emerald-400" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Healthcare</h3>
                <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 mt-1">Long-Term Care • Assisted Living • I/DD • Home Health</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                We partner with Long-Term Care facilities, assisted living facilities, I/DD providers and home health agencies to provide skilled healthcare professionals who deliver quality patient care. Whether you need nurses, CNAs, med techs, or patient care techs we ensure reliable staffing solutions tailored to your facility's needs.
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider">Professionals Provided:</div>
                <div className="flex flex-wrap gap-2">
                  {WHO_WE_SERVE_INDUSTRIES[0].roles.map((role, rIdx) => (
                    <span key={rIdx} className="px-2.5 py-1 rounded-lg bg-emerald-50 dark:bg-slate-900 border border-emerald-200 dark:border-slate-700 text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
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
              <div className="w-14 h-14 rounded-2xl bg-teal-100 dark:bg-teal-950 border border-teal-300 dark:border-teal-700 text-teal-800 dark:text-teal-300 flex items-center justify-center font-bold">
                <HardHat className="w-7 h-7 text-teal-700 dark:text-teal-400" />
              </div>

              <div>
                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">Construction</h3>
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 mt-1">OSHA-Certified • Skilled Trades • General Labor</p>
              </div>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-medium">
                We supply construction companies with skilled tradespeople and general laborers who are OSHA-certified workers to keep projects running smoothly and safely. From short-term labor to long-term placements, we provide dependable staffing to meet your job site demands.
              </p>

              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800">
                <div className="text-[11px] font-bold text-slate-900 dark:text-white uppercase tracking-wider">Trades Provided:</div>
                <div className="flex flex-wrap gap-2">
                  {WHO_WE_SERVE_INDUSTRIES[1].roles.map((role, rIdx) => (
                    <span key={rIdx} className="px-2.5 py-1 rounded-lg bg-teal-50 dark:bg-slate-900 border border-teal-200 dark:border-slate-700 text-[11px] font-semibold text-teal-800 dark:text-teal-300">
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

      {/* 3. CENTER-ALIGNED ABOUT SECTION WITH INTERACTIVE NODE STRANDS BACKGROUND */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden text-center min-h-[440px] flex items-center justify-center">
        
        {/* Interactive Bezier Node Strands Background */}
        <div className="absolute inset-0 z-0 opacity-40 dark:opacity-50">
          <InteractiveDashboard />
        </div>

        {/* Center-Aligned Content */}
        <div className="max-w-4xl mx-auto relative z-10 space-y-6">
          <div className="flex justify-center">
            <span className="green-pill green-pill-emerald text-[11px] font-black uppercase">
              Company Overview
            </span>
          </div>

          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-tight">
            About Moving Forward <br />
            <span className="text-emerald-600 dark:text-emerald-400">Staffing Company</span>
          </h2>

          <p className="text-slate-800 dark:text-slate-200 text-sm sm:text-base lg:text-lg leading-relaxed font-semibold max-w-3xl mx-auto">
            Established in 2025, Moving Forward Staffing Company aims to be a leader in providing highly trained professionals to job sites and facilities along the Gulf Coast. Our commitment to enhancing the workforce drives our mission. Through fair labor practices, continuous employee development, and strategic partnerships, we set new benchmarks in the industry, benefiting both workers and businesses.
          </p>

          <div className="pt-3 flex justify-center">
            <button
              onClick={() => setActiveTab('about')}
              className="px-8 py-4 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-200 flex items-center gap-2 cursor-pointer border border-emerald-600"
            >
              <span className="text-white">LEARN MORE ABOUT US</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

      </section>

      {/* 5. MISSION & WHY WE STARTED SECTION */}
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
                <div className="text-[11px] font-extrabold text-emerald-800 dark:text-emerald-400 pt-1">
                  — Travis Wells & Ebonee' Wells, Founders
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 6. 3 FRAMEWORK PILLARS */}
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

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800">
                <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                  <span>MFSC Framework Pillar #{idx + 1}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 7. DEEP DIVE SECTION: JOIN THE MFSC WORKFORCE ECOSYSTEM (PICTURE 1 DESIGN STYLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-14 rounded-[36px] bg-[#123324] text-white space-y-8 relative overflow-hidden shadow-2xl border border-emerald-900/40">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Column: White Text + White Pill Button */}
            <div className="lg:col-span-7 space-y-5">
              <span className="px-4 py-1.5 rounded-full bg-emerald-900/90 text-emerald-200 font-extrabold text-xs uppercase tracking-wider border border-emerald-600/50 inline-block">
                Ecosystem Membership
              </span>
              <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
                Want to Go Deeper? <br />
                <span className="text-emerald-300">Join the MFSC Ecosystem</span>
              </h2>
              <p className="text-emerald-100/90 text-sm sm:text-base leading-relaxed font-semibold">
                Ongoing support for building a more stable, future-ready workforce along the Gulf Coast.
              </p>

              <div className="space-y-3 pt-2">
                {ECOSYSTEM_BENEFITS.map((benefit, bIdx) => (
                  <div key={bIdx} className="p-3.5 rounded-2xl bg-white/10 border border-white/20 flex items-center gap-3 text-xs sm:text-sm text-white font-bold">
                    <Check className="w-4 h-4 text-emerald-300 shrink-0" />
                    <span className="text-white">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <a
                  href={COMPANY_INFO.registrationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-[#123324] font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl transition-all hover:scale-105"
                >
                  <span className="text-[#123324]">JOIN OUR ECOSYSTEM</span>
                  <ExternalLink className="w-4 h-4 text-[#123324]" />
                </a>
              </div>
            </div>

            {/* Right Column: Pure White Info Cards (Picture 1 Design) */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-6 rounded-2xl bg-white text-slate-900 border border-slate-100 space-y-4 shadow-xl">
                <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-black">
                  <Building2 className="w-7 h-7 text-emerald-700" />
                </div>
                <h3 className="text-xl font-black text-slate-900">Ecosystem Community</h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-semibold">
                  Connecting Alabama healthcare & construction employers with skilled workers through shared insights, readiness programs, and retention models.
                </p>
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-slate-700">
                  <span>Healthcare & Trades</span>
                  <span className="text-emerald-700 font-extrabold">Active Gulf Coast</span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 8. TESTIMONIALS (PINNED MEMO PAPER CARDS DESIGN) */}
      <PinnedTestimonials />

      {/* 9. FINAL CONVERTING CTA BANNER (PICTURE 1 DESIGN STYLE) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-10 sm:p-14 rounded-[36px] bg-[#123324] text-center space-y-6 shadow-2xl relative overflow-hidden text-white border border-emerald-900/40">
          <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none"></div>

          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight max-w-3xl mx-auto leading-tight">
            Ready to Build a Resilient & <br />
            <span className="text-emerald-300">Sustainable Workforce?</span>
          </h2>

          <p className="text-emerald-100/90 text-sm sm:text-base max-w-xl mx-auto leading-relaxed font-semibold">
            Schedule a 1-on-1 strategy sync with Travis Wells & Ebonee' Wells to accelerate your recruitment lifecycle.
          </p>

          <div className="pt-2 flex justify-center">
            <button
              onClick={openConsultationModal}
              className="px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-[#123324] font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4 text-[#123324]" />
              <span>SCHEDULE STRATEGY SYNC NOW</span>
              <ArrowRight className="w-4 h-4 text-[#123324]" />
            </button>
          </div>
        </div>
      </section>

    </motion.div>
  );
}
