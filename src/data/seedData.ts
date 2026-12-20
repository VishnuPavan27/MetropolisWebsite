import type {
  Amenity,
  AmenityBooking,
  CommitteeMember,
  EmergencyContact,
  Notice,
  PortalConfig,
  PortalDocument,
  ResidentInquiry,
  RuleCategory,
  SearchIndexItem,
  ServiceProvider,
  TowerInfo,
} from '../types/portal';

export const HERO_IMAGE_PATH = '/src/assets/images/hero_metropolis_pristine_1797737478162.jpg';

export const DEFAULT_CONFIG: PortalConfig = {
  communityName: 'Metropolis Pristine',
  wardNumber: '6',
  address: '42 Gardenia Avenue, East Enclave, Metropolis',
  cityPin: 'PIN 560066',
  officePhone: '+91 80 4123 0600',
  officeEmail: 'office@metropolispristine.org',
  securityPhone: '+91 80 4123 0611',
  officeHours: 'Mon – Sat · 9:30 AM to 6:00 PM',
  totalBlocks: 4,
  totalFloors: 14,
  totalUnits: 224,
  establishedYear: '2019',
  registrationNo: 'MP-RWA/W06/2019-418',
  coordinates: '12.9716° N, 77.7499° E',
};

export const TOWERS: TowerInfo[] = [
  {
    id: 'tower-a',
    name: 'Tower A — Cedar',
    floors: 14,
    unitsPerFloor: 4,
    totalUnits: 56,
    lifts: 2,
    parkingLevels: 2,
    caretaker: 'Ramesh Kulkarni',
    intercom: 'Ext. 101',
  },
  {
    id: 'tower-b',
    name: 'Tower B — Magnolia',
    floors: 14,
    unitsPerFloor: 4,
    totalUnits: 56,
    lifts: 2,
    parkingLevels: 2,
    caretaker: 'Suresh Nair',
    intercom: 'Ext. 201',
  },
  {
    id: 'tower-c',
    name: 'Tower C — Banyan',
    floors: 14,
    unitsPerFloor: 4,
    totalUnits: 56,
    lifts: 2,
    parkingLevels: 2,
    caretaker: 'Mahesh Gowda',
    intercom: 'Ext. 301',
  },
  {
    id: 'tower-d',
    name: 'Tower D — Cypress',
    floors: 14,
    unitsPerFloor: 4,
    totalUnits: 56,
    lifts: 2,
    parkingLevels: 2,
    caretaker: 'Prakash Rao',
    intercom: 'Ext. 401',
  },
];

