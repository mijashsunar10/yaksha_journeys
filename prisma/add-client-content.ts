/**
 * Adds the itineraries the client sent (Dec 2026): 3 Kailash packages, Damodar Kunda,
 * Nepal tours from "Nepal Tours & Trekking Itineraries.docx", and the Heli Tours section.
 * Safe to re-run: existing packages/collections are left untouched (admin edits are kept),
 * except the 5 treks below, whose day-by-day itinerary is replaced once with the doc's version.
 *   npx tsx prisma/add-client-content.ts
 */
import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { Pool } from "pg";
import { CategoryKey, Difficulty, PrismaClient } from "../src/generated/prisma/client";
import data from "./client-itineraries.json";

const prisma = new PrismaClient({ adapter: new PrismaPg(new Pool({ connectionString: process.env.DATABASE_URL })) });

type Key = keyof typeof data;
const it = (k: Key) => data[k].itinerary;
const inc = (k: Key) => ("included" in data[k] ? (data[k] as { included: string[] }).included : null);
const exc = (k: Key) => ("excluded" in data[k] ? (data[k] as { excluded: string[] }).excluded : null);

const TOUR_INCLUDED = [
  "Hotel accommodation on twin/double sharing basis",
  "Airport pick-up and drop-off",
  "All sightseeing and transfers by private vehicle as per the itinerary",
  "Domestic flights where mentioned in the itinerary",
  "Services of an English/Hindi-speaking guide",
  "All government taxes",
];
const TOUR_EXCLUDED = [
  "International flights and Nepal visa fee",
  "Monument entrance fees and cable car tickets",
  "Travel insurance",
  "Personal expenses, tips and anything not mentioned in the inclusions",
];

const collections = [
  {
    slug: "heli-tours",
    title: "Heli Tours",
    sectionHeading: "HELICOPTER TOURS IN NEPAL",
    subtitle: "Damodar Kunda, Muktinath, Kailash and Himalayan helicopter journeys",
    heroImage: "/images/trips/amadablam.webp",
    description:
      "Reach sacred lakes and high Himalayan shrines in hours instead of days, with chartered helicopters, oxygen support and experienced pilots.",
    sortOrder: 50,
  },
  {
    slug: "pilgrimage",
    title: "Pilgrimage Tours",
    sectionHeading: "PILGRIMAGE TOURS OF NEPAL",
    subtitle: "Muktinath, Damodar Kunda, Lumbini, Halesi Mahadev and more",
    heroImage: "/images/trips/prayerflags.webp",
    description:
      "Sacred journeys to Nepal's holiest Hindu and Buddhist sites, with darshan, puja arrangements and comfortable hotels throughout.",
    sortOrder: 51,
  },
  {
    slug: "hill-stations",
    title: "Hill Stations & Short Getaways",
    sectionHeading: "HILL STATIONS & SHORT GETAWAYS",
    subtitle: "Bandipur, Nagarkot, Chandragiri, Kalinchowk and Ghandruk",
    heroImage: "/images/trips/pokhara.webp",
    description:
      "Short, easy escapes to Nepal's hilltop towns for sunrise views over the Himalaya, old Newari bazaars and village culture.",
    sortOrder: 52,
  },
  {
    slug: "wildlife",
    title: "Wildlife & Jungle Safaris",
    sectionHeading: "WILDLIFE & JUNGLE SAFARIS",
    subtitle: "Bardia and Chitwan National Parks",
    heroImage: "/images/trips/chitwan.webp",
    description:
      "Jeep safaris, jungle walks and river trips in Nepal's lowland national parks, home to tigers, rhinos and wild elephants.",
    sortOrder: 53,
  },
];

type P = {
  slug: string;
  title: string;
  category: CategoryKey;
  collectionSlug: string;
  extraCollections?: string[];
  regionLabel: string;
  duration: string;
  ascent: string;
  ascentLabel?: string;
  distance: string;
  distanceLabel?: string;
  maxAltitude?: string;
  difficulty: Difficulty;
  priceFrom: number;
  bestSeason: string;
  image: string;
  badge?: string;
  summary: string;
  highlights: string[];
  key: Key;
};

const T = CategoryKey.nepal_tours;
const K = CategoryKey.kailash_yatra;
const tour = { ascentLabel: "Travel style", distanceLabel: "Transport" };

