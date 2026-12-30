import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';

/**
 * React Bits–inspired AnimatedContent wrapper (compositor-only, readable fallback).
 */
export function AnimatedContent({ children, className, distance = 14, delay = 0 }) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 1, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.44, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
