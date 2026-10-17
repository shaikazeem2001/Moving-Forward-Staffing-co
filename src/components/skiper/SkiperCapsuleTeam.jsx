import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEAM_MEMBERS } from '../../data/companyData';
import { ShieldCheck, Calendar, ArrowUpRight, ArrowLeft, CheckCircle2, Award, ChevronRight } from 'lucide-react';

export default function SkiperCapsuleTeam({ openConsultationModal }) {
  const [selectedMember, setSelectedMember] = useState(null);
  const containerRef = useRef(null);

  // Close split showcase when clicking outside this component
  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setSelectedMember(null);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  return (
    <div ref={containerRef} className="w-full space-y-8 select-none bg-transparent">
      
      <AnimatePresence mode="wait">
        {!selectedMember ? (
          /* ── 1. ALL TEAM MEMBERS GALLERY GRID ── */
          <motion.div
            key="grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 items-stretch justify-items-center py-4 px-2 sm:px-4"
          >
            {TEAM_MEMBERS.map((member, idx) => {
              return (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  onClick={() => setSelectedMember(member)}
                  className="group cursor-pointer w-full max-w-[280px] rounded-[28px] bg-[#0c0c0c] border border-white/10 hover:border-white/30 shadow-[0_16px_40px_rgba(0,0,0,0.7)] hover:shadow-[0_20px_50px_rgba(255,255,255,0.06)] flex flex-col justify-between relative overflow-hidden transition-all duration-300"
                >
                  {/* Subtle Top Meta Bar */}
                  <div className="p-5 pb-3 z-10 w-full flex flex-col space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">
                        SPEC // {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    </div>
                    <h3 className="font-serif-luxury text-lg sm:text-xl font-bold text-white group-hover:text-zinc-200 transition-colors leading-tight">
                      {member.name}
                    </h3>
                    <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 font-medium line-clamp-1">
                      {member.role}
                    </p>
                  </div>

                  {/* Portrait Container */}
                  <div className="relative w-full h-[300px] sm:h-[330px] mt-auto overflow-hidden bg-black flex items-end justify-center">
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top filter contrast-[105%] group-hover:scale-105 transition-all duration-500 ease-out"
                      onError={(e) => {
                        e.target.style.display = 'none';
                      }}
                    />

                    {/* Clean Gradient Vignette */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent pointer-events-none" />

                    {/* Interactive Hover Pill */}
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0 z-20 whitespace-nowrap">
                      <span className="px-4 py-2 rounded-full bg-white text-black text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-2xl backdrop-blur-md">
                        <span>EXPLORE DOSSIER</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-black" />
                      </span>
                    </div>
                  </div>

                  {/* Hairline Bottom Inset */}
                  <div className="h-0.5 w-full bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </motion.div>
              );
            })}
          </motion.div>
        ) : (
          /* ── 2. IN-SITU SPLIT SHOWCASE VIEW (IMAGE ON LEFT, CONTENT ON RIGHT) ── */
          <motion.div
            key="split-view"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-6xl mx-auto rounded-[32px] sm:rounded-[40px] bg-[#0a0a0a] border border-white/10 p-6 sm:p-10 lg:p-12 shadow-[0_30px_90px_rgba(0,0,0,0.9)] relative overflow-hidden"
          >
            {/* Ambient Lighting */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-white/[0.03] rounded-full blur-[140px] pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center relative z-10">
              
              {/* ── LEFT SIDE: WHOLE IMAGE IN LARGE (MATCHING REQUEST 3) ── */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.1 }}
                className="lg:col-span-5 w-full h-[460px] sm:h-[580px] lg:h-[620px] rounded-[28px] overflow-hidden bg-black border border-white/10 shadow-2xl relative group"
              >
                <img
                  src={selectedMember.image}
                  alt={selectedMember.name}
                  className="w-full h-full object-cover object-top filter contrast-[105%]"
                />
                
                {/* Subtle base vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />

                {/* Bottom spec tag over photo */}
                <div className="absolute bottom-5 left-5 right-5 p-4 rounded-2xl bg-black/80 backdrop-blur-md border border-white/10 flex items-center justify-between">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                      VERIFIED LEADERSHIP
                    </span>
                    <h4 className="font-serif-luxury text-base font-bold text-white">
                      {selectedMember.name}
                    </h4>
                  </div>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                </div>
              </motion.div>

              {/* ── RIGHT SIDE: CONTENT DOSSIER (MATCHING REQUEST 3) ── */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: 0.15 }}
                className="lg:col-span-7 flex flex-col justify-between space-y-6 text-left"
              >
                {/* Top Nav: Back to All Team Members + Profile Tag */}
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <button
                    onClick={() => setSelectedMember(null)}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-zinc-200 hover:text-white transition-all cursor-pointer group"
                  >
                    <ArrowLeft className="w-3.5 h-3.5 text-zinc-400 group-hover:-translate-x-0.5 transition-transform" />
                    <span>View All Team Members</span>
                  </button>

                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-white/10 bg-white/5 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    <span>SPEC // 0{TEAM_MEMBERS.findIndex(m => m.name === selectedMember.name) + 1}</span>
                  </div>
                </div>

                {/* Name & Title */}
                <div className="space-y-1">
                  <h2 className="font-serif-luxury text-3xl sm:text-4xl lg:text-5xl font-light text-white leading-tight">
                    {selectedMember.name}
                  </h2>
                  <p className="font-mono text-xs sm:text-sm uppercase tracking-widest text-zinc-400 font-semibold pt-1">
                    {selectedMember.role}
                  </p>
                </div>

                {/* Bio Quotation */}
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10 text-sm sm:text-base text-zinc-200 leading-relaxed font-normal italic">
                  &ldquo;{selectedMember.bio}&rdquo;
                </div>

                {/* Leadership Focus Highlights */}
                <div className="p-5 sm:p-6 rounded-2xl bg-black/60 border border-white/10 space-y-3">
                  <div className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-bold flex items-center gap-2">
                    <Award className="w-4 h-4 text-white" />
                    <span>Executive Leadership Focus</span>
                  </div>
                  <ul className="space-y-2.5 text-xs sm:text-sm text-zinc-300">
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Workforce Operational Quality &amp; Primary-Source Vetting</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Healthcare &amp; Skilled Construction Staffing Alignment</span>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Gulf Coast Regional Business Placement Partnership</span>
                    </li>
                  </ul>
                </div>

                {/* Quick Switcher: Thumbnail Pills to Jump to Other Team Members In-Place */}
                <div className="space-y-2 pt-1">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400 block">
                    Switch Team Member:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {TEAM_MEMBERS.map((m) => {
                      const isActive = m.name === selectedMember.name;
                      return (
                        <button
                          key={m.name}
                          onClick={() => setSelectedMember(m)}
                          className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer border ${
                            isActive
                              ? 'bg-white text-black font-bold border-white shadow-md'
                              : 'bg-white/5 hover:bg-white/10 text-zinc-300 border-white/10 hover:border-white/25'
                          }`}
                        >
                          <img
                            src={m.image}
                            alt={m.name}
                            className="w-5 h-5 rounded-full object-cover object-top border border-white/20"
                          />
                          <span className="text-[11px]">{m.name.split(' ')[0]}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Action CTA Buttons */}
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => {
                      if (openConsultationModal) openConsultationModal();
                    }}
                    className="px-8 py-3.5 rounded-full bg-white hover:bg-zinc-200 text-black font-semibold text-xs sm:text-sm uppercase tracking-wider transition-all shadow-xl hover:shadow-2xl flex items-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4 text-black" />
                    <span>Book Strategy Consult with {selectedMember.name.split(' ')[0]}</span>
                  </button>

                  <button
                    onClick={() => setSelectedMember(null)}
                    className="px-6 py-3.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/15 text-zinc-300 hover:text-white text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer"
                  >
                    Close Profile
                  </button>
                </div>

              </motion.div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}
