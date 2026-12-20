import { ArrowLeft } from 'lucide-react';
import type { ReactNode } from 'react';

interface PageHeaderProps {
  sectionLabel: string;
  title: string;
  description: string;
  onBack: () => void;
  action?: ReactNode;
}

export function PageHeader({ sectionLabel, title, description, onBack, action }: PageHeaderProps) {
  return (
    <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl flex flex-col gap-gutter-md">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-gutter-xs self-start font-label text-label-sm text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 no-print"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to Community Dashboard</span>
        </button>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-xs max-w-2xl">
            <span className="font-label text-label-sm text-light-secondary">{sectionLabel}</span>
            <h1 className="font-headline text-headline-lg text-light-primary text-balance">
              {title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              {description}
            </p>
          </div>
          {action && <div className="shrink-0 no-print">{action}</div>}
        </div>
      </div>
    </section>
  );
}
