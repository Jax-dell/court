export type ProgramCategory = 'all' | 'junior' | 'pro' | 'adult';

export interface TennisProgram {
  id: string;
  number: string;
  title: string;
  category: Exclude<ProgramCategory, 'all'>;
  ageOrLevel: string;
  scheduleSummary: string;
  pricePerSession: number;
  description: string;
  highlights: string[];
  intensity: string;
  coachLead: string;
  spotsRemaining: number;
}

export type CourtSurfaceId = 'hard' | 'clay' | 'glass';

export type TimePeriod = 'all' | 'morning' | 'afternoon' | 'evening';

export interface CourtSlot {
  id: string;
  surfaceId: CourtSurfaceId;
  courtName: string;
  timeLabel: string;
  period: Exclude<TimePeriod, 'all'>;
  durationMinutes: number;
  priceUsd: number;
  lighting: string;
  available: boolean;
  bookedByCurrentUser?: boolean;
}

export interface CourtSurfaceInfo {
  id: CourtSurfaceId;
  name: string;
  subtitle: string;
  paceRating: string;
  bounceProfile: string;
  totalCourts: number;
  surfaceTempF: number;
  description: string;
  accentHex: string;
  features: string[];
}

export interface BookingInput {
  fullName: string;
  email: string;
  surfaceId: CourtSurfaceId;
  slotId?: string;
}

export interface BookingValidationResult {
  valid: boolean;
  error?: string;
  confirmationCode?: string;
}

export const TENNIS_PROGRAMS: TennisProgram[] = [
  {
    id: 'junior-academy',
    number: '01',
    title: 'Junior Academy',
    category: 'junior',
    ageOrLevel: 'Ages 6–16 · Fundamentals, Footwork & USTA Progression',
    scheduleSummary: 'Mon / Wed / Fri · 4:00 PM – 6:00 PM',
    pricePerSession: 65,
    description:
      'Build championship biomechanics early. Combines kinetic footwork ladders, split-step reaction timing, topspin rally control, and USTA junior tournament matchplay.',
    highlights: [
      'Biomechanic serve & forehand kinetic chain drills',
      'Multi-directional agility & split-step reaction gates',
      'USTA verified matchplay sets every Friday',
    ],
    intensity: 'Youth & Junior Development',
    coachLead: 'Coach Elena Vance (Former WTA #68)',
    spotsRemaining: 4,
  },
  {
    id: 'pro-matchplay-telemetry',
    number: '02',
    title: 'Pro Matchplay & Telemetry',
    category: 'pro',
    ageOrLevel: 'UTR 7.0+ / USTA 4.5+ · High-Speed Optical Tracking',
    scheduleSummary: 'Tue / Thu / Sat · 7:30 AM – 10:30 AM',
    pricePerSession: 110,
    description:
      'High-speed 240fps optical tracking paired with high-pressure tactical patterns. Engineered for tournament competitors seeking heavier ball RPM and first-strike dominance.',
    highlights: [
      '240fps optical stroke & ball-spin RPM telemetry',
      'First-strike serve +1 point construction lab',
      'Live pressure tiebreak ladder & mental conditioning',
    ],
    intensity: 'Tour-Level Intensity',
    coachLead: 'Coach Marcus Sterling (ATP Performance Dir.)',
    spotsRemaining: 2,
  },
  {
    id: 'evening-social-cardio',
    number: '03',
    title: 'Evening Social & Cardio Tennis',
    category: 'adult',
    ageOrLevel: 'All Levels · USTA 2.5 – 4.0 Floodlit Mixers',
    scheduleSummary: 'Nightly Floodlit · 6:30 PM – 9:00 PM',
    pricePerSession: 55,
    description:
      'Fast-paced floodlit evening drills, continuous 120-BPM cardio baseline rotations, king-of-the-court doubles, and post-match recovery refreshments on the terrace.',
    highlights: [
      'Continuous no-wait baseline & net poaching rotations',
      'Championship LED floodlit stadium atmosphere',
      'Courtside electrolyte bar & Friday doubles mixer',
    ],
    intensity: 'High-Tempo Cardio & Social',
    coachLead: 'Coach Sofia Rostova (USPTA Elite Pro)',
    spotsRemaining: 6,
  },
];

