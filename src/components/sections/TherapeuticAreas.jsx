import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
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
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/form-controls';
import { MolecularPattern } from '@/components/visuals/MolecularPattern';
import { THERAPEUTIC_AREAS } from '@/data/therapeuticAreas';
import { PRODUCT_COUNT_BY_AREA, PRODUCTS } from '@/data/products';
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

export function TherapeuticAreas() {
  const [selectedSlug, setSelectedSlug] = useState(THERAPEUTIC_AREAS[0].slug);
  const selected =
    THERAPEUTIC_AREAS.find((item) => item.slug === selectedSlug) || THERAPEUTIC_AREAS[0];
  const SelectedIcon = ICONS[selected.icon] || Pill;
  const sampleProducts = PRODUCTS.filter((p) => p.therapeuticArea === selected.name).slice(0, 4);

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Therapeutic Expertise"
          title="17 therapeutic segments across acute, specialty, and chronic care."
          description="Explore our structured portfolio spanning critical-care injectables, antiretrovirals, cardiovascular maintenance, and essential generics."
          action={
            <Button to="/therapeutic-segments" variant="outline">
              Explore All Segments
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          }
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Interactive Modular Index */}
          <Card className="grid grid-cols-1 gap-px overflow-hidden bg-[var(--color-border)] p-0 sm:grid-cols-2 md:grid-cols-3 lg:col-span-8">
            {THERAPEUTIC_AREAS.slice(0, 15).map((area) => {
              const Icon = ICONS[area.icon] || Pill;
              const isSelected = area.slug === selected.slug;
              const count = PRODUCT_COUNT_BY_AREA[area.name] || 0;

              return (
                <button
                  key={area.slug}
                  type="button"
                  onClick={() => setSelectedSlug(area.slug)}
                  onFocus={() => setSelectedSlug(area.slug)}
                  className={cn(
                    'flex flex-col justify-between p-5 text-left transition-colors duration-[var(--duration-fast)] cursor-pointer',
                    isSelected
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-white text-[var(--color-primary)] hover:bg-[var(--color-surface)]'
                  )}
                >
                  <div className="flex items-start justify-between gap-2">
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        'h-5 w-5 shrink-0',
                        isSelected ? 'text-[var(--color-secondary)]' : 'text-[var(--color-accent)]'
                      )}
                    />
                    <span
                      className={cn(
                        'tabular-nums text-[11px] font-semibold',
                        isSelected ? 'text-white/75' : 'text-[var(--color-text-muted)]'
                      )}
                    >
                      {count} SKU{count === 1 ? '' : 's'}
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className="font-display text-[0.95rem] font-bold leading-snug">
                      {area.name}
                    </div>
                    <div
                      className={cn(
                        'mt-1 text-[11px]',
                        isSelected ? 'text-white/70' : 'text-[var(--color-text-muted)]'
                      )}
                    >
                      {area.category}
                    </div>
                  </div>
                </button>
              );
            })}
          </Card>

          {/* Live Segment Spotlight Panel */}
          <Card className="relative flex flex-col justify-between overflow-hidden bg-[var(--color-surface)] p-6 sm:p-7 lg:col-span-4">
            <MolecularPattern
              stroke="#00386D"
              className="absolute -right-10 -top-6 h-40 w-auto opacity-30"
            />
            <div className="relative z-10">
              <div className="flex items-center justify-between gap-3">
                <Badge variant="gold">{selected.category}</Badge>
                <SelectedIcon aria-hidden="true" className="h-6 w-6 text-[var(--color-primary)]" />
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-[var(--color-primary)]">
                {selected.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                {selected.description}
              </p>

              <Separator className="my-5" />

              <div>
                <div className="mb-3 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  Representative Formulations
                </div>
                <ul className="space-y-2.5">
                  {sampleProducts.map((product) => (
                    <li
                      key={product.id}
                      className="rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white px-3.5 py-2.5"
                    >
                      <div className="text-xs font-semibold text-[var(--color-primary)]">
                        {product.name}
                      </div>
                      <div className="mt-0.5 flex items-center justify-between gap-2 text-[11px] text-[var(--color-text-muted)]">
                        <span>{product.dosageForm}</span>
                        <span className="tabular-nums font-medium">{product.strength}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex flex-col gap-2.5">
              <Button
                to={`/products?area=${encodeURIComponent(selected.name)}`}
                variant="arrow"
                className="w-full"
              >
                View {selected.name} Products
              </Button>
              <Link
                to={`/therapeutic-segments/${selected.slug}`}
                className="inline-flex min-h-[38px] items-center justify-center gap-1.5 text-xs font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
              >
                Segment overview & specs
                <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Card>
        </div>

        <Card className="mt-6 flex flex-wrap items-center justify-between gap-3 bg-[var(--color-surface-elevated)] px-5 py-3.5 text-xs text-[var(--color-text-secondary)]">
          <span>
            Also covering <strong className="text-[var(--color-primary)]">Ophthalmology</strong> and{' '}
            <strong className="text-[var(--color-primary)]">Opioid Analgesics</strong> in our full 17-segment directory.
          </span>
          <Button to="/therapeutic-segments" variant="link" className="text-xs font-semibold">
            View all 17 segments
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
          </Button>
        </Card>
      </Container>
    </section>
  );
}
