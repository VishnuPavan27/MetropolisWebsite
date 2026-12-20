import {
  DEFAULT_CONFIG,
  INITIAL_BOOKINGS,
  INITIAL_INQUIRIES,
  INITIAL_NOTICES,
} from '../data/seedData';
import type {
  AmenityBooking,
  AuthSession,
  Notice,
  PortalConfig,
  ResidentInquiry,
} from '../types/portal';

const KEYS = {
  config: 'mp_portal_config_v1',
  notices: 'mp_portal_notices_v1',
  bookings: 'mp_portal_bookings_v1',
  inquiries: 'mp_portal_inquiries_v1',
  session: 'mp_portal_session_v1',
} as const;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadConfig(): PortalConfig {
  return readJson<PortalConfig>(KEYS.config, DEFAULT_CONFIG);
}

export function saveConfig(config: PortalConfig): void {
  writeJson(KEYS.config, config);
}

export function loadNotices(): Notice[] {
  return readJson<Notice[]>(KEYS.notices, INITIAL_NOTICES);
}

export function saveNotices(notices: Notice[]): void {
  writeJson(KEYS.notices, notices);
}

export function loadBookings(): AmenityBooking[] {
  return readJson<AmenityBooking[]>(KEYS.bookings, INITIAL_BOOKINGS);
}

export function saveBookings(bookings: AmenityBooking[]): void {
  writeJson(KEYS.bookings, bookings);
}

export function loadInquiries(): ResidentInquiry[] {
  return readJson<ResidentInquiry[]>(KEYS.inquiries, INITIAL_INQUIRIES);
}

export function saveInquiries(inquiries: ResidentInquiry[]): void {
  writeJson(KEYS.inquiries, inquiries);
}

export function loadSession(): AuthSession | null {
  return readJson<AuthSession | null>(KEYS.session, null);
}

export function saveSession(session: AuthSession | null): void {
  if (!session) {
    try {
      window.localStorage.removeItem(KEYS.session);
    } catch {
      // ignore
    }
    return;
  }
  writeJson(KEYS.session, session);
}

export function downloadTextFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
