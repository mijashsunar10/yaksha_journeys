export type CategoryKey = "trekking" | "nepal-tours" | "kailash-yatra";

export type PackageItem = {
  slug: string;
  title: string;
  category: CategoryKey;
  collectionSlug: string;
  extraCollections?: string[];
  regionLabel: string;
  duration: string;
  days: number;
  ascentLabel?: string;
  ascent: string;
  distanceLabel?: string;
  distance: string;
  maxAltitude?: string;
  difficulty: "Easy" | "Moderate" | "Challenging";
  priceFrom: number;
  bestSeason: string;
  image: string;
  badge?: string;
  summary: string;
  highlights: string[];
  itinerary: { day: string; title: string; detail: string }[];
  included: string[];
  excluded: string[];
};

export type CollectionMeta = {
  slug: string;
  category: CategoryKey;
  title: string;
  sectionHeading: string;
  subtitle: string;
  heroImage: string;
  description: string;
};

export const categoryPages: Record<
  CategoryKey,
  {
    slug: CategoryKey;
    title: string;
    sectionHeading: string;
    eyebrow: string;
    subtitle: string;
    heroImage: string;
  }
> = {
  trekking: {
    slug: "trekking",
    title: "Trekking in Nepal",
    sectionHeading: "TRIPS OF NEPAL TREKKING",
    eyebrow: "Himalayan Trails",
    subtitle:
      "Walk classic teahouse routes and wild alpine circuits across Everest, Annapurna, Langtang and Manaslu with licensed local guides.",
    heroImage: "/images/trips/everest.webp",
  },
  "nepal-tours": {
    slug: "nepal-tours",
    title: "Nepal Tours & Holidays",
    sectionHeading: "TRIPS OF NEPAL TOURS",
    eyebrow: "Culture, Lakes & Wildlife",
    subtitle:
      "UNESCO heritage squares, serene Himalayan lakesides, and wildlife safaris crafted for families, couples and small groups.",
    heroImage: "/images/trips/bhaktapur.webp",
  },
  "kailash-yatra": {
    slug: "kailash-yatra",
    title: "Kailash Mansarovar Yatra",
    sectionHeading: "PACKAGES OF KAILASH YATRA",
    eyebrow: "Sacred Pilgrimage",
    subtitle:
      "Overland and helicopter pilgrimages to Mount Kailash and Lake Mansarovar with Tibet permits, China group visas and full oxygen support.",
    heroImage: "/images/trips/kailash.webp",
  },
};

export const collections: CollectionMeta[] = [
  // Trekking regions
  {
    slug: "annapurna",
    category: "trekking",
    title: "Annapurna Region",
    sectionHeading: "TRIPS OF ANNAPURNA REGION",
    subtitle: "Poon Hill, Annapurna Base Camp, Mardi Himal & the classic Circuit",
    heroImage: "/images/trips/annapurna.webp",
    description:
      "Lush rhododendron forests, Gurung villages and sweeping 8,000-metre panoramas make Annapurna Nepal's most versatile trekking sanctuary.",
  },
  {
    slug: "everest",
    category: "trekking",
    title: "Everest Region",
    sectionHeading: "TRIPS OF EVEREST REGION",
    subtitle: "Khumbu trails, Sherpa monasteries, Base Camp & Kala Patthar",
    heroImage: "/images/trips/everest.webp",
    description:
      "Follow prayer-flag-draped suspension bridges into the heart of Sagarmatha National Park beneath Everest, Lhotse and Ama Dablam.",
  },
  {
    slug: "langtang",
    category: "trekking",
    title: "Langtang Region",
    sectionHeading: "TRIPS OF LANGTANG REGION",
    subtitle: "Glacier valleys, Gosainkunda sacred lakes & Tamang heritage",
    heroImage: "/images/trips/langtang.webp",
    description:
      "Just a scenic drive north of Kathmandu, Langtang offers quiet alpine meadows, yak pastures and authentic Tibetan-influenced villages.",
  },
  {
    slug: "manaslu",
    category: "trekking",
    title: "Manaslu Region",
    sectionHeading: "TRIPS OF MANASLU REGION",
    subtitle: "Larkya La Pass, Tsum Valley & remote Himalayan trails",
    heroImage: "/images/trips/manaslu.webp",
    description:
      "Circle the world's eighth-highest peak through restricted border valleys rich in Buddhist gompas and untouched mountain drama.",
  },
  {
    slug: "gokyo",
    category: "trekking",
    title: "Gokyo Lakes",
    sectionHeading: "TRIPS OF GOKYO LAKES",
    subtitle: "Turquoise glacial lakes, Ngozumpa Glacier & Gokyo Ri views",
    heroImage: "/images/trips/gokyo.webp",
    description:
      "Trade the busier Khumbu highway for emerald high-altitude lakes and one of the finest 360-degree viewpoints in the entire Himalaya.",
  },
  {
    slug: "short-treks",
    category: "trekking",
    title: "Short Treks in Nepal",
    sectionHeading: "TRIPS OF SHORT TREKS",
    subtitle: "Big Himalayan views in 3 to 6 days — ideal for tight schedules",
    heroImage: "/images/trips/amadablam.webp",
    description:
      "Experience sunrise over snow-capped peaks, warm teahouse hospitality and forested ridges without needing two full weeks on the trail.",
  },

  // Nepal Tours
  {
    slug: "kathmandu",
    category: "nepal-tours",
    title: "Kathmandu Valley Heritage",
    sectionHeading: "TRIPS OF KATHMANDU VALLEY",
    subtitle: "Ancient durbar squares, living temples & hilltop panoramas",
    heroImage: "/images/trips/kathmandu.webp",
    description:
      "Explore seven UNESCO World Heritage monuments, medieval brick courtyards and sacred Buddhist stupas with expert cultural storytellers.",
  },
  {
    slug: "bhaktapur-patan",
    category: "nepal-tours",
    title: "Bhaktapur & Patan",
    sectionHeading: "TRIPS OF BHAKTAPUR & PATAN",
    subtitle: "Royal Newari architecture, woodcarving ateliers & pottery squares",
    heroImage: "/images/trips/bhaktapur.webp",
    description:
      "Step back centuries in the pedestrian-friendly squares of Bhaktapur and Patan, famed for bronze craft, pagoda temples and artisan heritage.",
  },
  {
    slug: "pokhara",
    category: "nepal-tours",
    title: "Pokhara Getaways",
    sectionHeading: "TRIPS OF POKHARA GETAWAYS",
    subtitle: "Phewa Lake, Sarangkot sunrise, Peace Pagoda & soft adventure",
    heroImage: "/images/trips/pokhara.webp",
    description:
      "Unwind beside mirror-still alpine lakes reflecting Machhapuchhre and the Annapurna massif, with optional paragliding and ridge hikes.",
  },
  {
    slug: "chitwan",
    category: "nepal-tours",
    title: "Chitwan Jungle Safari",
    sectionHeading: "TRIPS OF CHITWAN SAFARI",
    subtitle: "One-horned rhinos, canoe safaris & Tharu cultural evenings",
    heroImage: "/images/trips/chitwan.webp",
    description:
      "Discover Nepal's lush subtropical Terai lowlands on jeep safaris, dugout canoe glides along the Rapti River and guided jungle walks.",
  },
  {
    slug: "family",
    category: "nepal-tours",
    title: "Family Holidays",
    sectionHeading: "TRIPS OF FAMILY HOLIDAYS",
    subtitle: "Comfortable multi-city itineraries designed for every generation",
    heroImage: "/images/trips/prayerflags.webp",
    description:
      "Unrushed private vehicles, handpicked boutique stays and balanced days of culture, wildlife and gentle Himalayan viewpoints.",
  },

  // Kailash Yatra
  {
    slug: "overland",
    category: "kailash-yatra",
    title: "Kailash Overland Yatra",
    sectionHeading: "KAILASH OVERLAND YATRA PACKAGES",
    subtitle: "Scenic Himalayan road journey from Kathmandu via Kerung",
    heroImage: "/images/trips/kailash.webp",
    description:
      "Gradual acclimatisation across the Tibetan plateau to sacred Lake Mansarovar and the 52 km Mount Kailash parikrama.",
  },
  {
    slug: "helicopter",
    category: "kailash-yatra",
    title: "Kailash Helicopter Yatra",
    sectionHeading: "KAILASH HELICOPTER YATRA PACKAGES",
    subtitle: "Time-saving charter flights via Nepalgunj, Simikot & Hilsa",
    heroImage: "/images/trips/mansarovar.webp",
    description:
      "Designed for pilgrims seeking comfort and shorter road hours, combining scenic helicopter hops with full medical and permit care.",
  },
];

