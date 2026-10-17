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
    <div className="relative py-14 bg-black text-white overflow-hidden border-t border-white/10 select-none">
      
      {/* Background Ambient Glow Effects */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-white/[0.02] rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-10">
        
        {/* Infinite Scrolling Ticker (Clean Monochrome Luxury Aesthetic) */}
        <div className="overflow-hidden py-3 border border-white/10 bg-[#0a0a0c] backdrop-blur-md rounded-2xl shadow-lg">
          <motion.div 
            animate={{ x: [0, -1000] }}
            transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
            className="flex items-center gap-8 whitespace-nowrap font-mono text-xs font-semibold uppercase tracking-widest text-zinc-300"
          >
            {[...tickerItems, ...tickerItems, ...tickerItems].map((item, idx) => (
              <div key={idx} className="flex items-center gap-3 shrink-0">
                <span>{item}</span>
                <span className="text-zinc-500 font-normal">•</span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Luxury Dark Obsidian Container Box */}
        <div className="p-5 sm:p-10 lg:p-14 rounded-2xl sm:rounded-[32px] bg-[#0a0a0c] text-white shadow-2xl relative overflow-hidden border border-white/10">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
            
            {/* Left Content (Serif Title + White Rounded-Full Buttons) */}
            <div className="lg:col-span-7 space-y-6 text-left">
              
              <div className="border-l-2 border-white pl-3.5 sm:pl-5 space-y-2">
                <span className="font-mono text-xs uppercase tracking-[0.25em] font-semibold text-zinc-400 block">
                  Managed HR &amp; Workforce Solutions
                </span>
                <h2 className="text-2xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight tracking-tight">
                  Scale Your Team,<br />
                  <span className="text-zinc-400">Grow Your Business.</span>
                </h2>
              </div>

              <p className="text-zinc-300 text-sm sm:text-base font-normal max-w-xl leading-relaxed pl-3.5 sm:pl-5">
                Streamline HR processes and empower your team with our managed fractional services. Facilitate healthcare &amp; construction staffing with zero full-time risk.
              </p>

              {/* Action Buttons (High Contrast Black and White) */}
              <div className="pt-2 pl-0 sm:pl-5 flex flex-col sm:flex-row items-center gap-3">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={openConsultationModal}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-xl flex items-center justify-center gap-2 cursor-pointer transition-all rounded-full"
                >
                  <Calendar className="w-4 h-4 text-black" />
                  <span>BOOK A DISCOVERY CALL</span>
                  <ArrowRight className="w-4 h-4 text-black" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setActiveTab('contact')}
                  className="w-full sm:w-auto px-6 sm:px-8 py-3.5 border border-white/20 hover:border-white/40 bg-white/5 hover:bg-white/10 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider shadow-md flex items-center justify-center gap-2 cursor-pointer transition-all rounded-full"
                >
                  <span>GET IN TOUCH</span>
                </motion.button>
              </div>

            </div>

            {/* Right Column: Luxury Dark Glass Info Cards */}
            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              
              {/* Luxury Info Card 1 */}
              <div className="p-6 rounded-2xl bg-white/[0.03] text-white shadow-xl border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col justify-between space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-3xl sm:text-4xl font-bold text-white font-mono">
                    98%
                  </span>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/15 text-zinc-300 text-[10px] font-mono uppercase tracking-wider">
                    Top Match
                  </span>
                </div>
                <p className="text-xs font-medium text-zinc-300">
                  Improving the efficiency &amp; safety of teamwork
                </p>
                <div className="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
                  <div className="h-full bg-white rounded-full w-[98%]" />
                </div>
              </div>

              {/* Luxury Info Card 2 */}
              <div className="p-6 rounded-2xl bg-white/[0.03] text-white shadow-xl border border-white/10 hover:border-white/25 transition-all duration-300 flex items-center justify-between">
                <div>
                  <div className="text-3xl font-bold text-white font-mono">
                    500+
                  </div>
                  <div className="text-xs font-medium text-zinc-300 mt-1">
                    Vetted Healthcare &amp; Trades Pros
                  </div>
                </div>
                <div className="flex -space-x-2">
                  <img src="/team/Brand Identity/Team Headshots/3 (2).PNG" alt="Team" className="w-9 h-9 rounded-full border-2 border-black object-cover shadow-sm" />
                  <img src="/team/Brand Identity/Team Headshots/5 (1).PNG" alt="Team" className="w-9 h-9 rounded-full border-2 border-black object-cover shadow-sm" />
                  <div className="w-9 h-9 rounded-full bg-white text-black text-[11px] font-bold flex items-center justify-center border-2 border-black shadow-sm">
                    10+
                  </div>
                </div>
              </div>

              {/* Luxury Info Card 3 */}
              <div className="p-5 rounded-2xl bg-white/[0.03] text-white shadow-xl border border-white/10 hover:border-white/25 transition-all duration-300 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/15 text-zinc-300 flex items-center justify-center font-bold shrink-0">
                  <ShieldCheck className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="font-mono text-xs font-semibold text-white uppercase tracking-wider">
                    Cancel Anytime Guarantee
                  </div>
                  <div className="text-[11px] font-normal text-zinc-400 mt-0.5">
                    Zero overhead or long-term lock-in
                  </div>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
