import React from 'react';
import { Globe2, Phone, Mail, Warehouse, ArrowRight, Truck } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { FeatureCard, GlobalPresenceCard } from '@/components/cards/CardFamily';
import { GlobalPresence } from '@/components/sections/GlobalPresence';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { GLOBAL_OFFICES, REGIONAL_DISTRIBUTION } from '@/data/company';

const HUB_SPOKE_PILLARS = [
  {
    icon: Globe2,
    title: 'Global Commercial Coordination',
    detail: 'Ahmedabad global HQ paired with our Singapore international commercial hub to streamline licensing, trade compliance, and cross-border agreements.',
  },
  {
    icon: Warehouse,
    title: 'Regional Warehousing Hubs',
    detail: 'Dedicated storage and distribution presence in India, Mexico, and Ecuador supporting timely replenishment across high-demand LATAM corridors.',
  },
  {
    icon: Truck,
    title: 'End-to-End Export Logistics',
    detail: 'Cold-chain and ambient pharmaceutical shipping backed by 25+ years of combined team experience in international export documentation.',
  },
];

export function GlobalSolutions() {
  return (
    <>
      <PageHero
        eyebrow="Global Pharma Solutions"
        title="Hub-and-spoke distribution across regulated and emerging markets."
        description="Combining Indian manufacturing strength with regional commercial hubs, warehousing, and market-specific regulatory coordination across 20+ countries."
        breadcrumbs={[
          { label: 'Our Expertise', to: '/global-solutions' },
          { label: 'Global Pharma Solutions' },
        ]}
      />

      {/* Hub-and-Spoke Overview */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Operating Model"
            title="Built to reduce lead times and regulatory friction."
            description="Our regional architecture connects six Indian partner plants with on-the-ground subsidiaries and local distribution networks."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {HUB_SPOKE_PILLARS.map((pillar) => (
              <FeatureCard
                key={pillar.title}
                icon={pillar.icon}
                title={pillar.title}
                description={pillar.detail}
              />
            ))}
          </div>

          {/* Regional Share Horizontal Bar Visualization */}
          <div className="mt-12 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 sm:p-8">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Strategic Market Distribution
                </div>
                <h3 className="mt-1 font-display text-xl font-bold text-[var(--color-primary)]">
                  Verified regional share breakdown
                </h3>
              </div>
              <span className="text-xs text-[var(--color-text-muted)]">
                Source: Caritas Healthcare Global Pharma Solution page
              </span>
            </div>

            <div className="mt-6 flex h-5 w-full overflow-hidden rounded-sm">
              {REGIONAL_DISTRIBUTION.map((r) => (
                <div
                  key={r.id}
                  style={{ width: `${r.share}%`, backgroundColor: r.color }}
                  title={`${r.label}: ${r.share}%`}
                />
              ))}
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REGIONAL_DISTRIBUTION.map((r) => (
                <div key={r.id} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-1 h-3 w-3 shrink-0 rounded-sm"
                    style={{ backgroundColor: r.color }}
                  />
                  <div>
                    <div className="font-display tabular-nums text-sm font-bold text-[var(--color-primary)]">
                      {r.share}% — {r.shortLabel}
                    </div>
                    <div className="text-xs text-[var(--color-text-secondary)]">
                      {r.countries.length} markets listed
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      {/* Interactive World Map */}
      <div id="footprint">
        <GlobalPresence showHeader={true} />
      </div>

      {/* Verified 6 Global Offices Directory */}
      <section id="offices" className="bg-white py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="International Directory"
            title="Headquarters & subsidiary offices."
            description="Six verified legal entities across India, Latin America, the Caribbean, and Asia-Pacific."
            action={
              <Button to="/contact" variant="primary">
                Contact Regional Team
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            }
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {GLOBAL_OFFICES.map((office) => (
              <GlobalPresenceCard
                key={office.id}
                office={office}
                footer={
                  <>
                    {office.phone ? (
                      <a
                        href={office.phoneHref}
                        className="flex items-center gap-2 font-medium text-[var(--color-primary)] tabular-nums hover:text-[var(--color-accent)]"
                      >
                        <Phone aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                        {office.phone}
                      </a>
                    ) : (
                      <span className="flex items-center gap-2 text-[var(--color-text-muted)]">
                        <Phone aria-hidden="true" className="h-3.5 w-3.5 opacity-50" />
                        Direct phone via Ahmedabad HQ
                      </span>
                    )}

                    {office.email ? (
                      <a
                        href={office.emailHref}
                        className="flex items-center gap-2 font-medium text-[var(--color-primary)] hover:text-[var(--color-accent)]"
                      >
                        <Mail aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                        {office.email}
                      </a>
                    ) : (
                      <span className="flex items-center gap-2 text-[var(--color-text-muted)]">
                        <Mail aria-hidden="true" className="h-3.5 w-3.5 opacity-50" />
                        Email via info@caritashealthcare.in
                      </span>
                    )}
                  </>
                }
              />
            ))}
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
