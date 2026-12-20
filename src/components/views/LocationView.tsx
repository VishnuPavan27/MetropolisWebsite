import { Compass, Copy, MapPin, Navigation } from 'lucide-react';
import { LANDMARKS } from '../../data/seedData';
import type { PortalConfig } from '../../types/portal';
import { PageHeader } from '../PageHeader';

interface LocationViewProps {
  config: PortalConfig;
  onBack: () => void;
  onNotify: (msg: string) => void;
}

export function LocationView({ config, onBack, onNotify }: LocationViewProps) {
  const handleCopy = (value: string, label: string) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    onNotify(`${label} copied to clipboard.`);
  };

  return (
    <main className="flex-1">
      <PageHeader
        sectionLabel="Campus Layout & Directions"
        title="Location & Map"
        description="Find directions to Metropolis Pristine, review internal tower orientation, gate entry rules, and distances to key neighborhood landmarks."
        onBack={onBack}
      />

      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl space-y-gutter-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">
          {/* Interactive Schematic Campus Map */}
          <div className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Compass className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h2 className="font-headline text-title-lg text-light-primary">
                  Campus Site Orientation
                </h2>
              </div>
              <span className="font-mono text-mono-md text-light-on-surface-variant">North ↑</span>
            </div>

            <div className="w-full rounded border border-light-outline-variant bg-[#EFF3F7] p-4 overflow-hidden">
              <svg
                viewBox="0 0 640 360"
                className="w-full h-auto"
                role="img"
                aria-label="Schematic campus map of Metropolis Pristine showing Towers A, B, C, D, central garden courtyard, clubhouse, swimming pool, and entry gates"
              >
                {/* Main Avenue */}
                <rect x="0" y="308" width="640" height="52" fill="#DCE2EA" />
                <line x1="0" y1="334" x2="640" y2="334" stroke="#9AA5B4" strokeDasharray="10 8" strokeWidth="2" />
                <text x="320" y="340" textAnchor="middle" fill="#30476A" fontSize="12" fontWeight="600">
                  Gardenia Avenue (Ward No. 6)
                </text>

                {/* Campus Boundary */}
                <rect x="28" y="20" width="584" height="272" rx="10" fill="#F8FAFC" stroke="#0F294A" strokeWidth="2" />

                {/* Central Courtyard Garden */}
                <rect x="190" y="88" width="260" height="140" rx="12" fill="#E3F2E6" stroke="#7AA884" strokeWidth="1.5" />
                <text x="320" y="138" textAnchor="middle" fill="#146C2E" fontSize="12" fontWeight="600">
                  Central Landscaped Courtyard
                </text>

                {/* Pool */}
                <rect x="260" y="156" width="120" height="44" rx="6" fill="#CBEAF5" stroke="#3B82A6" strokeWidth="1.5" />
                <text x="320" y="182" textAnchor="middle" fill="#0F294A" fontSize="11" fontWeight="600">
                  Swimming Pool
                </text>

                {/* Clubhouse */}
                <rect x="248" y="32" width="144" height="44" rx="6" fill="#FFEFD5" stroke="#C89D3C" strokeWidth="2" />
                <text x="320" y="58" textAnchor="middle" fill="#402D00" fontSize="12" fontWeight="600">
                  Clubhouse &amp; Gym
                </text>

                {/* Tower A */}
                <rect x="54" y="42" width="110" height="82" rx="6" fill="#0F294A" />
                <text x="109" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                  Tower A
                </text>
                <text x="109" y="98" textAnchor="middle" fill="#EBF1FF" fontSize="10">
                  Cedar · 56 Units
                </text>

                {/* Tower B */}
                <rect x="54" y="186" width="110" height="82" rx="6" fill="#0F294A" />
                <text x="109" y="224" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                  Tower B
                </text>
                <text x="109" y="242" textAnchor="middle" fill="#EBF1FF" fontSize="10">
                  Magnolia · 56 Units
                </text>

                {/* Tower C */}
                <rect x="476" y="42" width="110" height="82" rx="6" fill="#0F294A" />
                <text x="531" y="80" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                  Tower C
                </text>
                <text x="531" y="98" textAnchor="middle" fill="#EBF1FF" fontSize="10">
                  Banyan · 56 Units
                </text>

                {/* Tower D */}
                <rect x="476" y="186" width="110" height="82" rx="6" fill="#0F294A" />
                <text x="531" y="224" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">
                  Tower D
                </text>
                <text x="531" y="242" textAnchor="middle" fill="#EBF1FF" fontSize="10">
                  Cypress · 56 Units
                </text>

                {/* Visitor Parking */}
                <rect x="242" y="240" width="156" height="36" rx="4" fill="#ECEEF1" stroke="#74777F" strokeWidth="1" />
                <text x="320" y="262" textAnchor="middle" fill="#191C1E" fontSize="11" fontWeight="600">
                  Visitor Bays (B1 Ramp)
                </text>

                {/* Gates */}
                <rect x="128" y="284" width="76" height="22" rx="4" fill="#C89D3C" />
                <text x="166" y="299" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  GATE 1 (MAIN)
                </text>
                <rect x="436" y="284" width="76" height="22" rx="4" fill="#795900" />
                <text x="474" y="299" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="700">
                  GATE 2 (EXIT)
                </text>
              </svg>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">
              All visitor vehicles, couriers, and emergency ambulances enter via Gate 1 (24/7 manned security desk). Service trucks are directed toward the Basement 1 ramp.
            </p>
          </div>

          {/* Address & Coordinates Card */}
          <div className="lg:col-span-5 flex flex-col gap-gutter-lg">
            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm space-y-gutter-md">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-light-secondary" aria-hidden="true" />
                <h2 className="font-headline text-title-lg text-light-primary">
                  Official Address
                </h2>
              </div>
              <div className="space-y-1">
                <p className="font-title text-title-md text-light-primary">{config.communityName}</p>
                <p className="font-body text-body-lg text-light-on-surface">{config.address}</p>
                <p className="font-mono text-mono-md text-light-on-surface-variant">
                  Society Ward Number {config.wardNumber} · {config.cityPin}
                </p>
              </div>
              <div className="pt-gutter-sm border-t border-light-outline-variant space-y-1">
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  GPS Coordinates
                </p>
                <p className="font-mono text-mono-md text-light-primary tabular-nums">
                  {config.coordinates}
                </p>
              </div>
              <div className="flex flex-wrap gap-gutter-sm pt-gutter-xs">
                <button
                  type="button"
                  onClick={() =>
                    handleCopy(
                      `${config.communityName}, ${config.address}, ${config.cityPin}`,
                      'Address'
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm"
                >
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  Copy Address
                </button>
                <button
                  type="button"
                  onClick={() => handleCopy(config.coordinates, 'Coordinates')}
                  className="inline-flex items-center gap-1.5 px-gutter-md py-1.5 rounded border border-light-outline-variant text-light-primary hover:bg-light-surface-container-low font-label text-label-sm"
                >
                  <Navigation className="w-4 h-4" aria-hidden="true" />
                  Copy Coordinates
                </button>
              </div>
            </div>

            <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm space-y-gutter-sm flex-1">
              <h3 className="font-headline text-title-lg text-light-primary">
                Delivery &amp; Visitor Notes
              </h3>
              <ul className="space-y-2 list-disc list-inside font-body text-body-md text-light-on-surface-variant">
                <li>Use Gate 1 on Gardenia Avenue for cab pickups and guest check-in.</li>
                <li>Internal speed limit is strictly 10 km/h across all lanes.</li>
                <li>Overnight guest vehicles must display a printed Gate 1 dashboard pass.</li>
                <li>Nearest metro station is Ward 6 Metro (1.1 km / 4 min drive).</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Landmarks Table */}
        <section className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md overflow-hidden shadow-sm">
          <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant">
            <h2 className="font-headline text-title-lg text-light-primary">Nearby Landmarks</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-light-surface-container-low border-b border-light-outline-variant">
                  <th className="py-3 px-gutter-lg font-label text-label-sm text-light-on-surface-variant">
                    Landmark
                  </th>
                  <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant">
                    Category
                  </th>
                  <th className="py-3 px-gutter-md font-label text-label-sm text-light-on-surface-variant text-right">
                    Distance
                  </th>
                  <th className="py-3 px-gutter-lg font-label text-label-sm text-light-on-surface-variant text-right">
                    Travel Time
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant font-body text-body-md">
                {LANDMARKS.map((lm) => (
                  <tr key={lm.name} className="hover:bg-light-surface-container-low/60">
                    <td className="py-3 px-gutter-lg font-title text-title-md text-light-primary">
                      {lm.name}
                    </td>
                    <td className="py-3 px-gutter-md text-light-on-surface-variant">{lm.type}</td>
                    <td className="py-3 px-gutter-md font-mono text-mono-md tabular-nums text-right">
                      {lm.distance}
                    </td>
                    <td className="py-3 px-gutter-lg text-light-on-surface text-right">
                      {lm.time}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