export const INITIAL_NOTICES: Notice[] = [
  {
    id: 'n-1',
    title: 'Scheduled Overhead Tank Cleaning',
    summary:
      'Water supply across Towers A and B will pause briefly on 22 Dec from 10:00 AM to 2:30 PM during scheduled tank sanitization.',
    details:
      'Our certified water hygiene vendor will clean and chlorinate both domestic overhead tanks and the rooftop flushing reservoirs for Towers A and B on Tuesday, 22 December 2026. Residents are advised to store adequate drinking water prior to 9:30 AM. Supply for Towers C and D remains unaffected; their cleaning cycle is scheduled for 29 December.',
    category: 'Water Supply Updates',
    priority: 'Urgent',
    date: '20 Dec 2026',
    issuedBy: 'Facility Operations Committee',
    iconKey: 'water',
  },
  {
    id: 'n-2',
    title: 'Annual General Body Meeting',
    summary:
      'Notice of the Annual General Body Meeting (AGM) covering the 2026–27 maintenance budget, solar rooftop proposal, and committee elections.',
    details:
      'All flat owners are invited to attend the AGM on Sunday, 10 January 2027 at 10:30 AM in the Clubhouse Main Hall (Level 1). Agenda items include: (1) Approval of audited accounts for FY 2025–26, (2) Proposal for common-area solar canopy installation, (3) EV charging bay tariff guidelines, and (4) Election of two Tower Representative seats.',
    category: 'Important Meetings',
    priority: 'Important',
    date: '18 Dec 2026',
    issuedBy: 'Association Secretary',
    iconKey: 'event',
  },
  {
    id: 'n-3',
    title: 'Passenger Lift Inspection',
    summary:
      'Quarterly safety inspection and brake calibration for passenger elevators across all four towers will proceed sequentially this week.',
    details:
      'Engineers from the elevator OEM will inspect one lift per tower at a time between 11:00 AM and 3:00 PM from 21–24 December 2026. Service lifts will remain operational during each 90-minute slot. Please press the emergency intercom button inside any cabin if assistance is required.',
    category: 'Lift Maintenance Notices',
    priority: 'Normal',
    date: '15 Dec 2026',
    issuedBy: 'Maintenance Team',
    iconKey: 'elevator',
  },
  {
    id: 'n-4',
    title: 'Winter Terrace Acoustic Hours',
    summary:
      'Reminder for holiday gatherings: rooftop lounge and clubhouse patio music must lower after 10:00 PM per Ward 6 bylaws.',
    details:
      'With seasonal celebrations approaching, please ensure rooftop and balcony gatherings respect the 10:00 PM quiet-hours guideline so senior citizens and young families can rest comfortably. Prior booking is required for groups exceeding 12 guests in the Clubhouse Lounge.',
    category: 'Community Guidelines',
    priority: 'Normal',
    date: '12 Dec 2026',
    issuedBy: 'Cultural & Community Desk',
    iconKey: 'community',
  },
  {
    id: 'n-5',
    title: 'DG Backup Load Test',
    summary:
      'Monthly 20-minute diesel generator load test will be performed on Saturday morning at 10:15 AM with a brief 10-second changeover.',
    details:
      'As part of preventive electrical readiness, backup generators supplying common corridors, lifts, and flat emergency circuits will undergo a synchronized load test. Residents may notice a short flicker during transfer. Please avoid scheduling elevator moves during this window.',
    category: 'Power & Backup',
    priority: 'Important',
    date: '09 Dec 2026',
    issuedBy: 'Electrical Maintenance Desk',
    iconKey: 'power',
  },
  {
    id: 'n-6',
    title: 'Updated Visitor Parking Pass Policy',
    summary:
      'Overnight visitor vehicles parked in Basement 1 must register license plate details at Gate 1 Security before 11:00 PM.',
    details:
      'To preserve reserved owner bays and ensure clear fire-tender access lanes, overnight guests should park strictly in marked Visitor Bays V-01 through V-18 in Basement 1 and display the dashboard pass issued by Gate 1.',
    category: 'Security & Parking',
    priority: 'Normal',
    date: '04 Dec 2026',
    issuedBy: 'Security Committee',
    iconKey: 'security',
  },
];

