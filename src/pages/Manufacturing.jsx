import React from 'react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { ManufacturingCard } from '@/components/cards/CardFamily';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { DOSAGE_CAPACITIES, MANUFACTURING_PLANTS } from '@/data/company';
import manufacturingCleanroom from '@/assets/images/manufacturing-cleanroom.jpg';
import injectablesStudio from '@/assets/images/injectables-studio.jpg';

export function Manufacturing() {
  return (
    <>
      <PageHero
        eyebrow="Manufacturing Capabilities"
        title="Six strategic Indian manufacturing partnerships."
        description="Delivering oral solids, sterile injectables, infusions, liquids, sachets, and topical formulations across global regulated and emerging markets."
        breadcrumbs={[
          { label: 'Our Expertise', to: '/global-solutions' },
          { label: 'Manufacturing Capabilities' },
        ]}
      />

      {/* Facility Visual & Overview */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="overflow-hidden rounded-lg border border-[var(--color-border)] lg:col-span-7">
              <img
                src={manufacturingCleanroom}
                alt="Automated stainless steel sterile injectable vial filling line inside a WHO-GMP cleanroom"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="lg:col-span-5">
              <div className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                Strategic Network
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-primary)]">
                Scalable production anchored in India’s pharma corridors.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                Caritas Healthcare partners with six world-class manufacturing facilities across
                Gujarat (Vapi GIDC, Vatva, Kadi), Himachal Pradesh (Baddi), and Haryana (Panchkula)—
                allowing flexible batch sizing, diversified dosage technology, and resilient export
                continuity.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button to="/regulatory" variant="primary">
                  Quality & GMP Standards
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
                <Button to="/products" variant="outline">
                  Browse Formulations
                </Button>
              </div>
            </div>
          </div>

          {/* 6 Partner Plants Grid */}
          <div className="mt-16">
            <SectionHeading
              eyebrow="Plant Locations"
              title="Verified manufacturing partner hubs."
              description="Strategic facilities spanning three established Indian pharmaceutical manufacturing states."
            />

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {MANUFACTURING_PLANTS.map((plant, index) => (
                <ManufacturingCard
                  key={plant.id}
                  index={index}
                  city={plant.city}
                  state={plant.state}
                  focus={plant.focus}
                />
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Annual Dosage Capacity Section */}
      <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionHeading
                eyebrow="Dosage Capacities"
                title="Multi-format annual output built for institutional tenders."
                description="Combined annual capacities reported across Caritas Healthcare’s manufacturing capabilities."
              />

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                {DOSAGE_CAPACITIES.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-lg border border-[var(--color-border)] bg-white p-5"
                  >
                    <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                      {item.form}
                    </div>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-display tabular-nums text-2xl font-bold text-[var(--color-primary)]">
                        {item.capacityValue}
                      </span>
                      <span className="text-xs font-semibold text-[var(--color-accent)]">
                        {item.capacityUnit}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                      {item.summary}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-lg border border-[var(--color-border)] bg-white">
                <img
                  src={injectablesStudio}
                  alt="Sterile pharmaceutical vials and ampoules arranged in Swiss-grid alignment"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <div className="mt-4 flex items-start gap-3 rounded-lg border border-[var(--color-border)] bg-white p-5">
                <ShieldCheck aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-accent)]" />
                <p className="text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  Every batch is managed through documented quality assurance protocols and batch
                  traceability prior to international release.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
