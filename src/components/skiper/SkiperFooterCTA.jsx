import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, CheckCircle2, ShieldCheck, TrendingUp, Users, Award } from 'lucide-react';
import { COMPANY_INFO } from '../../data/companyData';

export default function SkiperFooterCTA({ openConsultationModal, setActiveTab }) {
  const tickerItems = [
    "Healthcare Placement",
    "Construction Trades",
    "Fractional HR Leadership",
    "Executive Talent Search",
    "OSHA Certified Workforce",
    "Gulf Coast Regional Staffing",
    "Zero Overhead Commitments"
  ];

  return (
    <div className="relative py-12 bg-white dark:bg-[#070b14] text-slate-900 dark:text-white overflow-hidden border-t border-slate-200 dark:border-slate-800 select-none">
      
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-emerald-500/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Infinite Scrolling Ticker */}
        <div className="overflow-hidden py-3 border border-emerald-500/20 bg-emerald-50/80 dark:bg-emerald-950/40 backdrop-blur-md rounded-2xl">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 whitespace-nowrap text-xs font-black uppercase tracking-widest text-emerald-800 dark:text-emerald-300"
          >
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 shrink-0">
                <span>{item}</span>
                <span className="text-emerald-500 font-normal">•</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Picture 1 Inspired Dark Forest Green Container Box */}
        <div className="p-8 sm:p-14 rounded-[36px] bg-[#123324] text-white shadow-2xl relative overflow-hidden border border-emerald-900/40">
          
          {/* Subtle Inner Glow */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full blur-[100px] pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            
            {/* Left Content (White Text + White Pill Button) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="inline-flex items-center gap-2 text-emerald-300 text-xs font-black uppercase tracking-wider">
                <span>Managed HR & Workforce Solutions</span>
              </div>

              <h2 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight">
                Scale Your Team, <br />
                <span className="text-emerald-300">Grow Your Business</span>
              </h2>

              <p className="text-emerald-100/90 text-sm sm:text-base font-semibold max-w-xl leading-relaxed">
                Streamline HR processes and empower your team with our managed fractional services. Facilitate healthcare & construction staffing with zero full-time risk.
              </p>

              {/* White Pill Action Buttons */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={openConsultationModal}
                  className="px-8 py-4 rounded-full bg-white hover:bg-slate-100 text-[#123324] font-black text-xs sm:text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <Calendar className="w-4 h-4 text-[#123324]" />
                  <span>BOOK A DISCOVERY CALL</span>
                  <ArrowRight className="w-4 h-4 text-[#123324]" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveTab('contact')}
                  className="px-8 py-4 rounded-full border border-white/40 hover:border-white bg-white/10 text-white font-black text-xs sm:text-sm uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all"
                >
                  <span>GET IN TOUCH</span>
                </motion.button>
              </div>

            </div>

            {/* Right Column: Floating Pure White Info Cards (Exact Picture 1 Style) */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              
              {/* White Info Card 1 */}
              <div className="p-6 rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-100 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-slate-900">98%</span>
                  <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">Top Match</span>
                </div>
                <p className="text-xs font-extrabold text-slate-700">Improving the efficiency & safety of teamwork</p>
                <div className="h-2 w-full bg-emerald-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 rounded-full w-[98%]"></div>
                </div>
              </div>

              {/* White Info Card 2 */}
              <div className="p-6 rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-100 flex items-center justify-between">
                <div>
                  <div className="text-2xl font-black text-slate-900">500+</div>
                  <div className="text-xs font-bold text-slate-600 mt-0.5">Vetted Healthcare & Trades Pros</div>
                </div>
                <div className="flex -space-x-2">
                  <img src="/team/Brand Identity/Team Headshots/3 (2).PNG" alt="Team" className="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm" />
                  <img src="/team/Brand Identity/Team Headshots/5 (1).PNG" alt="Team" className="w-9 h-9 rounded-full border-2 border-white object-cover shadow-sm" />
                  <div className="w-9 h-9 rounded-full bg-emerald-700 text-white text-[11px] font-extrabold flex items-center justify-center border-2 border-white shadow-sm">10+</div>
                </div>
              </div>

              {/* White Info Card 3 */}
              <div className="p-5 rounded-2xl bg-white text-slate-900 shadow-xl border border-slate-100 flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center font-bold shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-700" />
                </div>
                <div>
                  <div className="text-xs font-black text-slate-900 uppercase tracking-wider">Cancel Anytime Guarantee</div>
                  <div className="text-[11px] font-bold text-slate-500">Zero overhead or long-term lock-in</div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