export const COMMITTEE_MEMBERS: CommitteeMember[] = [
  {
    id: 'cm-1',
    name: 'Rajeshwar Menon',
    role: 'President',
    unit: 'Tower A · 1202',
    phone: '+91 98450 11201',
    email: 'president@metropolispristine.org',
    officeHours: 'Sat · 10:30 AM – 12:30 PM',
    group: 'Executive',
  },
  {
    id: 'cm-2',
    name: 'Ananya Deshmukh',
    role: 'Vice President',
    unit: 'Tower B · 904',
    phone: '+91 98450 11202',
    email: 'vp@metropolispristine.org',
    officeHours: 'Wed · 6:00 PM – 7:30 PM',
    group: 'Executive',
  },
  {
    id: 'cm-3',
    name: 'Vikramaditya Shetty',
    role: 'Honorary Secretary',
    unit: 'Tower A · 701',
    phone: '+91 98450 11203',
    email: 'secretary@metropolispristine.org',
    officeHours: 'Tue & Fri · 6:00 PM – 8:00 PM',
    group: 'Executive',
  },
  {
    id: 'cm-4',
    name: 'Meenakshi Iyer',
    role: 'Treasurer',
    unit: 'Tower C · 1103',
    phone: '+91 98450 11204',
    email: 'treasurer@metropolispristine.org',
    officeHours: 'Sat · 11:00 AM – 1:00 PM',
    group: 'Executive',
  },
  {
    id: 'cm-5',
    name: 'Arjun Malhotra',
    role: 'Facility & Maintenance Chair',
    unit: 'Tower D · 602',
    phone: '+91 98450 11205',
    email: 'facilities@metropolispristine.org',
    officeHours: 'Thu · 5:30 PM – 7:00 PM',
    group: 'Operations',
  },
  {
    id: 'cm-6',
    name: 'Priya Nambiar',
    role: 'Community & Cultural Lead',
    unit: 'Tower B · 403',
    phone: '+91 98450 11206',
    email: 'events@metropolispristine.org',
    officeHours: 'Sun · 11:00 AM – 12:30 PM',
    group: 'Operations',
  },
  {
    id: 'cm-7',
    name: 'Siddharth Joshi',
    role: 'Tower A & B Representative',
    unit: 'Tower A · 304',
    phone: '+91 98450 11207',
    email: 'rep-ab@metropolispristine.org',
    officeHours: 'By Appointment',
    group: 'Tower Rep',
  },
  {
    id: 'cm-8',
    name: 'Kavita Subramanian',
    role: 'Tower C & D Representative',
    unit: 'Tower D · 804',
    phone: '+91 98450 11208',
    email: 'rep-cd@metropolispristine.org',
    officeHours: 'By Appointment',
    group: 'Tower Rep',
  },
];

export const AMENITIES: Amenity[] = [
  {
    id: 'am-pool',
    name: 'Swimming Pool & Deck',
    location: 'Central Courtyard Pavilion',
    timings: '6:00 AM – 10:00 AM · 4:00 PM – 8:30 PM',
    capacity: '20 swimmers / session',
    bookingRequired: false,
    image: '/src/assets/images/amenity_pool_1797737477170.jpg',
    summary:
      'Temperature-balanced 25-meter lap pool with a shaded kids’ splash zone, shower changing suites, and teak deck loungers.',
    rules: [
      'Shower before entering the pool and wear proper nylon/lycra swimwear.',
      'Children under 12 must be accompanied by a supervising adult.',
      'Pool remains closed every Monday from 10:00 AM – 4:00 PM for filtration cleaning.',
    ],
    slots: ['6:30 AM – 7:30 AM', '7:30 AM – 8:30 AM', '5:00 PM – 6:00 PM', '6:30 PM – 7:30 PM'],
  },
  {
    id: 'am-club',
    name: 'Clubhouse Lounge & Hall',
    location: 'Clubhouse · Ground & Mezzanine',
    timings: '9:00 AM – 10:00 PM (Daily)',
    capacity: 'Up to 65 guests',
    bookingRequired: true,
    image: '/src/assets/images/amenity_clubhouse_1797737478817.jpg',
    summary:
      'Double-height oak-paneled resident lounge for reading, committee meetings, family celebrations, and private receptions.',
    rules: [
      'Advance reservation required at least 48 hours prior for private events.',
      'Music and amplified audio must conclude promptly by 10:00 PM.',
      'Host resident is responsible for post-event housekeeping clearance.',
    ],
    slots: ['10:00 AM – 1:00 PM', '2:00 PM – 5:30 PM', '6:30 PM – 10:00 PM'],
  },
  {
    id: 'am-gym',
    name: 'Fitness Studio & Gym',
    location: 'Clubhouse · East Wing',
    timings: '5:30 AM – 10:00 PM (Daily)',
    capacity: '14 residents',
    bookingRequired: false,
    image: '/src/assets/images/amenity_gym_1797737477244.jpg',
    summary:
      'Garden-facing fitness suite outfitted with commercial treadmills, elliptical trainers, free-weight rack, cable station, and yoga mats.',
    rules: [
      'Carry a personal towel and clean non-marking athletic shoes.',
      'Re-rack dumbbells and wipe down benches immediately after use.',
      'Limit treadmill sessions to 30 minutes when others are waiting.',
    ],
    slots: ['6:00 AM – 7:00 AM', '7:00 AM – 8:00 AM', '6:00 PM – 7:00 PM', '7:30 PM – 8:30 PM'],
  },
  {
    id: 'am-terrace',
    name: 'Rooftop Reading & Lawn Deck',
    location: 'Tower B · Level 15',
    timings: '6:30 AM – 9:30 PM',
    capacity: '30 residents',
    bookingRequired: true,
    summary:
      'Open-air landscaped sky terrace with pergola seating, morning yoga lawn, and panoramic neighborhood views.',
    rules: [
      'No open flames, charcoal grills, or glassware on the timber deck.',
      'Keep furniture inside shaded pergola zones during windy weather.',
      'Leave the terrace clear of litter after use.',
    ],
    slots: ['7:00 AM – 9:00 AM', '4:30 PM – 6:30 PM', '7:00 PM – 9:30 PM'],
  },
  {
    id: 'am-park',
    name: 'Children’s Play Garden',
    location: 'South Courtyard',
    timings: '7:00 AM – 8:30 PM',
    capacity: 'Open Access',
    bookingRequired: false,
    summary:
      'Soft-surfaced play area featuring swings, climbing deck, shaded parent benches, and pedestrian-only garden walkways.',
    rules: [
      'Bicycles and scooters are permitted only along the outer perimeter path.',
      'Dogs must remain on leash and outside the cushioned play zone.',
    ],
    slots: ['Open Access'],
  },
  {
    id: 'am-guest',
    name: 'Executive Guest Suites (2 Rooms)',
    location: 'Clubhouse · Level 2',
    timings: 'Check-in 2:00 PM · Check-out 11:00 AM',
    capacity: '2 adults + 1 child / suite',
    bookingRequired: true,
    summary:
      'Furnished air-conditioned suites available exclusively for visiting family members of Metropolis Pristine residents.',
    rules: [
      'Maximum consecutive stay of 5 nights per booking.',
      'Guest ID verification must be completed at Gate 1 and Association Desk.',
    ],
    slots: ['Full Day Stay (Check-in 2:00 PM)'],
  },
];