export const packages: PackageItem[] = [
  // ===================== ANNAPURNA REGION =====================
  {
    slug: "ghorepani-poon-hill-trek",
    title: "Ghorepani Poon Hill Trek",
    category: "trekking",
    collectionSlug: "annapurna",
    extraCollections: ["short-treks"],
    regionLabel: "Annapurna Region",
    duration: "5 days",
    days: 5,
    ascent: "400 - 600 m/day",
    distance: "8 km - 10 km/day",
    maxAltitude: "3,210 m",
    difficulty: "Easy",
    priceFrom: 490,
    bestSeason: "Feb–May, Sep–Dec",
    image: "/images/trips/annapurna.webp",
    badge: "Most Popular",
    summary:
      "Nepal's iconic short Himalayan trek through blooming rhododendron forests and stone-paved Gurung villages to the golden sunrise vantage point of Poon Hill.",
    highlights: [
      "Golden sunrise over Dhaulagiri (8,167 m) and Annapurna I (8,091 m) from Poon Hill",
      "Warm hospitality in Ulleri, Ghorepani and heritage village Ghandruk",
      "Comfortable low-altitude trail ideal for first-time trekkers and families",
    ],
    itinerary: [
      { day: "Day 1", title: "Pokhara to Ulleri (1,960 m)", detail: "Drive to Nayapul and climb the stone steps to Ulleri." },
      { day: "Day 2", title: "Ulleri to Ghorepani (2,874 m)", detail: "Walk through oak and rhododendron forest with Annapurna South views." },
      { day: "Day 3", title: "Poon Hill Sunrise & Trek to Tadapani (2,630 m)", detail: "Dawn climb to Poon Hill (3,210 m), then ridge walk to Tadapani." },
      { day: "Day 4", title: "Tadapani to Ghandruk (1,940 m)", detail: "Descend to the scenic Gurung cultural village of Ghandruk." },
      { day: "Day 5", title: "Ghandruk to Pokhara", detail: "Short morning trail to Nayapul and private drive back to Pokhara." },
    ],
    included: ["Licensed trekking guide & porter", "ACAP & TIMS trekking permits", "Teahouse lodge stays & daily meals", "Private Pokhara trailhead transfers"],
    excluded: ["International airfare & Nepal visa", "Personal travel insurance", "Hot showers, Wi-Fi & drinks on trail"],
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    category: "trekking",
    collectionSlug: "annapurna",
    regionLabel: "Annapurna Region",
    duration: "7 - 12 days",
    days: 10,
    ascent: "300 m - 800 m/day",
    distance: "8 km - 15 km/day",
    maxAltitude: "4,130 m",
    difficulty: "Moderate",
    priceFrom: 890,
    bestSeason: "Mar–May, Sep–Nov",
    image: "/images/trips/amadablam.webp",
    badge: "Best Seller",
    summary:
      "Step inside the natural amphitheatre of the Annapurna Sanctuary, surrounded 360 degrees by towering walls of Annapurna I, Hiunchuli and Machhapuchhre.",
    highlights: [
      "Stand at Annapurna Base Camp (4,130 m) amidst a ring of snow giants",
      "Visit Machhapuchhre Base Camp and natural hot springs at Jhinu Danda",
      "Walk terraced valleys, bamboo gorges and high alpine glacial basins",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Pokhara to Chhomrong (2,170 m)", detail: "Drive to Jhinu/Siwai and trek up to the gateway village of Chhomrong." },
      { day: "Day 3–5", title: "Chhomrong to Deurali (3,230 m)", detail: "Follow the Modi Khola through Bamboo and Dovan into alpine terrain." },
      { day: "Day 6", title: "Deurali to Annapurna Base Camp (4,130 m)", detail: "Ascend via Machhapuchhre Base Camp into the Annapurna Sanctuary." },
      { day: "Day 7–9", title: "Descend to Jhinu Danda Hot Springs", detail: "Retrace the valley down and soak in natural riverside hot springs." },
      { day: "Day 10", title: "Return to Pokhara", detail: "Morning walk to the roadhead and private transfer back to lakeside Pokhara." },
    ],
    included: ["Licensed English-speaking guide & porters", "ACAP & TIMS permits", "All teahouse accommodation & meals", "Private ground transportation"],
    excluded: ["International flights & visa", "Travel & rescue insurance", "Personal gear & gratuities"],
  },
  {
    slug: "annapurna-circuit-trek",
    title: "Annapurna Circuit Trek",
    category: "trekking",
    collectionSlug: "annapurna",
    regionLabel: "Annapurna Region",
    duration: "15 days",
    days: 15,
    ascent: "300 m - 800 m/day",
    distance: "10 km - 20 km/day",
    maxAltitude: "5,416 m",
    difficulty: "Challenging",
    priceFrom: 1290,
    bestSeason: "Mar–May, Oct–Nov",
    image: "/images/trips/prayerflags.webp",
    summary:
      "One of the world's greatest long-distance trails — crossing lush river gorges, arid Tibetan-style Manang, and the iconic Thorong La Pass into Mustang.",
    highlights: [
      "Cross Thorong La Pass at 5,416 m with sweeping views of the Annapurna massif",
      "Acclimatise in Manang village with optional Ice Lake or Gangapurna side hikes",
      "Visit sacred Muktinath Temple and descend into apple-orchard Marpha",
    ],
    itinerary: [
      { day: "Day 1–4", title: "Kathmandu to Chame (2,670 m)", detail: "Drive to Dharapani and trek up the Marshyangdi Valley." },
      { day: "Day 5–8", title: "Upper Pisang to Manang (3,540 m)", detail: "High-route views of Annapurna II & III plus acclimatisation rest day." },
      { day: "Day 9–11", title: "Yak Kharka to Thorong La Pass (5,416 m) & Muktinath", detail: "Pre-dawn pass crossing and descent to Mustang." },
      { day: "Day 12–15", title: "Jomsom, Tatopani & Pokhara", detail: "Descend the Kali Gandaki gorge and return to Pokhara / Kathmandu." },
    ],
    included: ["Senior high-pass guide & porters", "All trekking permits & TIMS", "Lodge stays & full board on trail", "Overland transfers & domestic logistics"],
    excluded: ["International airfare", "High-altitude rescue insurance", "Personal beverages & tips"],
  },
  {
    slug: "mardi-himal-trek",
    title: "Mardi Himal Ridge Trek",
    category: "trekking",
    collectionSlug: "annapurna",
    extraCollections: ["short-treks"],
    regionLabel: "Annapurna Region",
    duration: "6 days",
    days: 6,
    ascent: "400 m - 700 m/day",
    distance: "8 km - 12 km/day",
    maxAltitude: "4,500 m",
    difficulty: "Moderate",
    priceFrom: 590,
    bestSeason: "Feb–May, Sep–Dec",
    image: "/images/trips/annapurna.webp",
    summary:
      "A dramatic knife-edge ridge walk tucked right beneath the iconic fishtail spire of Machhapuchhre, offering quiet trails and towering close-up peaks.",
    highlights: [
      "Walk along the alpine skyline above the clouds to Mardi Himal High Camp",
      "Unobstructed face-to-face views of Machhapuchhre and Annapurna South",
      "Short, quieter alternative to Annapurna Base Camp",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Pokhara to Forest Camp (2,500 m)", detail: "Drive to Kande, trek past Australian Camp into mossy cloud forest." },
      { day: "Day 3–4", title: "Low Camp to High Camp (3,580 m)", detail: "Emerge above treeline onto the panoramic Mardi ridge." },
      { day: "Day 5", title: "Mardi Himal Base Camp (4,500 m) & Siding", detail: "Sunrise ridge hike to Base Camp, then descend to Siding village." },
      { day: "Day 6", title: "Siding to Pokhara", detail: "Scenic jeep transfer back to Pokhara Lakeside." },
    ],
    included: ["Licensed local guide & porter", "ACAP & TIMS permits", "Teahouse stays & daily meals", "Private Pokhara transfers"],
    excluded: ["International flights", "Travel insurance", "Personal expenses & tips"],
  },

  // ===================== EVEREST REGION =====================
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    category: "trekking",
    collectionSlug: "everest",
    extraCollections: ["gokyo"],
    regionLabel: "Khumbu, Everest Region",
    duration: "14 days",
    days: 14,
    ascent: "350 m - 650 m/day",
    distance: "10 km - 15 km/day",
    maxAltitude: "5,545 m",
    difficulty: "Challenging",
    priceFrom: 1390,
    bestSeason: "Mar–May, Oct–Nov",
    image: "/images/trips/everest.webp",
    badge: "Best Seller",
    summary:
      "The ultimate Himalayan pilgrimage along Sherpa trails from Lukla and Namche Bazaar to Tengboche Monastery, Everest Base Camp and Kala Patthar.",
    highlights: [
      "Stand at Everest Base Camp (5,364 m) beside the Khumbu Icefall",
      "Sunrise panorama of Mount Everest from Kala Patthar (5,545 m)",
      "Explore Namche Bazaar, Tengboche Monastery and Sherpa culture",
    ],
    itinerary: [
      { day: "Day 1–3", title: "Fly to Lukla & Trek to Namche Bazaar (3,440 m)", detail: "Scenic mountain flight and climb across Hillary Suspension Bridge." },
      { day: "Day 4–7", title: "Acclimatisation, Tengboche & Dingboche (4,410 m)", detail: "Visit Everest View Hotel, ancient monasteries and high alpine valleys." },
      { day: "Day 8–10", title: "Lobuche, Everest Base Camp & Kala Patthar (5,545 m)", detail: "Reach Base Camp and climb Kala Patthar for golden Everest sunrise." },
      { day: "Day 11–14", title: "Descend to Lukla & Fly to Kathmandu", detail: "Celebratory return walk down the Khumbu valley and flight home." },
    ],
    included: ["Kathmandu–Lukla return flights", "Senior Sherpa guide & porters", "Sagarmatha National Park & Khumbu permits", "Lodge stays & 3 daily meals on trek"],
    excluded: ["International flights & visa", "High-altitude emergency evacuation insurance", "Wi-Fi, charging & personal drinks"],
  },
  {
    slug: "gokyo-lakes-trek",
    title: "Gokyo Lakes & Gokyo Ri Trek",
    category: "trekking",
    collectionSlug: "gokyo",
    extraCollections: ["everest"],
    regionLabel: "Khumbu, Everest Region",
    duration: "12 days",
    days: 12,
    ascent: "350 m - 600 m/day",
    distance: "9 km - 14 km/day",
    maxAltitude: "5,357 m",
    difficulty: "Challenging",
    priceFrom: 1250,
    bestSeason: "Mar–May, Oct–Nov",
    image: "/images/trips/gokyo.webp",
    badge: "Scenic Pick",
    summary:
      "Journey to six shimmering turquoise glacial lakes beneath Cho Oyu and climb Gokyo Ri for a jaw-dropping panorama of four 8,000-metre peaks.",
    highlights: [
      "See Everest, Lhotse, Makalu and Cho Oyu together from Gokyo Ri (5,357 m)",
      "Walk alongside the Ngozumpa Glacier — the longest glacier in Nepal",
      "Peaceful trails with far fewer trekkers than the main EBC corridor",
    ],
    itinerary: [
      { day: "Day 1–4", title: "Lukla to Namche Bazaar & Acclimatisation", detail: "Mountain flight and Sherpa capital exploration." },
      { day: "Day 5–7", title: "Dole, Machhermo & Gokyo Lakes (4,790 m)", detail: "Climb the Dudh Koshi valley to the sacred turquoise lakes." },
      { day: "Day 8–9", title: "Gokyo Ri Summit (5,357 m) & Fifth Lake", detail: "Sunrise summit and optional walk toward Cho Oyu base." },
      { day: "Day 10–12", title: "Return to Lukla & Kathmandu", detail: "Descend through Phortse Tenga and Namche back to Lukla." },
    ],
    included: ["Round-trip Lukla flights", "Licensed Khumbu guide & porters", "All national park & local permits", "Teahouse stays & full-board meals"],
    excluded: ["International airfare", "Travel & helicopter rescue insurance", "Personal items & tips"],
  },
  {
    slug: "everest-three-passes-trek",
    title: "Everest Three High Passes",
    category: "trekking",
    collectionSlug: "everest",
    extraCollections: ["gokyo"],
    regionLabel: "Khumbu, Everest Region",
    duration: "18 days",
    days: 18,
    ascent: "450 m - 850 m/day",
    distance: "10 km - 18 km/day",
    maxAltitude: "5,545 m",
    difficulty: "Challenging",
    priceFrom: 1790,
    bestSeason: "Mar–May, Oct–Nov",
    image: "/images/trips/amadablam.webp",
    summary:
      "The complete Khumbu circuit linking Kongma La, Cho La and Renjo La passes alongside Everest Base Camp, Kala Patthar and the Gokyo Lakes.",
    highlights: [
      "Cross three iconic 5,300 m+ Himalayan passes in one grand loop",
      "Combines Everest Base Camp, Kala Patthar and Gokyo Ri in a single trek",
      "Explore remote Thame valley and hidden glacial amphitheatres",
    ],
    itinerary: [
      { day: "Day 1–6", title: "Lukla to Chhukung via Namche & Dingboche", detail: "Gradual ascent and acclimatisation in the eastern Khumbu." },
      { day: "Day 7–11", title: "Kongma La (5,535 m), EBC & Cho La (5,420 m)", detail: "Cross two high passes and visit Everest Base Camp & Kala Patthar." },
      { day: "Day 12–15", title: "Gokyo Lakes, Renjo La (5,360 m) & Thame", detail: "Summit Gokyo Ri and descend into peaceful Bhote Koshi valley." },
      { day: "Day 16–18", title: "Namche, Lukla & Kathmandu", detail: "Wrap up the complete Khumbu circuit and fly back." },
    ],
    included: ["Domestic Lukla flights", "Experienced high-pass Sherpa guide & porters", "All Sagarmatha permits", "Full teahouse board & oximeter monitoring"],
    excluded: ["International airfare", "Comprehensive mountain insurance", "Personal gear & drinks"],
  },
  {
    slug: "everest-panorama-short-trek",
    title: "Everest Panorama Trek",
    category: "trekking",
    collectionSlug: "short-treks",
    regionLabel: "Everest Region · Short Trek",
    duration: "7 days",
    days: 7,
    ascent: "350 m - 600 m/day",
    distance: "8 km - 12 km/day",
    maxAltitude: "3,867 m",
    difficulty: "Moderate",
    priceFrom: 980,
    bestSeason: "Feb–May, Sep–Dec",
    image: "/images/trips/everest.webp",
    summary:
      "All the magic of the Sherpa heartland — Lukla, Namche Bazaar, Khumjung and Tengboche Monastery — in one memorable, lower-altitude week.",
    highlights: [
      "Clear panoramic views of Mount Everest, Lhotse and Ama Dablam",
      "Visit the iconic Tengboche Monastery (3,867 m) and Khumjung village",
      "No extreme altitude above 4,000 m — ideal for short holidays",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Fly to Lukla & Ascend to Namche Bazaar", detail: "Cross Dudh Koshi suspension bridges into Namche." },
      { day: "Day 3–4", title: "Everest View Hotel & Tengboche Monastery", detail: "Experience Sherpa heritage and sweeping Himalayan panoramas." },
      { day: "Day 5–7", title: "Return to Lukla & Fly to Kathmandu", detail: "Leisurely descent and return flight to the capital." },
    ],
    included: ["Lukla return flights", "Licensed guide & porter", "All Khumbu permits", "Lodges & daily meals"],
    excluded: ["International airfare", "Travel insurance", "Personal expenses"],
  },

  // ===================== LANGTANG & MANASLU =====================
  {
    slug: "langtang-valley-trek",
    title: "Langtang Valley Trek",
    category: "trekking",
    collectionSlug: "langtang",
    regionLabel: "Langtang National Park",
    duration: "9 days",
    days: 9,
    ascent: "350 m - 650 m/day",
    distance: "9 km - 14 km/day",
    maxAltitude: "4,984 m",
    difficulty: "Moderate",
    priceFrom: 690,
    bestSeason: "Mar–May, Sep–Dec",
    image: "/images/trips/langtang.webp",
    badge: "Great Value",
    summary:
      "Journey into the scenic Valley of Glaciers just north of Kathmandu, climbing past yak pastures to Kyanjin Gompa and the summit of Tserko Ri.",
    highlights: [
      "No domestic flight needed — scenic overland drive straight from Kathmandu",
      "Sample fresh yak cheese at Kyanjin Gompa (3,870 m) surrounded by glaciers",
      "Optional day climb up Kyanjin Ri (4,773 m) or Tserko Ri (4,984 m)",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu to Syabrubesi & Lama Hotel", detail: "Scenic drive and forest walk beside the Langtang Khola." },
      { day: "Day 3–4", title: "Langtang Village to Kyanjin Gompa (3,870 m)", detail: "Open glacial valley framed by Langtang Lirung." },
      { day: "Day 5", title: "Kyanjin Ri / Tserko Ri Viewpoint", detail: "Panoramic day hike above snowfields and moraines." },
      { day: "Day 6–9", title: "Descend to Syabrubesi & Return to Kathmandu", detail: "Relaxed descent through Tamang villages and drive back." },
    ],
    included: ["Licensed guide & porters", "Langtang National Park & TIMS permits", "Teahouse stays & 3 daily meals", "Private or tourist vehicle transfers"],
    excluded: ["International flights", "Travel insurance", "Personal drinks & gratuities"],
  },
  {
    slug: "gosainkunda-alpine-lakes-trek",
    title: "Gosainkunda Alpine Lakes Trek",
    category: "trekking",
    collectionSlug: "langtang",
    regionLabel: "Langtang Region",
    duration: "7 days",
    days: 7,
    ascent: "400 m - 700 m/day",
    distance: "8 km - 13 km/day",
    maxAltitude: "4,380 m",
    difficulty: "Moderate",
    priceFrom: 620,
    bestSeason: "Mar–May, Sep–Nov",
    image: "/images/trips/gokyo.webp",
    summary:
      "Climb forested ridges from Dhunche to the sacred turquoise lakes of Gosainkunda, revered by Hindu and Buddhist pilgrims across the Himalaya.",
    highlights: [
      "Visit the cluster of crystal-clear high-altitude sacred lakes at 4,380 m",
      "Vast sunrise views stretching from Annapurna and Manaslu to Langtang",
      "Rich wildlife habitat home to red pandas and Himalayan monals",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu to Dhunche & Sing Gompa (3,330 m)", detail: "Drive north and climb through pine and rhododendron woods." },
      { day: "Day 3–4", title: "Lauribina to Gosainkunda Lakes (4,380 m)", detail: "Walk an open ridge with 360-degree mountain vistas to the holy lakes." },
      { day: "Day 5–7", title: "Descend to Dhunche & Return to Kathmandu", detail: "Scenic descent and overland return to Kathmandu." },
    ],
    included: ["Licensed guide & porter", "National park & TIMS permits", "Teahouse stays & meals", "Road transfers from Kathmandu"],
    excluded: ["International airfare", "Travel insurance", "Personal items"],
  },
  {
    slug: "tamang-heritage-short-trek",
    title: "Tamang Heritage Trail",
    category: "trekking",
    collectionSlug: "short-treks",
    extraCollections: ["langtang"],
    regionLabel: "Langtang · Short Cultural Trek",
    duration: "6 days",
    days: 6,
    ascent: "300 m - 550 m/day",
    distance: "7 km - 11 km/day",
    maxAltitude: "3,165 m",
    difficulty: "Easy",
    priceFrom: 540,
    bestSeason: "Feb–May, Sep–Dec",
    image: "/images/trips/langtang.webp",
    summary:
      "Immerse yourself in authentic highland Tamang villages, natural hot springs at Tatopani and tranquil ridgelines overlooking Tibetan border peaks.",
    highlights: [
      "Warm community homestays in Gatlang, Briddim and Thuman",
      "Natural healing hot springs at Tatopani and Nagthali grassland viewpoint",
      "Gentle altitude profile suitable for families and culture lovers",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Syabrubesi to Gatlang & Tatopani", detail: "Explore traditional stone villages and soak in natural springs." },
      { day: "Day 3–4", title: "Nagthali Viewpoint & Briddim Homestay", detail: "Panoramic views of Langtang and Ganesh Himal plus local hospitality." },
      { day: "Day 5–6", title: "Return to Syabrubesi & Kathmandu", detail: "Easy walk down and scenic drive back to Kathmandu." },
    ],
    included: ["Cultural trekking guide & porter", "All permits", "Homestay/lodge stays & meals", "Kathmandu round-trip transport"],
    excluded: ["International flights", "Travel insurance", "Personal expenses"],
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    category: "trekking",
    collectionSlug: "manaslu",
    regionLabel: "Gorkha, Manaslu Region",
    duration: "14 days",
    days: 14,
    ascent: "400 m - 750 m/day",
    distance: "10 km - 18 km/day",
    maxAltitude: "5,106 m",
    difficulty: "Challenging",
    priceFrom: 1450,
    bestSeason: "Mar–May, Sep–Nov",
    image: "/images/trips/manaslu.webp",
    badge: "Off the Beaten Path",
    summary:
      "A wild, unspoiled circuit circling Mount Manaslu (8,163 m) through dramatic river gorges, ancient Tibetan villages and the thrilling Larkya La Pass.",
    highlights: [
      "Cross the dramatic Larkya La Pass (5,106 m) surrounded by glacial peaks",
      "Authentic Buddhist culture in Samagaon, Samdo and Pungyen Gompa",
      "Far quieter and more untouched than classic commercial trails",
    ],
    itinerary: [
      { day: "Day 1–5", title: "Kathmandu to Machha Khola & Namrung (2,630 m)", detail: "Follow the roaring Budhi Gandaki gorge into Nubri valley." },
      { day: "Day 6–9", title: "Lho, Samagaon (3,530 m) & Samdo", detail: "Acclimatise with Manaslu Base Camp or Birendra Lake side trip." },
      { day: "Day 10–11", title: "Dharamsala to Larkya La Pass (5,106 m) & Bimthang", detail: "Epic pass crossing with views of Himlung and Annapurna II." },
      { day: "Day 12–14", title: "Dharapani & Return to Kathmandu", detail: "Descend through pine valleys and drive back to Kathmandu." },
    ],
    included: ["Special Restricted Area Permit (RAP), MCAP & ACAP", "Licensed Manaslu specialist guide & porters", "Teahouse stays & full meals", "Private 4WD trailhead transfers"],
    excluded: ["International airfare", "High-altitude rescue insurance", "Personal expenses & tips"],
  },
  {
    slug: "tsum-valley-sacred-trek",
    title: "Tsum Valley Sacred Trek",
    category: "trekking",
    collectionSlug: "manaslu",
    regionLabel: "Manaslu Restricted Region",
    duration: "13 days",
    days: 13,
    ascent: "350 m - 600 m/day",
    distance: "9 km - 15 km/day",
    maxAltitude: "3,700 m",
    difficulty: "Moderate",
    priceFrom: 1380,
    bestSeason: "Mar–May, Sep–Nov",
    image: "/images/trips/prayerflags.webp",
    summary:
      "Enter the hidden Himalayan sanctuary of Beyul Kyimolung — a non-violent Buddhist valley of centuries-old monasteries, chortens and towering Ganesh Himal walls.",
    highlights: [
      "Visit remote Mu Gompa (3,700 m), Rachen Gompa and Milarepa's Cave",
      "Experience preserved Tibetan-origin Tsumba culture and stone-walled villages",
      "Peaceful non-violent valley rarely visited by mainstream trekkers",
    ],
    itinerary: [
      { day: "Day 1–4", title: "Machha Khola to Lokpa & Chhumling", detail: "Branch off the Manaslu trail into the secluded Tsum valley." },
      { day: "Day 5–8", title: "Chhokang Paro, Nile & Mu Gompa (3,700 m)", detail: "Explore ancient monasteries beneath the Ganesh and Sringi Himal." },
      { day: "Day 9–13", title: "Return via Gumba Lungdang & Kathmandu", detail: "Retrace the scenic gorge back to the roadhead and Kathmandu." },
    ],
    included: ["Tsum Valley Restricted Permit & MCAP", "Licensed local guide & porters", "Lodge & monastery stays with meals", "4WD transport from Kathmandu"],
    excluded: ["International airfare", "Travel insurance", "Personal expenses"],
  },

  // ===================== NEPAL TOURS =====================
  {
    slug: "kathmandu-heritage-tour",
    title: "Kathmandu Valley Heritage Tour",
    category: "nepal-tours",
    collectionSlug: "kathmandu",
    extraCollections: ["bhaktapur-patan", "family"],
    regionLabel: "Kathmandu · Bhaktapur · Patan",
    duration: "4 days",
    days: 4,
    ascentLabel: "Elevation",
    ascent: "1,350 m - 2,175 m",
    distanceLabel: "Coverage",
    distance: "7 UNESCO Sites",
    maxAltitude: "2,175 m",
    difficulty: "Easy",
    priceFrom: 390,
    bestSeason: "Year-round",
    image: "/images/trips/kathmandu.webp",
    badge: "Culture Classic",
    summary:
      "A rich cultural immersion across Kathmandu, Patan and Bhaktapur Durbar Squares, Boudhanath, Swayambhunath, Pashupatinath and sunrise at Nagarkot.",
    highlights: [
      "Guided tours of all 7 UNESCO World Heritage Sites with a licensed historian",
      "Evening aarti ceremony at Pashupatinath and butter lamps at Boudhanath",
      "Himalayan sunrise breakfast overlooking Langtang from Nagarkot",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrival & Kathmandu Durbar Square", detail: "Airport welcome, Kumari Ghar living goddess courtyard and Swayambhunath." },
      { day: "Day 2", title: "Pashupatinath, Boudhanath & Patan", detail: "Sacred Hindu & Buddhist landmarks plus Patan's bronze-crafted square." },
      { day: "Day 3", title: "Bhaktapur & Nagarkot Sunset", detail: "Explore medieval Bhaktapur, then drive to Nagarkot hilltop." },
      { day: "Day 4", title: "Himalayan Sunrise & Departure", detail: "Sunrise views over the eastern Himalaya and return to Kathmandu." },
    ],
    included: ["Boutique 4-star hotel stays with breakfast", "Private A/C vehicle & driver", "Licensed cultural tour guide", "All monument entrance fees"],
    excluded: ["International airfare & visa", "Lunch & dinner (except farewell dinner)", "Personal shopping & tips"],
  },
  {
    slug: "bhaktapur-patan-craft-tour",
    title: "Bhaktapur & Patan Royal Cities",
    category: "nepal-tours",
    collectionSlug: "bhaktapur-patan",
    extraCollections: ["kathmandu"],
    regionLabel: "Bhaktapur · Patan · Panauti",
    duration: "3 days",
    days: 3,
    ascentLabel: "Elevation",
    ascent: "1,350 m - 1,550 m",
    distanceLabel: "Coverage",
    distance: "3 Heritage Towns",
    maxAltitude: "1,550 m",
    difficulty: "Easy",
    priceFrom: 320,
    bestSeason: "Year-round",
    image: "/images/trips/bhaktapur.webp",
    summary:
      "Uncover Nepal's living craft heritage — pottery wheels in Bhaktapur, lost-wax bronze workshops in Patan, and timeless timber courtyards in Panauti.",
    highlights: [
      "Hands-on pottery & woodcarving studio visits with master Newari artisans",
      "Taste authentic Juju Dhau (King Curd) and traditional Newari feasts",
      "Walk quiet medieval lanes of Bhaktapur, Patan and riverside Panauti",
    ],
    itinerary: [
      { day: "Day 1", title: "Patan Durbar Square & Golden Temple", detail: "Guided walk through Patan Museum, metalcraft alleys and Mahabouddha." },
      { day: "Day 2", title: "Bhaktapur & Pottery Square", detail: "Full day exploring Nyatapola Temple, 55-Window Palace and artisan squares." },
      { day: "Day 3", title: "Panauti Heritage Village & Return", detail: "Peaceful medieval town walk and traditional farewell lunch." },
    ],
    included: ["Heritage boutique hotel stays", "Private vehicle & expert cultural guide", "All heritage entry tickets", "Authentic Newari tasting lunch"],
    excluded: ["International flights", "Personal shopping", "Travel insurance"],
  },
  {
    slug: "pokhara-lakeside-escape",
    title: "Pokhara Lakeside Escape",
    category: "nepal-tours",
    collectionSlug: "pokhara",
    extraCollections: ["family"],
    regionLabel: "Pokhara · Sarangkot",
    duration: "5 days",
    days: 5,
    ascentLabel: "Elevation",
    ascent: "820 m - 1,600 m",
    distanceLabel: "Highlights",
    distance: "Lakes & Sunrise",
    maxAltitude: "1,600 m",
    difficulty: "Easy",
    priceFrom: 450,
    bestSeason: "Year-round",
    image: "/images/trips/pokhara.webp",
    badge: "Relaxed Pace",
    summary:
      "Wake up to Annapurna reflections on Phewa Lake, watch golden dawn from Sarangkot, boat to Tal Barahi and hike to the serene World Peace Pagoda.",
    highlights: [
      "Golden sunrise over Machhapuchhre & Annapurna from Sarangkot hill",
      "Private wooden boat ride across Phewa Lake & hike to World Peace Pagoda",
      "Optional tandem paragliding, ultralight flight or Begnas Lake picnic",
    ],
    itinerary: [
      { day: "Day 1", title: "Scenic Flight/Drive to Pokhara", detail: "Check into lakeside resort and enjoy a sunset boat cruise on Phewa Lake." },
      { day: "Day 2", title: "Sarangkot Sunrise & City Highlights", detail: "Early sunrise drive, Devi's Fall, Gupteshwor Cave and International Mountain Museum." },
      { day: "Day 3", title: "World Peace Pagoda & Pumdikot", detail: "Scenic ridge walk with panoramic valley and Himalayan views." },
      { day: "Day 4", title: "Begnas Lake or Adventure Day", detail: "Choose serene lakeside relaxation or paragliding over Pokhara." },
      { day: "Day 5", title: "Return to Kathmandu", detail: "Relaxed morning by the lake and flight/drive back." },
    ],
    included: ["Lakeside 4-star hotel with daily breakfast", "Private A/C sightseeing vehicle", "Local English-speaking guide", "Phewa Lake boating & entry fees"],
    excluded: ["Optional paragliding / ultralight fees", "Lunches & dinners", "Personal expenses"],
  },
  {
    slug: "chitwan-jungle-safari",
    title: "Chitwan Jungle Safari",
    category: "nepal-tours",
    collectionSlug: "chitwan",
    extraCollections: ["family"],
    regionLabel: "Chitwan National Park",
    duration: "3 days",
    days: 3,
    ascentLabel: "Terrain",
    ascent: "Subtropical Terai",
    distanceLabel: "Activities",
    distance: "Jeep · Canoe · Walk",
    maxAltitude: "415 m",
    difficulty: "Easy",
    priceFrom: 290,
    bestSeason: "Sep–May",
    image: "/images/trips/chitwan.webp",
    badge: "Wildlife Pick",
    summary:
      "Track greater one-horned rhinoceros, gharial crocodiles, exotic birdlife and elusive Bengal tigers inside UNESCO-listed Chitwan National Park.",
    highlights: [
      "Open-top 4WD deep-jungle jeep safari with seasoned naturalists",
      "Quiet dugout canoe glide along the Rapti River at dawn",
      "Tharu cultural village walk and riverside sunset views",
    ],
    itinerary: [
      { day: "Day 1", title: "Arrive Chitwan & Sunset River Walk", detail: "Resort welcome, Tharu village visit and Rapti riverside sunset." },
      { day: "Day 2", title: "Canoe Glide, Nature Walk & Jeep Safari", detail: "Full day of guided wildlife spotting across grasslands and sal forest." },
      { day: "Day 3", title: "Birdwatching & Departure", detail: "Early morning bird walk, breakfast and onward transfer." },
    ],
    included: ["Jungle resort stay with all meals (AP)", "Chitwan National Park entry permits", "Jeep safari, canoe ride & naturalist guide", "Tharu cultural evening program"],
    excluded: ["Flights to Bharatpur (optional upgrade)", "Beverages & bar bills", "Personal tips"],
  },
  {
    slug: "nepal-highlights-tour",
    title: "Nepal Highlights Family Tour",
    category: "nepal-tours",
    collectionSlug: "family",
    extraCollections: ["kathmandu", "pokhara", "chitwan", "bhaktapur-patan"],
    regionLabel: "Kathmandu · Pokhara · Chitwan",
    duration: "9 days",
    days: 9,
    ascentLabel: "Elevation",
    ascent: "415 m - 2,175 m",
    distanceLabel: "Circuit",
    distance: "3 Iconic Regions",
    maxAltitude: "2,175 m",
    difficulty: "Easy",
    priceFrom: 980,
    bestSeason: "Year-round",
    image: "/images/trips/bhaktapur.webp",
    badge: "Family Favourite",
    summary:
      "The complete golden triangle of Nepal — ancient temples in Kathmandu, jungle wildlife in Chitwan and serene Himalayan lakes in Pokhara.",
    highlights: [
      "Seamless private-car and short-flight logistics tailored for families",
      "Mix of UNESCO heritage, wildlife safaris and easy mountain sunrise views",
      "Handpicked comfortable hotels with kid-friendly pace and local hosts",
    ],
    itinerary: [
      { day: "Day 1–3", title: "Kathmandu, Patan & Bhaktapur", detail: "Explore royal squares, stupas and artisan courtyards at an easy pace." },
      { day: "Day 4–5", title: "Chitwan National Park Safari", detail: "Spot rhinos, deer and gharials by jeep and wooden canoe." },
      { day: "Day 6–8", title: "Pokhara & Sarangkot Sunrise", detail: "Boating on Phewa Lake, sunrise panoramas and lakeside cafes." },
      { day: "Day 9", title: "Fly to Kathmandu & Farewell", detail: "Short scenic flight back and airport departure transfer." },
    ],
    included: ["8 nights 4-star hotels & jungle resort", "All private transport & Pokhara–Kathmandu flight", "Licensed guides & national park fees", "Daily breakfast + full board in Chitwan"],
    excluded: ["International airfare & Nepal visa", "Travel insurance", "Personal expenses"],
  },
  {
    slug: "kathmandu-nagarkot-pokhara-tour",
    title: "Himalayan Vista & Culture Tour",
    category: "nepal-tours",
    collectionSlug: "family",
    extraCollections: ["kathmandu", "pokhara"],
    regionLabel: "Kathmandu · Nagarkot · Pokhara",
    duration: "6 days",
    days: 6,
    ascentLabel: "Elevation",
    ascent: "820 m - 2,175 m",
    distanceLabel: "Highlights",
    distance: "2 Valleys · 2 Sunrises",
    maxAltitude: "2,175 m",
    difficulty: "Easy",
    priceFrom: 640,
    bestSeason: "Year-round",
    image: "/images/trips/pokhara.webp",
    summary:
      "Enjoy front-row Himalayan panoramas without strenuous trekking — combining Nagarkot sunrise, Kathmandu heritage and Pokhara's alpine lakeside.",
    highlights: [
      "Two world-class Himalayan sunrises at Nagarkot and Sarangkot",
      "Private cultural tours of Boudhanath, Bhaktapur and Patan",
      "Zero strenuous walking — ideal for seniors and multi-generation groups",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu & Bhaktapur to Nagarkot", detail: "UNESCO temples followed by sunset over the Langtang peaks." },
      { day: "Day 3–5", title: "Fly to Pokhara & Sarangkot", detail: "Lakeside leisure, Peace Pagoda and Sarangkot sunrise panorama." },
      { day: "Day 6", title: "Return to Kathmandu", detail: "Flight back and transfer to Tribhuvan International Airport." },
    ],
    included: ["Boutique mountain & lakeside hotels", "Domestic flights & private A/C vehicle", "Licensed cultural guides & entry fees", "Daily breakfast"],
    excluded: ["International flights", "Lunches & dinners", "Personal tips"],
  },

  // ===================== KAILASH YATRA =====================
  {
    slug: "kailash-mansarovar-yatra-overland",
    title: "Kailash Mansarovar Overland Yatra",
    category: "kailash-yatra",
    collectionSlug: "overland",
    regionLabel: "Ngari, Tibet · Via Kerung",
    duration: "14 days",
    days: 14,
    ascent: "350 m - 750 m/day",
    distance: "52 km Kora (3 days)",
    maxAltitude: "5,630 m",
    difficulty: "Challenging",
    priceFrom: 2450,
    bestSeason: "May–September",
    image: "/images/trips/kailash.webp",
    badge: "Sacred Journey",
    summary:
      "The classic pilgrimage road from Kathmandu across the Kerung border to sacred Lake Mansarovar and the 3-day circumambulation of Mount Kailash.",
    highlights: [
      "Sacred dip and sunrise puja on the shores of Lake Mansarovar (4,590 m)",
      "Complete the 52 km Kailash Parikrama crossing Dolma La Pass (5,630 m)",
      "Dedicated Nepali sherpa kitchen crew, pure veg meals & medical oxygen",
    ],
    itinerary: [
      { day: "Day 1–3", title: "Kathmandu Arrival, Pashupatinath & Briefing", detail: "Temple darshan, China group visa processing and trip briefing." },
      { day: "Day 4–7", title: "Drive via Kerung & Saga to Lake Mansarovar", detail: "Gradual plateau acclimatisation arriving at holy Lake Mansarovar." },
      { day: "Day 8–10", title: "Darchen & 3-Day Kailash Parikrama", detail: "Dirapuk (North Face darshan), Dolma La Pass (5,630 m) & Zuthulpuk." },
      { day: "Day 11–14", title: "Return via Saga & Kerung to Kathmandu", detail: "Overland return and farewell blessing certificate." },
    ],
    included: ["Tibet Travel Permit & China Group Visa", "All hotels, guesthouses & pure veg meals", "Tibetan deluxe coach & Nepali support team", "Oxygen cylinders, Gamow bag & duffle kit"],
    excluded: ["International airfare to Kathmandu", "Personal horse/porter for Kailash Kora", "Personal travel insurance"],
  },
  {
    slug: "kailash-helicopter-tour",
    title: "Kailash Yatra by Helicopter",
    category: "kailash-yatra",
    collectionSlug: "helicopter",
    regionLabel: "Via Nepalgunj & Simikot",
    duration: "11 days",
    days: 11,
    ascent: "300 m - 700 m/day",
    distance: "52 km Kora (Optional)",
    maxAltitude: "5,630 m",
    difficulty: "Moderate",
    priceFrom: 3650,
    bestSeason: "May–September",
    image: "/images/trips/mansarovar.webp",
    badge: "Fast & Comfort",
    summary:
      "Cut days of high-altitude road driving with scenic flights via Nepalgunj and helicopter charters from Simikot to Hilsa, right near Taklakot and Mansarovar.",
    highlights: [
      "Scenic helicopter flight through the dramatic Humla Karnali gorge",
      "Shorter total duration — ideal for senior pilgrims and busy professionals",
      "Full acclimatisation at Taklakot (Purang) before Mansarovar & Kailash",
    ],
    itinerary: [
      { day: "Day 1–2", title: "Kathmandu Darshan & Fly to Nepalgunj", detail: "Pashupatinath visit and afternoon flight to western Nepal." },
      { day: "Day 3–4", title: "Fly Simikot → Helicopter Hilsa → Taklakot", detail: "Cross into Tibet and acclimatise in Purang (3,900 m)." },
      { day: "Day 5–8", title: "Lake Mansarovar & Mount Kailash Parikrama", detail: "Holy puja at Mansarovar plus 3-day kora (or Ashtapad/Dirapuk option)." },
      { day: "Day 9–11", title: "Return Helicopter to Simikot & Kathmandu", detail: "Smooth charter return to Nepalgunj and Kathmandu." },
    ],
    included: ["Nepalgunj & Simikot flights + Hilsa helicopter charter", "Tibet permits & China Group Visa", "Best available hotels & pure veg freshly cooked meals", "Dedicated tour manager & emergency oxygen"],
    excluded: ["International airfare", "Pony/porter during Kora", "Extra nights due to weather delays"],
  },
  {
    slug: "kailash-full-moon-yatra",
    title: "Kailash Full Moon Special Yatra",
    category: "kailash-yatra",
    collectionSlug: "overland",
    regionLabel: "Ngari, Tibet · Purnima Batch",
    duration: "15 days",
    days: 15,
    ascent: "350 m - 750 m/day",
    distance: "52 km Kora (3 days)",
    maxAltitude: "5,630 m",
    difficulty: "Challenging",
    priceFrom: 2650,
    bestSeason: "May–Sep (Full Moon Dates)",
    image: "/images/trips/kailash.webp",
    badge: "Limited Dates",
    summary:
      "Timed specifically so you witness the luminous Full Moon (Purnima) rising over sacred Lake Mansarovar and illuminating the golden snow face of Mount Kailash.",
    highlights: [
      "Spend the auspicious Full Moon night beside tranquil Lake Mansarovar",
      "Guided Vedic havan, meditation and North Face Charan Sparsh option",
      "Small escorted spiritual group with senior yatra leader",
    ],
    itinerary: [
      { day: "Day 1–3", title: "Kathmandu Temples & Visa Formalities", detail: "Pashupatinath, Budhanilkantha darshan and yatra preparation." },
      { day: "Day 4–8", title: "Kerung, Saga & Full Moon at Mansarovar", detail: "Reach Lake Mansarovar in time for sacred Purnima twilight & puja." },
      { day: "Day 9–11", title: "Mount Kailash Parikrama", detail: "3-day circumambulation via Dirapuk, Dolma La and Zuthulpuk." },
      { day: "Day 12–15", title: "Return Journey to Kathmandu", detail: "Overland drive back with farewell dinner." },
    ],
    included: ["All Tibet permits & China Group Visa", "Accommodation & sattvic vegetarian meals", "Deluxe Tibetan transport & support crew", "Medical oxygen & down jacket loan"],
    excluded: ["International flights", "Personal pony/helper on Kora", "Travel insurance"],
  },
  {
    slug: "kailash-charan-sparsh-helicopter",
    title: "Kailash Charan Sparsh Helicopter",
    category: "kailash-yatra",
    collectionSlug: "helicopter",
    regionLabel: "Simikot · Hilsa · Dirapuk",
    duration: "12 days",
    days: 12,
    ascent: "300 m - 700 m/day",
    distance: "55 km Kora + Charan Sparsh",
    maxAltitude: "5,630 m",
    difficulty: "Challenging",
    priceFrom: 3890,
    bestSeason: "May–September",
    image: "/images/trips/mansarovar.webp",
    summary:
      "Combines the convenience of helicopter transfers via Hilsa with an extra day at Dirapuk for the deeply moving Charan Sparsh walk right up to Kailash's North Face.",
    highlights: [
      "Extra acclimatisation & devotional day for Charan Sparsh at Mount Kailash",
      "Fast helicopter entry via Simikot & Hilsa avoiding long highway drives",
      "Experienced medical & Sherpa guidance throughout the high-altitude kora",
    ],
    itinerary: [
      { day: "Day 1–4", title: "Kathmandu → Nepalgunj → Simikot → Hilsa → Taklakot", detail: "Swift air & helicopter access with acclimatisation day." },
      { day: "Day 5–6", title: "Lake Mansarovar & Darchen", detail: "Sacred lake parikrama by coach and spiritual puja." },
      { day: "Day 7–10", title: "Dirapuk, Charan Sparsh & Complete Kora", detail: "Walk to the base of the North Face, then cross Dolma La to Zuthulpuk." },
      { day: "Day 11–12", title: "Return via Hilsa & Fly to Kathmandu", detail: "Helicopter & flight connections back to Kathmandu." },
    ],
    included: ["All domestic flights & Hilsa helicopter charters", "Tibet permits & China Group Visa", "Hotels, guesthouses & pure veg meals", "Oxygen, oximeters & experienced yatra crew"],
    excluded: ["International airfare", "Pony/porter hire", "Insurance & personal expenses"],
  },
];

export function getPackagesByCategory(category: CategoryKey): PackageItem[] {
  return packages.filter((p) => p.category === category);
}

export function getPackagesByCollection(collectionSlug: string): PackageItem[] {
  return packages.filter(
    (p) => p.collectionSlug === collectionSlug || p.extraCollections?.includes(collectionSlug),
  );
}

export function getCollection(category: CategoryKey, slug: string): CollectionMeta | undefined {
  return collections.find((c) => c.category === category && c.slug === slug);
}

export function getCollectionsByCategory(category: CategoryKey): CollectionMeta[] {
  return collections.filter((c) => c.category === category);
}

export function getPackageBySlug(slug: string): PackageItem | undefined {
  return packages.find((p) => p.slug === slug);
}

export function getRelatedPackages(item: PackageItem, count = 3): PackageItem[] {
  const sameCollection = packages.filter((p) => p.slug !== item.slug && p.collectionSlug === item.collectionSlug);
  const sameCategory = packages.filter(
    (p) => p.slug !== item.slug && p.category === item.category && p.collectionSlug !== item.collectionSlug,
  );
  return [...sameCollection, ...sameCategory].slice(0, count);
}
