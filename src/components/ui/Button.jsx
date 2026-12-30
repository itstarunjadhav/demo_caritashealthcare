import React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva } from 'class-variance-authority';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Loader2 } from 'lucide-react';
import { cn } from '@/lib/utils';

const buttonVariants = cva(
  [
    'group relative inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-semibold',
    'transition-all duration-[var(--duration-base)] ease-[var(--ease-standard)]',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
    'disabled:pointer-events-none disabled:opacity-50',
    'active:translate-y-[1px] cursor-pointer select-none',
  ].join(' '),
  {
    variants: {
      variant: {
        primary: [
          'rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white',
          'shadow-[var(--shadow-button-primary)] hover:bg-[var(--color-primary-hover)]',
        ].join(' '),
        secondary: [
          'rounded-[var(--radius-md)] bg-[var(--color-surface)] text-[var(--color-primary)]',
          'border border-[var(--color-border)] hover:bg-[var(--color-surface-subtle)] hover:border-[var(--color-border-strong)]',
        ].join(' '),
        gold: [
          'rounded-[var(--radius-md)] bg-[var(--color-secondary)] text-[var(--color-primary)]',
          'shadow-[var(--shadow-button-gold)] hover:bg-[var(--color-secondary-hover)] active:bg-[var(--color-secondary-active)]',
        ].join(' '),
        outline: [
          'rounded-[var(--radius-md)] border border-[var(--color-primary)] bg-transparent text-[var(--color-primary)]',
          'hover:bg-[var(--color-primary-soft)]',
        ].join(' '),
        outlineLight: [
          'rounded-[var(--radius-md)] border border-white/35 bg-white/6 text-white backdrop-blur-sm',
          'hover:bg-white/14 hover:border-white/65',
        ].join(' '),
        ghost: [
          'rounded-[var(--radius-md)] bg-transparent text-[var(--color-primary)]',
          'hover:bg-[var(--color-surface)]',
        ].join(' '),
        link: [
          'bg-transparent text-[var(--color-primary)] underline-offset-4 hover:underline',
          'p-0 min-h-0 h-auto active:translate-y-0',
        ].join(' '),
        destructive: [
          'rounded-[var(--radius-md)] bg-[var(--color-error)] text-white',
          'shadow-[var(--shadow-xs)] hover:bg-[var(--color-error-hover)]',
        ].join(' '),
        pill: [
          'rounded-[var(--radius-pill)] bg-[var(--color-primary)] text-white',
          'shadow-[var(--shadow-button-primary)] hover:bg-[var(--color-primary-hover)]',
        ].join(' '),
        gradient: [
          'btn-tactile-sheen rounded-[var(--radius-md)] text-white',
          'bg-[linear-gradient(135deg,#004a8f_0%,#00386d_52%,#002242_100%)]',
          'border border-white/12 shadow-[var(--shadow-button-primary)]',
          'hover:brightness-110',
        ].join(' '),
        success: [
          'rounded-[var(--radius-md)] bg-[var(--color-success)] text-white',
          'shadow-[var(--shadow-xs)] hover:bg-[var(--color-success-hover)]',
        ].join(' '),
        arrow: [
          'rounded-[var(--radius-md)] bg-[var(--color-primary)] text-white',
          'shadow-[var(--shadow-button-primary)] hover:bg-[var(--color-primary-hover)]',
        ].join(' '),
        iconOnly: [
          'rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white text-[var(--color-primary)]',
          'hover:bg-[var(--color-surface)] hover:border-[var(--color-border-strong)]',
        ].join(' '),
        circular: [
          'rounded-[var(--radius-circle)] border border-[var(--color-border)] bg-white text-[var(--color-primary)]',
          'shadow-[var(--shadow-xs)] hover:bg-[var(--color-primary)] hover:text-white hover:border-[var(--color-primary)]',
        ].join(' '),
      },
      size: {
        xs: 'min-h-[32px] px-3 py-1 text-xs',
        sm: 'min-h-[38px] px-4 py-2 text-xs',
        md: 'min-h-[44px] px-5 py-2.5 text-sm',
        default: 'min-h-[44px] px-5 py-2.5 text-sm',
        lg: 'min-h-[48px] px-7 py-3 text-sm tracking-[0.01em]',
        icon: 'h-11 w-11 p-0',
        iconSm: 'h-9 w-9 p-0',
        circle: 'h-11 w-11 p-0 rounded-[var(--radius-circle)]',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  }
);

export function Button({
  className,
  variant = 'primary',
  size = 'md',
  to,
  href,
  asChild = false,
  loading = false,
  success = false,
  disabled = false,
  type = 'button',
  onPointerMove,
  children,
  ...props
}) {
  const handlePointerMove = (e) => {
    if (variant === 'gradient') {
      const rect = e.currentTarget.getBoundingClientRect();
      e.currentTarget.style.setProperty('--btn-x', `${e.clientX - rect.left}px`);
      e.currentTarget.style.setProperty('--btn-y', `${e.clientY - rect.top}px`);
    }
    onPointerMove?.(e);
  };

  const resolvedVariant = success ? 'success' : variant;
  const classes = cn(buttonVariants({ variant: resolvedVariant, size }), className);
  const isDisabled = disabled || loading;

  const content = (
    <>
      {loading && <Loader2 aria-hidden="true" className="h-4 w-4 animate-spin shrink-0" />}
      {!loading && success && <Check aria-hidden="true" className="h-4 w-4 shrink-0" />}
      {children}
      {variant === 'arrow' && !loading && !success && (
        <ArrowRight
          aria-hidden="true"
          className="h-4 w-4 shrink-0 transition-transform duration-[var(--duration-fast)] ease-[var(--ease-out-expo)] group-hover:translate-x-1"
        />
      )}
    </>
  );

  if (asChild) {
    return (
      <Slot className={classes} onPointerMove={handlePointerMove} {...props}>
        {children}
      </Slot>
    );
  }

  if (to) {
    return (
      <Link to={to} className={classes} onPointerMove={handlePointerMove} {...props}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} onPointerMove={handlePointerMove} {...props}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onPointerMove={handlePointerMove}
      className={classes}
      {...props}
    >
      {content}
    </button>
  );
}

export { buttonVariants };
