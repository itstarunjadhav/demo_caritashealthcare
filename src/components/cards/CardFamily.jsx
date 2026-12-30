import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Warehouse, Calendar, ShieldCheck, Factory } from 'lucide-react';
import { Badge } from '@/components/ui/Badge';
import { SpotlightCard } from '@/components/reactbits/SpotlightCard';
import { cn } from '@/lib/utils';

const baseCard =
  'rounded-[var(--radius-lg)] border border-[var(--color-border)] bg-white transition-all duration-[var(--duration-base)] ease-[var(--ease-standard)]';

export function InfoCard({ className, children, tone = 'default', ...props }) {
  const tones = {
    default: 'bg-white border-[var(--color-border)] text-[var(--color-text-primary)]',
    elevated: 'bg-[var(--color-surface-elevated)] border-[var(--color-border)]',
    surface: 'bg-[var(--color-surface)] border-[var(--color-border)]',
    navy: 'bg-[var(--color-primary)] border-[var(--color-primary)] text-white',
    gold: 'bg-[var(--color-secondary)] border-[var(--color-secondary)] text-[var(--color-primary)]',
  };
  return (
    <div className={cn(baseCard, 'p-6', tones[tone], className)} {...props}>
      {children}
    </div>
  );
}

export function ImageCard({
  src,
  alt,
  aspect = 'aspect-[4/3]',
  objectPosition = 'object-center',
  eyebrow,
  title,
  description,
  footer,
  className,
}) {
  return (
    <article
      className={cn(
        'group overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-white transition-all duration-[var(--duration-base)] hover:border-[var(--color-border-strong)] hover:shadow-[var(--shadow-md)]',
        className
      )}
    >
      <div className={cn('overflow-hidden bg-[var(--color-surface)]', aspect)}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className={cn(
            'h-full w-full object-cover transition-transform duration-[var(--duration-reveal)] ease-[var(--ease-out-expo)] group-hover:scale-[1.035]',
            objectPosition
          )}
        />
      </div>
      <div className="p-5 sm:p-6">
        {eyebrow && (
          <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
            {eyebrow}
          </div>
        )}
        {title && (
          <h3 className="mt-1.5 font-display text-lg font-bold leading-snug text-[var(--color-primary)]">
            {title}
          </h3>
        )}
        {description && (
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {description}
          </p>
        )}
        {footer && <div className="mt-4 border-t border-[var(--color-border)] pt-3.5">{footer}</div>}
      </div>
    </article>
  );
}

export function ImageOverlayCard({
  src,
  alt,
  eyebrow,
  title,
  description,
  actionLabel,
  to,
  aspect = 'aspect-[16/10]',
  className,
}) {
  const Wrapper = to ? Link : 'div';
  return (
    <Wrapper
      to={to}
      className={cn(
        'group relative block overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-[var(--color-primary-deep)] text-white',
        aspect,
        to && 'cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]',
        className
      )}
    >
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[var(--duration-reveal)] ease-[var(--ease-out-expo)] group-hover:scale-[1.04]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#001a33]/94 via-[#002242]/58 to-[#002242]/18"
      />
      <div className="relative z-10 flex h-full flex-col justify-end p-6 sm:p-7">
        {eyebrow && (
          <div className="text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
            {eyebrow}
          </div>
        )}
        <h3 className="mt-1.5 font-display text-xl font-bold leading-snug text-white sm:text-2xl">
          {title}
        </h3>
        {description && (
          <p className="mt-2 max-w-md text-xs leading-relaxed text-white/80 sm:text-sm">
            {description}
          </p>
        )}
        {actionLabel && (
          <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-secondary)]">
            {actionLabel}
            <ArrowRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
            />
          </span>
        )}
      </div>
    </Wrapper>
  );
}

