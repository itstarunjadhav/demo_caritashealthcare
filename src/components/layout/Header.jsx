import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, Search } from 'lucide-react';
import { PRIMARY_NAV } from '@/data/navigation';
import { Button } from '@/components/ui/Button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { MobileNavigation } from '@/components/layout/MobileNavigation';
import { SearchOverlay } from '@/components/navigation/SearchOverlay';
import logoWhite from '@/assets/brand/caritas-logo-white.png';
import logoDark from '@/assets/brand/caritas-logo-dark.png';
import { cn } from '@/lib/utils';

export function Header() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [navValue, setNavValue] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isHome = pathname === '/';
  const useLightSurface = scrolled || !isHome || navValue !== '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setNavValue('');
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setNavValue('');
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActivePath = (item) => {
    if (item.to === '/') return pathname === '/';
    const base = item.to.split('#')[0];
    if (item.label === 'Our Expertise') {
      return (
        pathname === '/global-solutions' ||
        pathname.startsWith('/therapeutic-segments') ||
        pathname === '/manufacturing' ||
        pathname === '/regulatory'
      );
    }
    if (item.label === 'Products') {
      return pathname === '/products';
    }
    if (item.label === 'Global Presence') {
      return false;
    }
    return pathname === base || pathname.startsWith(`${base}/`);
  };

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-50 h-[var(--header-height)] transition-all duration-[var(--duration-base)] ease-[var(--ease-standard)]',
          useLightSurface
            ? 'bg-white/97 text-[var(--color-primary)] border-b border-[var(--color-border)] backdrop-blur-md shadow-[var(--shadow-sm)]'
            : 'bg-[var(--color-primary)]/45 text-white border-b border-white/12 backdrop-blur-md'
        )}
      >
        <div className="mx-auto flex h-full w-full max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-6 xl:px-10">
          {/* Authentic Original Caritas Healthcare Logo */}
          <Link
            to="/"
            className="flex shrink-0 items-center py-1 focus-visible:outline-2 focus-visible:outline-offset-4"
            aria-label="Caritas Healthcare — Home"
          >
            <img
              src={useLightSurface ? logoDark : logoWhite}
              alt="Caritas Healthcare — Enhancing Lives"
              className="h-8 w-auto object-contain sm:h-9 lg:h-8 xl:h-10"
              width={218}
              height={56}
            />
          </Link>

          {/* Desktop Single-Row Radix NavigationMenu */}
          <NavigationMenu
            value={navValue}
            onValueChange={setNavValue}
            aria-label="Primary"
            className="hidden lg:flex"
          >
            <NavigationMenuList>
              {PRIMARY_NAV.map((item) => {
                const active = isActivePath(item);
                const hasChildren = Boolean(item.children?.length);

                if (!hasChildren) {
                  return (
                    <NavigationMenuItem key={item.label}>
                      <NavigationMenuLink asChild>
                        <Link
                          to={item.to}
                          aria-current={active ? 'page' : undefined}
                          className={cn(
                            'relative inline-flex items-center rounded-[var(--radius-md)] px-2.5 py-2 text-[0.8125rem] font-medium whitespace-nowrap transition-colors xl:px-3.5 xl:text-[0.875rem]',
                            useLightSurface
                              ? active
                                ? 'text-[var(--color-primary)] font-semibold'
                                : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)]'
                              : active
                                ? 'text-[var(--color-secondary)] font-semibold'
                                : 'text-white/90 hover:text-white hover:bg-white/10'
                          )}
                        >
                          {item.label}
                          {active && (
                            <span
                              aria-hidden="true"
                              className="absolute inset-x-2.5 bottom-0.5 h-[2px] bg-[var(--color-secondary)] xl:inset-x-3.5"
                            />
                          )}
                        </Link>
                      </NavigationMenuLink>
                    </NavigationMenuItem>
                  );
                }

                return (
                  <NavigationMenuItem key={item.label} value={item.label}>
                    <NavigationMenuTrigger
                      className={cn(
                        useLightSurface
                          ? active
                            ? 'text-[var(--color-primary)] font-semibold bg-[var(--color-surface)]/80 data-[state=open]:bg-[var(--color-surface)]'
                            : 'text-[var(--color-text-secondary)] hover:text-[var(--color-primary)] hover:bg-[var(--color-surface)] data-[state=open]:bg-[var(--color-surface)] data-[state=open]:text-[var(--color-primary)]'
                          : active
                            ? 'text-[var(--color-secondary)] font-semibold bg-white/10 data-[state=open]:bg-white/15'
                            : 'text-white/90 hover:text-white hover:bg-white/10 data-[state=open]:bg-white/15 data-[state=open]:text-white'
                      )}
                    >
                      {item.label}
                      {active && (
                        <span
                          aria-hidden="true"
                          className="absolute inset-x-2.5 bottom-0.5 h-[2px] bg-[var(--color-secondary)] xl:inset-x-3.5"
                        />
                      )}
                    </NavigationMenuTrigger>

                    <NavigationMenuContent>
                      <ul className="space-y-0.5">
                        {item.children.map((child) => (
                          <li key={child.label}>
                            <NavigationMenuLink asChild>
                              <Link
                                to={child.to}
                                onClick={() => setNavValue('')}
                                className="group flex min-h-[44px] items-start justify-between gap-3 rounded-[var(--radius-md)] p-3 transition-colors hover:bg-[var(--color-surface)] focus:bg-[var(--color-surface)] focus:outline-none"
                              >
                                <div>
                                  <div className="text-sm font-semibold text-[var(--color-primary)] group-hover:text-[var(--color-accent)]">
                                    {child.label}
                                  </div>
                                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                                    {child.description}
                                  </p>
                                </div>
                                <ArrowUpRight
                                  aria-hidden="true"
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--color-text-muted)] transition-transform duration-[var(--duration-fast)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--color-primary)]"
                                />
                              </Link>
                            </NavigationMenuLink>
                          </li>
                        ))}
                      </ul>
                    </NavigationMenuContent>
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Header Actions */}
          <div className="flex shrink-0 items-center gap-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant={useLightSurface ? 'iconOnly' : 'outlineLight'}
                  size="iconSm"
                  onClick={() => setSearchOpen(true)}
                  aria-label="Search site (Ctrl+K)"
                  className="h-10 w-10"
                >
                  <Search aria-hidden="true" className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>Quick Search (Ctrl+K)</TooltipContent>
            </Tooltip>

            <Button
              to="/contact"
              variant={useLightSurface ? 'primary' : 'gold'}
              size="sm"
              className="hidden sm:inline-flex min-h-[40px] px-3.5 xl:px-4.5"
            >
              Partner With Us
              <ArrowUpRight aria-hidden="true" className="h-3.5 w-3.5" />
            </Button>

            <Button
              variant={useLightSurface ? 'iconOnly' : 'outlineLight'}
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="lg:hidden"
            >
              <Menu aria-hidden="true" className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </header>

      <MobileNavigation
        open={mobileOpen}
        onOpenChange={setMobileOpen}
        onOpenSearch={() => {
          setMobileOpen(false);
          setSearchOpen(true);
        }}
      />
      <SearchOverlay open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
