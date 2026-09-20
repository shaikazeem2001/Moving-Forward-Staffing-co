import React from "react";
import { motion, AnimatePresence } from "framer-motion";

export function BlurFade({
  children,
  className = "",
  variant,
  duration = 0.4,
  delay = 0,
  yOffset = 10,
  inView = true,
  blur = "6px",
}) {
  const defaultVariants = {
    hidden: { y: yOffset, opacity: 0, filter: `blur(${blur})` },
    visible: { y: 0, opacity: 1, filter: "blur(0px)" },
  };
  const combinedVariants = variant || defaultVariants;

  return (
    <AnimatePresence>
      <motion.div
        initial="hidden"
        whileInView={inView ? "visible" : undefined}
        animate={!inView ? "visible" : undefined}
        viewport={{ once: true, margin: "-50px" }}
        variants={combinedVariants}
        transition={{
          delay: 0.04 + delay,
          duration,
          ease: "easeOut",
        }}
        className={className}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

export default BlurFade;