export const SERVICE_PROVIDERS: ServiceProvider[] = [
  {
    id: 'sp-1',
    name: 'BrightLine Electricals',
    category: 'Electrician',
    contactPerson: 'Senthil Kumar',
    phone: '+91 98441 22014',
    hours: '8:00 AM – 9:00 PM (Emergency 24/7)',
    baseRate: '₹300 visit / inspection',
    verified: true,
    notes: 'MCB panel troubleshooting, inverter wiring, lighting fixtures, and ceiling fans.',
  },
  {
    id: 'sp-2',
    name: 'ClearFlow Plumbing Desk',
    category: 'Plumber',
    contactPerson: 'Narayanappa M.',
    phone: '+91 98441 22019',
    hours: '8:00 AM – 8:00 PM',
    baseRate: '₹250 visit / standard check',
    verified: true,
    notes: 'Concealed cistern repair, mixer taps, drainage clearing, and pressure pumps.',
  },
  {
    id: 'sp-3',
    name: 'Pristine Home Care',
    category: 'Housekeeping',
    contactPerson: 'Lakshmi Devi',
    phone: '+91 98441 22031',
    hours: '7:00 AM – 6:30 PM',
    baseRate: '₹2,800 – ₹4,500 / month',
    verified: true,
    notes: 'Verified part-time domestic help, deep kitchen cleaning, and balcony washing.',
  },
  {
    id: 'sp-4',
    name: 'TimberCraft Interiors',
    category: 'Carpenter',
    contactPerson: 'Harish Acharya',
    phone: '+91 98441 22042',
    hours: '9:30 AM – 6:30 PM (No Sun)',
    baseRate: '₹400 visit / quote on site',
    verified: true,
    notes: 'Modular hinges, wardrobe sliding tracks, door locks, and custom shelving.',
  },
  {
    id: 'sp-5',
    name: 'CoolBreeze HVAC Care',
    category: 'AC & Appliances',
    contactPerson: 'Imran Pasha',
    phone: '+91 98441 22058',
    hours: '9:00 AM – 7:30 PM',
    baseRate: '₹550 split AC service',
    verified: true,
    notes: 'Jet-wash servicing, gas top-up, chimney cleaning, and washer diagnostics.',
  },
  {
    id: 'sp-6',
    name: 'Apex Fiber Broadband',
    category: 'Internet',
    contactPerson: 'Rohan Kulkarni (In-House Rep)',
    phone: '+91 98441 22063',
    hours: '9:00 AM – 8:00 PM',
    baseRate: 'From ₹699 / month',
    verified: true,
    notes: 'Fiber conduit pre-wired in all 224 flats across Towers A–D.',
  },
  {
    id: 'sp-7',
    name: 'SafeShield Pest Management',
    category: 'Pest Control',
    contactPerson: 'Deepak Verma',
    phone: '+91 98441 22077',
    hours: '9:00 AM – 6:00 PM (Mon – Sat)',
    baseRate: '₹950 herbal gel treatment',
    verified: true,
    notes: 'Odorless pet-safe treatments for apartments, balconies, and utility shafts.',
  },
  {
    id: 'sp-8',
    name: 'VoltGuard Power Works',
    category: 'Electrician',
    contactPerson: 'Manoj Pillai',
    phone: '+91 98441 22089',
    hours: '9:00 AM – 7:00 PM',
    baseRate: '₹350 visit / quote',
    verified: true,
    notes: 'EV charger point installation coordination and surge protection audits.',
  },
];

