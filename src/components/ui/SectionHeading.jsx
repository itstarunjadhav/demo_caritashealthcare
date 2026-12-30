import React from 'react';
import { cn } from '@/lib/utils';

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  theme = 'light',
  as: HeadingTag = 'h2',
  className,
  action,
}) {
  const isDark = theme === 'dark';

  return (
    <div
      className={cn(
        'flex flex-col gap-5',
        action ? 'lg:flex-row lg:items-end lg:justify-between' : '',
        align === 'center' && !action ? 'items-center text-center mx-auto max-w-2xl' : '',
        className
      )}
    >
      <div className={cn(align === 'center' && !action ? 'max-w-2xl' : 'max-w-3xl')}>
        {eyebrow && (
          <div
            className={cn(
              'mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em]',
              isDark ? 'text-[var(--color-secondary)]' : 'text-[var(--color-accent)]'
            )}
          >
            <span
              aria-hidden="true"
              className="inline-block h-[2px] w-6 bg-[var(--color-secondary)]"
            />
            {eyebrow}
          </div>
        )}
        <HeadingTag
          className={cn(
            'font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em]',
            isDark ? 'text-white' : 'text-[var(--color-primary)]'
          )}
        >
          {title}
        </HeadingTag>
        {description && (
          <p
            className={cn(
              'mt-4 text-[1rem] leading-[1.68] sm:text-[1.0625rem]',
              isDark ? 'text-white/78' : 'text-[var(--color-text-secondary)]'
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
