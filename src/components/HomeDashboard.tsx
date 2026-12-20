import { useState } from 'react';
import {
  ArrowRight,
  Building,
  Building2,
  Calendar,
  ChevronRight,
  Droplets,
  FolderOpen,
  Gavel,
  Headphones,
  LayoutGrid,
  Mail,
  MapPin,
  Megaphone,
  Phone,
  ShieldAlert,
  Siren,
  Users,
  Waves,
  Wrench,
  Zap,
  ArrowUpDown,
} from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data/seedData';
import type { Notice, NoticePriority, PortalConfig, PortalRoute } from '../types/portal';

interface HomeDashboardProps {
  config: PortalConfig;
  notices: Notice[];
  onNavigate: (route: PortalRoute) => void;
}

const DIRECTORY_ITEMS: {
  route: PortalRoute;
  title: string;
  description: string;
  icon: typeof Building2;
  iconWrapClass: string;
}[] = [
  {
    route: 'apartment-information',
    title: 'Apartment Information',
    description: 'Ward 6 profile, towers, floors & unit overview.',
    icon: Building2,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'association-members',
    title: 'Association Members',
    description: 'Committee directory with call & email shortcuts.',
    icon: Users,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'amenities',
    title: 'Amenities',
    description: 'Clubhouse, pool, gym, timings & booking rules.',
    icon: Waves,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'rules-regulations',
    title: 'Rules & Regulations',
    description: 'Society bylaws, parking, pets & PDF download.',
    icon: Gavel,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'service-providers',
    title: 'Service Providers',
    description: 'Electricians, plumbers, housekeeping & local help.',
    icon: Wrench,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'emergency-contacts',
    title: 'Emergency Contacts',
    description: 'Police, fire, hospital, security & lift rescue.',
    icon: Siren,
    iconWrapClass: 'bg-light-error-container text-light-on-error-container',
  },
  {
    route: 'important-documents',
    title: 'Important Documents',
    description: 'Meeting minutes, forms & association PDFs.',
    icon: FolderOpen,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'announcements',
    title: 'Announcements',
    description: 'Water, power, lift notices & festival updates.',
    icon: Megaphone,
    iconWrapClass: 'bg-light-secondary-container text-light-on-secondary-container',
  },
  {
    route: 'contact-association',
    title: 'Contact Association',
    description: 'Submit resident inquiries & office requests.',
    icon: Mail,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
  {
    route: 'location-directions',
    title: 'Location & Map',
    description: 'Campus layout, directions & nearby landmarks.',
    icon: MapPin,
    iconWrapClass: 'bg-light-primary-container/10 text-light-primary',
  },
];

function getPriorityStyle(priority: NoticePriority) {
  switch (priority) {
    case 'Urgent':
      return 'bg-light-error-container text-light-on-error-container';
    case 'Important':
      return 'bg-light-secondary-container text-light-on-secondary-container';
    default:
      return 'bg-light-surface-container text-light-on-surface';
  }
}

function NoticeIcon({ iconKey }: { iconKey: Notice['iconKey'] }) {
  const cls = 'w-4 h-4 text-light-primary shrink-0';
  switch (iconKey) {
    case 'water':
      return <Droplets className={cls} aria-hidden="true" />;
    case 'event':
      return <Calendar className={cls} aria-hidden="true" />;
    case 'elevator':
      return <ArrowUpDown className={cls} aria-hidden="true" />;
    case 'power':
      return <Zap className={cls} aria-hidden="true" />;
    case 'security':
      return <ShieldAlert className={cls} aria-hidden="true" />;
    default:
      return <Megaphone className={cls} aria-hidden="true" />;
  }
}

export function HomeDashboard({ config, notices, onNavigate }: HomeDashboardProps) {
  const [heroImgError, setHeroImgError] = useState(false);
  const featuredNotices = notices.slice(0, 3);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <main id="top" className="flex-1">
      {/* Welcome Banner */}
      <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl lg:py-section grid grid-cols-1 lg:grid-cols-12 gap-gutter-xl items-center">
          <div className="lg:col-span-7 flex flex-col gap-gutter-md">
            <p className="inline-flex items-center gap-gutter-sm self-start font-label text-label-sm text-light-secondary tracking-wider">
              <Building2 className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
              <span>Society Ward Number: {config.wardNumber} · Official Portal</span>
            </p>

            <h1 className="font-display text-display-lg-mobile lg:text-display-lg text-light-primary text-balance">
              Welcome to {config.communityName}
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              Your one-stop destination for apartment information, community services, important contacts, and resident updates.
            </p>

            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              <button
                type="button"
                onClick={() => scrollToSection('quick-access')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <LayoutGrid className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">Explore Community Hub</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('emergency-contacts')}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-gutter-sm rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary"
              >
                <Siren className="w-4 h-4 text-light-error shrink-0" aria-hidden="true" />
                <span className="font-label text-label-lg">Emergency Contacts</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-lg overflow-hidden border border-light-outline-variant shadow-sm bg-light-surface-container-low">
              {heroImgError ? (
                <div className="w-full h-64 lg:h-80 bg-gradient-to-br from-light-primary to-light-primary-container flex flex-col items-center justify-center gap-2 text-light-on-primary p-6 text-center">
                  <Building2 className="w-12 h-12 text-accent" aria-hidden="true" />
                  <p className="font-headline text-title-lg">{config.communityName}</p>
                  <p className="font-body text-body-md text-light-on-primary-container">
                    Society Ward Number {config.wardNumber}
                  </p>
                </div>
              ) : (
                <img
                  src={HERO_IMAGE_PATH}
                  alt="Metropolis Pristine residential apartment complex and landscaped gardens"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgError(true)}
                  className="w-full h-64 lg:h-80 object-cover"
                />
              )}
              <div className="px-gutter-md py-gutter-sm bg-light-surface-container-lowest border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {config.communityName} Residential Complex
                </span>
                <span className="font-mono text-mono-md text-light-primary tabular-nums whitespace-nowrap">
                  Ward 0{config.wardNumber}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Important Information Widgets */}
      <section id="important-info" className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm mb-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-primary">At a Glance</h2>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Key community details &amp; verified contacts
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {/* Widget 1: Society Ward & Address */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-primary">Ward &amp; Address</h3>
              <Building className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-mono text-mono-md text-light-primary tabular-nums">
                Society Ward Number: {config.wardNumber}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {config.address}, {config.cityPin}
              </p>
            </div>
          </article>

          {/* Widget 2: Towers & Units */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-primary">Blocks &amp; Residences</h3>
              <Building2 className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-headline text-headline-md text-light-primary tabular-nums">
                {config.totalBlocks} Towers · {config.totalUnits} Units
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant">
                {config.totalFloors} residential floors per block with dual basement parking.
              </p>
            </div>
          </article>

          {/* Widget 3: Association Contact */}
          <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-primary">Association Office</h3>
              <Headphones className="w-5 h-5 text-light-secondary shrink-0" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-body text-body-md text-light-on-surface-variant">
                Secretary &amp; Management Desk
              </p>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {config.officePhone}
              </p>
            </div>
            <footer className="pt-gutter-sm border-t border-light-outline-variant">
              <a
                href={`tel:${config.officePhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Association</span>
              </a>
            </footer>
          </article>

          {/* Widget 4: Emergency Contact */}
          <article className="h-full bg-light-surface-container-lowest border border-light-error/40 rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md">
            <header className="flex items-center justify-between gap-gutter-sm">
              <h3 className="font-title text-title-md text-light-error">Emergency Desk</h3>
              <Siren className="w-5 h-5 text-light-error shrink-0" aria-hidden="true" />
            </header>
            <div className="flex flex-col gap-gutter-xs">
              <p className="font-body text-body-md text-light-on-surface-variant">
                24/7 Security Gate &amp; Lift Rescue
              </p>
              <p className="font-mono text-mono-md text-light-on-surface tabular-nums">
                {config.securityPhone}
              </p>
            </div>
            <footer className="pt-gutter-sm border-t border-light-outline-variant">
              <a
                href={`tel:${config.securityPhone.replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-xs rounded bg-light-error text-light-on-error hover:bg-light-on-error-container font-label text-label-lg transition-colors duration-150"
              >
                <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>Call Security</span>
              </a>
            </footer>
          </article>
        </div>
      </section>

      {/* Quick Access Cards (All 10 Portal Sections) */}
      <section id="quick-access" className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-lg">
        <div className="flex flex-wrap items-baseline justify-between gap-gutter-sm mb-gutter-lg">
          <h2 className="font-headline text-headline-md text-light-primary">
            Community Directory &amp; Services
          </h2>
          <span className="font-body text-body-md text-light-on-surface-variant">
            Select a section to view details
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-gutter-md items-stretch">
          {DIRECTORY_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => onNavigate(item.route)}
                className="h-full text-left group bg-light-surface-container-lowest border border-light-outline-variant hover:border-accent rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-light-primary"
              >
                <header className="w-full flex items-start justify-between gap-gutter-sm">
                  <div
                    className={`w-10 h-10 rounded flex items-center justify-center shrink-0 ${item.iconWrapClass}`}
                  >
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <ArrowRight
                    className="w-5 h-5 text-light-on-surface-variant group-hover:text-light-primary transition-transform duration-150 group-hover:translate-x-0.5 shrink-0"
                    aria-hidden="true"
                  />
                </header>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-md text-light-primary">{item.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Latest Announcements & Notices */}
      <section id="announcements" className="max-w-7xl mx-auto px-gutter-md lg:px-page-margin py-gutter-xl">
        <div className="flex flex-wrap items-center justify-between gap-gutter-sm mb-gutter-lg">
          <div className="flex items-baseline gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-primary">
              Latest Announcements &amp; Notices
            </h2>
            <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
              {notices.length} active
            </span>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('announcements')}
            className="inline-flex items-center gap-gutter-xs font-label text-label-lg text-light-primary hover:underline"
          >
            <span>View All Notices</span>
            <ChevronRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {featuredNotices.map((notice) => (
            <article
              key={notice.id}
              onClick={() => onNavigate('announcements')}
              className="h-full cursor-pointer bg-light-surface-container-lowest border border-light-outline-variant hover:border-accent rounded-md p-gutter-lg shadow-sm flex flex-col justify-between gap-gutter-md transition-colors duration-150"
            >
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span
                    className={`inline-flex items-center px-gutter-sm py-0.5 rounded font-label text-label-sm ${getPriorityStyle(
                      notice.priority
                    )}`}
                  >
                    {notice.priority}
                  </span>
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {notice.date}
                  </span>
                </div>
                <h3 className="font-title text-title-md text-light-primary">{notice.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  {notice.summary}
                </p>
              </div>
              <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-sm">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  {notice.category}
                </span>
                <NoticeIcon iconKey={notice.iconKey} />
              </footer>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