export const RULE_CATEGORIES: RuleCategory[] = [
  {
    id: 'rc-parking',
    title: 'Parking & Campus Traffic',
    summary: 'Speed limits, allocated owner bays, EV charging safety, and visitor passes.',
    rules: [
      {
        id: 'r-1',
        heading: '10 km/h Internal Speed Limit',
        detail:
          'All vehicles entering Gate 1 and Gate 2 must stay under 10 km/h and yield to pedestrians on courtyard crossings.',
      },
      {
        id: 'r-2',
        heading: 'Allocated Bay Discipline',
        detail:
          'Residents must park strictly within their assigned slot numbers. Unused bays may not be sub-leased to non-residents without written Association approval.',
      },
      {
        id: 'r-3',
        heading: 'Visitor Parking Overnight Registration',
        detail:
          'Overnight visitor vehicles parked in Basement 1 (V-01 to V-18) must display a Gate 1 pass issued prior to 11:00 PM.',
      },
    ],
  },
  {
    id: 'rc-pets',
    title: 'Pets & Shared Walkways',
    summary: 'Responsible pet stewardship across lobbies, lifts, and landscaped lawns.',
    rules: [
      {
        id: 'r-4',
        heading: 'Leash Requirement',
        detail:
          'All dogs must be kept on a secure leash in lobbies, corridors, elevators, basement lanes, and courtyard pathways.',
      },
      {
        id: 'r-5',
        heading: 'Cleanliness & Waste Bags',
        detail:
          'Pet owners must carry waste disposal bags and clean up immediately. Designated green bins are located beside the East and West garden arches.',
      },
    ],
  },
  {
    id: 'rc-noise',
    title: 'Quiet Hours & Renovations',
    summary: 'Permitted drilling windows, noise courtesy, and interior work deposits.',
    rules: [
      {
        id: 'r-6',
        heading: 'Quiet Hours (10:00 PM – 7:00 AM)',
        detail:
          'Keep television, music, and balcony gatherings low between 10:00 PM and 7:00 AM on all days.',
      },
      {
        id: 'r-7',
        heading: 'Renovation & Drilling Hours',
        detail:
          'Loud carpentry or drilling is allowed strictly Mon – Sat, 9:30 AM – 1:30 PM and 3:00 PM – 6:00 PM. Strictly prohibited on Sundays and public holidays.',
      },
    ],
  },
  {
    id: 'rc-move',
    title: 'Move-In, Move-Out & Waste',
    summary: 'Service lift booking, security clearance, and mandatory dry/wet waste sorting.',
    rules: [
      {
        id: 'r-8',
        heading: 'Prior Move Notice & Service Lift',
        detail:
          'Submit the Move-In / Move-Out NOC at least 48 hours ahead. Heavy furniture must travel exclusively via padded service lifts.',
      },
      {
        id: 'r-9',
        heading: 'Three-Bin Waste Segregation',
        detail:
          'Sort household waste into Wet (green), Dry (blue), and Sanitary/Reject (red) bins before morning collection at 8:00 AM.',
      },
    ],
  },
];

