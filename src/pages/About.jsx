import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, ShieldCheck, Users, MapPin, Phone, Mail, ArrowRight, CheckCircle2, Building2, ExternalLink, Briefcase } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import TeamSection from '../components/TeamSection';
import Spotlight from '../components/ui/spotlight';
import BlurFade from '../components/ui/blur-fade';
import ShimmerButton from '../components/ui/shimmer-button';
import { CardContainer, CardBody, CardItem } from '../components/ui/3d-card';

export default function About({ openConsultationModal, setActiveTab }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-20 pb-20 text-black dark:text-white"
    >
      
      {/* Page Header */}
      <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-14 text-center overflow-hidden">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20 pointer-events-none" fill="emerald" />
        <BlurFade delay={0.1}>
          <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 text-xs font-black text-emerald-900 dark:text-emerald-200 shadow-sm">
              <Building2 className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
              <span>About Moving Forward Solutions Co.</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight">
              Connecting People, Talent & <br />
              <span className="text-gradient-green">Workforce Opportunity</span>
            </h1>

            <p className="text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
              Established in 2025, Moving Forward Solutions Co. aims to be a leader in providing highly trained professionals to job sites and facilities along the Gulf Coast.
            </p>

            <p className="text-xs font-bold text-emerald-700 dark:text-emerald-400 flex items-center justify-center gap-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Headquarters: {COMPANY_INFO.fullAddress}</span>
            </p>
          </div>
        </BlurFade>
      </section>

      {/* Mission & Vision Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          
          {/* Mission */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl green-card border border-emerald-200 space-y-4 relative overflow-hidden shadow-lg"
          >
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 border border-emerald-300 text-emerald-800 flex items-center justify-center">
              <Target className="w-6 h-6 text-emerald-700" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Our Mission</h2>
            <p className="text-slate-800 dark:text-slate-200 text-sm sm:text-base leading-relaxed font-bold italic">
              "{COMPANY_INFO.mission}"
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div 
            whileHover={{ y: -4 }}
            className="p-8 rounded-3xl green-card border border-emerald-200 space-y-4 relative overflow-hidden shadow-lg"
          >
            <div className="w-12 h-12 rounded-2xl bg-teal-100 border border-teal-300 text-teal-800 flex items-center justify-center">
              <Compass className="w-6 h-6 text-teal-700" />
            </div>
            <h2 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Our Vision</h2>
            <p className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed font-semibold">
              "{COMPANY_INFO.vision}"
            </p>
          </motion.div>

        </div>
      </section>

      {/* Executive Leadership Team Group Photo Hero Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-8 sm:p-12 rounded-[36px] bg-gradient-to-br from-slate-900 via-slate-950 to-emerald-950 text-white border border-emerald-500/30 shadow-2xl relative overflow-hidden"
        >
          {/* Subtle Ambient Lighting */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/15 rounded-full blur-[140px] pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Column: Team Group Photo */}
            <div className="lg:col-span-6 relative">
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="relative rounded-3xl overflow-hidden border-2 border-emerald-400/40 shadow-2xl bg-slate-900 group"
              >
                <img
                  src="/team/Brand Identity/Team Headshots/1 (1).PNG"
                  alt="Moving Forward Solutions Co. Executive Leadership Team"
                  className="w-full h-[340px] sm:h-[420px] object-cover object-top group-hover:scale-105 transition-transform duration-700"
                  onError={(e) => {
                    e.target.style.display = 'none';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                  <span className="px-3 py-1 rounded-full bg-emerald-700/90 text-[10px] font-black uppercase text-white inline-block mb-1 shadow-md">
                    Executive Leadership
                  </span>
                  <div className="text-base font-black text-white">Moving Forward Solutions Co.</div>
                  <div className="text-xs text-emerald-300 font-bold">Mobile, AL • Gulf Coast Workforce Pioneers</div>
                </div>
              </motion.div>
            </div>

            {/* Right Column: Leadership Vision & Story */}
            <div className="lg:col-span-6 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 text-xs font-black uppercase tracking-wider">
                <Users className="w-4 h-4 text-emerald-400" />
                <span>Our Leadership Story</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight tracking-tight">
                Driven by Purpose, <br />
                <span className="text-emerald-400">Dedicated to People.</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base font-semibold leading-relaxed">
                Founded by Travis Wells & Ebonee' Wells, Moving Forward Solutions Co. brings together a dedicated team of healthcare staffing specialists and construction placement experts. We bridge the gap between talented workers and high-demand industries along the Gulf Coast.
              </p>

              {/* Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Healthcare & Nursing Excellence</span>
                </div>
                <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs font-bold text-slate-200 flex items-center gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>OSHA Vetted Construction Trades</span>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={openConsultationModal}
                  className="px-8 py-4 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider shadow-xl shadow-emerald-900/40 hover:scale-105 transition-all cursor-pointer border border-emerald-400/30 flex items-center gap-2"
                >
                  <span>Connect With Our Leadership</span>
                </button>
              </div>

            </div>

          </div>
        </motion.div>
      </section>

      {/* Meet The Team Section - Interactive Design Cards */}
      <TeamSection openConsultationModal={openConsultationModal} />

      {/* Ecosystem & Job Portal Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl green-card border border-emerald-200 space-y-6 text-center shadow-xl">
          <span className="green-pill green-pill-emerald text-[11px]">
            <span>Join Our Workforce Ecosystem</span>
          </span>

          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Build a Sustainable Career Through Meaningful Placements
          </h2>

          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 max-w-xl mx-auto leading-relaxed font-semibold">
            Access our integrated candidate ecosystem and explore opportunities through our official Zoho Recruit career application portal.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <a
              href={COMPANY_INFO.zohoRecruitUrl}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black flex items-center gap-2 shadow-lg hover:scale-105 transition-all"
            >
              <Briefcase className="w-4 h-4" />
              <span>Apply For A Job Today (Zoho Recruit Portal)</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={openConsultationModal}
              className="px-7 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-md hover:scale-105 transition-all"
            >
              <span className="text-white">Schedule Strategy Call</span>
            </button>
          </div>
        </div>
      </section>

      {/* REAL Values Breakdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="green-pill green-pill-emerald text-[11px]">Guiding Principles</span>
          <h2 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">The R.E.A.L. Standard</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {COMPANY_INFO.values.map((v, idx) => (
            <motion.div 
              key={idx} 
              whileHover={{ y: -3 }}
              className="p-6 rounded-3xl green-card border border-emerald-200 space-y-3 shadow-md"
            >
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 text-white font-black flex items-center justify-center text-lg shadow-md">
                  {v.title[0]}
                </div>
                <div>
                  <h3 className="text-lg font-black text-slate-900 dark:text-white">{v.title}</h3>
                  <span className="text-xs text-emerald-700 dark:text-emerald-400 font-bold">Core Value Pillar #{idx + 1}</span>
                </div>
              </div>
              <p className="text-xs text-slate-800 dark:text-slate-200 leading-relaxed font-semibold pl-1">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

    </motion.div>
  );
}
