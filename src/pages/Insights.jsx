import React, { useMemo, useState } from 'react';
import { MapPin, ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { NewsCard } from '@/components/cards/CardFamily';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { NEWS_ITEMS } from '@/data/company';
import { cn } from '@/lib/utils';

export function Insights() {
  const [filter, setFilter] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(NEWS_ITEMS.map((n) => n.category)))],
    []
  );

  const visibleItems = useMemo(
    () => (filter === 'All' ? NEWS_ITEMS : NEWS_ITEMS.filter((n) => n.category === filter)),
    [filter]
  );

  return (
    <>
      <PageHero
        eyebrow="Insights & News"
        title="Global congresses, milestones, and corporate updates."
        description="Verified announcements and event participation records from Caritas Healthcare (2023–2026)."
        breadcrumbs={[{ label: 'Insights' }]}
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="mb-10 flex flex-wrap gap-2">
            {categories.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={cn(
                    'min-h-[40px] rounded-md border px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer',
                    active
                      ? 'border-[var(--color-primary)] bg-[var(--color-primary)] text-white'
                      : 'border-[var(--color-border)] bg-white text-[var(--color-text-secondary)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]'
                  )}
                >
                  {cat}
                </button>
              );
            })}
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {visibleItems.map((item) => (
              <NewsCard
                key={item.id}
                item={item}
                footer={
                  <>
                    <span className="inline-flex items-center gap-1.5 text-[var(--color-text-muted)]">
                      <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                      {item.location}
                    </span>
                    <a
                      href="https://caritashealthcare.in/news"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                    >
                      Source
                      <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </>
                }
              />
            ))}
          </div>

          <div className="mt-10 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-5 text-xs text-[var(--color-text-secondary)]">
            All event entries above are verified directly from Caritas Healthcare’s published news feed.
            Additional archive items and articles are hosted on the official portal.{' '}
            <Button
              href="https://caritashealthcare.in/news"
              target="_blank"
              rel="noopener noreferrer"
              variant="link"
              className="text-xs font-semibold"
            >
              Visit official News archive
            </Button>
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
