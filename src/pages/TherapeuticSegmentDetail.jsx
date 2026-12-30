import React from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/buttons';
import { Card } from '@/components/ui/card';
import { ProductCard } from '@/components/cards/CardFamily';
import { PartnershipCTA } from '@/components/sections/PartnershipCTA';
import { THERAPEUTIC_AREAS } from '@/data/therapeuticAreas';
import { PRODUCTS } from '@/data/products';

export function TherapeuticSegmentDetail() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const area = THERAPEUTIC_AREAS.find((item) => item.slug === slug);

  if (!area) {
    return (
      <section className="py-36">
        <Container className="text-center">
          <h1 className="font-display text-3xl font-bold text-[var(--color-primary)]">
            Therapeutic segment not found
          </h1>
          <p className="mt-3 text-sm text-[var(--color-text-secondary)]">
            Browse all 17 verified therapeutic segments in our directory.
          </p>
          <Button to="/therapeutic-segments" variant="primary" className="mt-6">
            Back to Therapeutic Segments
          </Button>
        </Container>
      </section>
    );
  }

  const items = PRODUCTS.filter((p) => p.therapeuticArea === area.name);
  const forms = Array.from(new Set(items.map((p) => p.dosageForm)));

  return (
    <>
      <PageHero
        eyebrow={area.category}
        title={area.name}
        description={area.description}
        breadcrumbs={[
          { label: 'Therapeutic Segments', to: '/therapeutic-segments' },
          { label: area.name },
        ]}
        meta={
          <div className="rounded-lg border border-white/15 bg-white/8 p-5 backdrop-blur-sm">
            <div className="font-display tabular-nums text-3xl font-bold text-[var(--color-secondary)]">
              {items.length}
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
              Core Listed Formulations
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {forms.map((form) => (
                <Badge key={form} variant="outlineLight">
                  {form}
                </Badge>
              ))}
            </div>
          </div>
        }
      />

      <section className="bg-white py-16 lg:py-24">
        <Container>
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <Link
              to="/therapeutic-segments"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-primary)] hover:text-[var(--color-accent)]"
            >
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              All 17 Therapeutic Segments
            </Link>
            <Button
              to={`/products?area=${encodeURIComponent(area.name)}`}
              variant="outline"
              size="sm"
            >
              Open in Product Search
              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>
          </div>

          {/* Desktop Table */}
          <Card className="hidden overflow-hidden p-0 md:block">
            <table className="w-full text-left text-sm">
              <caption className="visually-hidden">
                {area.name} product portfolio formulations
              </caption>
              <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                <tr>
                  <th scope="col" className="px-6 py-4">Generic Name</th>
                  <th scope="col" className="px-6 py-4">Strength</th>
                  <th scope="col" className="px-6 py-4">Dosage Form</th>
                  <th scope="col" className="px-6 py-4">Pharmacological Class</th>
                  <th scope="col" className="px-6 py-4 text-right">Dossier</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--color-border)]">
                {items.map((item) => (
                  <tr key={item.id} className="hover:bg-[var(--color-surface-elevated)]">
                    <td className="px-6 py-4 font-semibold text-[var(--color-primary)]">
                      {item.name}
                    </td>
                    <td className="px-6 py-4 tabular-nums text-[var(--color-text-secondary)]">
                      {item.strength}
                    </td>
                    <td className="px-6 py-4">
                      <Badge variant="navySoft">{item.dosageForm}</Badge>
                    </td>
                    <td className="px-6 py-4 text-[var(--color-text-secondary)]">
                      {item.pharmacologicalClass}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Link
                        to={`/contact?product=${encodeURIComponent(item.name)}&inquiry=dossier`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-primary)]"
                      >
                        Request
                        <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>

          {/* Mobile Shared ProductCards */}
          <div className="grid gap-3 md:hidden">
            {items.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                onSelect={(p) => navigate(`/products?q=${encodeURIComponent(p.name)}`)}
              />
            ))}
          </div>
        </Container>
      </section>

      <PartnershipCTA />
    </>
  );
}
