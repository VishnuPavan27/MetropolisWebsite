import { useState, type FormEvent } from 'react';
import { Building2, Edit3, Printer, Save, X } from 'lucide-react';
import { TOWERS } from '../../data/seedData';
import type { AuthSession, PortalConfig } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface ApartmentInfoViewProps {
  config: PortalConfig;
  session: AuthSession | null;
  onUpdateConfig: (next: PortalConfig) => void;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function ApartmentInfoView({
  config,
  session,
  onUpdateConfig,
  onBack,
  onNotify,
}: ApartmentInfoViewProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<PortalConfig>(config);

  const isAdmin = session?.role === 'admin';

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    onUpdateConfig(draft);
    setEditing(false);
    onNotify('Community profile details updated and saved.');
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel={`Society Ward Number ${config.wardNumber}`}
        title="Apartment Information"
        description="Complete structural overview, residential blocks, caretaker intercoms, and official registration records for Metropolis Pristine."
        onBack={onBack}
        action={
          <div className="flex flex-wrap items-center gap-gutter-sm">
            {isAdmin && !editing && (
              <button
                type="button"
                onClick={() => {
                  setDraft(config);
                  setEditing(true);
                }}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm"
              >
                <Edit3 className="w-4 h-4" aria-hidden="true" />
                Edit Details
              </button>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low font-label text-label-sm"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              Print Summary
            </button>
          </div>
        }
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-xl">
        {/* Editable Admin Form */}
        {editing && (
          <form
            onSubmit={handleSave}
            className="bg-light-surface-container-lowest border border-accent rounded-md p-gutter-lg shadow-sm space-y-gutter-md"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-gutter-sm">
              <h2 className="font-headline text-title-lg text-light-primary">
                Update Society Configuration
              </h2>
              <button
                type="button"
                onClick={() => setEditing(false)}
                aria-label="Cancel editing"
                className="p-1 text-light-on-surface-variant hover:text-light-primary"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-md">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Ward Number</span>
                <input
                  value={draft.wardNumber}
                  onChange={(e) => setDraft({ ...draft, wardNumber: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1 md:col-span-2">
                <span className="font-label text-label-sm text-light-on-surface">Street Address</span>
                <input
                  value={draft.address}
                  onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">City &amp; PIN</span>
                <input
                  value={draft.cityPin}
                  onChange={(e) => setDraft({ ...draft, cityPin: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Office Phone</span>
                <input
                  value={draft.officePhone}
                  onChange={(e) => setDraft({ ...draft, officePhone: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Security Desk Phone</span>
                <input
                  value={draft.securityPhone}
                  onChange={(e) => setDraft({ ...draft, securityPhone: e.target.value })}
                  className="rounded border border-light-outline-variant px-3 py-2 font-body text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Total Blocks</span>
                <input
                  type="number"
                  min={1}
                  value={draft.totalBlocks}
                  onChange={(e) =>
                    setDraft({ ...draft, totalBlocks: Number(e.target.value) || 4 })
                  }
                  className="rounded border border-light-outline-variant px-3 py-2 font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Floors per Block</span>
                <input
                  type="number"
                  min={1}
                  value={draft.totalFloors}
                  onChange={(e) =>
                    setDraft({ ...draft, totalFloors: Number(e.target.value) || 14 })
                  }
                  className="rounded border border-light-outline-variant px-3 py-2 font-mono text-mono-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-on-surface">Total Residences</span>
                <input
                  type="number"
                  min={1}
                  value={draft.totalUnits}
                  onChange={(e) =>
                    setDraft({ ...draft, totalUnits: Number(e.target.value) || 224 })
                  }
                  className="rounded border border-light-outline-variant px-3 py-2 font-mono text-mono-md"
                />
              </label>
            </div>
            <div className="flex items-center justify-end gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-gutter-md py-gutter-sm rounded border border-light-outline-variant font-label text-label-sm text-light-on-surface"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                <Save className="w-4 h-4" aria-hidden="true" />
                Save Changes
              </button>
            </div>
          </form>
        )}

        {/* Key Facts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
            <p className="font-label text-label-sm text-light-on-surface-variant">Total Towers</p>
            <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
              {config.totalBlocks} Blocks
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              Cedar, Magnolia, Banyan, Cypress
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
            <p className="font-label text-label-sm text-light-on-surface-variant">Residential Units</p>
            <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
              {config.totalUnits} Flats
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              {config.totalFloors} floors per tower · 4 units / floor
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
            <p className="font-label text-label-sm text-light-on-surface-variant">Established</p>
            <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
              {config.establishedYear}
            </p>
            <p className="font-mono text-mono-md text-light-on-surface-variant mt-1">
              {config.registrationNo}
            </p>
          </div>
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg">
            <p className="font-label text-label-sm text-light-on-surface-variant">Office Timings</p>
            <p className="font-title text-title-md text-light-primary mt-1">
              Mon – Sat
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant mt-1">
              9:30 AM to 6:00 PM
            </p>
          </div>
        </div>

        {/* Tower Breakdown Table */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden">
          <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant flex items-center justify-between gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <Building2 className="w-5 h-5 text-light-secondary" aria-hidden="true" />
              <h2 className="font-headline text-title-lg text-light-primary">
                Tower &amp; Block Directory
              </h2>
            </div>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              {TOWERS.length} Towers
            </span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="py-3 px-gutter-lg font-label text-label-sm text-light-on-surface-variant">
                    Block / Tower
                  </th>
                  <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant text-right">
                    Floors
                  </th>
                  <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant text-right">
                    Units
                  </th>
                  <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant text-right">
                    Lifts
                  </th>
                  <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant">
                    Assigned Caretaker
                  </th>
                  <th className="py-3 px-gutter-lg font-label text-label-sm text-light-on-surface-variant text-right">
                    Intercom
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {TOWERS.map((tower) => (
                  <tr key={tower.id} className="hover:bg-light-surface-container-low/60">
                    <td className="py-3.5 px-gutter-lg font-title text-title-md text-light-primary">
                      {tower.name}
                    </td>
                    <td className="py-3.5 px-gutter-md font-mono text-mono-md tabular-nums text-right">
                      {tower.floors}
                    </td>
                    <td className="py-3.5 px-gutter-md font-mono text-mono-md tabular-nums text-right">
                      {tower.totalUnits}
                    </td>
                    <td className="py-3.5 px-gutter-md font-mono text-mono-md tabular-nums text-right">
                      {tower.lifts} + 1 Service
                    </td>
                    <td className="py-3.5 px-gutter-md text-light-on-surface">{tower.caretaker}</td>
                    <td className="py-3.5 px-gutter-lg font-mono text-mono-md text-light-primary tabular-nums text-right">
                      {tower.intercom}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Campus Profile Specs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-lg">
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg space-y-gutter-sm">
            <h3 className="font-headline text-title-lg text-light-primary">Registered Address</h3>
            <p className="font-body text-body-lg text-light-on-surface">{config.address}</p>
            <p className="font-mono text-mono-md text-light-on-surface-variant">
              {config.cityPin} · Ward No. {config.wardNumber}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant pt-gutter-xs border-t border-light-outline-variant">
              Office Hours: {config.officeHours}
            </p>
          </div>

          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg space-y-gutter-sm">
            <h3 className="font-headline text-title-lg text-light-primary">Infrastructure Specs</h3>
            <ul className="space-y-2 font-body text-body-md text-light-on-surface-variant">
              <li className="flex justify-between gap-4 border-b border-light-outline-variant/60 pb-1.5">
                <span>Water Supply</span>
                <span className="font-medium text-light-on-surface">Municipal + Rainwater Harvesting</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-light-outline-variant/60 pb-1.5">
                <span>Power Backup</span>
                <span className="font-medium text-light-on-surface">100% Common + 3 kVA / Flat DG</span>
              </li>
              <li className="flex justify-between gap-4 border-b border-light-outline-variant/60 pb-1.5">
                <span>Parking Bays</span>
                <span className="font-mono text-mono-md text-light-on-surface tabular-nums">
                  248 Covered · 18 Visitor
                </span>
              </li>
              <li className="flex justify-between gap-4">
                <span>Security Coverage</span>
                <span className="font-medium text-light-on-surface">24/7 CCTV · Dual Gate Access</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </main>
  );
}
