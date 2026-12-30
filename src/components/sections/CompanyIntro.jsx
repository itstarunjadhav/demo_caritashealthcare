import React from 'react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Separator } from '@/components/ui/form-controls';
import { ImageCard, InfoCard } from '@/components/cards/CardFamily';
import { AnimatedContent } from '@/components/reactbits/AnimatedContent';
import { COMPANY } from '@/data/company';
import injectablesImg from '@/assets/images/injectables-studio.jpg';

export function CompanyIntro({ labImage }) {
  const imageSrc = labImage || injectablesImg;
  const imageAlt = labImage
    ? 'Pharmaceutical quality assurance scientists inspecting sterile glass vials inside a modern cleanroom laboratory'
    : 'Sterile pharmaceutical glass vials and ampoules arranged in precision grid formation';

  return (
    <section className="relative bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <AnimatedContent distance={14} className="lg:col-span-5">
            <ImageCard
              src={imageSrc}
              alt={imageAlt}
              aspect="aspect-[4/3]"
              eyebrow={`Established ${COMPANY.foundedYear} · Ahmedabad, India`}
              title={`“${COMPANY.meaning}”`}
              description="The guiding principle behind Caritas Healthcare’s commitment to accessible, quality-assured medicines across continents."
            />
          </AnimatedContent>

          <AnimatedContent distance={14} delay={0.05} className="lg:col-span-7">
            <SectionHeading
              eyebrow="Who We Are"
              title="Reliable pharmaceutical supply engineered for international trust."
              description={COMPANY.summary}
            />

            <Separator className="my-8" />

            <div className="grid gap-4 sm:grid-cols-2">
              <InfoCard tone="elevated" className="p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Our Vision
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {COMPANY.vision}
                </p>
              </InfoCard>
              <InfoCard tone="elevated" className="p-5">
                <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Our Mission
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {COMPANY.mission}
                </p>
              </InfoCard>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Button to="/about" variant="arrow">
                Our Story & Leadership
              </Button>
              <Button to="/about#journey" variant="outline">
                View 2012–2025 Milestones
              </Button>
            </div>
          </AnimatedContent>
        </div>
      </Container>
    </section>
  );
}
