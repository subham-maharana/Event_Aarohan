import type { StaticImageData } from "next/image";
import img01 from "./01.jpg";
import img02 from "./02.jpg";
import img03 from "./03.jpg";
import img04 from "./04.jpg";
import img05 from "./05.jpg";
import img06 from "./06.jpg";
import img07 from "./07.jpg";
import bgGymImg from "./bg-gym.jpg";
import {
  CITY_FILTERS,
  GYMS,
  SESSIONS,
  type GymItem,
  type SessionItem,
  type SpecificCityId,
} from "./listings";

const DEMO_GALLERY_POOL: readonly { src: StaticImageData; alt: string }[] = [
  { src: img01, alt: "Athletes running during a HYROX simulation session" },
  { src: img02, alt: "Athlete pushing a weighted sled along the turf track" },
  { src: img03, alt: "Athlete pacing on the ergometer during HYROX training" },
  { src: img04, alt: "Competition sled lanes lined up in the indoor training zone" },
  { src: img05, alt: "Athletes carrying sandbags along the simulation lane" },
  { src: img06, alt: "Indoor HYROX conditioning studio turf and weight plates" },
  { src: img07, alt: "Team athletes driving the sled together in relay waves" },
  { src: bgGymImg, alt: "HYROX training arena floor and endurance stations" },
];

function buildGalleryImages(
  seedKey: string,
  preferred: Array<{ src: StaticImageData; alt: string }>,
): Array<{ src: StaticImageData; alt: string }> {
  const result = [...preferred];
  const seen = new Set(preferred.map((item) => item.src));
  let hash = 0;
  for (let i = 0; i < seedKey.length; i += 1) {
    hash = (hash * 31 + seedKey.charCodeAt(i)) >>> 0;
  }
  const offset = hash % DEMO_GALLERY_POOL.length;

  for (let i = 0; i < DEMO_GALLERY_POOL.length && result.length < 5; i += 1) {
    const candidate = DEMO_GALLERY_POOL[(offset + i) % DEMO_GALLERY_POOL.length];
    if (!seen.has(candidate.src)) {
      seen.add(candidate.src);
      result.push(candidate);
    }
  }
  return result.slice(0, 5);
}

export interface GymOverviewFact {
  icon: "area" | "format" | "calendar" | "space" | "price" | "source" | "checked";
  label: string;
  value: string;
}

export interface GymScheduleRow {
  label: string;
  value: string;
  accent?: boolean;
  url?: string;
  ctaLabel?: string;
}

export interface GymDetailData {
  id: string;
  name: string;
  initials: string;
  cityLabel: string;
  area?: string;
  subtitle?: string;
  aboutText?: string;
  primaryAnchorLabel: string;
  primaryAnchorHref: string;
  currencyBadge?: string;
  priceSummary: string;
  priceSub?: string;
  ctaLabel: string;
  ctaUrl: string;
  sourceLabel?: string;
  galleryImages: Array<{ src: StaticImageData; alt: string }>;
  overviewFacts: GymOverviewFact[];
  scheduleHeading: string;
  scheduleBadge?: string;
  scheduleRows: GymScheduleRow[];
  hostLines: string[];
  venueHeading?: string;
  quickVenueTitle: string;
  quickVenueSub?: string;
  quickScheduleTitle?: string;
  quickScheduleSub?: string;
  coordinates: [number, number] | null;
  pinWarning?: string;
}

interface VenueSeed {
  id: string;
  name: string;
  initials: string;
  city: SpecificCityId;
  area: string;
  offer: string;
  sessionIds: string[];
}

