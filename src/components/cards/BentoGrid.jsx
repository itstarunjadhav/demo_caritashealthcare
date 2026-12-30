import React from 'react';
import { cn } from '@/lib/utils';

export function BentoGrid({ columns = 4, className, children, ...props }) {
  const colMap = {
    2: 'grid gap-4 md:grid-cols-2',
    3: 'grid gap-4 md:grid-cols-2 lg:grid-cols-3',
    4: 'grid gap-4 md:grid-cols-2 lg:grid-cols-4',
  };

  return (
    <div className={cn(colMap[columns] || colMap[4], className)} {...props}>
      {children}
    </div>
  );
}

export function BentoItem({
  span = '1',
  rowSpan = '1',
  tone = 'surface',
  className,
  children,
  ...props
}) {
  const spans = {
    '1': '',
    '2': 'md:col-span-2',
    '3': 'md:col-span-2 lg:col-span-3',
    full: 'col-span-full',
  };
  const rowSpans = {
    '1': '',
    '2': 'lg:row-span-2',
  };
  const tones = {
    surface: 'bg-white border-[var(--color-border)] text-[var(--color-primary)]',
    slate: 'bg-[var(--color-surface)] border-[var(--color-border)] text-[var(--color-primary)]',
    navy: 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white',
    gold: 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-[var(--color-primary)]',
  };

  return (
    <div
      className={cn(
        'flex flex-col justify-between rounded-[var(--radius-lg)] border p-6 sm:p-7 transition-shadow duration-[var(--duration-base)] hover:shadow-[var(--shadow-sm)]',
        spans[span],
        rowSpans[rowSpan],
        tones[tone],
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