export const EMERGENCY_CONTACTS: EmergencyContact[] = [
  {
    id: 'em-1',
    title: 'Main Security Gate (Gate 1)',
    department: '24/7 Campus Security Desk',
    phone: '+91 80 4123 0611',
    secondary: 'Intercom Ext. 001',
    availability: '24 × 7 Live Desk',
    priority: 'critical',
    notes: 'Primary dispatch for visitor verification, medical gate clearance, and emergencies.',
  },
  {
    id: 'em-2',
    title: 'Lift Rescue & Intercom',
    department: 'Elevator Emergency Line',
    phone: '+91 80 4123 0615',
    secondary: 'Press Bell Button Inside Cabin',
    availability: '24 × 7 Immediate Response',
    priority: 'critical',
    notes: 'Trained rescue technicians on campus with direct backup line to OEM dispatch.',
  },
  {
    id: 'em-3',
    title: 'Police Emergency',
    department: 'City Police Control Room',
    phone: '100',
    secondary: '112 (National Helpline)',
    availability: '24 × 7',
    priority: 'critical',
    notes: 'Nearest Ward 6 Police Station is 1.4 km east along Gardenia Avenue.',
  },
  {
    id: 'em-4',
    title: 'Fire & Rescue Service',
    department: 'East Zone Fire Station',
    phone: '101',
    secondary: '+91 80 2297 1500',
    availability: '24 × 7',
    priority: 'critical',
    notes: 'Basement hydrant risers and smoke sensors are tested on the 1st of every month.',
  },
  {
    id: 'em-5',
    title: 'Ambulance & Nearest Hospital',
    department: 'St. Mary’s Multispecialty Hospital',
    phone: '108',
    secondary: '+91 80 4500 9911',
    availability: '24 × 7 Emergency & Trauma',
    priority: 'critical',
    notes: 'Located 2.1 km (7 mins drive) via Outer Ring Road.',
  },
  {
    id: 'em-6',
    title: 'Estate Manager & Electricians',
    department: 'On-Site Facility Office',
    phone: '+91 80 4123 0602',
    secondary: 'Intercom Ext. 005',
    availability: '7:00 AM – 10:00 PM',
    priority: 'utility',
    notes: 'Common-area lighting, pump room alarms, DG changeover, and water valve shutoffs.',
  },
  {
    id: 'em-7',
    title: 'City Electricity Board Fault Line',
    department: 'BESCOM / Grid Supply Desk',
    phone: '1912',
    availability: '24 × 7',
    priority: 'utility',
    notes: 'Report external feeder outages affecting Metropolis Pristine substation.',
  },
  {
    id: 'em-8',
    title: 'Association Office & Secretary',
    department: 'Management Committee',
    phone: '+91 80 4123 0600',
    secondary: 'office@metropolispristine.org',
    availability: 'Mon – Sat · 9:30 AM – 6:00 PM',
    priority: 'management',
    notes: 'Escalations, documentation, bylaws, and committee inquiries.',
  },
];

