import React, { useState } from 'react';
import { motion, AnimatePresence, useMotionValue, useSpring } from 'framer-motion';
import { TEAM_MEMBERS } from '../../data/companyData';
import { ArrowUpRight, ShieldCheck } from 'lucide-react';

export default function Skiper6HoverMembers({ openConsultationModal }) {
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [selectedMemberModal, setSelectedMemberModal] = useState(null);

  // Smooth mouse tracking for Skiper6 magnetic hover preview card
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 22, stiffness: 160 };
  const imageX = useSpring(mouseX, springConfig);
  const imageY = useSpring(mouseY, springConfig);

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left - 130;
    const y = e.clientY - rect.top - 160;
    mouseX.set(x);
    mouseY.set(y);
  };

  return (
    <div className="w-full space-y-8 select-none">
      
      {/* Skiper6 Outer Dark Container */}
      <div 
        onMouseMove={handleMouseMove}
        className="relative rounded-[36px] bg-[#090d16] text-white p-6 sm:p-12 border border-slate-800 shadow-2xl overflow-hidden"
      >
        {/* Ambient Glows */}
        <div className="absolute top-0 right-1/3 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-teal-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        {/* Skiper UI Top Header */}
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-6 mb-10">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
            <span className="text-xs font-black uppercase tracking-widest text-emerald-400">
              SKIPER UI • HOVER MEMBER REVEAL (SKIPER6)
            </span>
          </div>
          <span className="text-xs font-bold text-slate-400 hidden sm:inline tracking-wide">
            Hover name to reveal headshot & details
          </span>
        </div>

        {/* Floating Magnetic Image Preview Card (Skiper6 Reveal Signature) */}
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
                className="w-60 h-80 rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-400/80 bg-slate-900"
              >
                <img
                  src={TEAM_MEMBERS[hoveredIdx].image}
                  alt={TEAM_MEMBERS[hoveredIdx].name}
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent"></div>
                <div className="absolute bottom-4 left-4 right-4 text-white space-y-1">
                  <span className="px-3 py-1 rounded-full bg-emerald-600 text-[10px] font-black uppercase text-white inline-block shadow-md">
                    {TEAM_MEMBERS[hoveredIdx].role.split(' ')[0]}
                  </span>
                  <div className="text-lg font-black text-white leading-tight">
                    {TEAM_MEMBERS[hoveredIdx].name}
                  </div>
                  <p className="text-[11px] text-slate-300 font-semibold line-clamp-2">
                    {TEAM_MEMBERS[hoveredIdx].bio}
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Skiper6 Large Member Rows */}
        <div className="space-y-4 relative z-10">
          {TEAM_MEMBERS.map((member, idx) => {
            const isHovered = hoveredIdx === idx;
            return (
              <motion.div
                key={idx}
                onMouseEnter={() => setHoveredIdx(idx)}
                onClick={() => setSelectedMemberModal(member)}
                className={`group cursor-pointer rounded-3xl p-6 transition-all duration-300 border flex flex-col lg:flex-row lg:items-center justify-between gap-6 ${
                  isHovered
                    ? 'bg-slate-900/90 border-emerald-500/60 shadow-2xl translate-x-2'
                    : 'bg-slate-900/30 border-slate-800/60 hover:bg-slate-900/60'
                }`}
              >
                {/* Left Side: Role Tag & Very Large Font Name */}
                <div className="flex items-center gap-5">
                  {/* Mobile Headshot Avatar */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-16 h-16 rounded-full object-cover border-2 border-emerald-400 shrink-0 lg:hidden"
                  />

                  <div className="space-y-1">
                    <div className="text-xs font-black uppercase tracking-wider text-emerald-400 flex items-center gap-2">
                      <span>0{idx + 1} • {member.role}</span>
                    </div>

                    <h3 className={`text-3xl sm:text-5xl lg:text-6xl font-black tracking-tight transition-colors duration-200 ${
                      isHovered ? 'text-emerald-400' : 'text-white'
                    }`}>
                      {member.name}
                    </h3>
                  </div>
                </div>

                {/* Right Side: Bio Snippet & Interactive Arrow Button */}
                <div className="flex items-center justify-between lg:justify-end gap-6 text-slate-300">
                  <p className="text-xs font-semibold max-w-sm text-slate-300 hidden xl:line-clamp-2 leading-relaxed">
                    {member.bio}
                  </p>

                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300 shrink-0 ${
                    isHovered
                      ? 'bg-emerald-500 text-slate-950 scale-110 rotate-45 shadow-lg shadow-emerald-500/40'
                      : 'bg-slate-800 text-slate-400 group-hover:text-white'
                  }`}>
                    <ArrowUpRight className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Skiper6 Footer Bar */}
        <div className="mt-10 pt-6 border-t border-slate-800/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-bold text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Mobile, AL • Executive Leadership & Staffing Operations</span>
          </div>

          <button
            onClick={openConsultationModal}
            className="px-7 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs uppercase tracking-wider transition-all hover:scale-105 shadow-xl shadow-emerald-900/40"
          >
            SCHEDULE LEADERSHIP CALL
          </button>
        </div>
      </div>

      {/* Member Detail Modal */}
      <AnimatePresence>
        {selectedMemberModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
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
                  className="px-3.5 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-300"
                >
                  ✕ Close
                </button>
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-slate-200 font-semibold">
                <p>"{selectedMemberModal.bio}"</p>
                <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 text-emerald-300 font-bold space-y-1">
                  <div className="text-[10px] text-slate-400 uppercase tracking-wider">Leadership Focus:</div>
                  <div>• Operational Excellence & Client Alignment</div>
                  <div>• Regional Healthcare & Construction Workforce Deployment</div>
                </div>
              </div>

              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => {
                    setSelectedMemberModal(null);
                    openConsultationModal();
                  }}
                  className="px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-lg uppercase tracking-wider"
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
