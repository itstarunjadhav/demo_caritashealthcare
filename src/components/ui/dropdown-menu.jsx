import React from 'react';
import * as DropdownMenuPrimitive from '@radix-ui/react-dropdown-menu';
import { cn } from '@/lib/utils';

export const DropdownMenu = DropdownMenuPrimitive.Root;
export const DropdownMenuTrigger = DropdownMenuPrimitive.Trigger;
export const DropdownMenuGroup = DropdownMenuPrimitive.Group;

export function DropdownMenuContent({ className, sideOffset = 8, align = 'start', ...props }) {
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        sideOffset={sideOffset}
        align={align}
        className={cn(
          'z-[65] min-w-[14rem] rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-1.5 text-[var(--color-text-primary)] shadow-[var(--shadow-dropdown)]',
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  );
}

export function DropdownMenuItem({ className, ...props }) {
  return (
    <DropdownMenuPrimitive.Item
      className={cn(
        'relative flex min-h-[40px] cursor-pointer select-none items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium outline-none transition-colors',
        'text-[var(--color-text-primary)] focus:bg-[var(--color-surface)] focus:text-[var(--color-primary)] data-[highlighted]:bg-[var(--color-surface)] data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
        className
      )}
      {...props}
    />
  );
}

export function DropdownMenuLabel({ className, ...props }) {
  return (
    <DropdownMenuPrimitive.Label
      className={cn(
        'px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]',
        className
      )}
      {...props}
    />
  );
}

export function DropdownMenuSeparator({ className, ...props }) {
  return (
    <DropdownMenuPrimitive.Separator
      className={cn('-mx-1.5 my-1.5 h-px bg-[var(--color-border)]', className)}
      {...props}
    />
  );
}
