import React from 'react';
import * as DialogPrimitive from '@radix-ui/react-dialog';
import { X } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;

export function SheetContent({ side = 'right', className, children, tone = 'light', ...props }) {
  const sideClasses = {
    right: 'inset-y-0 right-0 w-full max-w-sm border-l',
    left: 'inset-y-0 left-0 w-full max-w-sm border-r',
  };

  return (
    <DialogPrimitive.Portal>
      <DialogPrimitive.Overlay className="fixed inset-0 z-[70] bg-[var(--color-primary-deep)]/65 backdrop-blur-[4px]" />
      <DialogPrimitive.Content
        className={cn(
          'fixed z-[75] flex flex-col shadow-[var(--shadow-dialog)] focus-visible:outline-none',
          sideClasses[side],
          tone === 'navy'
            ? 'border-white/12 bg-[var(--color-primary)] text-white'
            : 'border-[var(--color-border)] bg-white text-[var(--color-text-primary)]',
          className
        )}
        {...props}
      >
        {children}
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function SheetHeader({ className, ...props }) {
  return <div className={cn('flex items-center justify-between px-5 py-4', className)} {...props} />;
}

export function SheetTitle({ className, ...props }) {
  return <DialogPrimitive.Title className={cn('font-display text-base font-bold', className)} {...props} />;
}

export function SheetCloseButton({ tone = 'light', className }) {
  return (
    <DialogPrimitive.Close
      aria-label="Close panel"
      className={cn(
        'inline-flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] border transition-colors cursor-pointer',
        tone === 'navy'
          ? 'border-white/25 text-white hover:bg-white/10'
          : 'border-[var(--color-border)] text-[var(--color-primary)] hover:bg-[var(--color-surface)]',
        className
      )}
    >
      <X aria-hidden="true" className="h-5 w-5" />
    </DialogPrimitive.Close>
  );
}
