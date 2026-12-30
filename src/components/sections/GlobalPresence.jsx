import React, { useMemo, useState } from 'react';
import { geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import worldData from 'world-atlas/countries-110m.json';
import { MapPin, ArrowRight, Warehouse } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import {
  GLOBAL_OFFICES,
  MAP_COUNTRY_REGIONS,
  REGIONAL_DISTRIBUTION,
} from '@/data/company';
import { cn } from '@/lib/utils';

const MAP_WIDTH = 960;
const MAP_HEIGHT = 480;

export function GlobalPresence({ showHeader = true }) {
  const [activeRegionId, setActiveRegionId] = useState('latam');
  const [selectedOffice, setSelectedOffice] = useState(GLOBAL_OFFICES[1]); // Mexico default highlight

  const { countries, pathGenerator, projection } = useMemo(() => {
    const geo = feature(worldData, worldData.objects.countries);
    const proj = geoNaturalEarth1().fitExtent(
      [
        [18, 18],
        [MAP_WIDTH - 18, MAP_HEIGHT - 18],
      ],
      geo
    );
    return {
      countries: geo.features.filter((f) => String(f.id) !== '010'), // omit Antarctica for crisp corporate focus
      pathGenerator: geoPath().projection(proj),
      projection: proj,
    };
  }, []);

  const hqPoint = projection(GLOBAL_OFFICES[0].coordinates);
  const activeRegion =
    REGIONAL_DISTRIBUTION.find((r) => r.id === activeRegionId) || REGIONAL_DISTRIBUTION[0];

  const handleSelectRegion = (regionId) => {
    setActiveRegionId(regionId);
    const match = GLOBAL_OFFICES.find((office) => office.region === regionId);
    if (match) setSelectedOffice(match);
  };

  return (
    <section
      id="global-presence"
      className="relative overflow-hidden bg-[var(--color-primary)] py-20 text-white lg:py-28"
    >
      <div className="swiss-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <Container className="relative z-10">
        {showHeader && (
          <SectionHeading
            theme="dark"
            eyebrow="Global Presence"
            title="Strategic hubs connecting India to high-growth markets."
            description="Interactive view of Caritas Healthcare’s regional market share, legal subsidiaries, warehousing hubs, and distribution corridors across 20+ countries."
            action={
              <Button to="/global-solutions" variant="gold">
                Global Pharma Solutions
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </Button>
            }
          />
        )}

        {/* Regional Share Selector Tabs */}
        <div className="mt-10 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {REGIONAL_DISTRIBUTION.map((region) => {
            const isActive = region.id === activeRegionId;
            return (
              <button
                key={region.id}
                type="button"
                onClick={() => handleSelectRegion(region.id)}
                className={cn(
                  'flex flex-col rounded-lg border p-4 text-left transition-all duration-200 cursor-pointer',
                  isActive
                    ? 'border-[var(--color-secondary)] bg-white text-[var(--color-primary)] shadow-lg'
                    : 'border-white/15 bg-white/6 text-white hover:border-white/35 hover:bg-white/12'
                )}
              >
                <div className="flex items-baseline justify-between gap-2">
                  <span className="font-display tabular-nums text-3xl font-bold leading-none">
                    {region.share}%
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'h-2.5 w-2.5 rounded-full',
                      isActive ? 'bg-[var(--color-primary)]' : 'bg-[var(--color-secondary)]'
                    )}
                  />
                </div>
                <div className="mt-2 text-xs font-bold uppercase tracking-[0.08em]">
                  {region.label}
                </div>
                <div
                  className={cn(
                    'mt-1 text-[11px]',
                    isActive ? 'text-[var(--color-text-secondary)]' : 'text-white/65'
                  )}
                >
                  {region.hubs}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive World Map + Live Detail Panel */}
        <div className="mt-8 grid items-stretch gap-6 lg:grid-cols-12">
          <div className="overflow-hidden rounded-lg border border-white/15 bg-[#00264a] p-3 sm:p-5 lg:col-span-8">
            <svg
              viewBox={`0 0 ${MAP_WIDTH} ${MAP_HEIGHT}`}
              role="img"
              aria-label="Interactive world map showing Caritas Healthcare regional markets and subsidiary offices"
              className="h-auto w-full"
            >
              {/* Country Polygons */}
              <g>
                {countries.map((geo) => {
                  const idKey = String(geo.id);
                  const meta = MAP_COUNTRY_REGIONS[idKey] || MAP_COUNTRY_REGIONS[Number(idKey)];
                  const inActive = meta?.region === activeRegionId;
                  const fill = meta
                    ? inActive
                      ? '#FFC72C'
                      : '#2D6DA3'
                    : '#0F3E6C';
                  const stroke = meta ? '#00264a' : '#082E54';

                  return (
                    <path
                      key={idKey}
                      d={pathGenerator(geo) || ''}
                      fill={fill}
                      stroke={stroke}
                      strokeWidth={meta ? 0.85 : 0.45}
                      className="transition-colors duration-300"
                      onClick={() => meta && handleSelectRegion(meta.region)}
                      style={meta ? { cursor: 'pointer' } : undefined}
                    >
                      {meta && <title>{`${meta.name} (${meta.tier.toUpperCase()})`}</title>}
                    </path>
                  );
                })}
              </g>

              {/* Connecting Supply Corridors from Ahmedabad HQ */}
              {hqPoint &&
                GLOBAL_OFFICES.slice(1).map((office) => {
                  const pt = projection(office.coordinates);
                  if (!pt) return null;
                  const isSelected = selectedOffice?.id === office.id;
                  const midX = (hqPoint[0] + pt[0]) / 2;
                  const midY = Math.min(hqPoint[1], pt[1]) - Math.abs(hqPoint[0] - pt[0]) * 0.14;
                  return (
                    <path
                      key={`line-${office.id}`}
                      d={`M ${hqPoint[0]} ${hqPoint[1]} Q ${midX} ${midY} ${pt[0]} ${pt[1]}`}
                      fill="none"
                      stroke={isSelected ? '#FFC72C' : 'rgba(255, 255, 255, 0.32)'}
                      strokeWidth={isSelected ? 1.8 : 0.9}
                      strokeDasharray={isSelected ? 'none' : '4 4'}
                    />
                  );
                })}

              {/* Office Hub Pins */}
              {GLOBAL_OFFICES.map((office) => {
                const pt = projection(office.coordinates);
                if (!pt) return null;
                const isSelected = selectedOffice?.id === office.id;
                const isHQ = office.id === 'india';

                return (
                  <g
                    key={office.id}
                    transform={`translate(${pt[0]}, ${pt[1]})`}
                    onClick={() => {
                      setSelectedOffice(office);
                      setActiveRegionId(office.region);
                    }}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    aria-label={`${office.country} — ${office.type}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setSelectedOffice(office);
                        setActiveRegionId(office.region);
                      }
                    }}
                  >
                    <circle
                      r={isSelected ? 13 : 9}
                      fill={isHQ ? '#FFFFFF' : '#FFC72C'}
                      opacity={isSelected ? 0.32 : 0.18}
                    />
                    <circle
                      r={isSelected ? 6 : 4.5}
                      fill={isHQ ? '#FFFFFF' : '#FFC72C'}
                      stroke="#00264A"
                      strokeWidth={2}
                    />
                    <title>{`${office.country}: ${office.entity} (${office.city})`}</title>
                  </g>
                );
              })}
            </svg>

            {/* Map Legend */}
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-3 text-[11px] text-white/75">
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-white" />
                Global HQ (Ahmedabad)
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--color-secondary)]" />
                Active Region / Subsidiary Hub
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-sm bg-[#2D6DA3]" />
                Other Caritas Markets
              </span>
            </div>
          </div>

          {/* Selected Region & Office Card (4 cols) */}
          <div className="flex flex-col justify-between rounded-lg border border-white/15 bg-white/8 p-6 backdrop-blur-sm lg:col-span-4">
            <div>
              <Badge variant="gold">
                {activeRegion.shortLabel} · {activeRegion.share}% Distribution Share
              </Badge>
              <h3 className="mt-4 font-display text-2xl font-bold text-white">
                {activeRegion.label}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                {activeRegion.description}
              </p>

              <div className="mt-5">
                <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-white/55">
                  Countries in Region
                </div>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeRegion.countries.map((country) => (
                    <span
                      key={country}
                      className="rounded-sm border border-white/15 bg-white/8 px-2.5 py-1 text-xs text-white/90"
                    >
                      {country}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {selectedOffice && (
              <div className="mt-6 rounded-md border border-white/15 bg-[#002344] p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-secondary)]">
                      {selectedOffice.type}
                    </div>
                    <div className="mt-0.5 font-display text-base font-bold text-white">
                      {selectedOffice.entity}
                    </div>
                  </div>
                  <MapPin aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                </div>
                <p className="mt-2 text-xs leading-relaxed text-white/75">
                  {selectedOffice.address}
                </p>
                {selectedOffice.hasWarehouse && (
                  <div className="mt-3 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--color-secondary)]">
                    <Warehouse aria-hidden="true" className="h-3.5 w-3.5" />
                    Strategic Regional Warehousing
                  </div>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Transparent subsidiary note resolving source inconsistency */}
        <p className="mt-5 text-xs text-white/60">
          Note: Caritas Healthcare maintains its Ahmedabad headquarters plus 5 international legal subsidiaries
          (Mexico, Ecuador, Singapore, Dominican Republic, and Philippines) supporting distribution across 20+ markets.
        </p>
      </Container>
    </section>
  );
}
