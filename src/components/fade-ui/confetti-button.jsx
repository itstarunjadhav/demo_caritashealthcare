import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const DEFAULT_STEPS = ['Validating…', 'Routing Request…', 'Confirmed'];
const CONFETTI_COLORS = ['#FFC72C', '#1968AD', '#00386D', '#146C43', '#FFFFFF', '#EAB31E'];

function buildBurstParticles(count, spreadDeg, velocity, waveId) {
  return Array.from({ length: count }, (_, idx) => {
    const angle = (-90 + (Math.random() - 0.5) * spreadDeg) * (Math.PI / 180);
    const dist = velocity * (0.55 + Math.random() * 0.75);
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist + 14;
    const rot = (Math.random() > 0.5 ? 1 : -1) * (160 + Math.round(Math.random() * 260));
    const size = 5 + Math.round(Math.random() * 4);
    const isCircle = idx % 3 === 0;
    const dur = 680 + Math.round(Math.random() * 300);

    return {
      id: `${waveId}-${idx}`,
      color: CONFETTI_COLORS[idx % CONFETTI_COLORS.length],
      tx: `${tx.toFixed(1)}px`,
      ty: `${ty.toFixed(1)}px`,
      rot: `${rot}deg`,
      size,
      isCircle,
      dur: `${dur}ms`,
    };
  });
}

/**
 * Fade UI Confetti Button — Caritas Healthcare JSX/Vite adaptation
 * Reference: https://fadeui.com/components/confetti-button (Free tier craftsmanship study)
 *
 * Preserves: cursor-tracking radial sheen, layered brand gradient, specular inset & outer
 * shadows, tactile active detent, dual sliding ArrowRight icons, rolling AnimatePresence
 * loading steps with shimmer + skewed sweep, spring Check icon, radial surge ring,
 * dual-wave compositor confetti burst (zero extra dependencies), reduced-motion fallback,
 * timer cleanup, and accessible aria-live status announcements.
 */
