import React from 'react';
import { FileText, AlertCircle, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { CertificationCard } from '@/components/cards/CardFamily';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/accordion';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { REGULATORY_METRICS, REGULATORY_STANDARDS } from '@/data/company';

export function Regulatory() {
  return (
    <>
      <PageHero
        eyebrow="Regulatory Excellence"
        title="Uncompromising quality standards and pharmacovigilance governance."
        description="Caritas Healthcare’s partner network aligns manufacturing and documentation systems with major international regulatory frameworks."
        breadcrumbs={[
          { label: 'Our Expertise', to: '/global-solutions' },
          { label: 'Regulatory Excellence' },
        ]}
      />

      {/* Metrics Strip */}
      <section className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-12">
        <Container>
          <div className="grid gap-6 sm:grid-cols-3">
            {REGULATORY_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="rounded-lg border border-[var(--color-border)] bg-white p-6"
              >
                <div className="font-display tabular-nums text-3xl font-bold text-[var(--color-primary)]">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-semibold uppercase tracking-[0.1em] text-[var(--color-text-secondary)]">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Regulatory Standards Grid */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="International Frameworks"
            title="Global regulatory benchmarks referenced across our operations."
            description="We do not publish generic downloadable certificate badges without plant-specific verification. Official facility GMP documents are supplied directly during regulatory due diligence."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {REGULATORY_STANDARDS.map((std) => (
              <CertificationCard
                key={std.code}
                code={std.code}
                title={std.title}
                jurisdiction={std.jurisdiction}
                description={std.description}
              />
            ))}
          </div>

          {/* Regulatory & Quality Assurance FAQ (Radix Accordion) */}
          <div className="mt-14 rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-6 sm:p-8">
            <h2 className="font-display text-xl font-bold text-[var(--color-primary)]">
              Compliance & Documentation FAQs
            </h2>
            <Accordion type="single" collapsible className="mt-4">
              <AccordionItem value="certs">
                <AccordionTrigger>How are partner facility GMP certificates shared?</AccordionTrigger>
                <AccordionContent>
                  Site-specific GMP certificates, audit documentation, and batch qualification records
                  are supplied directly during partner due diligence and regulatory dossier review rather
                  than publishing generic downloadable badge graphics.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="pv">
                <AccordionTrigger>How should adverse events or product quality complaints be reported?</AccordionTrigger>
                <AccordionContent>
                  Healthcare professionals, distributors, and patients can submit structured safety reports
                  through Caritas Healthcare’s official Pharmacovigilance portal linked below or contact
                  our Ahmedabad quality assurance desk via info@caritashealthcare.in.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="dossiers">
                <AccordionTrigger>Does Caritas support country-specific registration dossiers?</AccordionTrigger>
                <AccordionContent>
                  Yes. Caritas coordinates regulatory submissions and product dossiers across Latin America,
                  Africa, Asia Pacific, and CIS markets alongside its local subsidiaries and distribution partners.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </Container>
      </section>

      {/* Pharmacovigilance & Patient Safety */}
      <section
        id="pharmacovigilance"
        className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-20 lg:py-24"
      >
        <Container>
          <div className="grid gap-8 rounded-xl border border-[var(--color-border)] bg-white p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <div className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent-red)]">
                <AlertCircle aria-hidden="true" className="h-4 w-4" />
                Patient Safety & Pharmacovigilance
              </div>
              <h2 className="font-display text-2xl font-bold text-[var(--color-primary)] sm:text-3xl">
                Monitoring medicine safety throughout the product lifecycle.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                Caritas Healthcare maintains dedicated adverse event reporting and product quality
                complaint channels covering event source, patient details, clinical findings, and
                concomitant medications. Healthcare professionals, partners, and patients can
                submit safety reports directly via the official portal or through our Ahmedabad QA desk.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Button
                  href="https://caritashealthcare.in/patient-safety-and-pharmacovigilance"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  Official Adverse Event Form
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Button>
                <Button to="/contact?inquiry=regulatory" variant="outline">
                  Contact Regulatory Team
                </Button>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] p-6 lg:col-span-4">
              <div>
                <FileText aria-hidden="true" className="h-5 w-5 text-[var(--color-primary)]" />
                <h3 className="mt-4 font-display text-base font-bold text-[var(--color-primary)]">
                  Documented Compliance Integrity
                </h3>
                <ul className="mt-3 space-y-2 text-xs text-[var(--color-text-secondary)]">
                  <li>• Batch-level quality control traceability</li>
                  <li>• Regulatory dossier compilation support</li>
                  <li>• Adverse event intake & escalation workflows</li>
                  <li>• Product quality complaint investigation</li>
                </ul>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
