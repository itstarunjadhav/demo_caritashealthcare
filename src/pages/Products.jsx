import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  X,
  LayoutGrid,
  Table2,
  ArrowRight,
  Info,
  SlidersHorizontal,
} from 'lucide-react';
import { PageHero } from '@/components/ui/PageHero';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/buttons';
import { Card } from '@/components/ui/card';
import { Input, Label } from '@/components/ui/form-controls';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { toast } from '@/components/ui/sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { ProductCard } from '@/components/cards/CardFamily';
import { DOSAGE_FORMS, PRODUCTS } from '@/data/products';
import { THERAPEUTIC_AREAS } from '@/data/therapeuticAreas';
import { cn } from '@/lib/utils';

export function Products() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [areaFilter, setAreaFilter] = useState(searchParams.get('area') || 'All');
  const [formFilter, setFormFilter] = useState(searchParams.get('form') || 'All');
  const [viewMode, setViewMode] = useState('table');
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const paramArea = searchParams.get('area');
    if (paramArea) setAreaFilter(paramArea);
    const paramForm = searchParams.get('form');
    if (paramForm) setFormFilter(paramForm);
    const paramQ = searchParams.get('q');
    if (paramQ !== null) setQuery(paramQ);
  }, [searchParams]);

  useEffect(() => {
    const next = {};
    if (query.trim()) next.q = query.trim();
    if (areaFilter !== 'All') next.area = areaFilter;
    if (formFilter !== 'All') next.form = formFilter;
    setSearchParams(next, { replace: true });
  }, [query, areaFilter, formFilter, setSearchParams]);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      if (areaFilter !== 'All' && item.therapeuticArea !== areaFilter) return false;
      if (formFilter !== 'All' && item.dosageForm !== formFilter) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.therapeuticArea.toLowerCase().includes(q) ||
        item.pharmacologicalClass.toLowerCase().includes(q) ||
        item.dosageForm.toLowerCase().includes(q) ||
        item.strength.toLowerCase().includes(q)
      );
    });
  }, [query, areaFilter, formFilter]);

  const clearFilters = () => {
    setQuery('');
    setAreaFilter('All');
    setFormFilter('All');
  };

  const hasActiveFilters = query.trim() !== '' || areaFilter !== 'All' || formFilter !== 'All';

  return (
    <>
      <PageHero
        eyebrow="Product Portfolio"
        title="Searchable global pharmaceutical catalog."
        description="Filter verified formulations by generic name, therapeutic area, dosage form, strength, or pharmacological class. Request regulatory dossiers directly from any listing."
        breadcrumbs={[{ label: 'Products' }]}
        meta={
          <div className="rounded-[var(--radius-lg)] border border-white/15 bg-white/8 p-5 backdrop-blur-sm">
            <div className="font-display tabular-nums text-3xl font-bold text-[var(--color-secondary)]">
              {PRODUCTS.length}
            </div>
            <div className="mt-1 text-xs font-semibold uppercase tracking-[0.12em] text-white/75">
              Core Formulations Indexed
            </div>
            <div className="mt-1 text-[11px] text-white/65">
              250+ total product registrations cited globally
            </div>
          </div>
        }
      />

      <section className="bg-[var(--color-surface)] py-12 lg:py-16">
        <Container>
          {/* Unified Library-Powered Filter Toolbar */}
          <Card className="p-5 shadow-[var(--shadow-sm)]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
              <div className="min-w-0 sm:col-span-2 lg:col-span-5">
                <Label htmlFor="product-search">Search Formulations</Label>
                <div className="relative">
                  <Search
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
                  />
                  <Input
                    id="product-search"
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="e.g., Meropenem, Amlodipine, Statin…"
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="min-w-0 lg:col-span-3">
                <Label htmlFor="filter-area">Therapeutic Area</Label>
                <Select value={areaFilter} onValueChange={setAreaFilter}>
                  <SelectTrigger id="filter-area">
                    <SelectValue placeholder="All 17 Segments" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All 17 Segments</SelectItem>
                    {THERAPEUTIC_AREAS.map((area) => (
                      <SelectItem key={area.slug} value={area.name}>
                        {area.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="min-w-0 lg:col-span-3">
                <Label htmlFor="filter-form">Dosage Form</Label>
                <Select value={formFilter} onValueChange={setFormFilter}>
                  <SelectTrigger id="filter-form">
                    <SelectValue placeholder="All Forms" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Forms</SelectItem>
                    {DOSAGE_FORMS.map((form) => (
                      <SelectItem key={form} value={form}>
                        {form}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="hidden items-end justify-end lg:col-span-1 lg:flex">
                <div
                  role="group"
                  aria-label="Results view mode"
                  className="inline-flex h-11 shrink-0 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-1"
                >
                  <button
                    type="button"
                    onClick={() => setViewMode('table')}
                    aria-label="Table view"
                    aria-pressed={viewMode === 'table'}
                    className={cn(
                      'inline-flex h-full items-center rounded-[var(--radius-sm)] px-2 transition-colors cursor-pointer',
                      viewMode === 'table'
                        ? 'bg-white text-[var(--color-primary)] shadow-[var(--shadow-xs)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
                    )}
                  >
                    <Table2 aria-hidden="true" className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('grid')}
                    aria-label="Card grid view"
                    aria-pressed={viewMode === 'grid'}
                    className={cn(
                      'inline-flex h-full items-center rounded-[var(--radius-sm)] px-2 transition-colors cursor-pointer',
                      viewMode === 'grid'
                        ? 'bg-white text-[var(--color-primary)] shadow-[var(--shadow-xs)]'
                        : 'text-[var(--color-text-muted)] hover:text-[var(--color-primary)]'
                    )}
                  >
                    <LayoutGrid aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Active Result Summary & Reset Control */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-border)] pt-3.5 text-xs text-[var(--color-text-secondary)]">
              <span className="inline-flex items-center gap-1.5" aria-live="polite">
                <SlidersHorizontal aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                Showing <strong className="tabular-nums text-[var(--color-primary)]">{filteredProducts.length}</strong> of{' '}
                <strong className="tabular-nums">{PRODUCTS.length}</strong> core formulations
              </span>
              <div className="flex items-center gap-3">
                <span className="hidden text-[var(--color-text-muted)] sm:inline">
                  Select any listing for specification & dossier details
                </span>
                {hasActiveFilters && (
                  <Button variant="secondary" size="xs" onClick={clearFilters}>
                    <X aria-hidden="true" className="h-3.5 w-3.5" />
                    Reset Filters
                  </Button>
                )}
              </div>
            </div>
          </Card>

          {/* Empty State */}
          {filteredProducts.length === 0 ? (
            <div className="mt-8 rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white p-12 text-center">
              <h2 className="font-display text-xl font-bold text-[var(--color-primary)]">
                No formulations matched your filters
              </h2>
              <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                Try clearing your search term or selecting a broader therapeutic segment.
              </p>
              <Button onClick={clearFilters} variant="primary" className="mt-6">
                Reset All Filters
              </Button>
            </div>
          ) : (
            <>
              {/* Desktop Table View */}
              {viewMode === 'table' && (
                <div className="mt-6 hidden overflow-hidden rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white lg:block">
                  <table className="w-full text-left text-sm">
                    <caption className="visually-hidden">
                      Caritas Healthcare filtered product portfolio ({filteredProducts.length} results)
                    </caption>
                    <thead className="border-b border-[var(--color-border)] bg-[var(--color-surface-elevated)] text-[11px] font-bold uppercase tracking-[0.1em] text-[var(--color-text-muted)]">
                      <tr>
                        <th scope="col" className="px-5 py-4">Generic Name</th>
                        <th scope="col" className="px-5 py-4">Strength</th>
                        <th scope="col" className="px-5 py-4">Dosage Form</th>
                        <th scope="col" className="px-5 py-4">Therapeutic Area</th>
                        <th scope="col" className="px-5 py-4">Pharmacological Class</th>
                        <th scope="col" className="px-5 py-4 text-right">Details</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--color-border)]">
                      {filteredProducts.map((item) => (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedProduct(item)}
                          className="cursor-pointer transition-colors hover:bg-[var(--color-primary-soft)]/45"
                        >
                          <td className="px-5 py-3.5 font-semibold text-[var(--color-primary)]">
                            {item.name}
                          </td>
                          <td className="px-5 py-3.5 tabular-nums text-xs text-[var(--color-text-secondary)]">
                            {item.strength}
                          </td>
                          <td className="px-5 py-3.5">
                            <Badge variant="navySoft">{item.dosageForm}</Badge>
                          </td>
                          <td className="px-5 py-3.5 text-xs font-medium text-[var(--color-text-primary)]">
                            {item.therapeuticArea}
                          </td>
                          <td className="px-5 py-3.5 text-xs text-[var(--color-text-secondary)]">
                            {item.pharmacologicalClass}
                          </td>
                          <td className="px-5 py-3.5 text-right">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedProduct(item);
                              }}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)] hover:text-[var(--color-primary)] cursor-pointer"
                            >
                              View
                              <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {/* Card Grid View (always rendered on tablet & mobile for zero horizontal overflow) */}
              <div
                className={cn(
                  'mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3',
                  viewMode === 'table' && 'lg:hidden'
                )}
              >
                {filteredProducts.map((item) => (
                  <ProductCard key={item.id} item={item} onSelect={setSelectedProduct} />
                ))}
              </div>
            </>
          )}

          {/* Data Hygiene Note */}
          <div className="mt-8 flex items-start gap-3 rounded-[var(--radius-md)] border border-[var(--color-border)] bg-white p-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
            <Info aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-accent)]" />
            <p>
              <strong className="text-[var(--color-primary)]">Portfolio Note:</strong> Official Caritas Healthcare disclosures cite 250+ global product registrations; this searchable catalog covers the core public formulations verified from{' '}
              <span className="font-medium">caritashealthcare.in/products</span>. Product availability and market registrations vary by country.
            </p>
          </div>
        </Container>
      </section>

      {/* Accessible Radix UI Specification Dialog */}
      <Dialog open={Boolean(selectedProduct)} onOpenChange={(isOpen) => !isOpen && setSelectedProduct(null)}>
        <DialogContent hideClose className="overflow-hidden p-0">
          {selectedProduct && (
            <>
              <DialogHeader className="bg-[var(--color-primary)] text-white">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap gap-2">
                      <Badge variant="gold">{selectedProduct.therapeuticArea}</Badge>
                      <Badge variant="outlineLight">{selectedProduct.dosageForm}</Badge>
                    </div>
                    <DialogTitle className="mt-3 text-white">{selectedProduct.name}</DialogTitle>
                    <DialogDescription className="sr-only">
                      Specification details for {selectedProduct.name}
                    </DialogDescription>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedProduct(null)}
                    aria-label="Close specification dialog"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] border border-white/25 text-white hover:bg-white/10 cursor-pointer"
                  >
                    <X aria-hidden="true" className="h-4 w-4" />
                  </button>
                </div>
              </DialogHeader>

              <div className="p-6">
                <dl className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[var(--radius-md)] bg-[var(--color-surface)] p-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                      Available Strength(s)
                    </dt>
                    <dd className="mt-1 tabular-nums text-sm font-bold text-[var(--color-primary)]">
                      {selectedProduct.strength}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-[var(--color-surface)] p-3.5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                      Dosage Form
                    </dt>
                    <dd className="mt-1 text-sm font-bold text-[var(--color-primary)]">
                      {selectedProduct.dosageForm}
                    </dd>
                  </div>
                  <div className="rounded-[var(--radius-md)] bg-[var(--color-surface)] p-3.5 sm:col-span-2">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
                      Pharmacological Class
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-[var(--color-primary)]">
                      {selectedProduct.pharmacologicalClass}
                    </dd>
                  </div>
                </dl>

                {selectedProduct.dataNote && (
                  <p className="mt-4 rounded-[var(--radius-md)] border border-[var(--color-secondary-border)] bg-[var(--color-secondary-soft)] px-3.5 py-2.5 text-xs text-[var(--color-warning)]">
                    <strong>Editorial QA Note:</strong> {selectedProduct.dataNote}
                  </p>
                )}

                <p className="mt-4 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  For territory availability, technical specifications, stability data, or export
                  registration dossiers, contact Caritas Healthcare’s business development team.
                </p>
              </div>

              <DialogFooter>
                <Button variant="outline" size="sm" onClick={() => setSelectedProduct(null)}>
                  Close
                </Button>
                <Link
                  to={`/contact?product=${encodeURIComponent(selectedProduct.name)}&inquiry=dossier`}
                  onClick={() => {
                    toast.success('Product added to inquiry', {
                      description: selectedProduct.name,
                    });
                    setSelectedProduct(null);
                  }}
                  className="inline-flex min-h-[38px] items-center gap-2 rounded-[var(--radius-md)] bg-[var(--color-primary)] px-5 py-2 text-xs font-semibold text-white shadow-[var(--shadow-button-primary)] hover:bg-[var(--color-primary-hover)]"
                >
                  Request Dossier / Quote
                  <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                </Link>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
