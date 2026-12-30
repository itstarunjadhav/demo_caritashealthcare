import React from 'react';
import * as NavigationMenuPrimitive from '@radix-ui/react-navigation-menu';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export function NavigationMenu({ className, children, ...props }) {
  return (
    <NavigationMenuPrimitive.Root
      delayDuration={100}
      skipDelayDuration={240}
      className={cn('relative z-50 flex max-w-max items-center justify-center', className)}
      {...props}
    >
      {children}
      <NavigationMenuViewport />
    </NavigationMenuPrimitive.Root>
  );
}

export function NavigationMenuList({ className, ...props }) {
  return (
    <NavigationMenuPrimitive.List
      className={cn('group flex list-none items-center justify-center gap-0.5 xl:gap-1', className)}
      {...props}
    />
  );
}

export const NavigationMenuItem = NavigationMenuPrimitive.Item;

export function NavigationMenuTrigger({ className, children, ...props }) {
  return (
    <NavigationMenuPrimitive.Trigger
      className={cn(
        'group relative inline-flex items-center justify-center gap-1 rounded-[var(--radius-md)] px-2.5 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors xl:px-3.5 xl:text-[0.875rem] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
        className
      )}
      {...props}
    >
      {children}
      <ChevronDown
        aria-hidden="true"
        className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-data-[state=open]:rotate-180"
      />
    </NavigationMenuPrimitive.Trigger>
  );
}

export function NavigationMenuContent({ className, ...props }) {
  return (
    <NavigationMenuPrimitive.Content
      className={cn('left-0 top-0 w-full md:w-[21rem] p-2', className)}
      {...props}
    />
  );
}

export const NavigationMenuLink = NavigationMenuPrimitive.Link;

export function NavigationMenuViewport({ className, ...props }) {
  return (
    <div className="absolute left-0 top-full flex justify-start pt-2.5">
      <NavigationMenuPrimitive.Viewport
        className={cn(
          'relative h-[var(--radix-navigation-menu-viewport-height)] w-full overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white text-[var(--color-text-primary)] shadow-[var(--shadow-dropdown)]',
          'transition-[width,height] duration-[var(--duration-fast)] ease-[var(--ease-out-expo)] md:w-[var(--radix-navigation-menu-viewport-width)]',
          className
        )}
        {...props}
      />
    </div>
  );
}