export function ConfettiButton({
  label = 'Confirm Submission',
  successLabel = 'Request Confirmed',
  loadingSteps = DEFAULT_STEPS,
  stepDuration = 680,
  resetDelay = 2400,
  onTrigger,
  accent,
  disabled = false,
  className,
  ...props
}) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState('idle'); // 'idle' | 'loading' | 'done'
  const [stepIndex, setStepIndex] = useState(0);
  const [particles, setParticles] = useState([]);
  const [isPressed, setIsPressed] = useState(false);

  const btnRef = useRef(null);
  const timersRef = useRef([]);

  const clearTimers = useCallback(() => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  }, []);

  useEffect(() => {
    return () => clearTimers();
  }, [clearTimers]);

  const schedule = (fn, delay) => {
    const id = setTimeout(fn, delay);
    timersRef.current.push(id);
    return id;
  };

  const fireConfetti = () => {
    if (prefersReduced) return;
    const wave1 = buildBurstParticles(22, 105, 118, `w1-${Date.now()}`);
    setParticles(wave1);

    schedule(() => {
      const wave2 = buildBurstParticles(14, 130, 88, `w2-${Date.now()}`);
      setParticles((prev) => [...prev, ...wave2]);
    }, 120);

    schedule(() => setParticles([]), 1250);
  };

  const handleClick = async (e) => {
    if (disabled || phase !== 'idle') return;
    clearTimers();
    setPhase('loading');
    setStepIndex(0);

    if (onTrigger) {
      try {
        await onTrigger(e);
      } catch {
        setPhase('idle');
        return;
      }
    }

    const totalSteps = Math.max(1, loadingSteps.length);
    for (let i = 1; i < totalSteps; i += 1) {
      schedule(() => setStepIndex(i), i * stepDuration);
    }

    schedule(() => {
      setPhase('done');
      fireConfetti();
      schedule(() => {
        setPhase('idle');
        setStepIndex(0);
      }, resetDelay);
    }, totalSteps * stepDuration);
  };

  const handlePointerMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    btnRef.current.style.setProperty('--btn-x', `${e.clientX - rect.left}px`);
    btnRef.current.style.setProperty('--btn-y', `${e.clientY - rect.top}px`);
  };

  const statusText =
    phase === 'idle'
      ? label
      : phase === 'done'
        ? successLabel
        : loadingSteps[stepIndex] || loadingSteps[0];

  const surfaceStyle = accent
    ? {
        backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${accent} 86%, white) 0%, ${accent} 52%, color-mix(in srgb, ${accent} 82%, black) 100%)`,
      }
    : {
        backgroundImage: 'linear-gradient(180deg, #14538B 0%, #00386D 52%, #002242 100%)',
      };

  const shadowStyle = isPressed
    ? 'inset 0 2px 4px rgba(0,0,0,0.32), inset 0 0 0 1px rgba(0,0,0,0.12), 0 0 0 1px rgba(0,34,66,0.95)'
    : phase === 'done'
      ? 'inset 0 1px 0 rgba(255,255,255,0.3), inset 0 -1.5px 0 rgba(0,0,0,0.22), 0 0 0 1px rgba(20,108,67,0.85), 0 8px 20px -6px rgba(20,108,67,0.48)'
      : 'inset 0 1px 0 rgba(255,255,255,0.28), inset 0 -1.5px 0 rgba(0,0,0,0.26), 0 0 0 1px rgba(0,34,66,0.88), 0 1px 2px rgba(0,26,51,0.22), 0 6px 16px -6px rgba(0,56,109,0.52)';

  const doneBackground =
    phase === 'done'
      ? { backgroundImage: 'linear-gradient(180deg, #1A8452 0%, #146C43 56%, #0E4D2F 100%)' }
      : surfaceStyle;

  return (
    <div className="relative inline-flex items-center justify-center">
      {/* Zero-dependency compositor confetti particles */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 z-30 h-0 w-0"
      >
        {particles.map((p) => (
          <span
            key={p.id}
            className="confetti-piece"
            style={{
              width: p.size,
              height: p.isCircle ? p.size : p.size * 0.6,
              backgroundColor: p.color,
              borderRadius: p.isCircle ? '9999px' : '1px',
              marginLeft: -p.size / 2,
              marginTop: -p.size / 2,
              '--tx': p.tx,
              '--ty': p.ty,
              '--rot': p.rot,
              '--cdur': p.dur,
            }}
          />
        ))}
      </span>

      <button
        ref={btnRef}
        type="button"
        disabled={disabled || phase === 'loading'}
        aria-busy={phase === 'loading' || undefined}
        onClick={handleClick}
        onPointerMove={handlePointerMove}
        onPointerDown={() => setIsPressed(true)}
        onPointerUp={() => setIsPressed(false)}
        onPointerLeave={() => setIsPressed(false)}
        style={{
          ...doneBackground,
          boxShadow: shadowStyle,
        }}
        className={cn(
          'group relative inline-flex h-[44px] min-w-[196px] items-center justify-center overflow-hidden rounded-[10px] px-4',
          'text-[13px] font-semibold tracking-[-0.015em] text-white whitespace-nowrap select-none',
          'transition-[transform,box-shadow,filter] duration-200 ease-out cursor-pointer',
          'hover:brightness-[1.05] active:translate-y-[1px] active:brightness-[0.98]',
          'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
          'disabled:cursor-not-allowed disabled:opacity-70',
          className
        )}
        {...props}
      >
        {/* Cursor-tracking specular sheen */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 ease-out group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(110px circle at var(--btn-x, 50%) var(--btn-y, 0%), rgba(255,255,255,0.22), transparent 68%)',
          }}
        />

        {/* Skewed loading shimmer sweep */}
        {phase === 'loading' && !prefersReduced && (
          <motion.span
            aria-hidden="true"
            initial={{ x: '-130%' }}
            animate={{ x: '230%' }}
            transition={{ duration: 1.85, ease: 'linear', repeat: Infinity }}
            className="pointer-events-none absolute inset-y-0 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/16 to-transparent"
          />
        )}

        {/* Radial success surge */}
        {phase === 'done' && !prefersReduced && (
          <motion.span
            aria-hidden="true"
            initial={{ opacity: 0.42, scale: 0.2 }}
            animate={{ opacity: 0, scale: 2.3 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pointer-events-none absolute inset-0 m-auto h-24 w-24 rounded-full bg-white/30"
          />
        )}

        {/* Content slot with vertical AnimatePresence rolling label */}
        <span className="relative z-10 inline-flex h-[26px] items-center justify-center gap-2 overflow-hidden px-0.5">
          {phase === 'loading' && (
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0 animate-spin rounded-full border-[1.75px] border-white/30 border-t-white"
            />
          )}

          {phase === 'done' && (
            <motion.span
              aria-hidden="true"
              initial={prefersReduced ? false : { scale: 0.4, rotate: -25 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 380, damping: 20 }}
              className="inline-flex shrink-0"
            >
              <Check className="h-3.5 w-3.5 stroke-[2.6]" />
            </motion.span>
          )}

          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={`${phase}-${stepIndex}`}
              initial={prefersReduced ? false : { y: 9, opacity: 0, filter: 'blur(2px)' }}
              animate={{ y: 0, opacity: 1, filter: 'blur(0px)' }}
              exit={prefersReduced ? undefined : { y: -9, opacity: 0, filter: 'blur(2px)' }}
              transition={{ duration: phase === 'loading' ? 0.36 : 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={cn(
                'inline-block leading-[1.35]',
                phase === 'loading' && !prefersReduced
                  ? 'bg-clip-text text-transparent'
                  : 'text-white'
              )}
              style={
                phase === 'loading' && !prefersReduced
                  ? {
                      backgroundImage:
                        'linear-gradient(110deg, rgba(255,255,255,0.68) 32%, rgba(255,255,255,1) 50%, rgba(255,255,255,0.68) 68%)',
                      backgroundSize: '240% 100%',
                    }
                  : undefined
              }
            >
              {statusText}
            </motion.span>
          </AnimatePresence>

          {/* Dual overlapping sliding ArrowRight on idle */}
          {phase === 'idle' && (
            <span aria-hidden="true" className="relative inline-flex h-3.5 w-3.5 shrink-0 overflow-hidden">
              <ArrowRight
                strokeWidth={1.9}
                className="h-3.5 w-3.5 transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-3.5 group-hover:opacity-0"
              />
              <ArrowRight
                strokeWidth={1.9}
                className="absolute inset-0 h-3.5 w-3.5 -translate-x-3.5 opacity-0 transition-all duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0 group-hover:opacity-100"
              />
            </span>
          )}
        </span>
      </button>

      {/* Accessible screen-reader status announcement */}
      <span className="visually-hidden" role="status" aria-live="polite">
        {phase === 'loading' ? statusText : phase === 'done' ? successLabel : ''}
      </span>
    </div>
  );
}
