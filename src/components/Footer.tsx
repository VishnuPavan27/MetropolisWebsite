import type { PortalConfig, PortalRoute } from '../types/portal';

interface FooterProps {
  config: PortalConfig;
  onNavigate: (route: PortalRoute) => void;
}

const QUICK_LINKS: { label: string; route: PortalRoute }[] = [
  { label: 'Apartment Information', route: 'apartment-information' },
  { label: 'Association Contacts', route: 'association-members' },
  { label: 'Service Providers', route: 'service-providers' },
  { label: 'Amenities', route: 'amenities' },
  { label: 'Rules and Regulations', route: 'rules-regulations' },
  { label: 'Emergency Contacts', route: 'emergency-contacts' },
];

export function Footer({ config, onNavigate }: FooterProps) {
  return (
    <footer className="bg-light-primary text-light-on-primary border-t-2 border-accent mt-gutter-xl no-print">
      <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl grid grid-cols-1 md:grid-cols-12 gap-gutter-xl">
        <div className="md:col-span-5 flex flex-col gap-gutter-sm">
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="flex items-center gap-gutter-sm text-left self-start focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
          >
            <div className="w-9 h-9 rounded bg-light-primary text-accent flex items-center justify-center border border-accent shrink-0">
              <span className="font-display text-title-md">MP</span>
            </div>
            <div>
              <p className="font-headline text-title-md text-light-on-primary uppercase">
                {config.communityName}
              </p>
              <p className="font-label text-label-sm text-light-on-primary-container">
                Resident Community Portal
              </p>
            </div>
          </button>
          <p className="font-body text-body-md text-light-on-primary-container max-w-prose">
            Designed to keep our community connected and informed.
          </p>
        </div>

        <div className="md:col-span-7">
          <h3 className="font-label text-label-lg text-accent mb-gutter-md">Quick Links</h3>
          <ul className="grid grid-cols-2 sm:grid-cols-3 gap-gutter-sm font-body text-body-md text-light-on-primary-container">
            {QUICK_LINKS.map((link) => (
              <li key={link.route}>
                <button
                  type="button"
                  onClick={() => onNavigate(link.route)}
                  className="text-left hover:text-light-on-primary hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent rounded"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-light-primary-container py-gutter-md px-gutter-md lg:px-page-margin text-center">
        <p className="font-label text-label-sm text-light-on-primary-container">
          {config.communityName} · Society Ward Number {config.wardNumber} · Resident Community Portal
        </p>
      </div>
    </footer>
  );
}
