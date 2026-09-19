import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Building2, Users, Briefcase, Award, TrendingUp, CheckCircle2, ArrowRight, ShieldCheck, Sparkles, ChevronDown, ChevronUp, ExternalLink, HelpCircle, MapPin } from 'lucide-react';
import { COMPANY_INFO, BUSINESS_SERVICES_SUITE, WHO_WE_SERVE_INFO, FAQS } from '../data/companyData';

export default function BusinessServices({ openConsultationModal }) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  const toggleFaq = (index) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ duration: 0.4 }}
      className="space-y-20 pb-20 text-black dark:text-white"
    >
      
      {/* Header */}
      <section className="relative pt-12 pb-14 text-center overflow-hidden">
        <div className="max-w-4xl mx-auto px-4 relative z-10 space-y-4">
          <span className="green-pill green-pill-emerald text-[11px]">
            <Building2 className="w-3.5 h-3.5" />
            <span>Corporate Capabilities & Workforce Suite</span>
          </span>

          <h1 className="text-3xl sm:text-5xl font-black text-black tracking-tight">
            Workforce Strategy, Talent Acquisition & <br />
            <span className="text-gradient-green">Training Solutions</span>
          </h1>

          <p className="text-black text-sm sm:text-base leading-relaxed max-w-2xl mx-auto font-semibold">
            Help employers find and hire the right people quickly and effectively while building sustainable workforce plans that support long-term business growth.
          </p>
        </div>
      </section>

      {/* 3 Core Business Solutions Sections */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {BUSINESS_SERVICES_SUITE.map((suite) => (
          <div
            key={suite.id}
            className="p-8 sm:p-10 rounded-3xl green-card border border-emerald-200 space-y-8 relative overflow-hidden"
          >
            <div className="border-b border-slate-100 pb-6 space-y-2">
              <span className="green-pill green-pill-emerald text-[10px]">Strategic Business Pillar</span>
              <h2 className="text-2xl sm:text-3xl font-black text-black tracking-tight">{suite.title}</h2>
              <p className="text-sm text-emerald-800 font-bold leading-relaxed">{suite.subtitle}</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Services Included */}
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                  <span>Services Included</span>
                </h3>
                <div className="space-y-3">
                  {suite.services.map((service, sIdx) => (
                    <div key={sIdx} className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-xs text-black font-semibold flex items-start gap-3">
                      <span className="w-2 h-2 rounded-full bg-emerald-700 shrink-0 mt-1.5"></span>
                      <span className="leading-relaxed">{service}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Client Outcome */}
              <div className="lg:col-span-6 space-y-4">
                <h3 className="text-xs font-black text-black uppercase tracking-wider flex items-center gap-2">
                  <Award className="w-4 h-4 text-emerald-700" />
                  <span>Client Outcome</span>
                </h3>
                <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                  {suite.outcomes.map((outcome, oIdx) => (
                    <div key={oIdx} className="flex items-center gap-3 text-xs text-black font-bold">
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                      <span>{outcome}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-2">
                  <a
                    href={COMPANY_INFO.registrationUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-md"
                  >
                    <span>Join Our Ecosystem</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>

            </div>
          </div>
        ))}
      </section>

      {/* WHO WE SERVE SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="p-8 sm:p-12 rounded-3xl green-card border border-emerald-200 space-y-8 text-center relative overflow-hidden">
          
          <div className="max-w-2xl mx-auto space-y-3">
            <span className="green-pill green-pill-emerald text-[11px]">Regional Commitment</span>
            <h2 className="text-3xl font-black text-black tracking-tight">Who We Serve</h2>
            <p className="text-black text-sm sm:text-base leading-relaxed font-semibold">
              "{WHO_WE_SERVE_INFO.text}"
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {WHO_WE_SERVE_INFO.badges.map((badge, idx) => (
              <span key={idx} className="px-5 py-2.5 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-900 font-extrabold text-xs shadow-sm flex items-center gap-2">
                <MapPin className="w-4 h-4 text-emerald-700" />
                <span>{badge}</span>
              </span>
            ))}
          </div>

          <div className="pt-4 flex justify-center">
            <a
              href={COMPANY_INFO.registrationUrl}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs shadow-xl flex items-center gap-2 transition-all hover:scale-105"
            >
              <span className="text-white">Join Our Ecosystem</span>
              <ExternalLink className="w-4 h-4 text-white" />
            </a>
          </div>

        </div>
      </section>

      {/* MFSC FAQS SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center space-y-2">
          <span className="green-pill green-pill-emerald text-[11px]">Frequently Asked Questions</span>
          <h2 className="text-3xl font-black text-black tracking-tight">MFSC FAQs</h2>
          <p className="text-xs font-bold text-black">Everything you need to know about our workforce solutions and partner growth pathways.</p>
        </div>

        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openFaqIndex === idx;
            return (
              <div
                key={idx}
                className="rounded-2xl bg-white border border-slate-200 overflow-hidden transition-colors shadow-sm"
              >
                <button
                  onClick={() => toggleFaq(idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-black text-black hover:text-emerald-800 transition-colors"
                >
                  <span className="flex items-center gap-3">
                    <HelpCircle className="w-4 h-4 text-emerald-700 shrink-0" />
                    <span>{faq.question}</span>
                  </span>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-emerald-700 shrink-0" /> : <ChevronDown className="w-5 h-5 text-black shrink-0" />}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 text-xs font-semibold text-black leading-relaxed border-t border-slate-100 pt-4 bg-emerald-50/40 animate-in fade-in duration-200">
                    <p className="whitespace-pre-line">{faq.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

    </motion.div>
  );
}
