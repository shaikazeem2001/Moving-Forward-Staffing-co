import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEAM_MEMBERS } from '../../data/companyData';
import { ShieldCheck, Calendar, ArrowUpRight, X } from 'lucide-react';

export default function SkiperCapsuleTeam({ openConsultationModal }) {
  const [selectedMember, setSelectedMember] = useState(null);

  // Exact 4 curated capsule colors from user reference image
  const capsuleColors = [
    { bg: 'bg-[#f4a2b3]', text: 'text-slate-950', roleColor: 'text-slate-800', border: 'border-pink-300' },
    { bg: 'bg-[#bde0fe]', text: 'text-slate-950', roleColor: 'text-slate-800', border: 'border-sky-300' },
    { bg: 'bg-[#ede0d4]', text: 'text-slate-950', roleColor: 'text-slate-800', border: 'border-amber-200' },
    { bg: 'bg-[#fde047]', text: 'text-slate-950', roleColor: 'text-slate-800', border: 'border-yellow-400' }
  ];

  return (
    <div className="w-full space-y-10 select-none bg-transparent">
      
      {/* 4 Staggered Capsules Container - Integrated directly into page background */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 lg:gap-8 items-start justify-items-center py-6 px-2 sm:px-4">
        {TEAM_MEMBERS.slice(0, 4).map((member, idx) => {
          const colorTheme = capsuleColors[idx % capsuleColors.length];
          // Staggered vertical height offset matching user reference design
          const isStaggered = idx % 2 !== 0;

          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              whileHover={{ y: -14, scale: 1.03 }}
              onClick={() => setSelectedMember(member)}
              className={`group cursor-pointer w-full max-w-[285px] h-[580px] sm:h-[640px] lg:h-[670px] rounded-[160px] sm:rounded-[180px] ${colorTheme.bg} ${colorTheme.border} border-2 shadow-xl hover:shadow-2xl flex flex-col justify-between items-center relative overflow-hidden transition-all duration-300 ${
                isStaggered ? 'lg:translate-y-10' : 'lg:translate-y-0'
              }`}
            >
              {/* Top Text Area */}
              <div className="pt-10 sm:pt-14 px-6 text-center space-y-1 z-10 w-full flex flex-col items-center">
                <h3 className={`text-xl sm:text-2xl font-black uppercase tracking-tight ${colorTheme.text} leading-tight`}>
                  {member.name}
                </h3>
                <p className={`text-xs sm:text-sm font-extrabold ${colorTheme.roleColor} leading-snug max-w-[210px]`}>
                  {member.role}
                </p>
              </div>

              {/* Bottom Headshot Photo (Fills lower capsule curve) */}
              <div className="relative w-full h-[400px] sm:h-[450px] lg:h-[490px] mt-auto overflow-hidden rounded-b-[150px] sm:rounded-b-[170px]">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover object-top group-hover:scale-108 transition-transform duration-700 ease-out"
                  onError={(e) => {
                    // Fallback to initial avatar if image path fails
                    e.target.style.display = 'none';
                  }}
                />

                {/* Subtle Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-80 group-hover:opacity-30 transition-opacity duration-300"></div>

                {/* Hover Action Badge */}
                <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-3 group-hover:translate-y-0 z-20">
                  <span className="px-4 py-2 rounded-full bg-slate-950/90 text-emerald-300 border border-emerald-500/50 text-[11px] font-black uppercase tracking-wider flex items-center gap-1.5 shadow-2xl backdrop-blur-md whitespace-nowrap">
                    <span>BIO & PROFILE</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-emerald-400" />
                  </span>
                </div>
              </div>

            </motion.div>
          );
        })}
      </div>

      {/* Team Biography Modal */}
      <AnimatePresence>
        {selectedMember && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="w-full max-w-xl bg-white dark:bg-slate-950 border-2 border-emerald-500/40 rounded-[32px] p-6 sm:p-8 text-slate-900 dark:text-white space-y-6 shadow-2xl relative overflow-hidden"
            >
              {/* Modal Top Header */}
              <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-5">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-emerald-500 shadow-md shrink-0">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white leading-tight">
                      {selectedMember.name}
                    </h3>
                    <p className="text-xs font-black text-emerald-700 dark:text-emerald-400 uppercase tracking-wider mt-0.5">
                      {selectedMember.role}
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setSelectedMember(null)}
                  className="p-2 rounded-full bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors cursor-pointer border border-slate-200 dark:border-slate-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Bio & Details */}
              <div className="space-y-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300 font-semibold">
                <p className="text-base font-bold italic text-slate-900 dark:text-slate-100 bg-emerald-50 dark:bg-slate-900 p-4 rounded-2xl border border-emerald-200 dark:border-slate-800">
                  "{selectedMember.bio}"
                </p>

                <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2 text-xs">
                  <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                    <span>Executive Leadership Focus</span>
                  </div>
                  <ul className="space-y-1.5 text-slate-800 dark:text-slate-200 font-bold pt-1">
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>Workforce Operational Quality & Vetting</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>Healthcare & Skilled Construction Staffing Alignment</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                      <span>Gulf Coast Regional Business Placement Partnership</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* Modal Actions */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-end gap-3">
                <button
                  onClick={() => setSelectedMember(null)}
                  className="w-full sm:w-auto px-6 py-3 rounded-full bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300 text-xs font-bold transition-all border border-slate-200 dark:border-slate-800"
                >
                  Close Window
                </button>

                <button
                  onClick={() => {
                    setSelectedMember(null);
                    openConsultationModal();
                  }}
                  className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-black shadow-xl uppercase tracking-wider flex items-center justify-center gap-2"
                >
                  <Calendar className="w-4 h-4 text-white" />
                  <span>Book Consultation With {selectedMember.name.split(' ')[0]}</span>
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
