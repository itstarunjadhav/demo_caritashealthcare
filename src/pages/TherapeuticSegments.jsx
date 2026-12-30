import React, { useMemo, useState } from 'react';
import {
  ShieldAlert,
  HeartPulse,
  Activity,
  Microscope,
  Sparkles,
  ShieldCheck,
  Brain,
  Bone,
  Ribbon,
  Wind,
  Droplets,
  Stethoscope,
  Syringe,
  Pill,
  Leaf,
  Eye,
  AlertTriangle,
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { TherapeuticCard } from '@/components/cards/CardFamily';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { THERAPEUTIC_AREAS } from '@/data/therapeuticAreas';
import { PRODUCT_COUNT_BY_AREA } from '@/data/products';
import { cn } from '@/lib/utils';

const ICONS = {
  ShieldAlert,
  HeartPulse,
  Activity,
  Microscope,
  Sparkles,
  ShieldCheck,
  Brain,
  Bone,
  Ribbon,
  Wind,
  Droplets,
  Stethoscope,
  Syringe,
  Pill,
  Leaf,
  Eye,
  AlertTriangle,
};

export function TherapeuticSegments() {
  const [groupFilter, setGroupFilter] = useState('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(THERAPEUTIC_AREAS.map((a) => a.category)))],
    []
  );

  const visibleAreas = useMemo(
    () =>
      groupFilter === 'All'
        ? THERAPEUTIC_AREAS
        : THERAPEUTIC_AREAS.filter((a) => a.category === groupFilter),
    [groupFilter]
  );

  return (
    <>
      <PageHero
        eyebrow="Therapeutic Segments"
        title="17 clinical categories serving acute and chronic care."
        description="Structured overview of Caritas Healthcare’s therapeutic coverage—select any segment for clinical scope, verified SKU listings, and dossier inquiry links."
        breadcrumbs={[
          { label: 'Our Expertise', to: '/global-solutions' },
          { label: 'Therapeutic Segments' },
        ]}
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          {/* Filter Bar */}
          <div className="mb-10 flex flex-wrap items-center gap-2">
            {categories.map((cat) => {
              const active = groupFilter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setGroupFilter(cat)}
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

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleAreas.map((area) => {
              const Icon = ICONS[area.icon] || Pill;
              const count = PRODUCT_COUNT_BY_AREA[area.name] || 0;

              return (
                <TherapeuticCard
                  key={area.slug}
                  icon={Icon}
                  category={area.category}
                  name={area.name}
                  description={area.description}
                  count={count}
                  to={`/therapeutic-segments/${area.slug}`}
                />
              );
            })}
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
