import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/buttons';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ProductCard } from '@/components/cards/CardFamily';
import { PRODUCTS } from '@/data/products';

const FEATURED_TABS = [
  'Infectious Diseases',
  'Cardiology',
  'Virology',
  'Oncology',
  'Anaesthesiology',
];

export function ProductShowcase() {
  const navigate = useNavigate();

  return (
    <section className="bg-[var(--color-surface)] py-20 lg:py-28">
      <Container>
        <SectionHeading
          eyebrow="Product Portfolio"
          title="Precision formulations ready for global registration."
          description={`Caritas manages 250+ global product registrations. Below is a curated preview from our ${PRODUCTS.length} verified core catalog listings—explore the full portfolio with live search and multi-facet filters.`}
          action={
            <Button to="/products" variant="primary">
              <Search aria-hidden="true" className="h-4 w-4" />
              Search Full Portfolio
            </Button>
          }
        />

        <Tabs defaultValue={FEATURED_TABS[0]} className="mt-10">
          <div className="overflow-x-auto pb-1">
            <TabsList className="bg-white">
              {FEATURED_TABS.map((tab) => (
                <TabsTrigger key={tab} value={tab}>
                  {tab}
                </TabsTrigger>
              ))}
            </TabsList>
          </div>

          {FEATURED_TABS.map((tab) => {
            const items = PRODUCTS.filter((p) => p.therapeuticArea === tab).slice(0, 6);
            return (
              <TabsContent key={tab} value={tab}>
                {/* Desktop Precision Table inside shared Card */}
                <Card className="hidden overflow-hidden p-0 lg:block">
                  <table className="w-full text-left text-sm">
                    <caption className="visually-hidden">
                      Selected {tab} pharmaceutical formulations
                    </caption>
                    <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                      <tr>
                        <th scope="col" className="px-6 py-4">Generic Name</th>
                        <th scope="col" className="px-6 py-4">Strength</th>
                        <th scope="col" className="px-6 py-4">Dosage Form</th>
                        <th scope="col" className="px-6 py-4">Pharmacological Class</th>
                        <th scope="col" className="px-6 py-4 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border)]">
                      {items.map((item) => (
                        <tr
                          key={item.id}
                          className="transition-colors hover:bg-[var(--color-surface-elevated)]"
                        >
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
                              Inquire
                              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </Link>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </Card>

                {/* Tablet / Mobile Shared ProductCard Grid */}
                <div className="grid gap-3 sm:grid-cols-2 lg:hidden">
                  {items.map((item) => (
                    <ProductCard
                      key={item.id}
                      item={item}
                      onSelect={(p) => navigate(`/products?q=${encodeURIComponent(p.name)}`)}
                    />
                  ))}
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <p className="text-xs text-[var(--color-text-muted)]">
                    Showing up to 6 featured formulations in{' '}
                    <strong className="text-[var(--color-primary)]">{tab}</strong>.
                  </p>
                  <Button
                    to={`/products?area=${encodeURIComponent(tab)}`}
                    variant="outline"
                    size="sm"
                  >
                    View all {tab} products
                    <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </TabsContent>
            );
          })}
        </Tabs>
      </Container>
    </section>
  );
}
