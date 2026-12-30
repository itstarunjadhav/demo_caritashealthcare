import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { MolecularPattern } from '@/components/visuals/MolecularPattern';

export function PageHero({ eyebrow, title, description, breadcrumbs = [], meta }) {
  return (
    <section className="relative overflow-hidden bg-[var(--color-primary)] pt-[124px] pb-16 text-white sm:pt-[140px] sm:pb-20">
      <div className="swiss-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <MolecularPattern
        stroke="#FFFFFF"
        className="absolute right-0 top-10 h-60 w-auto opacity-45"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[3px] bg-gradient-to-r from-[var(--color-secondary)] via-[var(--color-secondary)]/60 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-[var(--color-accent)]/25 blur-3xl"
      />

      <Container className="relative z-10">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white/70">
              <li>
                <Link to="/" className="transition-colors hover:text-[var(--color-secondary)]">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => {
                const isLast = idx === breadcrumbs.length - 1;
                return (
                  <li key={crumb.label} className="inline-flex items-center gap-1.5">
                    <ChevronRight aria-hidden="true" className="h-3.5 w-3.5 opacity-50" />
                    {isLast || !crumb.to ? (
                      <span aria-current="page" className="text-[var(--color-secondary)]">
                        {crumb.label}
                      </span>
                    ) : (
                      <Link
                        to={crumb.to}
                        className="transition-colors hover:text-white"
                      >
                        {crumb.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        )}

        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {eyebrow && (
              <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
                <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--color-secondary)]" />
                {eyebrow}
              </div>
            )}
            <h1 className="font-display text-[clamp(2.1rem,4vw,3.35rem)] font-bold leading-[1.08] tracking-[-0.03em] text-white">
              {title}
            </h1>
            {description && (
              <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/80 sm:text-lg">
                {description}
              </p>
            )}
          </div>

          {meta && <div className="lg:col-span-4 lg:justify-self-end">{meta}</div>}
        </div>
      </Container>
    </section>
  );
}
