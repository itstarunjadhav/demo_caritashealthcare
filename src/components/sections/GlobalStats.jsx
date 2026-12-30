import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { StatCard } from '@/components/ui/StatCard';
import { BentoGrid, BentoItem } from '@/components/cards/BentoGrid';
import { GLOBAL_STATS } from '@/data/company';

export function GlobalStats() {
  const [countries, continents, professionals, registrations, founded, plants] = GLOBAL_STATS;

  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="Global Scale"
          title="Built for cross-border consistency."
          description="Key operational indicators verified across Caritas Healthcare’s corporate disclosures, partner manufacturing network, and international subsidiaries."
        />

        <BentoGrid columns={4} className="mt-12 lg:grid-rows-2">
          <BentoItem span="2" tone="navy" className="border-0 p-0">
            <StatCard {...countries} variant="navy" className="h-full border-0" />
          </BentoItem>
          <BentoItem span="1" tone="gold" className="border-0 p-0">
            <StatCard {...registrations} variant="gold" className="h-full border-0" />
          </BentoItem>
          <BentoItem span="1" tone="surface" className="border-0 p-0">
            <StatCard {...continents} variant="surface" className="h-full" />
          </BentoItem>
          <BentoItem span="1" tone="surface" className="border-0 p-0">
            <StatCard {...professionals} variant="surface" className="h-full" />
          </BentoItem>
          <BentoItem span="1" tone="surface" className="border-0 p-0">
            <StatCard {...plants} variant="surface" className="h-full" />
          </BentoItem>
          <BentoItem span="2" tone="navy" className="border-0 p-0">
            <StatCard {...founded} variant="navy" className="h-full border-0" />
          </BentoItem>
        </BentoGrid>
      </Container>
    </section>
  );
}
