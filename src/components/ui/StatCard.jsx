import React from 'react';
import { cn } from '@/lib/utils';
import { CountUp } from '@/components/reactbits/CountUp';

export function StatCard({
  value,
  suffix = '',
  label,
  detail,
  variant = 'surface',
  noAnimate = false,
  className,
}) {
  const styles = {
    navy: 'bg-[var(--color-primary)] text-white border-[var(--color-primary)]',
    gold: 'bg-[var(--color-secondary)] text-[var(--color-primary)] border-[var(--color-secondary)]',
    surface: 'bg-white text-[var(--color-primary)] border-[var(--color-border)]',
    slate: 'bg-[var(--color-surface)] text-[var(--color-primary)] border-[var(--color-border)]',
  };

  const detailStyles = {
    navy: 'text-white/75',
    gold: 'text-[var(--color-primary)]/80',
    surface: 'text-[var(--color-text-secondary)]',
    slate: 'text-[var(--color-text-secondary)]',
  };

  return (
    <div
      className={cn(
        'flex flex-col justify-between rounded-lg border p-6 sm:p-7 transition-colors duration-200',
        styles[variant],
        className
      )}
    >
      <div>
        <div className="font-display tabular-nums text-[clamp(2.15rem,4vw,3.1rem)] font-bold leading-none tracking-[-0.03em]">
          {noAnimate ? (
            <>
              {value}
              {suffix}
            </>
          ) : (
            <CountUp to={value} suffix={suffix} />
          )}
        </div>
        <div className="mt-3 text-xs font-bold uppercase tracking-[0.12em] opacity-90">
          {label}
        </div>
      </div>
      {detail && (
        <p className={cn('mt-4 text-sm leading-relaxed', detailStyles[variant])}>
          {detail}
        </p>
      )}
    </div>
  );
}
