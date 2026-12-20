import { useState } from 'react';
import { Download, Eye, FileText, X } from 'lucide-react';
import { PORTAL_DOCUMENTS } from '../../data/seedData';
import type { PortalDocument } from '../../types/portal';
import { downloadTextFile } from '../../utils/storage';
import { PageHeader } from '../PageHeader';

interface DocumentsViewProps {
  onBack: () => void;
  onNotify: (msg: string) => void;
}

const DOC_CATEGORIES: ('All' | PortalDocument['category'])[] = [
  'All',
  'Bylaws',
  'Minutes',
  'Forms',
  'Financials',
  'Policies',
];

export function DocumentsView({ onBack, onNotify }: DocumentsViewProps) {
  const [category, setCategory] = useState<'All' | PortalDocument['category']>('All');
  const [previewDoc, setPreviewDoc] = useState<PortalDocument | null>(null);

  const filtered =
    category === 'All'
      ? PORTAL_DOCUMENTS
      : PORTAL_DOCUMENTS.filter((doc) => doc.category === category);

  const handleDownload = (doc: PortalDocument) => {
    const safeName = doc.title.toLowerCase().replace(/[^a-z0-9]+/g, '_');
    downloadTextFile(`${safeName}.txt`, doc.content);
    onNotify(`Downloaded "${doc.title}".`);
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Official Repository"
        title="Important Documents"
        description="Download meeting minutes, financial audit summaries, society bylaws, renovation policies, and resident authorization forms."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-lg">
        <div className="flex flex-wrap items-center gap-1 p-1 bg-light-surface-container border border-light-outline-variant rounded-md self-start w-fit">
          {DOC_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors duration-150 ${
                category === cat
                  ? 'bg-light-primary text-light-on-primary shadow-sm'
                  : 'text-light-on-surface-variant hover:text-light-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm">
          <div className="divide-y divide-light-outline-variant">
            {filtered.map((doc) => (
              <div
                key={doc.id}
                className="p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-md hover:bg-light-surface-container-low/50 transition-colors duration-150"
              >
                <div className="flex items-start gap-gutter-md">
                  <div className="w-10 h-10 rounded bg-light-primary-container/10 text-light-primary flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-title text-title-md text-light-primary">{doc.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant max-w-2xl">
                      {doc.summary}
                    </p>
                    <p className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                      {doc.category} · Updated {doc.updatedDate} · {doc.format} ({doc.fileSize})
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-gutter-sm shrink-0">
                  <button
                    type="button"
                    onClick={() => setPreviewDoc(doc)}
                    className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border border-light-outline-variant text-light-primary hover:bg-light-surface-container font-label text-label-sm"
                  >
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Preview
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(doc)}
                    className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Document Preview Modal */}
      {previewDoc && (
        <div
          className="fixed inset-0 z-50 bg-light-on-surface/50 flex items-center justify-center p-gutter-md"
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPreviewDoc(null);
          }}
        >
          <div className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg shadow-xl overflow-hidden flex flex-col max-h-[85vh]">
            <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-start justify-between gap-gutter-sm">
              <div>
                <p className="font-label text-label-sm text-light-secondary">
                  {previewDoc.category} · Updated {previewDoc.updatedDate}
                </p>
                <h2 className="font-headline text-title-lg text-light-primary">
                  {previewDoc.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                aria-label="Close document preview"
                className="p-1 text-light-on-surface-variant hover:text-light-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="p-gutter-lg overflow-y-auto bg-light-surface-container-low flex-1">
              <pre className="whitespace-pre-wrap font-mono text-mono-md text-light-on-surface leading-relaxed">
                {previewDoc.content}
              </pre>
            </div>
            <div className="px-gutter-lg py-gutter-md border-t border-light-outline-variant flex items-center justify-end gap-gutter-sm">
              <button
                type="button"
                onClick={() => setPreviewDoc(null)}
                className="px-gutter-md py-1.5 rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => handleDownload(previewDoc)}
                className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Copy
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
