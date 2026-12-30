import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Phone, Mail, ArrowUpRight, Search } from 'lucide-react';
import { PRIMARY_NAV } from '@/data/navigation';
import { COMPANY } from '@/data/company';
import { Button } from '@/components/ui/Button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetCloseButton } from '@/components/ui/sheet';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import logoWhite from '@/assets/brand/caritas-logo-white.png';
import { cn } from '@/lib/utils';

export function MobileNavigation({ open, onOpenChange, onOpenSearch }) {
  const { pathname } = useLocation();
  const close = () => onOpenChange(false);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" tone="navy" className="lg:hidden">
        <SheetHeader className="h-[var(--header-height)] border-b border-white/12 py-0">
          <SheetTitle className="sr-only">Site Navigation</SheetTitle>
          <Link to="/" onClick={close} aria-label="Caritas Healthcare — Home">
            <img
              src={logoWhite}
              alt="Caritas Healthcare"
              className="h-9 w-auto object-contain"
              width={218}
              height={56}
            />
          </Link>
          <SheetCloseButton tone="navy" />
        </SheetHeader>

        <div className="border-b border-white/12 px-5 py-3">
          <button
            type="button"
            onClick={onOpenSearch}
            className="flex min-h-[44px] w-full items-center gap-2.5 rounded-[var(--radius-md)] border border-white/20 bg-white/8 px-3.5 text-sm text-white/85 transition-colors hover:bg-white/14 cursor-pointer"
          >
            <Search aria-hidden="true" className="h-4 w-4 text-[var(--color-secondary)]" />
            Search formulations & pages…
          </button>
        </div>

        <nav aria-label="Mobile" className="subtle-scroll flex-1 overflow-y-auto px-5 py-4">
          <Accordion type="single" collapsible className="divide-y divide-white/10">
            {PRIMARY_NAV.map((item) => {
              const hasChildren = Boolean(item.children?.length);
              const base = item.to.split('#')[0];
              const active =
                item.to === '/'
                  ? pathname === '/'
                  : pathname === base || pathname.startsWith(`${base}/`);

              if (!hasChildren) {
                return (
                  <div key={item.label} className="border-b border-white/10 last:border-b-0">
                    <Link
                      to={item.to}
                      onClick={close}
                      aria-current={active ? 'page' : undefined}
                      className={cn(
                        'flex min-h-[52px] items-center justify-between py-3 text-base font-semibold transition-colors',
                        active ? 'text-[var(--color-secondary)]' : 'text-white hover:text-[var(--color-secondary)]'
                      )}
                    >
                      {item.label}
                      <ArrowUpRight aria-hidden="true" className="h-4 w-4 opacity-60" />
                    </Link>
                  </div>
                );
              }

              return (
                <AccordionItem
                  key={item.label}
                  value={item.label}
                  className="border-white/10"
                >
                  <AccordionTrigger
                    className={cn(
                      'text-base text-white hover:text-[var(--color-secondary)] [&>svg]:text-white/70',
                      active && 'text-[var(--color-secondary)]'
                    )}
                  >
                    {item.label}
                  </AccordionTrigger>
                  <AccordionContent className="pb-3 pt-0 text-white/80">
                    <ul className="space-y-1 pl-2">
                      {item.children.map((child) => (
                        <li key={child.label}>
                          <Link
                            to={child.to}
                            onClick={close}
                            className="block rounded-[var(--radius-md)] px-3 py-2.5 text-sm text-white/88 transition-colors hover:bg-white/10 hover:text-white"
                          >
                            <div className="font-semibold">{child.label}</div>
                            <div className="mt-0.5 text-xs text-white/60">{child.description}</div>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </nav>

        <div className="space-y-4 border-t border-white/12 bg-[var(--color-primary-dark)] p-5">
          <Button to="/contact" variant="gold" className="w-full" onClick={close}>
            Partner With Us
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Button>
          <div className="grid gap-2 text-xs text-white/80">
            <a href={COMPANY.phoneHref} className="inline-flex items-center gap-2 hover:text-white">
              <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
              {COMPANY.phone}
            </a>
            <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
              {COMPANY.email}
            </a>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
