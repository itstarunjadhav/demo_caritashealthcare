import React from 'react';
import { Globe2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/buttons';
import { BlurText } from '@/components/reactbits/BlurText';
import { AnimatedContent } from '@/components/reactbits/AnimatedContent';
import { CountUp } from '@/components/reactbits/CountUp';
import { MolecularPattern } from '@/components/visuals/MolecularPattern';
import heroCampus from '@/assets/images/hero-campus.jpg';

const HERO_METRICS = [
  { value: 20, suffix: '+', label: 'Countries Served' },
  { value: 5, suffix: '', label: 'Continents' },
  { value: 150, suffix: '+', label: 'Global Professionals' },
  { value: 250, suffix: '+', label: 'Product Registrations' },
];

export function Hero() {
  return (
    <section
      aria-label="Introduction"
      className="relative flex min-h-[min(100svh,880px)] flex-col justify-between overflow-hidden bg-[var(--color-primary-deep)] pt-[var(--header-height)] text-white"
    >
      {/* Full-bleed architectural pharmaceutical campus photography */}
      <img
        src={heroCampus}
        alt="Modern pharmaceutical research campus illuminated at dusk"
        className="absolute inset-0 h-full w-full object-cover object-center"
        fetchPriority="high"
      />

      {/* Precision editorial navy scrim & scientific lattice */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#001a33]/95 via-[#003262]/80 to-[#002242]/30"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#001a33]/92 via-transparent to-[#001a33]/40"
      />
      <div
        aria-hidden="true"
        className="swiss-grid-dark pointer-events-none absolute inset-0 opacity-60"
      />
      <MolecularPattern
        stroke="#FFFFFF"
        className="absolute right-8 top-24 hidden h-64 w-auto opacity-30 lg:block"
      />

      {/* Main Editorial Content */}
      <Container className="relative z-10 flex flex-1 flex-col justify-center py-16 sm:py-20 lg:py-24">
        <div className="max-w-3xl">
          <Badge variant="outlineLight" className="mb-6 border-white/22 bg-white/8 text-[var(--color-secondary)] backdrop-blur-sm">
            <Globe2 aria-hidden="true" className="h-3.5 w-3.5" />
            Ahmedabad HQ · Global Pharmaceutical Partner Since 2012
          </Badge>

          <h1 className="font-display text-[clamp(2.45rem,5.4vw,4.5rem)] font-bold leading-[1.03] tracking-[-0.035em] text-white">
            <BlurText text="Advancing Healthcare." />
            <br />
            <span className="text-[var(--color-secondary)]">
              <BlurText text="Connecting the World." delay={0.14} />
            </span>
          </h1>

          <AnimatedContent distance={10} delay={0.08}>
            <p className="mt-6 max-w-xl text-base leading-[1.7] text-white/84 sm:text-lg">
              Caritas Healthcare delivers high-quality branded generics and specialized formulations
              across regulated, semi-regulated, and emerging markets—backed by six Indian partner
              manufacturing hubs and regional subsidiaries spanning three continents.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button to="/global-solutions" variant="gold" size="lg">
                Explore Our Expertise
              </Button>
              <Button to="/#global-presence" variant="outlineLight" size="lg">
                Discover Our Global Presence
              </Button>
            </div>
          </AnimatedContent>
        </div>
      </Container>

      {/* Bottom Anchored Proof Rail */}
      <div className="relative z-10 border-t border-white/15 bg-[#001a33]/82 backdrop-blur-md">
        <Container>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {HERO_METRICS.map((metric, idx) => (
              <div
                key={metric.label}
                className={[
                  'flex flex-col border-white/12 py-5 lg:py-6',
                  idx % 2 === 0 ? 'pr-4 lg:pr-6' : 'border-l pl-4 sm:pl-6',
                  idx >= 2 ? 'border-t lg:border-t-0 lg:border-l lg:pl-6' : '',
                  idx === 0 ? 'lg:pl-0' : '',
                ].join(' ')}
              >
                <dt className="order-2 mt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/65">
                  {metric.label}
                </dt>
                <dd className="order-1 font-display tabular-nums text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  <CountUp to={metric.value} suffix={metric.suffix} />
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </div>
    </section>
  );
}
