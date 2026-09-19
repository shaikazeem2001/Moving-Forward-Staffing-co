import React from 'react';
import { motion } from 'framer-motion';
import { Target, Compass, Award, ShieldCheck, Users, MapPin, Phone, Mail, ArrowRight, CheckCircle2, Sparkles, Building2, ExternalLink, Briefcase } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import TeamSection from '../components/TeamSection';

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
      <section className="relative pt-12 pb-14 text-center overflow-hidden">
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

      {/* Meet The Team Section - Interactive Design Cards */}
      <TeamSection openConsultationModal={openConsultationModal} />

      {/* Ecosystem & Job Portal Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl green-card border border-emerald-200 space-y-6 text-center shadow-xl">
          <span className="green-pill green-pill-emerald text-[11px]">
            <Sparkles className="w-3.5 h-3.5" />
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
