import React from 'react';
import { Toaster as Sonner, toast } from 'sonner';

export function Toaster(props) {
  return (
    <Sonner
      position="bottom-right"
      richColors={false}
      toastOptions={{
        style: {
          fontFamily: 'var(--font-sans)',
          borderRadius: 'var(--radius-lg)',
          border: '1px solid var(--color-border)',
          boxShadow: 'var(--shadow-dropdown)',
          background: '#FFFFFF',
          color: 'var(--color-text-primary)',
        },
        classNames: {
          title: 'font-semibold text-[var(--color-primary)] text-sm',
          description: 'text-[var(--color-text-secondary)] text-xs',
          actionButton:
            'bg-[var(--color-primary)] text-white rounded-[var(--radius-md)] px-3 py-1.5 text-xs font-semibold',
        },
      }}
      {...props}
    />
  );
}

export { toast };
