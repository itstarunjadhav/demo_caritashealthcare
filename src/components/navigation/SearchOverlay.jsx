import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, ArrowRight, FileText, Layers, Pill } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { PRODUCTS } from '@/data/products';
import { THERAPEUTIC_AREAS } from '@/data/therapeuticAreas';

const QUICK_PAGES = [
  { label: 'About Caritas Healthcare', to: '/about', desc: 'Story, leadership & 2012–2025 milestones' },
  { label: 'Global Pharma Solutions', to: '/global-solutions', desc: 'Interactive map, hubs & 6 offices' },
  { label: 'Product Portfolio', to: '/products', desc: 'Searchable catalog of verified formulations' },
  { label: 'Manufacturing Capabilities', to: '/manufacturing', desc: '6 Indian plants & dosage capacities' },
  { label: 'Regulatory Excellence', to: '/regulatory', desc: 'WHO-GMP, EU-GMP, USFDA, MHRA-UK, ANVISA' },
  { label: 'Insights & News', to: '/insights', desc: 'Verified 2023–2026 events & recognition' },
  { label: 'Contact & Inquiries', to: '/contact', desc: 'Global B2B partnership & dossier requests' },
];

export function SearchOverlay({ open, onOpenChange }) {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return { pages: QUICK_PAGES.slice(0, 5), segments: THERAPEUTIC_AREAS.slice(0, 4), products: PRODUCTS.slice(0, 4) };
    }
    return {
      pages: QUICK_PAGES.filter(
        (p) => p.label.toLowerCase().includes(q) || p.desc.toLowerCase().includes(q)
      ).slice(0, 4),
      segments: THERAPEUTIC_AREAS.filter(
        (s) => s.name.toLowerCase().includes(q) || s.category.toLowerCase().includes(q)
      ).slice(0, 4),
      products: PRODUCTS.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.therapeuticArea.toLowerCase().includes(q) ||
          p.pharmacologicalClass.toLowerCase().includes(q)
      ).slice(0, 6),
    };
  }, [query]);

  const go = (to) => {
    onOpenChange(false);
    setQuery('');
    navigate(to);
  };

  const totalCount = results.pages.length + results.segments.length + results.products.length;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent hideClose className="w-[min(94vw,40rem)] overflow-hidden p-0">
        <DialogHeader className="sr-only">
          <DialogTitle>Quick Search</DialogTitle>
          <DialogDescription>Search Caritas Healthcare pages, therapeutic segments, and products.</DialogDescription>
        </DialogHeader>

        <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
          <Search aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-text-muted)]" />
          <input
            autoFocus
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search formulations, therapeutic segments, or pages…"
            aria-label="Search site"
            className="h-9 flex-1 bg-transparent text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
          />
          <kbd className="hidden rounded-[var(--radius-sm)] border border-[var(--color-border)] bg-[var(--color-surface)] px-2 py-0.5 text-[11px] font-semibold text-[var(--color-text-muted)] sm:inline">
            ESC
          </kbd>
        </div>

        <div className="subtle-scroll max-h-[60vh] overflow-y-auto p-3">
          {totalCount === 0 ? (
            <div className="py-10 text-center text-sm text-[var(--color-text-muted)]">
              No results found for “{query}”.
            </div>
          ) : (
            <div className="space-y-4">
              {results.products.length > 0 && (
                <div>
                  <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Formulations
                  </div>
                  <ul className="space-y-0.5">
                    {results.products.map((item) => (
                      <li key={item.id}>
                        <button
                          type="button"
                          onClick={() => go(`/products?q=${encodeURIComponent(item.name)}`)}
                          className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--color-surface)] cursor-pointer"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <Pill aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                            <div className="min-w-0">
                              <div className="truncate text-sm font-semibold text-[var(--color-primary)]">
                                {item.name}
                              </div>
                              <div className="truncate text-xs text-[var(--color-text-muted)]">
                                {item.therapeuticArea} · {item.dosageForm} · {item.strength}
                              </div>
                            </div>
                          </div>
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.segments.length > 0 && (
                <div>
                  <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Therapeutic Segments
                  </div>
                  <ul className="space-y-0.5">
                    {results.segments.map((seg) => (
                      <li key={seg.slug}>
                        <button
                          type="button"
                          onClick={() => go(`/therapeutic-segments/${seg.slug}`)}
                          className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--color-surface)] cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <Layers aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-accent)]" />
                            <div>
                              <div className="text-sm font-semibold text-[var(--color-primary)]">{seg.name}</div>
                              <div className="text-xs text-[var(--color-text-muted)]">{seg.category}</div>
                            </div>
                          </div>
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {results.pages.length > 0 && (
                <div>
                  <div className="px-3 pb-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-text-muted)]">
                    Pages
                  </div>
                  <ul className="space-y-0.5">
                    {results.pages.map((page) => (
                      <li key={page.to}>
                        <button
                          type="button"
                          onClick={() => go(page.to)}
                          className="flex w-full items-center justify-between gap-3 rounded-[var(--radius-md)] px-3 py-2.5 text-left transition-colors hover:bg-[var(--color-surface)] cursor-pointer"
                        >
                          <div className="flex items-center gap-2.5">
                            <FileText aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-primary)]" />
                            <div>
                              <div className="text-sm font-semibold text-[var(--color-primary)]">{page.label}</div>
                              <div className="text-xs text-[var(--color-text-muted)]">{page.desc}</div>
                            </div>
                          </div>
                          <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)]" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