const VENUE_SEEDS: readonly VenueSeed[] = [
  {
    id: "the-fit-ground",
    name: "The Fit Ground",
    initials: "FG",
    city: "bangalore",
    area: "Koramangala, Bangalore",
    offer:
      "Training venue hosting Saturday HYROX simulations, technique blocks, and multiple-date Hyrox Adda sessions in Koramangala, Bangalore.",
    sessionIds: ["sim-hyrox-simulation", "sim-hyrox-adda"],
  },
  {
    id: "club-everstrong",
    name: "Club EverStrong",
    initials: "CE",
    city: "bangalore",
    area: "Bellandur, Bangalore",
    offer:
      "Assessed 2-hour full HYROX simulation sessions by appointment in Bellandur, Bangalore.",
    sessionIds: ["sim-club-everstrong"],
  },
  {
    id: "pump-nation",
    name: "Pump Nation",
    initials: "PN",
    city: "noida",
    area: "Sector 14 and Sector 46 (city not stated in post)",
    offer:
      "Free weekend full HYROX simulation sessions open to visitors, with session times confirmed by DM.",
    sessionIds: ["sim-pump-nation"],
  },
  {
    id: "dopafitt",
    name: "DopaFitt",
    initials: "DF",
    city: "delhi-ncr",
    area: "Delhi",
    offer:
      "Weekend HYROX simulation relays and race-prep classes listed in the LocalSamosa Delhi NCR guide.",
    sessionIds: ["sim-dopafitt"],
  },
  {
    id: "one-ldn",
    name: "ONE LDN",
    initials: "OL",
    city: "london",
    area: "Imperial Wharf, London",
    offer:
      "Weekly solo and doubles HYROX simulation zone blocks in Imperial Wharf, London.",
    sessionIds: ["sim-one-ldn"],
  },
  {
    id: "solo60-moorgate",
    name: "SOLO60",
    initials: "S6",
    city: "london",
    area: "Moorgate, London",
    offer:
      "Private 60-minute HYROX simulation sessions booked by appointment in Moorgate, London.",
    sessionIds: ["sim-solo60-moorgate"],
  },
  {
    id: "gymnasium-wandsworth",
    name: "Gymnasium",
    initials: "GY",
    city: "london",
    area: "Wandsworth, London",
    offer:
      "Structured club pacing HYROX simulations scheduled across wave sessions in Wandsworth, London.",
    sessionIds: ["sim-gymnasium-wandsworth"],
  },
];

function getCityLabel(cityId: SpecificCityId): string {
  const found = CITY_FILTERS.find((item) => item.id === cityId);
  return found ? found.label : "Featured";
}

function parseSourceParts(source?: string): { sourcePlatform?: string; checkedDate?: string } {
  if (!source) return {};
  const [rawPlatform, rawChecked] = source.split("· checked ");
  const platform = rawPlatform?.trim().replace(/^Found on\s+/i, "").trim();
  const checked = rawChecked?.trim();
  return {
    sourcePlatform: platform || undefined,
    checkedDate: checked || undefined,
  };
}

