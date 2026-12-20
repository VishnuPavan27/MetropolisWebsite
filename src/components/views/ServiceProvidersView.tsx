import { useMemo, useState } from 'react';
import { Clock, Copy, Phone, Search, ShieldCheck } from 'lucide-react';
import { SERVICE_PROVIDERS } from '../../data/seedData';
import type { ServiceProvider } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface ServiceProvidersViewProps {
  onBack: () => void;
  onNotify: (msg: string) => void;
}

const CATEGORIES: ('All' | ServiceProvider['category'])[] = [
  'All',
  'Electrician',
  'Plumber',
  'Housekeeping',
  'Carpenter',
  'AC & Appliances',
  'Internet',
  'Pest Control',
];

export function ServiceProvidersView({ onBack, onNotify }: ServiceProvidersViewProps) {
  const [category, setCategory] = useState<'All' | ServiceProvider['category']>('All');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SERVICE_PROVIDERS.filter((sp) => {
      const catOk = category === 'All' || sp.category === category;
      const textOk =
        !q ||
        sp.name.toLowerCase().includes(q) ||
        sp.category.toLowerCase().includes(q) ||
        sp.contactPerson.toLowerCase().includes(q) ||
        sp.notes.toLowerCase().includes(q);
      return catOk && textOk;
    });
  }, [category, query]);

  const handleCopy = (sp: ServiceProvider) => {
    navigator.clipboard?.writeText(`${sp.name} (${sp.contactPerson}): ${sp.phone}`).catch(() => {});
    onNotify(`Copied contact for ${sp.name}.`);
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Verified Vendor Directory"
        title="Service Providers"
        description="Gate-verified technicians, housekeeping leads, broadband representatives, and home maintenance contacts serving Metropolis Pristine."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-lg">
        {/* Search & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md">
          <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-container border border-light-outline-variant rounded-md">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-3 py-1.5 rounded font-label text-label-sm whitespace-nowrap transition-colors duration-150 ${
                  category === cat
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:w-72">
            <Search
              className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search electrician, plumber..."
              className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-4 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
            />
          </div>
        </div>

        {/* Provider Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {filtered.map((sp) => (
            <article
              key={sp.id}
              className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
            >
              <div className="space-y-gutter-sm">
                <div className="flex items-start justify-between gap-gutter-sm">
                  <div>
                    <p className="font-label text-label-sm text-light-secondary">{sp.category}</p>
                    <h3 className="font-title text-title-md text-light-primary">{sp.name}</h3>
                  </div>
                  {sp.verified && (
                    <span
                      title="Association Verified Vendor"
                      className="inline-flex items-center gap-1 font-label text-label-sm text-success shrink-0"
                    >
                      <ShieldCheck className="w-4 h-4" aria-hidden="true" />
                      Verified
                    </span>
                  )}
                </div>

                <p className="font-body text-body-md text-light-on-surface-variant">{sp.notes}</p>

                <div className="pt-gutter-sm border-t border-light-outline-variant/60 space-y-1.5 font-body text-body-md">
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Contact</span>
                    <span className="text-light-on-surface font-medium">{sp.contactPerson}</span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-light-on-surface-variant">Typical Rate</span>
                    <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                      {sp.baseRate}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-light-on-surface-variant pt-0.5">
                    <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{sp.hours}</span>
                  </div>
                </div>
              </div>

              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
                <a
                  href={`tel:${sp.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm transition-colors duration-150"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{sp.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(sp)}
                  aria-label={`Copy phone for ${sp.name}`}
                  className="p-2 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center">
            <p className="font-body text-body-md text-light-on-surface-variant">
              No service providers match your filter. Try selecting &ldquo;All&rdquo;.
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
