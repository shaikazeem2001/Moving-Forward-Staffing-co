import React from 'react';
import { motion } from 'framer-motion';
import { UserCheck, FileText, Target, MessageSquare, BookOpen, CheckCircle2, ArrowRight, Calendar } from 'lucide-react';
import { INDIVIDUAL_SERVICES } from '../data/companyData';

export default function IndividualServices({ openConsultationModal, setActiveTab }) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-20 pb-20 text-black dark:text-white"
    >
      
      {/* Header */}
      <section className="relative pt-32 sm:pt-40 lg:pt-44 pb-14 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-xs font-black text-emerald-900 shadow-sm">
            <UserCheck className="w-4 h-4 text-emerald-700" />
            <span>Individual Candidate Services</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            Transform Your Career Trajectory & <br />
            <span className="text-gradient-green">Unlock High-Growth Opportunities</span>
          </h1>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
            From ATS-optimized resume rewrites to targeted interview simulations and direct placement referrals, we empower healthcare professionals and skilled tradespeople to thrive.
          </p>

          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              onClick={openConsultationModal}
              className="px-8 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-xl flex items-center gap-2 transition-all duration-200 hover:scale-105"
            >
              <Calendar className="w-4 h-4 text-white" />
              <span className="text-white">Book 1-on-1 Career Session</span>
              <ArrowRight className="w-4 h-4 text-white" />
            </button>

            <button
              onClick={() => setActiveTab('job-board')}
              className="px-8 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-lg transition-all duration-200 hover:scale-105"
            >
              <span className="text-white">Browse Open Positions</span>
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {INDIVIDUAL_SERVICES.map((service, idx) => (
          <div
            key={service.id}
            className="p-8 sm:p-10 rounded-3xl green-card border border-emerald-200 space-y-6"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-100 pb-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-emerald-700 to-teal-800 text-white flex items-center justify-center font-black text-xl shadow-md">
                  <FileText className="w-7 h-7 text-white" />
                </div>
                <div>
                  <span className="text-[11px] font-black text-emerald-700 uppercase tracking-widest">Candidate Solution #{idx + 1}</span>
                  <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">{service.title}</h2>
                  <p className="text-xs text-emerald-800 font-bold">{service.subtitle}</p>
                </div>
              </div>

              <button
                onClick={openConsultationModal}
                className="px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black transition-all duration-200 flex items-center gap-2 self-start md:self-auto shadow-md hover:scale-105"
              >
                <span className="text-white">Schedule Session</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>

            <p className="text-sm text-black leading-relaxed font-semibold max-w-4xl">
              {service.description}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {service.features.map((feature, fIdx) => (
                <div key={fIdx} className="p-4 rounded-2xl bg-emerald-50/60 border border-emerald-200 flex items-center gap-3 text-xs text-black font-extrabold">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>

          </div>
        ))}
      </section>

      {/* Candidate Career Success Pathway */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <div className="text-xs font-black text-emerald-700 uppercase tracking-widest">Candidate Journey</div>
          <h2 className="text-3xl font-black text-black tracking-tight">4 Steps to Your Next Role</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {[
            { step: '01', title: 'Consultation & Mapping', desc: 'Identify your target industry, skills gap, and career milestones.' },
            { step: '02', title: 'Resume & Brand Polish', desc: 'Revamp your resume and profile to pass candidate screening filters.' },
            { step: '03', title: 'Interview Masterclass', desc: 'Practice mock sessions to convey professional confidence.' },
            { step: '04', title: 'Direct Placement', desc: 'Get matched directly with hiring decision-makers in our partner network.' },
          ].map((item, idx) => (
            <div key={idx} className="p-6 rounded-3xl green-card border border-emerald-200 space-y-3 relative">
              <div className="text-3xl font-black text-emerald-700 opacity-90">{item.step}</div>
              <h3 className="text-base font-black text-black">{item.title}</h3>
              <p className="text-xs text-black font-semibold leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

    </motion.div>
  );
}
