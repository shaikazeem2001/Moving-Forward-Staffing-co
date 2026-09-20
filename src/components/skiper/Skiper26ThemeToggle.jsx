import React from 'react';
import { motion } from 'framer-motion';
import { Sun, Moon } from 'lucide-react';

export default function Skiper26ThemeToggle({ isDarkMode, toggleTheme }) {
  return (
    <motion.button
      type="button"
      onClick={toggleTheme}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.92 }}
      className={`relative inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border transition-all duration-300 shadow-sm cursor-pointer select-none ${
        isDarkMode
          ? 'bg-slate-900 border-emerald-500/40 text-amber-300 shadow-emerald-950/30'
          : 'bg-emerald-50/90 border-emerald-200 text-slate-800 shadow-emerald-900/5'
      }`}
      aria-label="Toggle Theme"
      title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
    >
      <div className="relative w-4.5 h-4.5 flex items-center justify-center">
        <motion.div
          initial={false}
          animate={{
            rotate: isDarkMode ? 0 : 180,
            scale: isDarkMode ? 1 : 0,
            opacity: isDarkMode ? 1 : 0
          }}
          transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
          className="absolute"
        >
          <Sun className="w-4 h-4 text-amber-400" />
        </motion.div>

        <motion.div
          initial={false}
          animate={{
            rotate: isDarkMode ? -180 : 0,
            scale: isDarkMode ? 0 : 1,
            opacity: isDarkMode ? 0 : 1
          }}
          transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 20 }}
          className="absolute"
        >
          <Moon className="w-4 h-4 text-emerald-800" />
        </motion.div>
      </div>

      <span className="text-[11px] font-extrabold tracking-wider uppercase text-slate-800 dark:text-slate-200 hidden md:inline">
        {isDarkMode ? 'Dark' : 'Light'}
      </span>
    </motion.button>
  );
}