export const PORTAL_DOCUMENTS: PortalDocument[] = [
  {
    id: 'doc-1',
    title: 'Metropolis Pristine Society Bylaws (2026 Edition)',
    category: 'Bylaws',
    updatedDate: '01 Apr 2026',
    fileSize: '420 KB',
    format: 'PDF',
    summary: 'Complete governance charter, committee roles, parking, pet, and renovation policies.',
    content:
      'METROPOLIS PRISTINE RESIDENTS WELFARE ASSOCIATION — SOCIETY WARD NO. 6\n\nComplete Society Bylaws (2026 Edition)\n1. Membership & Voting Rights: Every registered apartment owner in Towers A–D holds one vote per unit.\n2. Quiet Hours: 10:00 PM to 7:00 AM daily across common terraces and balconies.\n3. Renovation Hours: Mon–Sat, 9:30 AM–1:30 PM and 3:00 PM–6:00 PM.\n4. Parking: Internal speed limit 10 km/h; overnight visitor cars must register at Gate 1.\n5. Waste Segregation: Mandatory 3-bin sorting (Wet, Dry, Sanitary).',
  },
  {
    id: 'doc-2',
    title: 'AGM Minutes — Q3 Review & Budget Briefing',
    category: 'Minutes',
    updatedDate: '14 Oct 2026',
    fileSize: '280 KB',
    format: 'PDF',
    summary: 'Summary of approved resolutions, solar feasibility study, and lift modernization schedule.',
    content:
      'MINUTES OF THE Q3 GENERAL BODY REVIEW\nDate: 14 October 2026 | Venue: Clubhouse Main Hall\n\nKey Resolutions:\n- Approved rooftop tank cleaning contract renewal.\n- Initiated two vendor quotes for 40kW common-area solar canopy.\n- Confirmed Gate 1 visitor pass ledger upgrade.\n- Scheduled elevator braking calibration across Towers A–D for December 2026.',
  },
  {
    id: 'doc-3',
    title: 'Move-In / Move-Out Clearance & NOC Form',
    category: 'Forms',
    updatedDate: '02 Sep 2026',
    fileSize: '145 KB',
    format: 'TXT',
    summary: 'Mandatory authorization form to reserve padded service lifts and register occupants.',
    content:
      'METROPOLIS PRISTINE — MOVE-IN / MOVE-OUT AUTHORIZATION FORM\n\nTower & Flat Number: ______________________\nOwner Name: _______________________________\nResident / Tenant Name: ___________________\nProposed Date & Time Slot: ________________\nVehicle Registration No.: _________________\n\nDeclaration: I confirm I have reviewed society quiet hours, service lift rules, and waste sorting guidelines.',
  },
  {
    id: 'doc-4',
    title: 'Audited Financial Summary — FY 2025–26',
    category: 'Financials',
    updatedDate: '22 Jul 2026',
    fileSize: '610 KB',
    format: 'PDF',
    summary: 'Annual statement of maintenance collections, corpus fund reserve, and operating expenses.',
    content:
      'AUDITED FINANCIAL SUMMARY (FY 2025–26)\nRegistration: MP-RWA/W06/2019-418\n\nMaintenance Collection Rate: 98.4%\nPrimary Allocations: Security & Housekeeping (34%), Utilities & DG Backup (26%), Repairs & AMCs (22%), Landscaping & Pool (11%), Administration (7%).\nCorpus Reserve remains intact in fixed deposits approved by the General Body.',
  },
  {
    id: 'doc-5',
    title: 'Interior Renovation & Contractor Pass Policy',
    category: 'Policies',
    updatedDate: '10 May 2026',
    fileSize: '190 KB',
    format: 'PDF',
    summary: 'Safety deposit checklist, contractor entry timings, and debris removal guidelines.',
    content:
      'INTERIOR RENOVATION POLICY\n- Submit scope of work at the Association Office 5 working days prior to start.\n- Refundable security deposit: Rs. 15,000 (major carpentry/civil) or Rs. 5,000 (minor).\n- Debris bags must be removed outside the campus daily; never dispose in garbage rooms.',
  },
];

