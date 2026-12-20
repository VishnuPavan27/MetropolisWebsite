import { useState } from 'react';
import { ChevronDown, ChevronUp, Download, Search } from 'lucide-react';
import { RULE_CATEGORIES } from '../../data/seedData';
import { downloadTextFile } from '../../utils/storage';
import { PageHeader } from '../PageHeader';

interface RulesViewProps {
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function RulesView({ onBack, onNotify }: RulesViewProps) {
  const [search, setSearch] = useState('');
  const [openCategoryIds, setOpenCategoryIds] = useState<string[]>(
    RULE_CATEGORIES.map((c) => c.id)
  );

  const toggleCategory = (id: string) => {
    setOpenCategoryIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleDownload = () => {
    const lines = [
      'METROPOLIS PRISTINE — SOCIETY WARD NUMBER 6',
      'OFFICIAL RULES, REGULATIONS & BYLAWS',
      '================================================',
      '',
    ];
    RULE_CATEGORIES.forEach((cat) => {
      lines.push(cat.title.toUpperCase());
      lines.push(cat.summary);
      cat.rules.forEach((r, idx) => {
        lines.push(`  ${idx + 1}. ${r.heading}: ${r.detail}`);
      });
      lines.push('');
    });
    downloadTextFile('Metropolis_Pristine_Bylaws_2026.txt', lines.join('\n'));
    onNotify('Society bylaws document downloaded.');
  };

  const q = search.trim().toLowerCase();
  const filteredCategories = RULE_CATEGORIES.map((cat) => {
    if (!q) return cat;
    const catMatch =
      cat.title.toLowerCase().includes(q) || cat.summary.toLowerCase().includes(q);
    const rules = catMatch
      ? cat.rules
      : cat.rules.filter(
          (r) =>
            r.heading.toLowerCase().includes(q) || r.detail.toLowerCase().includes(q)
        );
    return { ...cat, rules };
  }).filter((cat) => cat.rules.length > 0);

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Society Governance"
        title="Rules & Regulations"
        description="Searchable community bylaws covering campus parking, pets, quiet hours, renovation windows, move-in procedures, and waste segregation."
        onBack={onBack}
        action={
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm"
          >
            <Download className="w-4 h-4" aria-hidden="true" />
            Download Bylaws
          </button>
        }
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-lg">
        <div className="relative max-w-md">
          <Search
            className="w-4 h-4 text-light-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2"
            aria-hidden="true"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter rules (e.g. parking, pets, drilling)..."
            className="w-full rounded border border-light-outline-variant bg-light-surface-container-lowest pl-9 pr-4 py-2 font-body text-body-md focus:border-light-primary focus:outline-none focus:ring-1 focus:ring-light-primary"
          />
        </div>

        <div className="space-y-gutter-md">
          {filteredCategories.map((cat) => {
            const isOpen = openCategoryIds.includes(cat.id) || Boolean(q);
            return (
              <section
                key={cat.id}
                className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm"
              >
                <button
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className="w-full text-left px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md hover:bg-light-surface-container-low transition-colors duration-150"
                >
                  <div>
                    <h2 className="font-headline text-title-lg text-light-primary">{cat.title}</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">
                      {cat.summary}
                    </p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
                  ) : (
                    <ChevronDown
                      className="w-5 h-5 text-light-on-surface-variant shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </button>
                {isOpen && (
                  <div className="border-t border-light-outline-variant divide-y divide-light-outline-variant/70">
                    {cat.rules.map((rule, idx) => (
                      <div key={rule.id} className="px-gutter-lg py-gutter-md flex gap-gutter-md">
                        <span className="font-mono text-mono-md text-light-secondary tabular-nums shrink-0 pt-0.5">
                          0{idx + 1}
                        </span>
                        <div className="space-y-1">
                          <h3 className="font-title text-title-md text-light-primary">
                            {rule.heading}
                          </h3>
                          <p className="font-body text-body-md text-light-on-surface-variant max-w-3xl">
                            {rule.detail}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </section>
            );
          })}
          {filteredCategories.length === 0 && (
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-xl text-center">
              <p className="font-body text-body-md text-light-on-surface-variant">
                No bylaws matched &ldquo;{search}&rdquo;. Try another keyword.
              </p>
            </div>
          )}
        </div>
      </div>
    </main>
  );
}
