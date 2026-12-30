import React from 'react';
import * as AccordionPrimitive from '@radix-ui/react-accordion';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Accordion = AccordionPrimitive.Root;

export function AccordionItem({ className, ...props }) {
  return (
    <AccordionPrimitive.Item
      className={cn('border-b border-[var(--color-border)] last:border-b-0', className)}
      {...props}
    />
  );
}

export function AccordionTrigger({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Header className="flex">
      <AccordionPrimitive.Trigger
        className={cn(
          'flex min-h-[52px] flex-1 items-center justify-between gap-4 py-4 text-left font-display text-sm font-bold text-[var(--color-primary)] transition-colors hover:text-[var(--color-accent)] sm:text-[0.95rem]',
          '[&[data-state=open]>svg]:rotate-180 cursor-pointer',
          className
        )}
        {...props}
      >
        {children}
        <ChevronDown
          aria-hidden="true"
          className="h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-transform duration-[var(--duration-base)] ease-[var(--ease-out-expo)]"
        />
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  );
}

export function AccordionContent({ className, children, ...props }) {
  return (
    <AccordionPrimitive.Content
      className="accordion-content overflow-hidden text-sm leading-relaxed text-[var(--color-text-secondary)]"
      {...props}
    >
      <div className={cn('pb-5 pt-0.5', className)}>{children}</div>
    </AccordionPrimitive.Content>
  );
}
