import React from 'react';
import { motion } from 'framer-motion';
import { Users } from 'lucide-react';
import SkiperCapsuleTeam from './skiper/SkiperCapsuleTeam';

export default function TeamSection({ openConsultationModal }) {
  return (
    <section className="relative py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10 select-none overflow-hidden">

      {/* Header with Title */}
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
      </div>

      {/* SKIPER UI BIGGER CAPSULE TEAM DESIGN */}
      <SkiperCapsuleTeam openConsultationModal={openConsultationModal} />

    </section>
  );
}