export function FeatureCard({ icon: Icon, title, description, action, className }) {
  return (
    <div className={cn(baseCard, 'flex h-full flex-col justify-between bg-[var(--color-surface-elevated)] p-6 sm:p-7', className)}>
      <div>
        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary)] text-[var(--color-secondary)]">
            <Icon aria-hidden="true" className="h-5 w-5" />
          </div>
        )}
        <h3 className="mt-5 font-display text-lg font-bold text-[var(--color-primary)]">
          {title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      </div>
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export function TherapeuticCard({ icon: Icon, category, name, description, count, to, className }) {
  return (
    <Link
      to={to}
      className={cn(
        baseCard,
        'group flex h-full flex-col justify-between p-6 hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-md)]',
        className
      )}
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-[var(--color-primary-soft)] text-[var(--color-primary)] transition-colors duration-[var(--duration-fast)] group-hover:bg-[var(--color-primary)] group-hover:text-[var(--color-secondary)]">
            {Icon && <Icon aria-hidden="true" className="h-5 w-5" />}
          </div>
          <Badge variant="neutral" className="tabular-nums">
            {count} listed
          </Badge>
        </div>
        <div className="mt-5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[var(--color-accent)]">
          {category}
        </div>
        <h3 className="mt-1 font-display text-xl font-bold text-[var(--color-primary)]">{name}</h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      </div>

      <div className="mt-6 inline-flex items-center gap-1.5 border-t border-[var(--color-border)] pt-4 text-xs font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)]">
        Explore segment & products
        <ArrowRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1"
        />
      </div>
    </Link>
  );
}

export function ProductCard({ item, onSelect, className }) {
  return (
    <button
      type="button"
      onClick={() => onSelect?.(item)}
      className={cn(
        baseCard,
        'group flex h-full w-full flex-col justify-between p-5 text-left hover:border-[var(--color-primary)] hover:shadow-[var(--shadow-sm)] cursor-pointer',
        className
      )}
    >
      <div>
        <div className="flex flex-wrap items-start justify-between gap-2">
          <Badge variant="goldSoft">{item.therapeuticArea}</Badge>
          <Badge variant="navySoft">{item.dosageForm}</Badge>
        </div>
        <h3 className="mt-3 font-display text-base font-bold leading-snug text-[var(--color-primary)] group-hover:text-[var(--color-accent)]">
          {item.name}
        </h3>
        <p className="mt-1.5 text-xs text-[var(--color-text-secondary)]">
          {item.pharmacologicalClass}
        </p>
      </div>
      <div className="mt-4 flex items-center justify-between border-t border-[var(--color-border)] pt-3 text-xs">
        <span className="tabular-nums font-medium text-[var(--color-text-primary)]">
          {item.strength}
        </span>
        <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-accent)]">
          Details
          <ArrowRight
            aria-hidden="true"
            className="h-3.5 w-3.5 transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </button>
  );
}

export function ManufacturingCard({ index, city, state, focus, className }) {
  return (
    <article
      className={cn(baseCard, 'bg-[var(--color-surface-elevated)] p-6', className)}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-display tabular-nums text-xs font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
          Partner Site {String(index + 1).padStart(2, '0')}
        </span>
        <Factory aria-hidden="true" className="h-4 w-4 text-[var(--color-primary)]" />
      </div>
      <h3 className="mt-3 font-display text-xl font-bold text-[var(--color-primary)]">{city}</h3>
      <div className="mt-1 inline-flex items-center gap-1 text-xs font-medium text-[var(--color-text-muted)]">
        <MapPin aria-hidden="true" className="h-3.5 w-3.5 text-[var(--color-accent)]" />
        {state}, India
      </div>
      <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-secondary)]">{focus}</p>
    </article>
  );
}

