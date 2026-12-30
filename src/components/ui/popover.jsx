import React from 'react';
import * as PopoverPrimitive from '@radix-ui/react-popover';
import { cn } from '@/lib/utils';

export const Popover = PopoverPrimitive.Root;
export const PopoverTrigger = PopoverPrimitive.Trigger;

export function PopoverContent({ className, align = 'center', sideOffset = 8, ...props }) {
  return (
    <PopoverPrimitive.Portal>
      <PopoverPrimitive.Content
        align={align}
        sideOffset={sideOffset}
        className={cn(
          'z-[65] w-72 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-4 text-[var(--color-text-primary)] shadow-[var(--shadow-dropdown)] focus-visible:outline-none',
          className
        )}
        {...props}
      />
    </PopoverPrimitive.Portal>
  );
}