export const COURT_SURFACES: CourtSurfaceInfo[] = [
  {
    id: 'hard',
    name: 'Championship Hard Court',
    subtitle: 'Cushioned Grand Slam DecoTurf · Courts 1–4',
    paceRating: 'ITF Category 4 · Medium-Fast (CPR 42)',
    bounceProfile: 'True Predictable Bounce & Crisp Energy Return',
    totalCourts: 4,
    surfaceTempF: 74,
    description:
      'Multi-layer cushioned silica-acrylic tournament surface identical to Flushing Meadows. Built for aggressive baseline ball-striking and rapid directional recovery.',
    accentHex: '#1E78D6',
    features: [
      '8-layer resilient rubber shock pad cushioning',
      '1000-lux broadcast-grade anti-glare LED floodlights',
      '240fps optical replay kiosks at each net post',
    ],
  },
  {
    id: 'clay',
    name: 'Red Clay',
    subtitle: 'European Terre Battue · Courts 5–8',
    paceRating: 'ITF Category 1 · Slow-Medium (CPR 28)',
    bounceProfile: 'High Topspin Bite & Controlled Baseline Sliding',
    totalCourts: 4,
    surfaceTempF: 73,
    description:
      'Imported crushed red brick dust over laser-leveled limestone sub-base with automated sub-surface hydro-mist hydration for consistent sliding traction.',
    accentHex: '#E86A33',
    features: [
      'Sub-surface hydro-hydration keeps dust zeroed',
      'Joint-friendly impact absorption (-38% peak load)',
      'Full baseline Hawk-Eye optical line calling',
    ],
  },
  {
    id: 'glass',
    name: 'Indoor Glass',
    subtitle: 'Architectural Sky-Dome Showcourts · Courts 9–10',
    paceRating: 'ITF Category 5 · Fast Pro Reflex (CPR 48)',
    bounceProfile: 'Climate-Controlled Panoramic Acoustic Enclosure',
    totalCourts: 2,
    surfaceTempF: 70,
    description:
      'Frameless tempered acoustic glass perimeter inside our solar-filtered sky pavilion with Tour-spec cushioned rebound matrix for year-round all-weather play.',
    accentHex: '#0EA5E9',
    features: [
      '360-degree tempered acoustic glass show-court walls',
      'Dehumidified 70°F micro-climate sky pavilion',
      'Integrated LED baseline boundary illumination',
    ],
  },
];

