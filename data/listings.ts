import type { StaticImageData } from "next/image";
import img01 from "./01.jpg";
import img02 from "./02.jpg";
import img03 from "./03.jpg";
import img04 from "./04.jpg";
import img05 from "./05.jpg";
import img06 from "./06.jpg";
import img07 from "./07.jpg";
import img08 from "./bg-gym.jpg";

/**
 * Single source of truth for all Race Prep listings:
 * 8 Hyrox sims + 8 Races + 8 Gyms = 24 cards total,
 * plus city hub coordinates (including London, Bangalore, Noida, Delhi NCR, Chandigarh).
 * Empty optional fields are automatically hidden in the UI.
 */

export type CityId = "all" | "bangalore" | "noida" | "delhi-ncr" | "london";
export type SpecificCityId = Exclude<CityId, "all"> | "global";
export type HubId = Exclude<CityId, "all"> | "chandigarh";
export type StatusTone = "good" | "watch" | "attention";

export interface CityFilter {
  id: CityId;
  label: string;
  hash: `#${CityId}`;
}

export interface CityHub {
  id: HubId;
  filterId: CityId;
  label: string;
  coordinates: [number, number];
  zoom: number;
  timeZones?: string[];
}

export interface SessionItem {
  id: string;
  city: SpecificCityId;
  dateTop?: string;
  dateMain?: string;
  dateBottom?: string;
  dateLabel?: string;
  isPrimaryDate?: boolean;
  status?: string;
  statusTone?: StatusTone;
  title: string;
  venue?: string;
  sessionLine?: string;
  formatLabel?: string;
  timeLabel?: string;
  source?: string;
  pinWarning?: string;
  price?: string;
  isQuietPrice?: boolean;
  ctaLabel: string;
  url: string;
  image?: StaticImageData | null;
  imageAlt?: string;
  coordinates: [number, number] | null;
}

export interface RaceItem {
  id: string;
  city: SpecificCityId;
  name: string;
  dates?: string;
  targetDateIso?: string;
  venue?: string;
  ctaLabel: string;
  url: string;
  image?: StaticImageData | null;
  imageAlt?: string;
  coordinates: [number, number] | null;
}

export interface GymItem {
  id: string;
  initials: string;
  city: SpecificCityId;
  name: string;
  area?: string;
  offer?: string;
  lastSim?: string;
  source?: string;
  ctaLabel: string;
  url: string;
  image?: StaticImageData | null;
  imageAlt?: string;
  coordinates: [number, number] | null;
}

export const SITE_CONFIG = {
  brandName: "ΛΛROHΛN",
  brandSpoken: "Aarohan",
  productName: "Race Prep",
  whatsappNumber: "",
  whatsappUnsetText: "WhatsApp number not set yet.",
} as const;

export const CITY_FILTERS: readonly CityFilter[] = [
  { id: "all", label: "All cities", hash: "#all" },
  { id: "bangalore", label: "Bangalore", hash: "#bangalore" },
  { id: "noida", label: "Noida", hash: "#noida" },
  { id: "delhi-ncr", label: "Delhi NCR", hash: "#delhi-ncr" },
  { id: "london", label: "London", hash: "#london" },
];

export const CITY_HUBS: Record<HubId, CityHub> = {
  bangalore: {
    id: "bangalore",
    filterId: "bangalore",
    label: "Bangalore",
    coordinates: [12.9716, 77.5946],
    zoom: 12,
  },
  noida: {
    id: "noida",
    filterId: "noida",
    label: "Noida",
    coordinates: [28.5355, 77.391],
    zoom: 11,
  },
  "delhi-ncr": {
    id: "delhi-ncr",
    filterId: "delhi-ncr",
    label: "Delhi NCR",
    coordinates: [28.6139, 77.209],
    zoom: 11,
  },
  chandigarh: {
    id: "chandigarh",
    filterId: "all",
    label: "Chandigarh",
    coordinates: [30.7333, 76.7794],
    zoom: 12,
  },
  london: {
    id: "london",
    filterId: "london",
    label: "London",
    coordinates: [51.5074, -0.1278],
    zoom: 11,
    timeZones: ["Europe/London"],
  },
};