export const INITIAL_BOOKINGS: AmenityBooking[] = [
  {
    id: 'bk-1',
    amenityId: 'am-club',
    amenityName: 'Clubhouse Lounge & Hall',
    residentName: 'Ananya Deshmukh',
    unit: 'Tower B · 904',
    date: '2026-12-27',
    slot: '6:30 PM – 10:00 PM',
    guests: 18,
    status: 'Confirmed',
    createdAt: '16 Dec 2026',
  },
];

export const INITIAL_INQUIRIES: ResidentInquiry[] = [
  {
    id: 'inq-1',
    name: 'Vikram Menon',
    unit: 'Tower C · 502',
    email: 'vikram.c502@example.com',
    phone: '+91 98450 22310',
    category: 'Common Area Maintenance',
    priority: 'Normal',
    subject: 'Corridor LED fixture flickering on 5th floor',
    message: 'The north-side corridor ceiling light outside flat 502 flickers intermittently after 7 PM.',
    status: 'In Review',
    createdAt: '17 Dec 2026',
  },
];

export const SEARCH_INDEX: SearchIndexItem[] = [
  { title: 'Apartment Information & Tower Guide', category: 'Apartment Info', route: 'apartment-information', keywords: 'ward 6 address towers blocks floors units cedar magnolia banyan cypress lifts' },
  { title: 'Association Members Directory', category: 'Association', route: 'association-members', keywords: 'president secretary treasurer committee members call email office hours' },
  { title: 'Clubhouse & Swimming Pool', category: 'Amenities', route: 'amenities', keywords: 'clubhouse pool gym fitness guest suite terrace park booking timings' },
  { title: 'Fitness Studio & Gym', category: 'Amenities', route: 'amenities', keywords: 'gym treadmill workout fitness weights' },
  { title: 'Apartment Rules & Regulations (PDF)', category: 'Rules', route: 'rules-regulations', keywords: 'bylaws parking pets quiet hours renovation move in waste segregation' },
  { title: 'Electrician — BrightLine & VoltGuard', category: 'Service Providers', route: 'service-providers', keywords: 'electrician electrical wiring mcb fan inverter' },
  { title: 'Plumber — ClearFlow Plumbing Desk', category: 'Service Providers', route: 'service-providers', keywords: 'plumber water leak tap pipe cistern drainage' },
  { title: 'Housekeeping & Cleaning', category: 'Service Providers', route: 'service-providers', keywords: 'housekeeping maid cleaning domestic help' },
  { title: 'Carpenter & AC Service', category: 'Service Providers', route: 'service-providers', keywords: 'carpenter ac appliance internet pest control' },
  { title: 'Emergency Contacts & Security Gate', category: 'Emergency', route: 'emergency-contacts', keywords: 'police fire ambulance hospital security lift rescue intercom 100 101 108' },
  { title: 'Important Documents & Minutes', category: 'Documents', route: 'important-documents', keywords: 'pdf minutes agm financials audit noc forms bylaws policy download' },
  { title: 'Announcements & Notices', category: 'Notices', route: 'announcements', keywords: 'water tank cleaning agm lift inspection notice urgent dg backup' },
  { title: 'Contact Association & Requests', category: 'Contact', route: 'contact-association', keywords: 'inquiry request complaint feedback office email submit' },
  { title: 'Society Ward 6 & Directions', category: 'Location', route: 'location-directions', keywords: 'map directions address landmark metro hospital gps gate' },
];

export const LANDMARKS = [
  { name: 'Ward 6 Metro Station', type: 'Transit', distance: '1.1 km', time: '4 min drive' },
  { name: 'St. Mary’s Multispecialty Hospital', type: 'Healthcare', distance: '2.1 km', time: '7 min drive' },
  { name: 'Gardenia Fresh Market & Pharmacy', type: 'Essentials', distance: '0.4 km', time: '5 min walk' },
  { name: 'Oakridge International School', type: 'Education', distance: '1.8 km', time: '6 min drive' },
  { name: 'East Enclave Police Station', type: 'Civic', distance: '1.4 km', time: '5 min drive' },
  { name: 'Central City Railway Station', type: 'Transit', distance: '9.4 km', time: '24 min drive' },
];