export function CertificationCard({ code, title, jurisdiction, description, className }) {
  return (
    <article
      className={cn(
        baseCard,
        'flex h-full flex-col justify-between bg-[var(--color-surface-elevated)] p-6',
        className
      )}
    >
      <div>
        <div className="flex items-center justify-between gap-2">
          <Badge variant="navy">{code}</Badge>
          <ShieldCheck aria-hidden="true" className="h-4 w-4 text-[var(--color-accent)]" />
        </div>
        {title && (
          <h3 className="mt-4 font-display text-sm font-bold leading-snug text-[var(--color-primary)]">
            {title}
          </h3>
        )}
        <div className="mt-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--color-text-muted)]">
          {jurisdiction}
        </div>
        <p className="mt-3 text-xs leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      </div>
      <div className="mt-5 h-[2px] w-8 bg-[var(--color-secondary)]" aria-hidden="true" />
    </article>
  );
}

export function GlobalPresenceCard({ office, footer, className }) {
  return (
    <article
      className={cn(
        baseCard,
        'flex h-full flex-col justify-between bg-[var(--color-surface-elevated)] p-6',
        className
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant={office.id === 'india' ? 'gold' : 'navySoft'}>{office.type}</Badge>
          {office.hasWarehouse && (
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--color-accent)]">
              <Warehouse aria-hidden="true" className="h-3.5 w-3.5" />
              Warehouse
            </span>
          )}
        </div>
        <h3 className="mt-4 font-display text-xl font-bold text-[var(--color-primary)]">
          {office.country}
        </h3>
        <div className="mt-0.5 text-xs font-semibold text-[var(--color-text-secondary)]">
          {office.entity}
        </div>
        <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-secondary)]">
          <MapPin aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-accent)]" />
          {office.address}
        </p>
      </div>
      {footer && <div className="mt-5 space-y-2 border-t border-[var(--color-border)] pt-4 text-xs">{footer}</div>}
    </article>
  );
}

export function NewsCard({ item, footer, className }) {
  return (
    <article
      className={cn(
        baseCard,
        'flex h-full flex-col justify-between bg-[var(--color-surface-elevated)] p-6 hover:bg-white hover:shadow-[var(--shadow-sm)]',
        className
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="navySoft">{item.category}</Badge>
          <span className="inline-flex items-center gap-1 text-xs text-[var(--color-text-muted)] tabular-nums">
            <Calendar aria-hidden="true" className="h-3.5 w-3.5" />
            {item.date}
          </span>
        </div>
        <h3 className="mt-4 font-display text-lg font-bold leading-snug text-[var(--color-primary)]">
          {item.title}
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {item.summary}
        </p>
      </div>
      {footer && <div className="mt-6 flex items-center justify-between border-t border-[var(--color-border)] pt-4 text-xs">{footer}</div>}
    </article>
  );
}

export function HorizontalEditorialCard({ src, alt, eyebrow, title, description, footer, className }) {
  return (
    <article
      className={cn(
        'grid overflow-hidden rounded-[var(--radius-xl)] border border-[var(--color-border)] bg-white sm:grid-cols-12',
        className
      )}
    >
      <div className="overflow-hidden bg-[var(--color-surface)] sm:col-span-5">
        <img src={src} alt={alt} loading="lazy" className="h-full min-h-[200px] w-full object-cover" />
      </div>
      <div className="flex flex-col justify-between p-6 sm:col-span-7 sm:p-7">
        <div>
          {eyebrow && (
            <div className="text-[11px] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)]">
              {eyebrow}
            </div>
          )}
          <h3 className="mt-2 font-display text-xl font-bold text-[var(--color-primary)]">{title}</h3>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--color-text-secondary)]">
            {description}
          </p>
        </div>
        {footer && <div className="mt-5">{footer}</div>}
      </div>
    </article>
  );
}

export function FeaturedCard({ children, className }) {
  return (
    <SpotlightCard
      className={cn(
        'rounded-[var(--radius-xl)] border border-[var(--color-primary)] bg-[var(--color-primary)] p-8 text-white shadow-[var(--shadow-md)] lg:p-10',
        className
      )}
      spotlightColor="rgba(255, 199, 44, 0.14)"
    >
      {children}
    </SpotlightCard>
  );
}
