import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

const badgeVariants = cva(
  'inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.08em] leading-none transition-colors',
  {
    variants: {
      variant: {
        navy: 'bg-[var(--color-primary)] text-white',
        navySoft: 'bg-[var(--color-primary-soft)] text-[var(--color-primary)]',
        gold: 'bg-[var(--color-secondary)] text-[var(--color-primary)]',
        goldSoft:
          'bg-[var(--color-secondary-soft)] text-[var(--color-warning)] border border-[var(--color-secondary-border)]',
        neutral:
          'bg-[var(--color-surface)] text-[var(--color-text-secondary)] border border-[var(--color-border)]',
        success:
          'bg-[var(--color-success-soft)] text-[var(--color-success)] border border-[var(--color-success-border)]',
        error:
          'bg-[var(--color-error-soft)] text-[var(--color-error)] border border-[var(--color-error-border)]',
        outlineLight: 'border border-white/30 bg-white/10 text-white',
      },
      shape: {
        default: 'rounded-[var(--radius-sm)] px-2.5 py-1.5',
        pill: 'rounded-[var(--radius-pill)] px-3 py-1.5',
      },
    },
    defaultVariants: {
      variant: 'navySoft',
      shape: 'default',
    },
  }
);

export function Badge({ className, variant, shape, children, ...props }) {
  return (
    <span className={cn(badgeVariants({ variant, shape }), className)} {...props}>
      {children}
    </span>
  );
}

export { badgeVariants };