export const INITIAL_COURT_SLOTS: CourtSlot[] = [
  {
    id: 'hard-0800',
    surfaceId: 'hard',
    courtName: 'Court 1 · DecoTurf Showcourt',
    timeLabel: '08:00 AM',
    period: 'morning',
    durationMinutes: 60,
    priceUsd: 45,
    lighting: 'Natural Morning Sun',
    available: true,
  },
  {
    id: 'hard-1400',
    surfaceId: 'hard',
    courtName: 'Court 2 · Pro Acrylic + Hawk-Eye',
    timeLabel: '02:00 PM',
    period: 'afternoon',
    durationMinutes: 90,
    priceUsd: 52,
    lighting: 'Clear Sky Daylight',
    available: true,
  },
  {
    id: 'hard-1830',
    surfaceId: 'hard',
    courtName: 'Court 1 · DecoTurf Showcourt',
    timeLabel: '06:30 PM',
    period: 'evening',
    durationMinutes: 90,
    priceUsd: 64,
    lighting: 'LED Stadium Floodlit',
    available: true,
  },
  {
    id: 'hard-2030',
    surfaceId: 'hard',
    courtName: 'Court 3 · Championship Hard',
    timeLabel: '08:30 PM',
    period: 'evening',
    durationMinutes: 60,
    priceUsd: 56,
    lighting: 'LED Stadium Floodlit',
    available: false,
  },
  {
    id: 'clay-0730',
    surfaceId: 'clay',
    courtName: 'Court 5 · Roland Red',
    timeLabel: '07:30 AM',
    period: 'morning',
    durationMinutes: 90,
    priceUsd: 48,
    lighting: 'Natural Morning Sun',
    available: true,
  },
  {
    id: 'clay-1030',
    surfaceId: 'clay',
    courtName: 'Court 6 · Terre Central',
    timeLabel: '10:30 AM',
    period: 'morning',
    durationMinutes: 60,
    priceUsd: 42,
    lighting: 'Clear Sky Daylight',
    available: true,
  },
  {
    id: 'clay-1630',
    surfaceId: 'clay',
    courtName: 'Court 5 · Roland Red',
    timeLabel: '04:30 PM',
    period: 'afternoon',
    durationMinutes: 90,
    priceUsd: 54,
    lighting: 'Golden Hour',
    available: false,
  },
  {
    id: 'clay-1900',
    surfaceId: 'clay',
    courtName: 'Court 7 · Clay Showcourt',
    timeLabel: '07:00 PM',
    period: 'evening',
    durationMinutes: 90,
    priceUsd: 62,
    lighting: 'LED Stadium Floodlit',
    available: true,
  },
  {
    id: 'glass-0900',
    surfaceId: 'glass',
    courtName: 'Court 9 · Sky-Dome Glass',
    timeLabel: '09:00 AM',
    period: 'morning',
    durationMinutes: 60,
    priceUsd: 68,
    lighting: 'Translucent Sky-Dome',
    available: true,
  },
  {
    id: 'glass-1530',
    surfaceId: 'glass',
    courtName: 'Court 10 · Panoramic Arena',
    timeLabel: '03:30 PM',
    period: 'afternoon',
    durationMinutes: 90,
    priceUsd: 78,
    lighting: 'Translucent Sky-Dome',
    available: true,
  },
  {
    id: 'glass-1930',
    surfaceId: 'glass',
    courtName: 'Court 9 · Sky-Dome Glass',
    timeLabel: '07:30 PM',
    period: 'evening',
    durationMinutes: 90,
    priceUsd: 84,
    lighting: 'Laser Baseline LED',
    available: true,
  },
];

export function filterPrograms(
  programs: TennisProgram[],
  category: ProgramCategory
): TennisProgram[] {
  if (category === 'all') return programs;
  return programs.filter((p) => p.category === category);
}

export function filterCourtSlots(
  slots: CourtSlot[],
  surfaceId: CourtSurfaceId,
  period: TimePeriod
): CourtSlot[] {
  return slots.filter((slot) => {
    const matchesSurface = slot.surfaceId === surfaceId;
    const matchesPeriod = period === 'all' || slot.period === period;
    return matchesSurface && matchesPeriod;
  });
}

export function getAvailableSlotCount(
  slots: CourtSlot[],
  surfaceId?: CourtSurfaceId
): number {
  return slots.filter(
    (s) => s.available && (!surfaceId || s.surfaceId === surfaceId)
  ).length;
}

export function calculateScrollVideoTime(
  scrollProgress: number,
  videoDuration: number
): number {
  if (!Number.isFinite(videoDuration) || videoDuration <= 0) return 0;
  const clamped = Math.max(0, Math.min(1, scrollProgress));
  return Number((clamped * videoDuration).toFixed(3));
}

export function validateBookingRequest(
  input: BookingInput
): BookingValidationResult {
  const trimmedName = input.fullName.trim();
  const trimmedEmail = input.email.trim();

  if (trimmedName.length < 2) {
    return {
      valid: false,
      error: 'Please enter your full player name (at least 2 characters).',
    };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmedEmail)) {
    return {
      valid: false,
      error: 'Please enter a valid email address for your court pass.',
    };
  }

  const surfaceCode = input.surfaceId.toUpperCase().slice(0, 3);
  const nameCode = trimmedName
    .replace(/[^a-zA-Z]/g, '')
    .toUpperCase()
    .slice(0, 3)
    .padEnd(3, 'X');

  return {
    valid: true,
    confirmationCode: `CA-${surfaceCode}-${nameCode}-2026`,
  };
}

export function validateClubEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(trimmed)) {
    return {
      valid: false,
      error: 'Please enter a valid email address to join the club.',
    };
  }
  return {valid: true};
}
