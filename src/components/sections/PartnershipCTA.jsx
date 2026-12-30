import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { MolecularPattern } from '@/components/visuals/MolecularPattern';
import { COMPANY } from '@/data/company';

export function PartnershipCTA() {
  return (
    <section className="bg-[var(--color-surface)] py-16 lg:py-24">
      <Container>
        <SpotlightCard
          className="rounded-[var(--radius-2xl)] bg-[var(--color-primary)] text-white shadow-[var(--shadow-lg)]"
          spotlightColor="rgba(255, 199, 44, 0.14)"
        >
          <div className="swiss-grid-dark relative grid items-center gap-8 overflow-hidden p-8 sm:p-12 lg:grid-cols-12 lg:p-16">
            <MolecularPattern
              stroke="#FFFFFF"
              className="absolute -right-8 -top-6 h-56 w-auto opacity-35"
            />
            <div className="lg:col-span-8">
              <div className="mb-3 inline-flex items-center gap-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
                <span aria-hidden="true" className="inline-block h-[2px] w-6 bg-[var(--color-secondary)]" />
                Global Partnerships
              </div>
              <h2 className="font-display text-[clamp(1.75rem,3vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.025em] text-white">
                Ready to expand access in your regional market?
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80">
                Connect with our international business development and regulatory teams to discuss
                product registrations, territory distribution, institutional tenders, or strategic
                manufacturing collaboration.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:flex-col lg:items-end">
              <Button to="/contact" variant="gold" size="lg" className="w-full sm:w-auto lg:w-full">
                Start a Partnership Inquiry
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
              <Button
                href={`mailto:${COMPANY.email}`}
                variant="outlineLight"
                size="lg"
                className="w-full sm:w-auto lg:w-full"
              >
                <Mail aria-hidden="true" className="h-4 w-4" />
                {COMPANY.email}
              </Button>
            </div>
          </div>
        </SpotlightCard>
      </Container>
    </section>
  );
}