export const SESSIONS: readonly SessionItem[] = [
  {
    id: "sim-hyrox-simulation",
    city: "bangalore",
    dateTop: "SAT",
    dateMain: "19",
    dateBottom: "DEC",
    dateLabel: "Sat 19 Dec",
    isPrimaryDate: true,
    status: "Booking open",
    statusTone: "good",
    title: "Hyrox Simulation",
    venue: "The Fit Ground, Koramangala, Bangalore",
    sessionLine: "Full sim + technique · 4:00 to 6:00 PM",
    formatLabel: "Full sim + technique",
    timeLabel: "4:00 to 6:00 PM",
    source: "Found on District · checked 13 Dec",
    price: "₹990",
    ctaLabel: "Book on District",
    url: "https://www.district.in/events/hyrox-simulation-aug9-2025-buy-tickets",
    image: img01,
    imageAlt: "Athletes running during Hyrox Simulation at The Fit Ground, Koramangala",
    coordinates: [12.934, 77.625],
  },
  {
    id: "sim-hyrox-adda",
    city: "bangalore",
    dateTop: "SAT",
    dateMain: "19",
    dateBottom: "DEC",
    dateLabel: "Sat 19 Dec",
    isPrimaryDate: true,
    status: "Booking open",
    statusTone: "good",
    title: "Hyrox Adda",
    venue: "The Fit Ground, Koramangala, Bangalore",
    sessionLine: "Technique + 45 min sim · multiple dates",
    formatLabel: "Technique + 45 min sim",
    timeLabel: "Multiple dates · time on District",
    source: "Found on District · checked 13 Dec",
    price: "Price on District",
    isQuietPrice: true,
    ctaLabel: "Book on District",
    url: "https://www.district.in/events/hyrox-adda-dec14-2025-buy-tickets",
    image: img03,
    imageAlt: "Athlete training on the ergometer during Hyrox Adda",
    coordinates: [12.934, 77.625],
  },
  {
    id: "sim-pump-nation",
    city: "noida",
    dateTop: "SAT",
    dateMain: "SUN",
    dateBottom: "",
    dateLabel: "Sat, Sun",
    isPrimaryDate: false,
    status: "Confirm with gym",
    statusTone: "watch",
    title: "Free Hyrox Simulation",
    venue: "Pump Nation, Sector 14 and Sector 46 (city not stated in post)",
    sessionLine: "Full sim · Every weekend, time by DM",
    formatLabel: "Full sim",
    timeLabel: "Every weekend · time by DM",
    source: "Found on Instagram · checked 13 Dec",
    pinWarning: "No map pin until the city is confirmed.",
    price: "Free",
    ctaLabel: "Open the post",
    url: "https://www.instagram.com/p/Dgg0ZD3BfU1/",
    image: img05,
    imageAlt: "Athletes performing sandbag lunges along the simulation lane",
    coordinates: null,
  },
  {
    id: "sim-dopafitt",
    city: "delhi-ncr",
    dateTop: "SAT",
    dateMain: "SUN",
    dateBottom: "",
    dateLabel: "Sat, Sun",
    isPrimaryDate: false,
    status: "Confirm with gym",
    statusTone: "watch",
    title: "Weekend race-prep classes",
    venue: "DopaFitt, Delhi",
    sessionLine: "Sim relays + race prep · Weekends",
    formatLabel: "Sim relays + race prep",
    timeLabel: "Weekends",
    source: "Found on LocalSamosa gym guide · checked 13 Dec",
    price: "Price on LocalSamosa",
    isQuietPrice: true,
    ctaLabel: "See the guide",
    url: "https://www.localsamosa.com/business/pan-india-hyrox-clubs-12660736",
    image: img07,
    imageAlt: "Team athletes pushing a weighted sled together in relays",
    coordinates: [28.5583, 77.2531],
  },
  {
    id: "sim-club-everstrong",
    city: "bangalore",
    dateTop: "ON",
    dateMain: "REQ",
    dateBottom: "",
    dateLabel: "On request",
    isPrimaryDate: false,
    status: "Book a slot",
    statusTone: "attention",
    title: "The Hyrox Simulator",
    venue: "Club EverStrong, Bellandur, Bangalore",
    sessionLine: "Assessed full sim · 2 hours",
    formatLabel: "Assessed full sim",
    timeLabel: "By appointment · 2 hours",
    source: "Found on the club website · checked 13 Dec",
    price: "From ₹2,499",
    ctaLabel: "Book with club",
    url: "https://www.clubeverstrong.in/service-page/the-hyrox-simulator",
    image: img02,
    imageAlt: "Athlete driving the heavy sled during The Hyrox Simulator at Club EverStrong",
    coordinates: [12.9257, 77.6697],
  },
  {
    id: "sim-one-ldn",
    city: "london",
    dateTop: "WK",
    dateMain: "SIM",
    dateBottom: "",
    dateLabel: "Weekly",
    isPrimaryDate: false,
    status: "Confirm with gym",
    statusTone: "watch",
    title: "ONE LDN Simulation Zone",
    venue: "ONE LDN, Imperial Wharf, London",
    sessionLine: "Solo & Doubles sim blocks · Imperial Wharf",
    formatLabel: "Solo & Doubles sim blocks",
    timeLabel: "Weekly · check club schedule",
    source: "Found on club website",
    price: "Price on ONE LDN",
    isQuietPrice: true,
    ctaLabel: "Book with club",
    url: "https://oneldn.com/",
    image: img04,
    imageAlt: "Row of competition sleds lined up in the HYROX training zone",
    coordinates: [51.4725, -0.1834],
  },
  {
    id: "sim-solo60-moorgate",
    city: "london",
    dateTop: "ON",
    dateMain: "REQ",
    dateBottom: "",
    dateLabel: "On request",
    isPrimaryDate: false,
    status: "Book a slot",
    statusTone: "attention",
    title: "SOLO60 Private HYROX Studio",
    venue: "SOLO60, Moorgate, London",
    sessionLine: "Private simulation session · 60 min by the hour",
    formatLabel: "Private simulation session",
    timeLabel: "60 min · by appointment",
    source: "Found on club website",
    price: "Price on SOLO60",
    isQuietPrice: true,
    ctaLabel: "Book with club",
    url: "https://solo60.com/",
    image: img06,
    imageAlt: "HYROX conditioning studio turf and plates at SOLO60",
    coordinates: [51.5218, -0.0894],
  },
  {
    id: "sim-gymnasium-wandsworth",
    city: "london",
    dateTop: "IN",
    dateMain: "HOUSE",
    dateBottom: "",
    dateLabel: "Scheduled waves",
    isPrimaryDate: false,
    status: "Confirm with gym",
    statusTone: "watch",
    title: "Gymnasium Club Simulations",
    venue: "Gymnasium, Wandsworth, London",
    sessionLine: "Structured pacing simulation · club waves",
    formatLabel: "Structured pacing simulation",
    timeLabel: "Scheduled club waves",
    source: "Found on club website",
    price: "Price on Gymnasium",
    isQuietPrice: true,
    ctaLabel: "See club page",
    url: "https://gymnasium.fit/",
    image: img08,
    imageAlt: "Workout space and turf inside Gymnasium Wandsworth",
    coordinates: [51.455, -0.192],
  },
];

