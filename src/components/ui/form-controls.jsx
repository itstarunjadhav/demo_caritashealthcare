import React from 'react';
import * as CheckboxPrimitive from '@radix-ui/react-checkbox';
import * as LabelPrimitive from '@radix-ui/react-label';
import * as SwitchPrimitive from '@radix-ui/react-switch';
import * as SeparatorPrimitive from '@radix-ui/react-separator';
import { AlertCircle, Check } from 'lucide-react';
import { cn } from '@/lib/utils';

const controlBase = [
  'w-full rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)]',
  'text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)]',
  'transition-colors duration-[var(--duration-fast)]',
  'hover:border-[var(--color-border-strong)]',
  'focus:border-[var(--color-accent)] focus:bg-white focus:outline-none focus:shadow-[var(--shadow-focus)]',
  'disabled:cursor-not-allowed disabled:opacity-50',
].join(' ');

export function Label({ className, required, children, ...props }) {
  return (
    <LabelPrimitive.Root
      className={cn(
        'mb-1.5 block text-xs font-bold uppercase tracking-[0.07em] text-[var(--color-primary)]',
        className
      )}
      {...props}
    >
      {children}
      {required && (
        <span aria-hidden="true" className="ml-1 text-[var(--color-error)]">
          *
        </span>
      )}
    </LabelPrimitive.Root>
  );
}

export function Input({ className, type = 'text', ...props }) {
  return <input type={type} className={cn(controlBase, 'h-11 px-3.5', className)} {...props} />;
}

export function Textarea({ className, rows = 4, ...props }) {
  return <textarea rows={rows} className={cn(controlBase, 'p-3.5 leading-relaxed', className)} {...props} />;
}

export function Select({ className, children, ...props }) {
  return (
    <select className={cn(controlBase, 'h-11 px-3 cursor-pointer', className)} {...props}>
      {children}
    </select>
  );
}

export function FormField({ id, label, required, hint, error, children, className }) {
  return (
    <div className={cn('space-y-1', className)}>
      {label && (
        <Label htmlFor={id} required={required}>
          {label}
        </Label>
      )}
      {hint && (
        <p id={id ? `${id}-hint` : undefined} className="pb-0.5 text-xs text-[var(--color-text-muted)]">
          {hint}
        </p>
      )}
      {children}
      {error && (
        <p
          id={id ? `error-${id}` : undefined}
          className="mt-1 flex items-center gap-1.5 text-xs font-medium text-[var(--color-error)]"
        >
          <AlertCircle aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}

export function Checkbox({ className, ...props }) {
  return (
    <CheckboxPrimitive.Root
      className={cn(
        'inline-flex h-[18px] w-[18px] shrink-0 items-center justify-center rounded-[var(--radius-sm)] border border-[var(--color-border-strong)] bg-white transition-colors cursor-pointer',
        'data-[state=checked]:border-[var(--color-primary)] data-[state=checked]:bg-[var(--color-primary)] data-[state=checked]:text-white',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator className="flex items-center justify-center">
        <Check aria-hidden="true" className="h-3 w-3 stroke-[3]" />
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  );
}

export function Switch({ className, ...props }) {
  return (
    <SwitchPrimitive.Root
      className={cn(
        'peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[var(--radius-pill)] border-2 border-transparent transition-colors',
        'bg-[var(--color-border-strong)] data-[state=checked]:bg-[var(--color-primary)]',
        'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
        'disabled:cursor-not-allowed disabled:opacity-50',
        className
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        className={cn(
          'pointer-events-none block h-5 w-5 rounded-[var(--radius-circle)] bg-white shadow-[var(--shadow-xs)] transition-transform duration-[var(--duration-fast)]',
          'data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0'
        )}
      />
    </SwitchPrimitive.Root>
  );
}

export function Separator({ orientation = 'horizontal', className, ...props }) {
  return (
    <SeparatorPrimitive.Root
      decorative
      orientation={orientation}
      className={cn(
        'shrink-0 bg-[var(--color-border)]',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className
      )}
      {...props}
    />
  );
}
