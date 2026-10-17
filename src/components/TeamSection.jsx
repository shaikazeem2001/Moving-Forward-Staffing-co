import React from 'react';
import { motion } from 'framer-motion';
import { Users, ShieldCheck } from 'lucide-react';
import SkiperCapsuleTeam from './skiper/SkiperCapsuleTeam';

export default function TeamSection({ openConsultationModal }) {
  return (
    <section className="relative py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 select-none overflow-hidden">

      {/* Header with Title */}
      <div className="text-center space-y-4 max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-white/15 text-xs font-mono font-semibold text-zinc-300 shadow-sm uppercase tracking-widest"
        >
          <Users className="w-3.5 h-3.5 text-zinc-300" />
          <span>Executive Leadership &amp; Board</span>
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-3xl sm:text-5xl font-bold text-white tracking-tight font-sans"
        >
          Meet the Innovators Who <br className="hidden sm:inline" />
          <span className="text-zinc-400">Drive Operational Excellence</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-zinc-400 text-sm sm:text-base font-normal leading-relaxed max-w-2xl mx-auto"
        >
          A dedicated leadership group of industry veterans, clinical directors, and workforce strategists deploying dependable talent solutions across the Gulf Coast.
        </motion.p>
      </div>

      {/* High-Impact Executive Gallery */}
      <SkiperCapsuleTeam openConsultationModal={openConsultationModal} />

    </section>
  );
}