function buildVenueDetail(seed: VenueSeed): GymDetailData | null {
  const hostedSessions = seed.sessionIds
    .map((id) => SESSIONS.find((s) => s.id === id))
    .filter((s): s is SessionItem => Boolean(s));

  if (hostedSessions.length === 0) return null;

  const primary = hostedSessions[0];
  const cityLabel = getCityLabel(seed.city);
  const { sourcePlatform, checkedDate } = parseSourceParts(primary.source);
  const pricedSession = hostedSessions.find((s) => !s.isQuietPrice && s.price);
  const formats = Array.from(
    new Set(hostedSessions.map((s) => s.formatLabel).filter((v): v is string => Boolean(v))),
  ).join(" & ");
  const schedules = Array.from(
    new Set(
      hostedSessions
        .map((s) => [s.dateLabel, s.timeLabel].filter(Boolean).join(" · "))
        .filter(Boolean),
    ),
  ).join(" · ");

  const overviewFacts: GymOverviewFact[] = [
    { icon: "area", label: "Area", value: seed.area },
  ];
  if (formats) {
    overviewFacts.push({ icon: "format", label: "Session formats", value: formats });
  }
  if (schedules) {
    overviewFacts.push({ icon: "calendar", label: "Schedule", value: schedules });
  }
  if (pricedSession?.price) {
    overviewFacts.push({
      icon: "price",
      label: "Starting price",
      value: `${pricedSession.price} (${pricedSession.title})`,
    });
  } else if (primary.price) {
    overviewFacts.push({
      icon: "price",
      label: "Pricing",
      value: primary.price,
    });
  }
  if (sourcePlatform) {
    overviewFacts.push({ icon: "source", label: "Source", value: `Listed on ${sourcePlatform}` });
  }
  if (checkedDate) {
    overviewFacts.push({ icon: "checked", label: "Last checked", value: checkedDate });
  }

  const scheduleRows: GymScheduleRow[] = hostedSessions.map((session) => ({
    label: [session.dateTop, session.dateMain, session.dateBottom].filter(Boolean).join(" ") ||
      session.dateLabel ||
      "SESSION",
    value: [
      session.title,
      session.formatLabel,
      session.timeLabel,
      session.price ? `(${session.price})` : undefined,
    ]
      .filter(Boolean)
      .join(" · "),
    url: session.url,
    ctaLabel: session.ctaLabel,
  }));

  scheduleRows.push({
    label: "LOCATION",
    value: `${seed.name} · ${seed.area}`,
    accent: true,
  });

  if (sourcePlatform) {
    scheduleRows.push({
      label: "BOOKING",
      value: `Book directly via ${sourcePlatform} · Opens external listing`,
      url: primary.url,
      ctaLabel: primary.ctaLabel,
    });
  }

  const preferredImages = hostedSessions
    .filter((s): s is SessionItem & { image: StaticImageData } => Boolean(s.image))
    .map((s) => ({ src: s.image, alt: s.imageAlt || s.title }));
  const galleryImages = buildGalleryImages(seed.id, preferredImages);

  const hostLines = [
    `${hostedSessions.length} active ${hostedSessions.length === 1 ? "sim" : "sims"} listed`,
    seed.area,
  ];
  if (sourcePlatform) {
    hostLines.push(`Source · ${sourcePlatform}`);
  }

  const hasCurrencyPrice =
    Boolean(pricedSession?.price) &&
    (pricedSession!.price!.includes("₹") || pricedSession!.price!.includes("£"));

  return {
    id: seed.id,
    name: seed.name,
    initials: seed.initials,
    cityLabel,
    area: seed.area,
    subtitle: `${cityLabel} · ${seed.area}`,
    aboutText: `${seed.offer} Check session times and book directly via the linked organiser page.`,
    primaryAnchorLabel: "Hosted sessions below",
    primaryAnchorHref: "#hosted-sessions",
    currencyBadge: hasCurrencyPrice
      ? pricedSession!.price!.includes("£")
        ? "£ GBP"
        : "₹ INR"
      : undefined,
    priceSummary: pricedSession?.price
      ? pricedSession.price.startsWith("From") || pricedSession.price === "Free"
        ? pricedSession.price
        : `From ${pricedSession.price}`
      : primary.price || primary.ctaLabel,
    priceSub: `${hostedSessions.length} simulation ${hostedSessions.length === 1 ? "session" : "sessions"}`,
    ctaLabel: primary.ctaLabel,
    ctaUrl: primary.url,
    sourceLabel: sourcePlatform,
    galleryImages,
    overviewFacts,
    scheduleHeading: "Upcoming sessions at this gym",
    scheduleBadge: primary.dateLabel
      ? `${primary.dateLabel}${primary.timeLabel ? ` · ${primary.timeLabel}` : ""}`
      : undefined,
    scheduleRows,
    hostLines,
    venueHeading: `${seed.name.toUpperCase()}, ${seed.area.toUpperCase()}`,
    quickVenueTitle: seed.name,
    quickVenueSub: `${seed.area} · ${hostedSessions.length} active ${hostedSessions.length === 1 ? "session" : "sessions"}`,
    quickScheduleTitle: [primary.dateLabel, primary.timeLabel].filter(Boolean).join(" · "),
    quickScheduleSub: primary.formatLabel || primary.status,
    coordinates: primary.coordinates,
    pinWarning: primary.pinWarning,
  };
}