export const RACES: readonly RaceItem[] = [
  {
    id: "race-hyrox-noida",
    city: "noida",
    name: "HYROX Noida",
    dates: "15 to 17 Jan 2027",
    targetDateIso: "2027-01-15T00:00:00+05:30",
    venue: "India Expo Mart, Greater Noida",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/event/hyrox-noida/",
    image: img04,
    imageAlt: "HYROX race sled lanes and arena setup for HYROX Noida",
    coordinates: [28.4712, 77.5024],
  },
  {
    id: "race-hyrox-bengaluru",
    city: "bangalore",
    name: "HYROX Bengaluru",
    dates: "19 to 23 May 2027",
    targetDateIso: "2027-05-19T00:00:00+05:30",
    venue: "BIEC, Bengaluru",
    ctaLabel: "Official race page",
    url: "https://hyrox.co.in/",
    image: img01,
    imageAlt: "Athletes running during HYROX Bengaluru race prep",
    coordinates: [13.0605, 77.4738],
  },
  {
    id: "race-hyrox-london-olympia",
    city: "london",
    name: "HYROX London Olympia",
    dates: "24 Apr to 2 May 2027",
    targetDateIso: "2027-04-24T00:00:00+01:00",
    venue: "Olympia London, London",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/find-my-race/",
    image: img02,
    imageAlt: "Athlete pushing heavy sled on the track ahead of HYROX London Olympia",
    coordinates: [51.4994, -0.2121],
  },
  {
    id: "race-hyrox-hong-kong",
    city: "global",
    name: "HYROX Hong Kong",
    dates: "7 to 10 Jan 2027",
    targetDateIso: "2027-01-07T00:00:00+08:00",
    venue: "AsiaWorld-Expo, Hong Kong",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/find-my-race/",
    image: img07,
    imageAlt: "Team athletes pacing during HYROX race preparation",
    coordinates: [22.3195, 113.9397],
  },
  {
    id: "race-hyrox-manchester",
    city: "global",
    name: "HYROX Manchester",
    dates: "20 to 31 Jan 2027",
    targetDateIso: "2027-01-20T00:00:00Z",
    venue: "Manchester Central, Manchester",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/find-my-race/",
    image: img03,
    imageAlt: "Athlete driving pace on the ergometer ahead of HYROX Manchester",
    coordinates: [53.4773, -2.2363],
  },
  {
    id: "race-hyrox-amsterdam",
    city: "global",
    name: "HYROX Amsterdam",
    dates: "22 to 31 Jan 2027",
    targetDateIso: "2027-01-22T00:00:00+01:00",
    venue: "RAI Amsterdam, Amsterdam",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/find-my-race/",
    image: img05,
    imageAlt: "Athletes carrying sandbags on the course ahead of HYROX Amsterdam",
    coordinates: [52.3414, 4.8883],
  },
  {
    id: "race-hyrox-glasgow",
    city: "global",
    name: "HYROX Glasgow",
    dates: "10 to 14 Mar 2027",
    targetDateIso: "2027-03-10T00:00:00Z",
    venue: "SEC, Glasgow",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/find-my-race/",
    image: img06,
    imageAlt: "Strength plates and conditioning lanes for HYROX Glasgow prep",
    coordinates: [55.8609, -4.2881],
  },
  {
    id: "race-hyrox-paris",
    city: "global",
    name: "HYROX Paris Grand Palais",
    dates: "8 to 12 Apr 2027",
    targetDateIso: "2027-04-08T00:00:00+02:00",
    venue: "Grand Palais, Paris",
    ctaLabel: "Official race page",
    url: "https://hyrox.com/find-my-race/",
    image: img04,
    imageAlt: "Indoor race turf and sled stations ahead of HYROX Paris Grand Palais",
    coordinates: [48.8661, 2.3125],
  },
];

