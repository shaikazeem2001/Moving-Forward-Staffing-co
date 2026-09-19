import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TEAM_MEMBERS } from '../data/companyData';
import { Sparkles, Star, Users, ArrowRight, ShieldCheck, HeartPulse, HardHat, Award, ChevronRight } from 'lucide-react';
import Skiper6HoverMembers from './skiper/Skiper6HoverMembers';

export default function TeamSection({ openConsultationModal }) {
  const [activeTab, setActiveTab] = useState('skiper6'); // 'skiper6', 'bento', or 'orbit'
  const [selectedMember, setSelectedMember] = useState(TEAM_MEMBERS[0]);

  return (
    <section className="relative py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12 select-none overflow-hidden">
      
      {/* Decorative Rotating Seal Badge */}
      <div className="absolute top-4 right-8 hidden lg:block pointer-events-none">
        <motion.div 
          animate={{ rotate: 360 }}
          transition={{ duration: 25, repeat: Infinity, ease: 'linear' }}
          className="relative w-28 h-28 rounded-full border-2 border-dashed border-emerald-500/40 flex items-center justify-center text-[9px] font-black text-emerald-800 uppercase tracking-widest text-center"
        >
          <div className="absolute inset-0 flex items-center justify-center font-black">
            <span className="p-2">MEET OUR TEAM • MFSC SOLUTIONS •</span>
          </div>
          <div className="w-10 h-10 rounded-full bg-emerald-700 text-white flex items-center justify-center font-black shadow-md z-10">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
        </motion.div>
      </div>

      {/* Header with Title & View Toggle */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 text-xs font-black text-emerald-900 dark:text-emerald-200 shadow-sm"
        >
          <Users className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
          <span>Executive Leadership & Team</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight"
        >
          Meet the Innovators Who <br className="hidden sm:inline" />
          <span className="text-gradient-green">Make It All Happen</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-slate-700 dark:text-slate-300 text-sm sm:text-base font-semibold leading-relaxed"
        >
          A dynamic team of innovators, strategists, and healthcare & construction placement experts working together to shape the future of Alabama's workforce.
        </motion.p>

        {/* View Switcher Pills */}
        <div className="pt-2 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => setActiveTab('skiper6')}
            className={`px-4.5 py-2 rounded-full text-xs font-black transition-all ${
              activeTab === 'skiper6'
                ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/30 scale-105'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50'
            }`}
          >
            🚀 Skiper6 Hover Members
          </button>
          <button
            onClick={() => setActiveTab('bento')}
            className={`px-4.5 py-2 rounded-full text-xs font-black transition-all ${
              activeTab === 'bento'
                ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/30 scale-105'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50'
            }`}
          >
            🎨 Creative Bento Grid
          </button>
          <button
            onClick={() => setActiveTab('orbit')}
            className={`px-4.5 py-2 rounded-full text-xs font-black transition-all ${
              activeTab === 'orbit'
                ? 'bg-emerald-700 text-white shadow-lg shadow-emerald-700/30 scale-105'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-emerald-50'
            }`}
          >
            🪐 Floating Team Orbit
          </button>
        </div>
      </div>

      {/* VIEW 0: SKIPER UI SKIPER6 HOVER MEMBERS */}
      {activeTab === 'skiper6' && (
        <Skiper6HoverMembers openConsultationModal={openConsultationModal} />
      )}

      {/* VIEW 1: CREATIVE BENTO GRID (Screenshot 3 Design) */}
      {activeTab === 'bento' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4"
        >
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className={`p-6 rounded-[32px] ${member.bgColor || 'bg-slate-100'} border border-slate-200/80 shadow-xl flex flex-col justify-between relative overflow-hidden group`}
            >
              {/* Decorative Sticker Icons */}
              <div className="absolute top-4 right-4 text-emerald-700/40 group-hover:scale-125 transition-transform duration-300">
                <Star className="w-6 h-6 fill-emerald-600/30 text-emerald-700" />
              </div>

              <div className="space-y-4 relative z-10">
                
                {/* Team Headshot Frame */}
                <div className="relative w-full h-72 sm:h-80 rounded-[24px] overflow-hidden bg-white shadow-md border-2 border-white/80">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent opacity-90"></div>
                  
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-700/90 text-[10px] font-black uppercase tracking-wider text-white inline-block mb-1">
                      {member.role.split(' ')[0]}
                    </span>
                    <h3 className="text-xl font-black text-white">{member.name}</h3>
                    <p className="text-xs font-extrabold text-emerald-300">{member.role}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-800 font-bold leading-relaxed pt-1">
                  {member.bio}
                </p>

              </div>

              <div className="pt-4 mt-4 border-t border-slate-900/10 flex items-center justify-between text-xs font-black text-slate-900">
                <span className="flex items-center gap-1 text-emerald-800">
                  <ShieldCheck className="w-4 h-4 text-emerald-700" />
                  <span>Verified Executive</span>
                </span>
                <span className="text-[11px] text-slate-600">Mobile, AL</span>
              </div>
            </motion.div>
          ))}
        </motion.div>
      )}

      {/* VIEW 2: FLOATING TEAM ORBIT (Screenshot 2 Design) */}
      {activeTab === 'orbit' && (
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="p-8 sm:p-12 rounded-[36px] bg-slate-950 text-white border border-slate-800 shadow-2xl relative overflow-hidden min-h-[480px] flex flex-col justify-center"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Orbit Callout Copy */}
            <div className="lg:col-span-6 space-y-5">
              <span className="px-3.5 py-1 rounded-full bg-emerald-900/80 text-emerald-300 border border-emerald-500/40 text-[11px] font-black inline-block">
                Interactive Team Network
              </span>

              <h3 className="text-3xl sm:text-4xl font-black text-white leading-tight">
                Meet the Experts Behind Our Success!
              </h3>

              <p className="text-slate-300 text-sm font-semibold leading-relaxed">
                Click any team member circle to view their leadership role, bio, and operational focus across healthcare and construction staffing.
              </p>

              {/* Selected Member Detail Box */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMember.name}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-5 rounded-2xl bg-slate-900 border border-emerald-500/40 space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <img
                      src={selectedMember.image}
                      alt={selectedMember.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-emerald-400"
                    />
                    <div>
                      <h4 className="text-base font-black text-white">{selectedMember.name}</h4>
                      <p className="text-xs font-bold text-emerald-400">{selectedMember.role}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 font-medium leading-relaxed pt-1">
                    "{selectedMember.bio}"
                  </p>
                </motion.div>
              </AnimatePresence>

              <div>
                <button
                  onClick={openConsultationModal}
                  className="px-6 py-3 rounded-full bg-emerald-700 hover:bg-emerald-800 text-white font-extrabold text-xs shadow-lg transition-all flex items-center gap-2"
                >
                  <span>Connect With Our Leadership</span>
                  <ArrowRight className="w-4 h-4 text-white" />
                </button>
              </div>
            </div>

            {/* Orbit Floating Avatar Nodes */}
            <div className="lg:col-span-6 relative h-[360px] flex items-center justify-center">
              
              {/* Outer Orbit Line */}
              <div className="absolute w-72 h-72 rounded-full border border-emerald-500/20 animate-spin-slow pointer-events-none"></div>

              {/* Central Core */}
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-emerald-600 to-teal-800 text-white flex items-center justify-center font-black text-center shadow-xl shadow-emerald-900/50">
                <div className="text-[10px]">
                  MFSC<br />LEADERS
                </div>
              </div>

              {/* Orbiting Member Avatars */}
              {TEAM_MEMBERS.map((member, mIdx) => {
                const angle = (mIdx / TEAM_MEMBERS.length) * 2 * Math.PI;
                const radius = 130;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;
                const isSelected = selectedMember.name === member.name;

                return (
                  <motion.button
                    key={mIdx}
                    type="button"
                    onClick={() => setSelectedMember(member)}
                    whileHover={{ scale: 1.2 }}
                    animate={{
                      scale: isSelected ? 1.25 : 1,
                      x,
                      y
                    }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className={`absolute w-14 h-14 rounded-full overflow-hidden border-2 cursor-pointer shadow-lg ${
                      isSelected
                        ? 'border-emerald-400 ring-4 ring-emerald-500/50 z-30'
                        : 'border-white/80 hover:border-emerald-300 z-10'
                    }`}
                    title={member.name}
                  >
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover"
                    />
                  </motion.button>
                );
              })}

            </div>

          </div>
        </motion.div>
      )}

    </section>
  );
}
