import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  LogIn,
  LogOut,
  Menu,
  Search,
  ShieldCheck,
  Siren,
  UserCheck,
  X,
} from 'lucide-react';
import { SEARCH_INDEX } from '../data/seedData';
import type { AuthSession, Notice, PortalConfig, PortalRoute } from '../types/portal';

interface HeaderProps {
  activeRoute: PortalRoute;
  onNavigate: (route: PortalRoute) => void;
  config: PortalConfig;
  notices: Notice[];
  session: AuthSession | null;
  onOpenLogin: () => void;
  onLogout: () => void;
}

const NAV_ITEMS: { label: string; route: PortalRoute }[] = [
  { label: 'Home', route: 'home' },
  { label: 'Apartment Info', route: 'apartment-information' },
  { label: 'Association', route: 'association-members' },
  { label: 'Amenities', route: 'amenities' },
  { label: 'Services', route: 'service-providers' },
  { label: 'Notices', route: 'announcements' },
];

export function Header({
  activeRoute,
  onNavigate,
  config,
  notices,
  session,
  onOpenLogin,
  onLogout,
}: HeaderProps) {
  const [query, setQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const searchContainerRef = useRef<HTMLDivElement>(null);
  const accountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target as Node)
      ) {
        setSearchOpen(false);
      }
      if (accountRef.current && !accountRef.current.contains(event.target as Node)) {
        setAccountOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    const baseMatches = SEARCH_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.keywords.toLowerCase().includes(q)
    ).map((item) => ({
      title: item.title,
      category: item.category,
      route: item.route,
    }));

    const noticeMatches = notices
      .filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q) ||
          n.summary.toLowerCase().includes(q)
      )
      .slice(0, 3)
      .map((n) => ({
        title: n.title,
        category: `Notice · ${n.priority}`,
        route: 'announcements' as PortalRoute,
      }));

    return [...noticeMatches, ...baseMatches].slice(0, 7);
  }, [query, notices]);

  const handleSelectRoute = (route: PortalRoute) => {
    onNavigate(route);
    setMobileMenuOpen(false);
    setSearchOpen(false);
    setAccountOpen(false);
  };

  return (
    <>
      {/* Top Utility Bar */}
      <div className="bg-light-primary text-light-on-primary border-b border-accent/40 no-print">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xs flex flex-wrap items-center justify-between gap-gutter-sm">
          <p className="font-body text-body-md text-light-on-primary-container">
            Welcome to {config.communityName} – Your Community, Your Home.
          </p>
          <div className="flex items-center gap-gutter-md">
            <span className="inline-flex items-center gap-gutter-xs font-mono text-mono-md text-light-on-primary tabular-nums">
              <ShieldCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              Society Ward No. {config.wardNumber}
            </span>
            <a
              href={`tel:${config.securityPhone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-on-primary hover:text-accent transition-colors duration-150 whitespace-nowrap"
            >
              <Siren className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Security Desk: {config.securityPhone}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant shadow-sm no-print">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-md flex items-center justify-between gap-gutter-sm lg:gap-gutter-md">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => handleSelectRoute('home')}
            className="flex items-center gap-gutter-sm min-w-0 text-left focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary rounded"
          >
            <div className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 rounded bg-light-primary text-light-on-primary flex items-center justify-center border border-accent">
              <span className="font-display text-title-md text-accent">MP</span>
            </div>
            <div className="flex flex-col min-w-0">
              <span className="font-headline text-title-md text-light-primary tracking-wide leading-tight whitespace-nowrap uppercase">
                {config.communityName}
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant whitespace-nowrap">
                Resident Community Portal
              </span>
            </div>
          </button>

          {/* Primary Navigation (Desktop) */}
          <nav aria-label="Primary navigation" className="hidden xl:flex items-center gap-gutter-lg shrink-0">
            {NAV_ITEMS.map((item) => {
              const isActive = activeRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelectRoute(item.route)}
                  className={`whitespace-nowrap font-label text-label-lg pb-gutter-xs transition-colors duration-150 border-b-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary ${
                    isActive
                      ? 'text-light-primary border-accent'
                      : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Search & Auth Actions */}
          <div className="flex items-center gap-gutter-xs sm:gap-gutter-sm shrink-0">
            {/* Searchbar */}
            <div ref={searchContainerRef} className="relative hidden md:block">
              <form
                role="search"
                onSubmit={(e) => {
                  e.preventDefault();
                  setSearchOpen(true);
                }}
                className="relative flex items-center w-60 lg:w-64 bg-light-surface-container-low border border-light-outline-variant rounded px-gutter-md py-1.5 focus-within:border-light-primary focus-within:bg-light-surface-container-lowest focus-within:ring-1 focus-within:ring-light-primary"
              >
                <input
                  type="search"
                  value={query}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  onFocus={() => {
                    if (query.trim()) setSearchOpen(true);
                  }}
                  aria-label="Search Metropolis Pristine portal"
                  placeholder="Search electrician, rules, pool..."
                  autoComplete="off"
                  className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
                />
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="ml-gutter-sm inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-primary"
                >
                  <Search className="w-4 h-4" aria-hidden="true" />
                </button>
              </form>

              {searchOpen && query.trim() && (
                <div
                  role="region"
                  aria-label="Search results"
                  className="absolute right-0 mt-gutter-xs w-80 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-lg py-gutter-xs z-40"
                >
                  {searchResults.length === 0 ? (
                    <p className="px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface-variant">
                      No matching community records found.
                    </p>
                  ) : (
                    searchResults.map((item, idx) => (
                      <button
                        key={`${item.route}-${item.title}-${idx}`}
                        type="button"
                        onClick={() => handleSelectRoute(item.route)}
                        className="w-full text-left block px-gutter-md py-gutter-sm hover:bg-light-surface-container-low border-b last:border-b-0 border-light-outline-variant transition-colors duration-150"
                      >
                        <span className="block font-title text-title-md text-light-primary leading-snug">
                          {item.title}
                        </span>
                        <span className="block font-label text-label-sm text-light-on-surface-variant">
                          {item.category}
                        </span>
                      </button>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* Auth Button / Profile Menu */}
            {session ? (
              <div ref={accountRef} className="relative">
                <button
                  type="button"
                  onClick={() => setAccountOpen((prev) => !prev)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-sm sm:px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
                >
                  <UserCheck className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                  <span className="hidden sm:inline font-label text-label-lg whitespace-nowrap">
                    {session.role === 'admin' ? 'Committee Admin' : session.unit}
                  </span>
                  <ChevronDown className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                {accountOpen && (
                  <div className="absolute right-0 mt-gutter-xs w-64 bg-light-surface-container-lowest border border-light-outline-variant rounded-md shadow-lg p-gutter-md z-40">
                    <div className="pb-gutter-sm mb-gutter-sm border-b border-light-outline-variant">
                      <p className="font-title text-title-md text-light-primary truncate">
                        {session.name}
                      </p>
                      <p className="font-body text-body-md text-light-on-surface-variant truncate">
                        {session.email}
                      </p>
                      <p className="font-label text-label-sm text-light-secondary mt-1">
                        {session.role === 'admin' ? 'Committee Admin Access' : `Resident · ${session.unit}`}
                      </p>
                    </div>
                    <div className="flex flex-col gap-1">
                      <button
                        type="button"
                        onClick={() => handleSelectRoute('amenities')}
                        className="w-full text-left px-gutter-sm py-gutter-xs rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low"
                      >
                        Amenity Bookings
                      </button>
                      <button
                        type="button"
                        onClick={() => handleSelectRoute('contact-association')}
                        className="w-full text-left px-gutter-sm py-gutter-xs rounded font-body text-body-md text-light-on-surface hover:bg-light-surface-container-low"
                      >
                        My Submitted Requests
                      </button>
                      {session.role === 'admin' && (
                        <button
                          type="button"
                          onClick={() => handleSelectRoute('announcements')}
                          className="w-full text-left px-gutter-sm py-gutter-xs rounded font-body text-body-md text-light-primary font-semibold hover:bg-light-surface-container-low"
                        >
                          Manage Announcements
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setAccountOpen(false);
                          onLogout();
                        }}
                        className="mt-1 pt-gutter-xs border-t border-light-outline-variant w-full text-left px-gutter-sm py-gutter-xs rounded inline-flex items-center gap-gutter-xs font-label text-label-sm text-light-error hover:bg-light-error-container/40"
                      >
                        <LogOut className="w-4 h-4" aria-hidden="true" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={onOpenLogin}
                aria-label="Resident Sign In"
                className="inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-sm sm:px-gutter-md lg:px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-150 shrink-0"
              >
                <LogIn className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline font-label text-label-lg whitespace-nowrap">
                  Resident Sign In
                </span>
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded text-light-on-surface hover:bg-light-surface-container shrink-0"
            >
              {mobileMenuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-light-outline-variant bg-light-surface-container-lowest px-gutter-md py-gutter-md space-y-gutter-md">
            <form
              role="search"
              onSubmit={(e) => {
                e.preventDefault();
                if (searchResults.length > 0) {
                  handleSelectRoute(searchResults[0].route);
                }
              }}
              className="md:hidden relative flex items-center bg-light-surface-container-low border border-light-outline-variant rounded px-gutter-md py-2"
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label="Search portal"
                placeholder="Search electrician, rules, pool..."
                className="w-full bg-transparent border-0 p-0 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:ring-0"
              />
              <Search className="w-4 h-4 text-light-on-surface-variant ml-2" aria-hidden="true" />
            </form>
            <nav aria-label="Mobile navigation" className="grid grid-cols-2 gap-gutter-sm">
              {NAV_ITEMS.map((item) => {
                const isActive = activeRoute === item.route;
                return (
                  <button
                    key={item.route}
                    type="button"
                    onClick={() => handleSelectRoute(item.route)}
                    className={`text-left font-label text-label-lg px-gutter-sm py-gutter-xs rounded ${
                      isActive
                        ? 'text-light-primary bg-light-surface-container-low border border-accent/50'
                        : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
