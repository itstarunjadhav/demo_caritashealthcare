import React from 'react';
import { cn } from '@/lib/utils';

export function Card({ className, ...props }) {
  return (
    <div
      className={cn(
        'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white text-[var(--color-text-primary)] transition-all duration-[var(--duration-base)] ease-[var(--ease-standard)]',
        className
      )}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('flex flex-col gap-1.5 p-6 pb-3', className)} {...props} />;
}

export function CardTitle({ className, as: Comp = 'h3', ...props }) {
  return (
    <Comp
      className={cn('font-display text-lg font-bold leading-snug text-[var(--color-primary)]', className)}
      {...props}
    />
  );
}

export function CardDescription({ className, ...props }) {
  return (
    <p className={cn('text-sm leading-relaxed text-[var(--color-text-secondary)]', className)} {...props} />
  );
}

export function CardContent({ className, ...props }) {
  return <div className={cn('p-6 pt-0', className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return (
    <div
      className={cn('flex items-center justify-between gap-3 border-t border-[var(--color-border)] px-6 py-4', className)}
      {...props}
    />
  );
}
