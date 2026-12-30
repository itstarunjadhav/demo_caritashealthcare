import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { FOOTER_LINKS } from '@/data/navigation';
import { COMPANY, GLOBAL_OFFICES } from '@/data/company';
import logoWhite from '@/assets/brand/caritas-logo-white.png';

export function Footer() {
  return (
    <footer className="bg-[var(--color-primary-deep)] text-white">
      <div className="h-1 w-full bg-[var(--color-secondary)]" aria-hidden="true" />

      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="Caritas Healthcare — Home" className="inline-block">
              <img
                src={logoWhite}
                alt="Caritas Healthcare — Enhancing Lives"
                className="h-11 w-auto object-contain"
                width={218}
                height={56}
              />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/75">
              Headquartered in Ahmedabad, India since {COMPANY.foundedYear}, Caritas Healthcare
              connects WHO-GMP partner manufacturing with reliable pharmaceutical distribution
              across 20+ countries and 5 continents.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {COMPANY.socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-white/18 bg-white/5 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[var(--color-secondary)] hover:text-[var(--color-secondary)]"
                >
                  {social.label}
                  <ArrowUpRight aria-hidden="true" className="h-3 w-3" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Footer company links" className="lg:col-span-2">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/78 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Expertise Links */}
          <nav aria-label="Footer expertise links" className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
              Business & Expertise
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {FOOTER_LINKS.expertise.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-white/78 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Details */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-xs font-bold uppercase tracking-[0.14em] text-[var(--color-secondary)]">
              Global Headquarters
            </h3>
            <address className="mt-4 space-y-3 text-sm not-italic text-white/78">
              <div className="flex items-start gap-2.5">
                <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                <a
                  href={COMPANY.hqMapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="leading-relaxed transition-colors hover:text-white"
                >
                  {COMPANY.hqAddress}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                <a href={COMPANY.phoneHref} className="tabular-nums transition-colors hover:text-white">
                  {COMPANY.phone}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                <a href={`mailto:${COMPANY.email}`} className="transition-colors hover:text-white">
                  {COMPANY.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <ShieldCheck aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--color-secondary)]" />
                <Link
                  to="/regulatory#pharmacovigilance"
                  className="transition-colors hover:text-white"
                >
                  Pharmacovigilance & Safety
                </Link>
              </div>
            </address>
          </div>
        </div>

        {/* Regional Subsidiary Strip */}
        <div className="mt-14 border-t border-white/12 pt-8">
          <div className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-white/55">
            Verified Offices & Subsidiaries
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-white/75">
            {GLOBAL_OFFICES.map((office) => (
              <Link
                key={office.id}
                to="/global-solutions#offices"
                className="transition-colors hover:text-[var(--color-secondary)]"
              >
                <span className="font-semibold text-white">{office.country}</span> · {office.city}
              </Link>
            ))}
          </div>
        </div>

        {/* Legal Bottom Bar */}
        <div className="mt-8 flex flex-col gap-4 border-t border-white/12 pt-8 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {COMPANY.name} All Rights Reserved.
          </p>
          <div className="flex flex-wrap items-center gap-5">
            <a
              href="https://caritashealthcare.in/terms-and-condition"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Terms & Conditions
            </a>
            <a
              href="https://caritashealthcare.in/privacy-policy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Privacy Policy
            </a>
            <a
              href="https://caritashealthcare.in/disclaimer"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white"
            >
              Disclaimer
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
