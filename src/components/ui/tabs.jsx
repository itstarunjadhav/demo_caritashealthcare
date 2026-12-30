import React from 'react';
import * as TabsPrimitive from '@radix-ui/react-tabs';
import { cn } from '@/lib/utils';

export const Tabs = TabsPrimitive.Root;

export function TabsList({ className, ...props }) {
  return (
    <TabsPrimitive.List
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-[var(--color-surface)] p-1',
        className
      )}
      {...props}
    />
  );
}

export function TabsTrigger({ className, ...props }) {
  return (
    <TabsPrimitive.Trigger
      className={cn(
        'inline-flex min-h-[38px] shrink-0 items-center justify-center rounded-[var(--radius-md)] px-4 py-2 text-sm font-semibold text-[var(--color-text-secondary)] whitespace-nowrap transition-all duration-[var(--duration-fast)] cursor-pointer',
        'hover:text-[var(--color-primary)]',
        'data-[state=active]:bg-[var(--color-primary)] data-[state=active]:text-white data-[state=active]:shadow-[var(--shadow-xs)]',
        className
      )}
      {...props}
    />
  );
}

export function TabsContent({ className, ...props }) {
  return (
    <TabsPrimitive.Content
      className={cn('mt-5 focus-visible:outline-2 focus-visible:outline-offset-2', className)}
      {...props}
    />
  );
}
