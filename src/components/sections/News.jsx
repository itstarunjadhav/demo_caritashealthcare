import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Calendar, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/card';
import { FeaturedCard } from '@/components/cards/CardFamily';
import { NEWS_ITEMS } from '@/data/company';

export function News() {
  const [featured, ...rest] = NEWS_ITEMS;

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Insights & News"
          title="Recent global events, milestones, and recognition."
          description="Verified updates from Caritas Healthcare’s international congress participation, industry awards, and regional partnership activity."
          action={
            <Button to="/insights" variant="outline">
              All News & Events
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          }
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <FeaturedCard className="flex flex-col justify-between lg:col-span-6">
            <div className="flex h-full flex-col justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <Badge variant="gold">{featured.category}</Badge>
                  <span className="inline-flex items-center gap-1.5 text-xs text-white/70 tabular-nums">
                    <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
                    {featured.date}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-2xl font-bold leading-snug text-white sm:text-3xl">
                  {featured.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/80 sm:text-base">
                  {featured.summary}
                </p>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                <span className="inline-flex items-center gap-1.5 text-xs text-white/70">
                  <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-secondary)]" />
                  {featured.location}
                </span>
                <Button to="/insights" variant="gold" size="sm">
                  Read Update
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Button>
              </div>
            </div>
          </FeaturedCard>

          <Card className="divide-y divide-[var(--color-border)] overflow-hidden bg-[var(--color-surface-elevated)] p-0 lg:col-span-6">
            {rest.map((item) => (
              <article
                key={item.id}
                className="group p-6 transition-colors hover:bg-white"
              >
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <Badge variant="navySoft">{item.tag}</Badge>
                  <span className="font-medium text-[var(--color-text-muted)] tabular-nums">
                    {item.date}
                  </span>
                  <span aria-hidden="true" className="text-[var(--color-border-strong)]">•</span>
                  <span className="text-[var(--color-text-muted)]">{item.location}</span>
                </div>
                <h3 className="mt-2.5 font-display text-base font-bold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-accent)]">
                  <Link to="/insights" className="block">
                    {item.title}
                  </Link>
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {item.summary}
                </p>
              </article>
            ))}
          </Card>
        </div>
      </Container>
    </section>
  );
}
