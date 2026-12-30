import React from 'react';
import { cn } from '@/lib/utils';

export function Container({ className, as: Component = 'div', children, ...props }) {
  return (
    <Component
      className={cn('mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10', className)}
      {...props}
    >
      {children}
    </Component>
  );
}
