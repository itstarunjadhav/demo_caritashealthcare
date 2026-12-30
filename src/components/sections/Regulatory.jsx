import React from 'react';
import { ArrowRight, FileCheck2 } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Card } from '@/components/ui/card';
import { CertificationCard } from '@/components/cards/CardFamily';
import { REGULATORY_STANDARDS } from '@/data/company';

export function Regulatory() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Quality & Regulatory Excellence"
          title="Built around international GMP benchmarks and patient safety."
          description="Our manufacturing partnerships operate under rigorous quality management frameworks aligned with leading global regulatory authorities."
          action={
            <Button to="/regulatory" variant="outline">
              Regulatory Framework
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Button>
          }
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REGULATORY_STANDARDS.map((std) => (
            <CertificationCard
              key={std.code}
              code={std.code}
              jurisdiction={std.jurisdiction}
              description={std.description}
              className="bg-white"
            />
          ))}
        </div>

        <Card className="mt-6 flex flex-col items-start justify-between gap-4 p-6 sm:flex-row sm:items-center">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
              <FileCheck2 aria-hidden="true" className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-display text-sm font-bold text-[var(--color-primary)]">
                Pharmacovigilance & Adverse Event Reporting
              </h3>
              <p className="mt-0.5 max-w-2xl text-xs leading-relaxed text-[var(--color-text-secondary)]">
                Dedicated compliance note: individual site-specific GMP certificates and approval numbers are
                supplied directly during partner due diligence and regulatory dossier review.
              </p>
            </div>
          </div>
          <Button to="/regulatory#pharmacovigilance" variant="primary" size="sm" className="shrink-0">
            Safety & Reporting
          </Button>
        </Card>
      </Container>
    </section>
  );
}
