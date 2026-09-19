import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { TEAM_MEMBERS } from '../../data/companyData';
import { ArrowUpRight, Sparkles, ShieldCheck, HeartPulse, HardHat, Award } from 'lucide-react';

export default function Skiper6HoverMembers({ openConsultationModal }) {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [selectedMemberModal, setSelectedMemberModal] = useState(null);

  // Mouse position tracking for magnetic image preview follow effect
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 20, stiffness: 150 };
  const imageX = useSpring(mouseX, springConfig);
  const imageY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 120;
    const y = e.clientY - rect.top - 140;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <div className="w-full space-y-8">
      {/* Interactive Skiper6 Hover Showcase Container */}
      <div 
        onMouseMove={handleMouseMove}
        className="relative rounded-[32px] bg-slate-950 text-white p-6 sm:p-10 border border-slate-800 shadow-2xl overflow-hidden select-none"
      >
        {/* Subtle Ambient Background Gradient */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-600/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-600/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Skiper UI Header Badge */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-6 mb-8">
          <div className="flex items-center gap-3">
            <span className="w-3 h-3 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
              Skiper UI • Hover Member Reveal (skiper6)
            </span>
          </div>
          <span className="text-xs font-bold text-slate-400 hidden sm:inline">
            Hover name to reveal headshot & details
          </span>
        </div>

        {/* Floating Magnetic Image Preview (Skiper6 Signature Feature) */}
        <motion.div
          style={{ x: imageX, y: imageY }}
          className="absolute z-30 pointer-events-none hidden lg:block"
        >
          <AnimatePresence mode="wait">
            {hoveredIdx !== null && (
              <motion.div
                key={hoveredIdx}
                initial={{ opacity: 0, scale: 0.8, rotate: -4 }}
                animate={{ opacity: 1, scale: 1, rotate: 2 }}
                exit={{ opacity: 0, scale: 0.8, rotate: 4 }}
                transition={{ duration: 0.25 }}
                className="w-56 h-72 rounded-2xl overflow-hidden shadow-2xl border-2 border-emerald-400/60 bg-slate-900"
              >
                <img
                  src={TEAM_MEMBERS[hoveredIdx].image}
                  alt={TEAM_MEMBERS[hoveredIdx].name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="px-2 py-0.5 rounded-full bg-emerald-600/90 text-[10px] font-black uppercase text-white inline-block">
                    {TEAM_MEMBERS[hoveredIdx].role.split(' ')[0]}
                  </span>
                  <div className="text-sm font-black text-white">{TEAM_MEMBERS[hoveredIdx].name}</div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Hover Member List Rows */}
        <div className="space-y-3 relative z-10">
          {TEAM_MEMBERS.map((member, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setSelectedMemberModal(member)}
                className={`group cursor-pointer rounded-2xl p-5 transition-all duration-300 border flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isHovered
                    ? 'bg-slate-900/90 border-emerald-500/60 shadow-xl translate-x-2'
                    : 'bg-slate-900/30 border-slate-800/60 hover:bg-slate-900/60'
                }`}
              >
                {/* Left Side: Mobile Avatar & Name */}
                <div className="flex items-center gap-4">
                  {/* Avatar visible on mobile/tablet */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500/40 shrink-0 lg:hidden"
                  />
                  <div>
                    <span className="text-[11px] font-black uppercase tracking-wider text-emerald-400 block mb-0.5">
                      0{idx + 1} • {member.role}
                    </span>
                    <h3 className={`text-2xl sm:text-4xl font-black tracking-tight transition-colors duration-200 ${
                      isHovered ? 'text-emerald-400' : 'text-white'
                    }`}>
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Right Side: Bio snippet & Arrow */}
                <div className="flex items-center justify-between md:justify-end gap-6 text-slate-300">
                  <p className="text-xs font-semibold max-w-xs text-slate-300 hidden sm:line-clamp-2">
                    {member.bio}
                  </p>

                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    isHovered
                      ? 'bg-emerald-600 text-white scale-110 rotate-45'
                      : 'bg-slate-800 text-slate-400 group-hover:text-white'
                  }`}>
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Footer Callout */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Mobile, AL • Healthcare & Construction Executive Leadership</span>
          </div>

          <button
            onClick={openConsultationModal}
            className="px-6 py-2.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-black text-xs transition-all hover:scale-105 shadow-md"
          >
            Schedule Leadership Call
          </button>
        </div>
      </div>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedMemberModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="w-full max-w-lg bg-slate-900 border border-emerald-500/50 rounded-3xl p-6 text-white space-y-5 shadow-2xl relative"
            >
              <div className="flex items-start justify-between border-b border-slate-800 pb-4">
                <div className="flex items-center gap-4">
                  <img
                    src={selectedMemberModal.image}
                    alt={selectedMemberModal.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-emerald-400"
                  />
                  <div>
                    <h3 className="text-xl font-black text-white">{selectedMemberModal.name}</h3>
                    <p className="text-xs font-bold text-emerald-400">{selectedMemberModal.role}</p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedMemberModal(null)}
                  className="px-3 py-1 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
                >
                  ✕ Close
                </button>
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-slate-200 font-semibold">
                <p>"{selectedMemberModal.bio}"</p>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-bold space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Executive Focus:</div>
                  <div>• Operational Oversight & Workforce Quality</div>
                  <div>• Regional Healthcare & Construction Placement</div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedMemberModal(null);
                    openConsultationModal();
                  }}
                  className="px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-lg"
                >
                  Book Strategy Call With {selectedMemberModal.name.split(' ')[0]}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