const packages: P[] = [
  // ---- Kailash Yatra (3 new itineraries) ----
  {
    key: "kailash_kyirong", slug: "kailash-yatra-lhasa-kyirong", category: K, collectionSlug: "overland",
    title: "Kailash Mansarovar Yatra via Lhasa (Lhasa–Kyirong)", regionLabel: "Lhasa · Shigatse · Saga · Mansarovar · Kyirong",
    duration: "13 days", ascent: "Fly in to Lhasa, drive out via Kyirong", distance: "Overland by A/C vehicle",
    ...tour, maxAltitude: "5,610 m (Drolma La)", difficulty: Difficulty.Challenging, priceFrom: 0, bestSeason: "May – September",
    image: "/images/trips/kailash.webp", badge: "Via Lhasa",
    summary: "Fly from Kathmandu to Lhasa, acclimatise among Tibet's great temples, then drive across the plateau to Lake Mansarovar and the three-day Kailash Parikrama, returning overland through Kyirong.",
    highlights: ["Lhasa temples: Sera, Drepung, Norbulingka and Jokhang", "Mansarovar Parikrama and holy bath", "3-day Kailash Kora over Drolma La Pass (5,610 m)", "Return overland via Kyirong and Rasuwagadhi"],
  },
  {
    key: "kailash_lhasa_ebc", slug: "lhasa-everest-base-camp-kailash-yatra", category: K, collectionSlug: "overland",
    title: "Lhasa, Everest Base Camp & Kailash Yatra", regionLabel: "Lhasa · Gyantse · Everest Base Camp · Mansarovar · Kerung",
    duration: "15 days", ascent: "Fly in to Lhasa, drive out via Kerung", distance: "Overland by private vehicle",
    ...tour, maxAltitude: "5,630 m (Dolma La)", difficulty: Difficulty.Challenging, priceFrom: 0, bestSeason: "May – September",
    image: "/images/trips/everest.webp", badge: "Lhasa + EBC",
    summary: "The grand Tibet journey: Potala Palace and Lhasa's monasteries, Yamdrok Lake and Gyantse, the north face of Everest from Base Camp, a Full Moon Puja at Mansarovar and the full Kailash Parikrama.",
    highlights: ["Potala Palace, Jokhang Temple and Barkhor Street", "Everest (Qomolangma) Base Camp, Tibet side", "Full Moon Puja at Lake Mansarovar", "3-day Kailash Parikrama over Dolma La"],
  },
  {
    key: "kailash_heli", slug: "kailash-yatra-helicopter-kathmandu", category: K, collectionSlug: "helicopter", extraCollections: ["heli-tours"],
    title: "Kailash Mansarovar Yatra by Helicopter (Kathmandu–Kathmandu)", regionLabel: "Kathmandu · Nepalgunj · Simikot · Hilsa · Taklakot",
    duration: "11 days", ascent: "Simikot–Hilsa by helicopter", distance: "Flights, helicopter & vehicle",
    ...tour, maxAltitude: "5,630 m (Dolma La)", difficulty: Difficulty.Challenging, priceFrom: 5000, bestSeason: "May – September",
    image: "/images/trips/mansarovar.webp", badge: "Helicopter",
    summary: "The fastest route to Kailash from Kathmandu: fly to Nepalgunj and Simikot, helicopter to Hilsa, rest in Taklakot, then Mansarovar Parikrama and the three-day Kailash Kora with full Sherpa and oxygen support.",
    highlights: ["Simikot to Hilsa by helicopter", "Mansarovar Parikrama by vehicle and holy bath", "Kailash Kora via Deraphuk, Dolma La and Zuthulphuk", "Chinese visa, permits, oxygen and down jacket included"],
  },
  // ---- Damodar Kunda ----
  {
    key: "damodar_heli", slug: "muktinath-damodar-kunda-heli-tour", category: T, collectionSlug: "pilgrimage", extraCollections: ["heli-tours"],
    title: "Muktinath & Damodar Kunda Heli Pilgrimage", regionLabel: "Kathmandu · Pokhara · Jomsom · Muktinath · Damodar Kunda",
    duration: "6 days", ascent: "Pilgrimage tour", distance: "Drive, flights & chartered helicopter",
    ...tour, maxAltitude: "5,400 m (Damodar Kunda)", difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "April – November",
    image: "/images/trips/annapurna.webp", badge: "Helicopter",
    summary: "Darshan at Muktinath's 108 waterspouts and a chartered helicopter flight from Jomsom to the sacred Damodar Kunda in Upper Mustang, with Pokhara and Kathmandu temples along the way.",
    highlights: ["Muktinath Temple and the 108 waterspouts", "Helicopter to Damodar Kunda for a holy dip", "Manakamana Devi by cable car", "Pashupatinath, Boudhanath and Budhanilkantha"],
  },
  {
    key: "damodar_heli_pokhara", slug: "damodar-kund-heli-pilgrimage", category: T, collectionSlug: "pilgrimage", extraCollections: ["heli-tours"],
    title: "Damodar Kund Heli Pilgrimage from Pokhara", regionLabel: "Kathmandu · Pokhara · Damodar Kund",
    duration: "6 days", ascent: "Pilgrimage tour", distance: "Drive, flight & chartered helicopter",
    ...tour, maxAltitude: "5,400 m (Damodar Kund)", difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "April – November",
    image: "/images/trips/annapurna.webp", badge: "Helicopter",
    summary: "A short pilgrimage to the sacred lakes of Damodar Kund in Upper Mustang by chartered helicopter from Pokhara, with Manakamana Devi, Pokhara's lakeside temples and Kathmandu's great shrines.",
    highlights: ["Chartered helicopter from Pokhara to Damodar Kund", "Manakamana Devi by cable car", "Taal Barahi Temple by boat on Phewa Lake", "Pashupatinath, Boudhanath and Budhanilkantha"],
  },
  {
    key: "damodar_trek", slug: "damodar-kunda-trek", category: T, collectionSlug: "pilgrimage",
    title: "Damodar Kunda Trek", regionLabel: "Pokhara · Jomsom · Muktinath · Ghara · Damodar Kunda",
    duration: "9 days", ascent: "Drive, horseback & trek", distance: "Private 4WD with oxygen",
    ...tour, maxAltitude: "5,400 m (Damodar Kunda)", difficulty: Difficulty.Challenging, priceFrom: 0, bestSeason: "May – October",
    image: "/images/trips/manaslu.webp", badge: "Upper Mustang",
    summary: "An overland pilgrimage into Upper Mustang: Muktinath darshan, the walled village of Tsarang and a horseback and trekking journey to the sacred lakes of Damodar Kunda, with Upper Mustang permits included.",
    highlights: ["Muktinath Temple darshan", "Overnight at the ashram at Damodar Kunda", "Tsarang monastery and Upper Mustang villages", "Manakamana Devi and Kathmandu temples"],
  },
  // ---- Nepal tours from "Nepal Tours & Trekking Itineraries.docx" ----
  {
    key: "muktinath", slug: "muktinath-pilgrimage-tour", category: T, collectionSlug: "pilgrimage",
    title: "Muktinath Pilgrimage Tour", regionLabel: "Kathmandu · Pokhara · Jomsom · Muktinath",
    duration: "6 days", ascent: "Pilgrimage tour", distance: "Drive & domestic flights",
    ...tour, maxAltitude: "3,710 m (Muktinath)", difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "March – November",
    image: "/images/trips/annapurna.webp",
    summary: "Fly into the Kali Gandaki valley for darshan and puja at Muktinath, the temple of salvation, with Pokhara's lakeside shrines and Kathmandu's great temples.",
    highlights: ["Muktinath Temple darshan and puja", "Flights over the Kali Gandaki gorge", "Taal Barahi Temple on Phewa Lake", "Pashupatinath and Boudhanath"],
  },
  {
    key: "buddhist", slug: "buddhist-pilgrimage-tour", category: T, collectionSlug: "pilgrimage",
    title: "Buddhist Pilgrimage Tour", regionLabel: "Kathmandu · Pharping · Lumbini · Kapilvastu · Namo Buddha",
    duration: "7 days", ascent: "Pilgrimage tour", distance: "Drive & domestic flights",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "All year",
    image: "/images/trips/kathmandu.webp",
    summary: "Follow the Buddha's path in Nepal: Boudhanath at dusk, Guru Rinpoche's caves at Pharping, his birthplace at Lumbini, the Shakya palace at Tilaurakot and the hilltop monastery of Namo Buddha.",
    highlights: ["Evening kora at Boudhanath Stupa", "Maya Devi Temple, Lumbini", "Tilaurakot (ancient Kapilvastu)", "Namo Buddha monastery"],
  },
  {
    key: "halesi", slug: "halesi-mahadev-tour", category: T, collectionSlug: "pilgrimage",
    title: "Kathmandu & Halesi Mahadev Tour", regionLabel: "Kathmandu · Sindhuli · Halesi",
    duration: "4 days", ascent: "Pilgrimage tour", distance: "Private vehicle",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "All year",
    image: "/images/trips/prayerflags.webp",
    summary: "A short pilgrimage to the Halesi Mahadev cave temple, sacred to Hindus, Buddhists and Kirats, with Pashupatinath and Guhyeshwari in Kathmandu.",
    highlights: ["Halesi Mahadev cave temple", "Scenic drive via Dhulikhel and Sindhuli", "Pashupatinath and Guhyeshwari temples"],
  },
  {
    key: "bandipur", slug: "kathmandu-bandipur-pokhara-tour", category: T, collectionSlug: "hill-stations",
    title: "Kathmandu, Bandipur & Pokhara Tour", regionLabel: "Kathmandu · Bandipur · Pokhara",
    duration: "6 days", ascent: "Culture & sightseeing", distance: "Drive & domestic flight",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "All year",
    image: "/images/trips/pokhara.webp",
    summary: "Kathmandu's stupas, the car-free hilltop bazaar of Bandipur and Siddha Gufa cave, then sunrise at Sarangkot and Pokhara's lakes and waterfalls.",
    highlights: ["Swayambhunath and Kathmandu Durbar Square", "Bandipur bazaar and Siddha Gufa", "Sarangkot sunrise and Peace Pagoda", "Davis Falls and Gupteshwor Cave"],
  },
  {
    key: "kalinchowk", slug: "kathmandu-kalinchowk-tour", category: T, collectionSlug: "hill-stations",
    title: "Kathmandu – Kalinchowk Tour", regionLabel: "Kathmandu · Kuri Village · Kalinchowk · Charikot",
    duration: "3 days", ascent: "Short getaway", distance: "Private vehicle & cable car",
    ...tour, maxAltitude: "3,842 m (Kalinchowk)", difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "October – April",
    image: "/images/trips/langtang.webp",
    summary: "A quick escape to Kuri village and the Kalinchowk Bhagwati Temple by cable car, with 360° Himalayan views and Dolakha's old Bhimsen Temple.",
    highlights: ["Kalinchowk cable car and Bhagwati Temple", "Kuri village campfire evening", "Dolakha Bhimsen Temple"],
  },
  {
    key: "nagarkot", slug: "kathmandu-chandragiri-nagarkot-tour", category: T, collectionSlug: "hill-stations",
    title: "Kathmandu, Chandragiri & Nagarkot Tour", regionLabel: "Kathmandu · Bhaktapur · Nagarkot · Chandragiri",
    duration: "3 days", ascent: "Short getaway", distance: "Private vehicle & cable car",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "All year",
    image: "/images/trips/bhaktapur.webp",
    summary: "Sunset and sunrise over the Himalaya from Nagarkot, Bhaktapur Durbar Square on the way, and the Chandragiri cable car to Baleshwar Mahadev.",
    highlights: ["Nagarkot sunset and sunrise", "Bhaktapur Durbar Square", "Chandragiri cable car", "Pashupatinath and Guhyeshwari"],
  },
  {
    key: "ghandruk", slug: "kathmandu-pokhara-ghandruk-tour", category: T, collectionSlug: "pokhara", extraCollections: ["hill-stations"],
    title: "Kathmandu, Pokhara & Ghandruk Tour", regionLabel: "Pokhara · Ghandruk",
    duration: "5 days", ascent: "Culture & sightseeing", distance: "Flights & private vehicle",
    ...tour, maxAltitude: "1,940 m (Ghandruk)", difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "September – May",
    image: "/images/trips/annapurna.webp",
    summary: "Fly to Pokhara and drive up to Ghandruk, a Gurung village of stone houses and terraced fields facing Annapurna South and Machhapuchhre.",
    highlights: ["Gurung culture in Ghandruk", "Annapurna and Fishtail views", "Phewa Lake boating and Taal Barahi", "Scenic Pokhara–Kathmandu flight"],
  },
  {
    key: "golden", slug: "golden-triangle-tour", category: T, collectionSlug: "family",
    title: "Golden Triangle Tour (Kathmandu, Chitwan, Pokhara)", regionLabel: "Kathmandu · Chitwan · Pokhara",
    duration: "7 days", ascent: "Culture & wildlife", distance: "Private vehicle",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "All year",
    image: "/images/trips/chitwan.webp",
    summary: "Nepal's classic triangle: Kathmandu's heritage sites, a jungle safari and Tharu cultural show in Chitwan, and Pokhara's lakes, caves and Sarangkot sunrise.",
    highlights: ["Jeep or elephant safari in Chitwan", "Tharu cultural show", "Sarangkot sunrise", "Manakamana Devi by cable car"],
  },
  {
    key: "nepal9", slug: "nepal-tour-gorakhpur-janakpur", category: T, collectionSlug: "family", extraCollections: ["pilgrimage"],
    title: "Nepal Tour: Lumbini to Janakpur", regionLabel: "Lumbini · Pokhara · Chitwan · Kathmandu · Janakpur",
    duration: "9 days", ascent: "Culture, pilgrimage & wildlife", distance: "Drive & domestic flights",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "All year",
    image: "/images/trips/kathmandu.webp",
    summary: "Enter from Gorakhpur for Lumbini, then Pokhara, a Chitwan safari, Kathmandu and Bhaktapur, ending at Janakpur's Janaki Temple and exiting to Darbhanga.",
    highlights: ["Maya Devi Temple, Lumbini", "Chitwan jungle safari", "Bhaktapur and Doleshwor Mahadev", "Janaki Temple and Mithila culture"],
  },
  {
    key: "bardia", slug: "bardia-national-park-tour", category: T, collectionSlug: "wildlife",
    title: "Bardia National Park Safari", regionLabel: "Nepalgunj · Bardia National Park · Karnali",
    duration: "8 days", ascent: "Wildlife safari", distance: "Flights, jeep safari & rafting",
    ...tour, difficulty: Difficulty.Easy, priceFrom: 0, bestSeason: "October – April",
    image: "/images/trips/chitwan.webp", badge: "Tiger country",
    summary: "Nepal's wildest lowland park: full-day jungle walks and jeep safaris tracking tigers, rhinos and wild elephants, plus rafting on the Karnali.",
    highlights: ["Full-day guided jungle walk", "Full-day jeep safaris", "Karnali river rafting", "Bird-watching and Tharu villages"],
  },
];

