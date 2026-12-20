import { Copy, Phone, ShieldAlert, Siren, Wrench } from 'lucide-react';
import { EMERGENCY_CONTACTS } from '../../data/seedData';
import type { EmergencyContact } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface EmergencyContactsViewProps {
  onBack: () => void;
  onNotify: (msg: string) => void;
}

function PrioritySection({
  title,
  description,
  items,
  isCritical,
  onCopy,
}: {
  title: string;
  description: string;
  items: EmergencyContact[];
  isCritical?: boolean;
  onCopy: (item: EmergencyContact) => void;
}) {
  return (
    <section className="space-y-gutter-md">
      <div className="flex items-baseline justify-between gap-gutter-sm border-b border-light-outline-variant pb-gutter-xs">
        <div>
          <h2 className="font-headline text-headline-md text-light-primary">{title}</h2>
          <p className="font-body text-body-md text-light-on-surface-variant">{description}</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
        {items.map((item) => (
          <article
            key={item.id}
            className={`h-full bg-light-surface-container-lowest rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md border ${
              isCritical ? 'border-light-error/45' : 'border-light-outline-variant'
            }`}
          >
            <div className="space-y-gutter-xs">
              <div className="flex items-start justify-between gap-gutter-sm">
                <h3
                  className={`font-title text-title-md ${
                    isCritical ? 'text-light-error' : 'text-light-primary'
                  }`}
                >
                  {item.title}
                </h3>
                {isCritical ? (
                  <Siren className="w-5 h-5 text-light-error shrink-0" aria-hidden="true" />
                ) : item.priority === 'utility' ? (
                  <Wrench className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
                ) : (
                  <ShieldAlert className="w-5 h-5 text-light-primary shrink-0" aria-hidden="true" />
                )}
              </div>
              <p className="font-label text-label-sm text-light-on-surface-variant">
                {item.department} · {item.availability}
              </p>
              <p className="font-headline text-headline-md text-light-on-surface tabular-nums pt-1">
                {item.phone}
              </p>
              {item.secondary && (
                <p className="font-mono text-mono-md text-light-on-surface-variant">
                  Alt: {item.secondary}
                </p>
              )}
              <p className="font-body text-body-md text-light-on-surface-variant pt-1">
                {item.notes}
              </p>
            </div>
            <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-2">
              <a
                href={`tel:${item.phone.replace(/\s+/g, '')}`}
                className={`inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors duration-150 ${
                  isCritical
                    ? 'bg-light-error text-light-on-error hover:bg-light-on-error-container'
                    : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                }`}
              >
                <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                Call Now
              </a>
              <button
                type="button"
                onClick={() => onCopy(item)}
                aria-label={`Copy ${item.title} number`}
                className="p-2 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
              </button>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

export function EmergencyContactsView({ onBack, onNotify }: EmergencyContactsViewProps) {
  const critical = EMERGENCY_CONTACTS.filter((c) => c.priority === 'critical');
  const utility = EMERGENCY_CONTACTS.filter((c) => c.priority === 'utility');
  const management = EMERGENCY_CONTACTS.filter((c) => c.priority === 'management');

  const handleCopy = (item: EmergencyContact) => {
    navigator.clipboard?.writeText(`${item.title}: ${item.phone}`).catch(() => {});
    onNotify(`Copied ${item.title} (${item.phone}).`);
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="24/7 Safety & Urgent Dispatch"
        title="Emergency Contacts"
        description="Immediate telephone numbers for campus security, lift rescue, police, fire, ambulance, hospital, and utility fault lines."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-xl">
        <PrioritySection
          title="Critical & Rescue Services"
          description="One-tap emergency response numbers active 24 hours a day."
          items={critical}
          isCritical
          onCopy={handleCopy}
        />
        <PrioritySection
          title="Utilities & Campus Fault Lines"
          description="Report power outages, elevator faults, or water pipeline issues."
          items={utility}
          onCopy={handleCopy}
        />
        <PrioritySection
          title="Association Escalation"
          description="Non-life-threatening governance or security follow-ups."
          items={management}
          onCopy={handleCopy}
        />
      </div>
    </main>
  );
}
