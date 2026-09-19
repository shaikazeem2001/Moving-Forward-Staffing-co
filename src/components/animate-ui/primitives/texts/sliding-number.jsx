import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function SlidingNumber({ value = 0, className = "" }) {
  const strValue = String(value);
  const digits = strValue.split('');

  return (
    <span className={`inline-flex items-center overflow-hidden font-bold ${className}`}>
      {digits.map((digit, idx) => {
        if (isNaN(parseInt(digit, 10))) {
          return <span key={idx}>{digit}</span>;
        }
        return (
          <div key={idx} className="relative inline-block overflow-hidden h-[1.2em] leading-[1.2em]">
            <AnimatePresence mode="popLayout">
              <motion.span
                key={digit + '-' + idx}
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                exit={{ y: '-100%', opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1], delay: idx * 0.05 }}
                className="inline-block"
              >
                {digit}
              </motion.span>
            </AnimatePresence>
          </div>
        );
      })}
    </span>
  );
}

export default SlidingNumber;