async function main() {
  for (const c of collections) {
    await prisma.collection.upsert({
      where: { slug: c.slug },
      update: {},
      create: { ...c, category: CategoryKey.nepal_tours },
    });
  }

  let added = 0;
  for (const { key, ...p } of packages) {
    const exists = await prisma.package.findUnique({ where: { slug: p.slug }, select: { id: true } });
    if (exists) continue;
    const itinerary = it(key);
    await prisma.package.create({
      data: {
        ...p,
        extraCollections: p.extraCollections ?? [],
        days: Number.parseInt(p.duration, 10),
        itinerary,
        included: inc(key) ?? TOUR_INCLUDED,
        excluded: exc(key) ?? TOUR_EXCLUDED,
        published: true,
      },
    });
    added++;
  }

  // Treks from "Nepal Tours & Trekking Itineraries.docx" (Itinerary 12-16): use the doc's full
  // day-by-day plan. Runs once: skipped when the day count already matches the doc.
  const docTreks: [string, Key][] = [
    ["everest-base-camp-trek", "ebc"],
    ["annapurna-base-camp-trek", "abc"],
    ["manaslu-circuit-trek", "manaslu"],
    ["mardi-himal-trek", "mardi"],
    ["langtang-valley-trek", "langtang"],
  ];
  let treksUpdated = 0;
  for (const [slug, key] of docTreks) {
    const p = await prisma.package.findUnique({ where: { slug }, select: { itinerary: true } });
    const itinerary = it(key);
    if (!p || (Array.isArray(p.itinerary) && p.itinerary.length === itinerary.length)) continue;
    await prisma.package.update({
      where: { slug },
      data: { itinerary, duration: `${itinerary.length} days`, days: itinerary.length },
    });
    treksUpdated++;
  }

  // Existing Kailash helicopter packages also appear under Heli Tours.
  for (const slug of ["kailash-helicopter-tour", "kailash-charan-sparsh-helicopter"]) {
    const p = await prisma.package.findUnique({ where: { slug }, select: { extraCollections: true } });
    if (p && !p.extraCollections.includes("heli-tours")) {
      await prisma.package.update({ where: { slug }, data: { extraCollections: [...p.extraCollections, "heli-tours"] } });
    }
  }

  // Social links sent by the client (only filled in where still empty).
  const s = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (s) {
    await prisma.siteSettings.update({
      where: { id: 1 },
      data: {
        facebookUrl: s.facebookUrl || "https://www.facebook.com/share/1F5wh83K9k/",
        instagramUrl: s.instagramUrl || "https://www.instagram.com/yaksha.journeys",
        tiktokUrl: s.tiktokUrl || "https://www.tiktok.com/@yaksha.journeys",
      },
    });
  }

  console.log(`Collections ready: ${collections.length}. Packages added: ${added} (of ${packages.length}). Treks updated from doc: ${treksUpdated}.`);
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
