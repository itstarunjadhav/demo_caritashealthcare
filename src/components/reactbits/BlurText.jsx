import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { cn } from '@/lib/utils';

/**
 * React Bits–inspired BlurText (JS + Tailwind adaptation, MIT + Commons Clause principles).
 * Used sparingly on display headings/showcase labels; never traps copy at opacity: 0.
 */
export function BlurText({ text, className, delay = 0 }) {
  const prefersReduced = useReducedMotion();
  const words = String(text).split(' ');

  if (prefersReduced) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={cn('inline', className)}>
      {words.map((word, index) => (
        <motion.span
          key={`${word}-${index}`}
          initial={{ opacity: 0.85, y: 8, filter: 'blur(4px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{
            duration: 0.36,
            delay: delay + index * 0.045,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block"
        >
          {word}
          {index < words.length - 1 ? '\u00A0' : ''}
        </motion.span>
      ))}
    </span>
  );
}