function buildGymItemDetail(gym: GymItem): GymDetailData {
  const cityLabel = getCityLabel(gym.city);
  const { sourcePlatform, checkedDate } = parseSourceParts(gym.source);

  const overviewFacts: GymOverviewFact[] = [];
  if (gym.area) {
    overviewFacts.push({ icon: "area", label: "Area", value: gym.area });
  }
  if (gym.offer) {
    overviewFacts.push({ icon: "space", label: "Training offer", value: gym.offer });
  }
  if (gym.lastSim) {
    overviewFacts.push({ icon: "calendar", label: "Last listed sim", value: gym.lastSim });
  }
  if (sourcePlatform) {
    overviewFacts.push({ icon: "source", label: "Source", value: `Found on ${sourcePlatform}` });
  }
  if (checkedDate) {
    overviewFacts.push({ icon: "checked", label: "Last checked", value: checkedDate });
  }

  const scheduleRows: GymScheduleRow[] = [];
  if (gym.offer) {
    scheduleRows.push({
      label: "OFFER",
      value: gym.offer,
    });
  }
  if (gym.lastSim) {
    scheduleRows.push({
      label: "LAST SIM",
      value: gym.lastSim,
      url: gym.url,
      ctaLabel: gym.ctaLabel,
    });
  }
  if (gym.area) {
    scheduleRows.push({
      label: "LOCATION",
      value: `${gym.name} · ${gym.area}`,
      accent: true,
    });
  }
  if (sourcePlatform) {
    scheduleRows.push({
      label: "SOURCE",
      value: `${gym.source} · Check gym page for upcoming simulation dates`,
      url: gym.url,
      ctaLabel: gym.ctaLabel,
    });
  }

  const hostLines: string[] = [];
  if (gym.area) hostLines.push(gym.area);
  hostLines.push(gym.lastSim ? `Last sim · ${gym.lastSim}` : "No upcoming date posted yet");
  if (sourcePlatform) hostLines.push(`Listed via ${sourcePlatform}`);

  const hasLastSimPrice = Boolean(gym.lastSim && (gym.lastSim.includes("₹") || gym.lastSim.includes("£")));

  return {
    id: gym.id,
    name: gym.name,
    initials: gym.initials,
    cityLabel,
    area: gym.area,
    subtitle: [cityLabel, gym.area].filter(Boolean).join(" · "),
    aboutText: gym.offer
      ? `${gym.offer}. No upcoming simulation date is currently posted — check their page for the next scheduled session.`
      : "Training club listed on Aarohan Race Prep. Check the gym page directly for upcoming simulation dates.",
    primaryAnchorLabel: "Gym overview below",
    primaryAnchorHref: "#gym-overview",
    currencyBadge: hasLastSimPrice
      ? gym.lastSim!.includes("£")
        ? "£ GBP"
        : "₹ INR"
      : undefined,
    priceSummary: gym.lastSim ? `Last sim · ${gym.lastSim}` : "Gym page",
    priceSub: gym.lastSim ? "Previous listed simulation" : "No upcoming date posted yet",
    ctaLabel: gym.ctaLabel,
    ctaUrl: gym.url,
    sourceLabel: sourcePlatform,
    galleryImages: buildGalleryImages(
      gym.id,
      gym.image ? [{ src: gym.image, alt: gym.imageAlt || gym.name }] : [],
    ),
    overviewFacts,
    scheduleHeading: "Sessions & gym activity",
    scheduleBadge: gym.lastSim ? `Last sim · ${gym.lastSim}` : "No upcoming date posted yet",
    scheduleRows,
    hostLines,
    venueHeading: gym.area ? `${gym.name.toUpperCase()}, ${gym.area.toUpperCase()}` : gym.name.toUpperCase(),
    quickVenueTitle: gym.name,
    quickVenueSub: gym.area || cityLabel,
    quickScheduleTitle: gym.lastSim ? `Last sim · ${gym.lastSim}` : "Check gym page for dates",
    quickScheduleSub: gym.offer,
    coordinates: gym.coordinates,
  };
}

export function getAllGymDetailIds(): string[] {
  return [
    ...GYMS.map((gym) => gym.id),
    ...VENUE_SEEDS.map((seed) => seed.id),
  ];
}

export function getGymDetailById(id: string): GymDetailData | null {
  const gym = GYMS.find((item) => item.id === id);
  if (gym) return buildGymItemDetail(gym);

  const seed = VENUE_SEEDS.find((item) => item.id === id);
  if (seed) return buildVenueDetail(seed);

  return null;
}

export function findVenuePageIdForSession(sessionId: string): string | null {
  const found = VENUE_SEEDS.find((seed) => seed.sessionIds.includes(sessionId));
  return found ? found.id : null;
}
