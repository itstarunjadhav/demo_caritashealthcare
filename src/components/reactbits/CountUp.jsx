import React, { useEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';

/**
 * React Bits–inspired CountUp component:
 * Always renders the true target value cleanly on first paint / reduced motion,
 * and subtly animates on desktop viewports when scrolling into view.
 */
export function CountUp({ to, suffix = '', prefix = '', duration = 1100 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();
  const [display, setDisplay] = useState(to);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || prefersReduced || hasAnimated.current || typeof to !== 'number') {
      setDisplay(to);
      return;
    }

    hasAnimated.current = true;
    const startVal = Math.round(to * 0.45);
    let startTime = null;
    let rafId;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(startVal + (to - startVal) * eased);
      setDisplay(current);
      if (progress < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        setDisplay(to);
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReduced, to, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {typeof display === 'number' ? display.toLocaleString('en-US') : display}
      {suffix}
    </span>
  );
}
