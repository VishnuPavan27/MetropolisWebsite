export type PortalRoute =
  | 'home'
  | 'apartment-information'
  | 'association-members'
  | 'amenities'
  | 'rules-regulations'
  | 'service-providers'
  | 'emergency-contacts'
  | 'important-documents'
  | 'announcements'
  | 'contact-association'
  | 'location-directions';

export type NoticePriority = 'Urgent' | 'Important' | 'Normal';

export interface Notice {
  id: string;
  title: string;
  summary: string;
  details: string;
  category: string;
  priority: NoticePriority;
  date: string;
  issuedBy: string;
  iconKey: 'water' | 'event' | 'elevator' | 'power' | 'security' | 'community';
}

export interface CommitteeMember {
  id: string;
  name: string;
  role: string;
  unit: string;
  phone: string;
  email: string;
  officeHours: string;
  group: 'Executive' | 'Operations' | 'Tower Rep';
}

export interface ServiceProvider {
  id: string;
  name: string;
  category:
    | 'Electrician'
    | 'Plumber'
    | 'Housekeeping'
    | 'Carpenter'
    | 'AC & Appliances'
    | 'Internet'
    | 'Pest Control';
  contactPerson: string;
  phone: string;
  hours: string;
  baseRate: string;
  verified: boolean;
  notes: string;
}

export interface Amenity {
  id: string;
  name: string;
  location: string;
  timings: string;
  capacity: string;
  bookingRequired: boolean;
  image?: string;
  summary: string;
  rules: string[];
  slots: string[];
}

export interface AmenityBooking {
  id: string;
  amenityId: string;
  amenityName: string;
  residentName: string;
  unit: string;
  date: string;
  slot: string;
  guests: number;
  status: 'Confirmed' | 'Pending';
  createdAt: string;
}

export interface RuleCategory {
  id: string;
  title: string;
  summary: string;
  rules: {
    id: string;
    heading: string;
    detail: string;
  }[];
}

export interface EmergencyContact {
  id: string;
  title: string;
  department: string;
  phone: string;
  secondary?: string;
  availability: string;
  priority: 'critical' | 'utility' | 'management';
  notes: string;
}

export interface PortalDocument {
  id: string;
  title: string;
  category: 'Minutes' | 'Bylaws' | 'Forms' | 'Financials' | 'Policies';
  updatedDate: string;
  fileSize: string;
  format: 'PDF' | 'TXT';
  summary: string;
  content: string;
}

export interface TowerInfo {
  id: string;
  name: string;
  floors: number;
  unitsPerFloor: number;
  totalUnits: number;
  lifts: number;
  parkingLevels: number;
  caretaker: string;
  intercom: string;
}

export interface PortalConfig {
  communityName: string;
  wardNumber: string;
  address: string;
  cityPin: string;
  officePhone: string;
  officeEmail: string;
  securityPhone: string;
  officeHours: string;
  totalBlocks: number;
  totalFloors: number;
  totalUnits: number;
  establishedYear: string;
  registrationNo: string;
  coordinates: string;
}

export interface ResidentInquiry {
  id: string;
  name: string;
  unit: string;
  email: string;
  phone: string;
  category: string;
  priority: 'Normal' | 'Urgent';
  subject: string;
  message: string;
  status: 'Open' | 'In Review' | 'Resolved';
  createdAt: string;
}

export interface AuthSession {
  email: string;
  name: string;
  role: 'resident' | 'admin';
  unit: string;
}

export interface SearchIndexItem {
  title: string;
  category: string;
  route: PortalRoute;
  keywords: string;
}
