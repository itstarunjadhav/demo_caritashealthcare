import React from 'react';
import { Factory, MapPin } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/Badge';
import { Separator } from '@/components/ui/form-controls';
import { DOSAGE_CAPACITIES, MANUFACTURING_PLANTS } from '@/data/company';
import injectablesImg from '@/assets/images/injectables-studio.jpg';

export function Manufacturing({ cleanroomImage }) {
  const visual = cleanroomImage || injectablesImg;

  return (
    <section className="bg-white py-20 lg:py-28">
      <Container>
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <SectionHeading
              eyebrow="Manufacturing Capabilities"
              title="Six strategic Indian manufacturing partnerships engineered for scale."
              description="Our partner facilities across Gujarat, Himachal Pradesh, and Haryana operate advanced oral solid, sterile injectable, liquid, sachet, and topical lines aligned with global GMP expectations."
            />
          </div>
          <div className="lg:col-span-5 lg:justify-self-end">
            <Button to="/manufacturing" variant="arrow">
              Explore Manufacturing Network
            </Button>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <Card className="overflow-hidden rounded-[var(--radius-xl)] bg-[var(--color-surface)] p-0 lg:col-span-7">
            <img
              src={visual}
              alt={
                cleanroomImage
                  ? 'Automated sterile injectable filling line inside a WHO-GMP pharmaceutical manufacturing cleanroom'
                  : 'Sterile glass vials and ampoules arranged in Swiss-grid alignment'
              }
              className="aspect-[16/10] h-full w-full object-cover"
              loading="lazy"
            />
          </Card>

          <Card className="flex flex-col justify-between bg-[var(--color-surface)] p-6 sm:p-7 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
                <Factory aria-hidden="true" className="h-4 w-4" />
                Verified Partner Plant Locations
              </div>
              <ul className="mt-5 divide-y divide-[var(--color-border)]">
                {MANUFACTURING_PLANTS.map((plant) => (
                  <li
                    key={plant.id}
                    className="flex items-start justify-between gap-3 py-3 first:pt-0 last:pb-0"
                  >
                    <div>
                      <div className="text-sm font-bold text-[var(--color-primary)]">
                        {plant.city}
                      </div>
                      <div className="text-xs text-[var(--color-text-secondary)]">
                        {plant.focus}
                      </div>
                    </div>
                    <Badge variant="neutral" className="shrink-0 bg-white">
                      <MapPin aria-hidden="true" className="h-3 w-3 text-[var(--color-accent)]" />
                      {plant.state === 'Himachal Pradesh'
                        ? 'HP'
                        : plant.state === 'Haryana'
                          ? 'HR'
                          : 'GJ'}
                    </Badge>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Separator className="my-4" />
              <p className="text-xs text-[var(--color-text-muted)]">
                2 plants located in Vapi GIDC (Gujarat), alongside strategic sites in Vatva, Kadi, Baddi, and Panchkula.
              </p>
            </div>
          </Card>
        </div>

        {/* Dosage Capacities Hairline Ledger */}
        <Card className="mt-10 grid gap-px overflow-hidden bg-[var(--color-border)] p-0 sm:grid-cols-2 lg:grid-cols-3">
          {DOSAGE_CAPACITIES.map((item) => (
            <div
              key={item.id}
              className="flex flex-col justify-between bg-white p-6 transition-colors hover:bg-[var(--color-surface-elevated)]"
            >
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                  {item.form}
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-display tabular-nums text-3xl font-bold tracking-tight text-[var(--color-primary)]">
                    {item.capacityValue}
                  </span>
                  <span className="text-xs font-semibold text-[var(--color-accent)]">
                    {item.capacityUnit}
                  </span>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                {item.summary}
              </p>
            </div>
          ))}
        </Card>
      </Container>
    </section>
  );
}