export const GYMS: readonly GymItem[] = [
  {
    id: "gym-fitzone360",
    initials: "FI",
    city: "noida",
    name: "FitZone360",
    area: "Noida",
    offer: "Outdoor hybrid programme sold as Hyrox training",
    lastSim: "",
    source: "Found on gym website",
    ctaLabel: "Visit gym",
    url: "https://www.fitzone360.in/",
    image: img08,
    imageAlt: "FitZone360 outdoor hybrid HYROX conditioning zone",
    coordinates: [28.572, 77.4758],
  },
  {
    id: "gym-warrior-fitflow",
    initials: "WA",
    city: "noida",
    name: "Warrior Fitflow",
    area: "Noida, Sector 141",
    offer: "Hyrox training alongside calisthenics and MMA across four NCR branches",
    lastSim: "",
    source: "Found on gym website",
    ctaLabel: "Visit gym",
    url: "https://www.warriorfitflow.com/",
    image: img02,
    imageAlt: "Athlete driving sled during Warrior Fitflow HYROX training",
    coordinates: [28.5048, 77.4126],
  },
  {
    id: "gym-sehat-performance",
    initials: "SE",
    city: "delhi-ncr",
    name: "Sehat Performance Club",
    area: "Delhi NCR",
    offer: "Community HYROX simulation and endurance coaching",
    lastSim: "Nov 2026",
    source: "Found on Instagram",
    ctaLabel: "Visit gym",
    url: "https://www.instagram.com/p/DfUMOOhKr7M/",
    image: img05,
    imageAlt: "Athletes carrying sandbags at Sehat Performance Club",
    coordinates: [28.5638, 77.0565],
  },
  {
    id: "gym-jetts-fitness",
    initials: "JE",
    city: "delhi-ncr",
    name: "Jetts Fitness",
    area: "Vasant Kunj, Delhi",
    offer: "Official Hyrox Training Club with coach-led sessions",
    lastSim: "",
    source: "Found on Luma",
    ctaLabel: "Visit gym",
    url: "https://luma.com/cz7dn1gd",
    image: img03,
    imageAlt: "Ergometer pacing station at Jetts Fitness Vasant Kunj",
    coordinates: [28.5264, 77.1457],
  },
  {
    id: "gym-the-playground",
    initials: "TH",
    city: "delhi-ncr",
    name: "The Playground",
    area: "Gurugram (Delhi NCR)",
    offer: "Half sim sessions with limited slots",
    lastSim: "25 Apr 2026 · ₹799",
    source: "Found on Luma",
    ctaLabel: "Visit gym",
    url: "https://luma.com/4iuennax",
    image: img07,
    imageAlt: "Team athletes pushing sled in relays at The Playground",
    coordinates: [28.3931, 76.9589],
  },
  {
    id: "gym-6262-pacex",
    initials: "62",
    city: "bangalore",
    name: "6262 Fitness x PaceX",
    area: "HSR Layout, Bangalore",
    offer: "Mini Hyrox simulation",
    lastSim: "6 Dec 2026 · ₹900",
    source: "Found on India Running",
    ctaLabel: "Visit gym",
    url: "https://www.indiarunning.com/events/6262fitnessxpacexminihyroxsimulation-35359",
    image: img01,
    imageAlt: "Athletes running simulation laps with 6262 Fitness x PaceX",
    coordinates: [12.9116, 77.6389],
  },
  {
    id: "gym-strength-gurukul",
    initials: "ST",
    city: "bangalore",
    name: "Strength Gurukul",
    area: "Kengeri, Bangalore",
    offer: "Hybrid simulation sessions",
    lastSim: "May–Jun 2026 · ₹299 to ₹499",
    source: "Found on HappeningNext",
    ctaLabel: "Visit gym",
    url: "https://happeningnext.com/event/the-hybrid-simulation-eid1ar6uh5c9c",
    image: img06,
    imageAlt: "Strength plates and turf lanes at Strength Gurukul",
    coordinates: [12.924, 77.4847],
  },
  {
    id: "gym-hyfit",
    initials: "HY",
    city: "bangalore",
    name: "HyFit",
    area: "HSR Layout, Bangalore",
    offer: "Dedicated Hyrox studio with coached race-prep classes",
    lastSim: "",
    source: "Found on gym website",
    ctaLabel: "Visit gym",
    url: "https://www.hyfit.co.in/hyrox",
    image: img04,
    imageAlt: "Coached HYROX sled lanes inside HyFit HSR Layout",
    coordinates: [12.9244, 77.6497],
  },
];
