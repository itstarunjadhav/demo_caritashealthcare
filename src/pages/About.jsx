import React from 'react';
import { ArrowRight, HeartHandshake, Milestone, UserCheck } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/card';
import { FeatureCard, ImageCard, InfoCard } from '@/components/cards/CardFamily';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { COMPANY, CSR_PILLARS, LEADERSHIP, MILESTONES } from '@/data/company';
import aboutScientists from '@/assets/images/about-scientists.jpg';

export function About() {
  return (
    <>
      <PageHero
        eyebrow="About Caritas Healthcare"
        title="Enhancing lives through reliable global pharmaceuticals."
        description={COMPANY.summary}
        breadcrumbs={[{ label: 'About Us' }]}
        meta={
          <div className="rounded-lg border border-white/15 bg-white/8 p-5 backdrop-blur-sm">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
              Name Origin
            </div>
            <div className="mt-1 font-display text-xl font-bold text-white">
              “{COMPANY.meaning}”
            </div>
            <div className="mt-1 text-xs text-white/70">
              Incorporated {COMPANY.foundedYear} · Ahmedabad, Gujarat
            </div>
          </div>
        }
      />

      {/* Vision, Mission & Editorial Photo */}
      <section className="bg-white py-20 lg:py-24">
        <Container>
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ImageCard
                src={aboutScientists}
                alt="Pharmaceutical quality assurance scientists reviewing sterile formulations in a sunlit cleanroom"
                aspect="aspect-[4/3]"
                eyebrow="Quality Culture"
                title="Science, compliance, and global stewardship"
              />
            </div>

            <div className="space-y-8 lg:col-span-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-accent)]">
                  Our Story
                </div>
                <h2 className="mt-2 font-display text-3xl font-bold text-[var(--color-primary)]">
                  From Ahmedabad to five continents.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  Since 2012, Caritas Healthcare has built long-term partnerships with six
                  Indian manufacturing plants and established regional subsidiaries across Latin
                  America and Asia-Pacific. Today, our 150+ professionals coordinate over 250
                  product registrations serving regulated, semi-regulated, and emerging healthcare
                  systems worldwide.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <InfoCard tone="surface" className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                    Vision
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]">
                    {COMPANY.vision}
                  </p>
                </InfoCard>
                <InfoCard tone="surface" className="p-5">
                  <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                    Mission
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-primary)]">
                    {COMPANY.mission}
                  </p>
                </InfoCard>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Our Journey / Milestones */}
      <section id="journey" className="border-y border-[var(--color-border)] bg-[var(--color-surface)] py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Journey"
            title="Expansion milestones (2012–2025)."
            description="Key verified corporate and international subsidiary milestones published by Caritas Healthcare."
          />

          <ol className="mt-12 grid gap-px overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-border)] md:grid-cols-2 lg:grid-cols-3">
            {MILESTONES.map((item) => (
              <li
                key={`${item.year}-${item.title}`}
                className="flex flex-col justify-between bg-white p-6 sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-display tabular-nums text-3xl font-bold text-[var(--color-primary)]">
                      {item.year}
                    </span>
                    <Milestone aria-hidden="true" className="h-4 w-4 text-[var(--color-accent)]" />
                  </div>
                  <div className="mt-2 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                    {item.location}
                  </div>
                  <h3 className="mt-3 font-display text-lg font-bold text-[var(--color-primary)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {item.detail}
                  </p>
                </div>
                <div className="mt-6 h-[2px] w-10 bg-[var(--color-secondary)]" aria-hidden="true" />
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Verified Leadership Team */}
      <section id="leadership" className="bg-white py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Leadership"
            title="Executive guidance rooted in pharmaceutical and industrial rigor."
            description="Leadership profiles verified directly from Caritas Healthcare’s corporate team page."
          />

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {LEADERSHIP.map((leader) => (
              <Card
                key={leader.name}
                className="flex flex-col justify-between bg-[var(--color-surface-elevated)] p-7"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-md bg-[var(--color-primary)] font-display text-lg font-bold text-[var(--color-secondary)]">
                      {leader.initials}
                    </div>
                    <UserCheck aria-hidden="true" className="h-4 w-4 text-[var(--color-accent)]" />
                  </div>
                  <h3 className="mt-6 font-display text-xl font-bold text-[var(--color-primary)]">
                    {leader.name}
                  </h3>
                  <div className="mt-1 text-sm font-semibold text-[var(--color-accent)]">
                    {leader.role}
                  </div>
                  <Badge variant="navySoft" className="mt-3">
                    {leader.experience}
                  </Badge>
                  <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                    {leader.bio}
                  </p>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* CSR — Caritas Healthcare Foundation */}
      <section id="csr" className="border-t border-[var(--color-border)] bg-[var(--color-surface)] py-20 lg:py-24">
        <Container>
          <SectionHeading
            eyebrow="Corporate Social Responsibility"
            title="Caritas Healthcare Foundation."
            description="Guided by our name’s meaning—Love for Humankind—Caritas contributes to community health, senior care, and inclusive social support programs."
            action={
              <Button to="/contact?inquiry=general" variant="outline">
                Connect With Our Team
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            }
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {CSR_PILLARS.map((pillar) => (
              <FeatureCard
                key={pillar.title}
                icon={HeartHandshake}
                title={pillar.title}
                description={pillar.description}
                className="bg-white"
              />
            ))}
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
