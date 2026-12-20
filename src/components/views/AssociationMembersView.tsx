import { useState } from 'react';
import { Copy, Mail, Phone } from 'lucide-react';
import { COMMITTEE_MEMBERS } from '../../data/seedData';
import type { CommitteeMember } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface AssociationMembersViewProps {
  onBack: () => void;
  onNotify: (msg: string) => void;
}

const GROUPS: ('All' | CommitteeMember['group'])[] = ['All', 'Executive', 'Operations', 'Tower Rep'];

export function AssociationMembersView({ onBack, onNotify }: AssociationMembersViewProps) {
  const [group, setGroup] = useState<'All' | CommitteeMember['group']>('All');

  const filtered =
    group === 'All'
      ? COMMITTEE_MEMBERS
      : COMMITTEE_MEMBERS.filter((m) => m.group === group);

  const handleCopy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    onNotify(`${label} copied to clipboard.`);
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Residents Welfare Association"
        title="Association Members"
        description="Contact elected committee office bearers and tower representatives for governance matters, approvals, and community initiatives."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-lg">
        {/* Filter Bar */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md">
          <div className="inline-flex flex-wrap items-center gap-1 p-1 bg-light-surface-container border border-light-outline-variant rounded-md">
            {GROUPS.map((g) => (
              <button
                key={g}
                type="button"
                onClick={() => setGroup(g)}
                className={`px-gutter-md py-1.5 rounded font-label text-label-sm transition-colors duration-150 ${
                  group === g
                    ? 'bg-light-primary text-light-on-primary shadow-sm'
                    : 'text-light-on-surface-variant hover:text-light-primary'
                }`}
              >
                {g === 'All' ? 'All Members' : g}
              </button>
            ))}
          </div>
          <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
            Showing {filtered.length} of {COMMITTEE_MEMBERS.length}
          </span>
        </div>

        {/* Directory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg">
          {filtered.map((member) => {
            const initials = member.name
              .split(' ')
              .map((w) => w[0])
              .join('')
              .slice(0, 2);
            return (
              <article
                key={member.id}
                className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md"
              >
                <div className="space-y-gutter-sm">
                  <div className="flex items-start justify-between gap-gutter-sm">
                    <div className="flex items-center gap-gutter-sm">
                      <div className="w-11 h-11 rounded bg-light-primary text-accent border border-accent/60 flex items-center justify-center font-display text-title-md shrink-0">
                        {initials}
                      </div>
                      <div>
                        <h3 className="font-title text-title-md text-light-primary">
                          {member.name}
                        </h3>
                        <p className="font-label text-label-sm text-light-secondary">
                          {member.role}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-gutter-sm border-t border-light-outline-variant/60 space-y-1.5 font-body text-body-md">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-light-on-surface-variant">Residence</span>
                      <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                        {member.unit}
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-light-on-surface-variant">Office Hours</span>
                      <span className="text-light-on-surface text-right">{member.officeHours}</span>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-light-on-surface-variant">Phone</span>
                      <span className="font-mono text-mono-md text-light-primary tabular-nums">
                        {member.phone}
                      </span>
                    </div>
                  </div>
                </div>

                <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-xs">
                  <div className="flex items-center gap-gutter-sm">
                    <a
                      href={`tel:${member.phone.replace(/\s+/g, '')}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm transition-colors duration-150"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      Call
                    </a>
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-label-sm transition-colors duration-150"
                    >
                      <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                      Email
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy(`${member.name} — ${member.phone}`, 'Contact')}
                    aria-label={`Copy ${member.name}'s phone number`}
                    className="p-2 rounded text-light-on-surface-variant hover:text-light-primary hover:bg-light-surface-container-low"
                  >
                    <Copy className="w-4 h-4" aria-hidden="true" />
                  </button>
                </footer>
              </article>
            );
          })}
        </div>
      </div>
    </main>
  );
}
