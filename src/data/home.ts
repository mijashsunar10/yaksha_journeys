// Content for the landing page.
// Prices, stats and testimonials are SAMPLE content: replace them with the
// company's real figures and genuine client reviews before going live.

export type TripCategory = "trekking" | "tours" | "kailash";

export type Trip = {
  slug: string;
  title: string;
  region: string;
  category: TripCategory;
  days: number;
  difficulty: "Easy" | "Moderate" | "Challenging";
  maxAltitude?: string;
  priceFrom: number;
  image: string;
  highlight?: string;
};

export const navLinks = [
  {
    label: "Trekking",
    href: "/trekking",
    children: [
      { label: "All Trekking Packages", href: "/trekking" },
      { label: "Annapurna Region", href: "/trekking/annapurna" },
      { label: "Everest Region", href: "/trekking/everest" },
      { label: "Langtang Region", href: "/trekking/langtang" },
      { label: "Manaslu Region", href: "/trekking/manaslu" },
      { label: "Gokyo Lakes", href: "/trekking/gokyo" },
      { label: "Short Treks", href: "/trekking/short-treks" },
    ],
  },
  {
    label: "Nepal Tours",
    href: "/nepal-tours",
    children: [
      { label: "All Nepal Tours", href: "/nepal-tours" },
      { label: "Kathmandu Heritage", href: "/nepal-tours/kathmandu" },
      { label: "Bhaktapur & Patan", href: "/nepal-tours/bhaktapur-patan" },
      { label: "Pokhara Getaways", href: "/nepal-tours/pokhara" },
      { label: "Chitwan Safari", href: "/nepal-tours/chitwan" },
      { label: "Family Holidays", href: "/nepal-tours/family" },
      { label: "Pilgrimage Tours", href: "/nepal-tours/pilgrimage" },
      { label: "Hill Stations & Getaways", href: "/nepal-tours/hill-stations" },
      { label: "Wildlife & Jungle Safaris", href: "/nepal-tours/wildlife" },
    ],
  },
  {
    label: "Kailash Yatra",
    href: "/kailash-yatra",
    children: [
      { label: "All Kailash Packages", href: "/kailash-yatra" },
      { label: "Overland Yatra", href: "/kailash-yatra/overland" },
      { label: "Helicopter Yatra", href: "/kailash-yatra/helicopter" },
    ],
  },
  { label: "Heli Tours", href: "/nepal-tours/heli-tours" },
  { label: "Air Tickets", href: "/visa-flights#plan" },
  { label: "About Us", href: "/about" },
  { label: "Contact", href: "/contact" },
] as const;

export const services = [
  {
    key: "trekking",
    title: "Trekking Packages",
    text: "Everest, Annapurna, Langtang, Manaslu and hidden trails, led by licensed local guides.",
    href: "#trips",
  },
  {
    key: "tours",
    title: "Nepal Tour Packages",
    text: "Heritage cities, lakeside Pokhara and jungle safaris in Chitwan, at your own pace.",
    href: "#trips",
  },
  {
    key: "kailash",
    title: "Kailash Mansarovar Yatra",
    text: "The sacred journey to Tibet, by road or helicopter, with permits fully arranged.",
    href: "#kailash",
  },
  {
    key: "visa",
    title: "Visa Assistance",
    text: "Nepal visa guidance, Tibet travel permits and China group visas, handled for you.",
    href: "#visa-flights",
  },
  {
    key: "flights",
    title: "International Air Tickets",
    text: "The best fares into Kathmandu from anywhere in the world, plus domestic flights.",
    href: "#visa-flights",
  },
] as const;

export type ServiceKey = (typeof services)[number]["key"];

export const trips: Trip[] = [
  {
    slug: "everest-base-camp-trek",
    title: "Everest Base Camp Trek",
    region: "Khumbu, Everest Region",
    category: "trekking",
    days: 14,
    difficulty: "Challenging",
    maxAltitude: "5,545 m",
    priceFrom: 1390,
    image: "/images/trips/everest.webp",
    highlight: "Best seller",
  },
  {
    slug: "annapurna-base-camp-trek",
    title: "Annapurna Base Camp Trek",
    region: "Annapurna Region",
    category: "trekking",
    days: 11,
    difficulty: "Moderate",
    maxAltitude: "4,130 m",
    priceFrom: 890,
    image: "/images/trips/annapurna.webp",
  },
  {
    slug: "kailash-mansarovar-yatra-overland",
    title: "Kailash Mansarovar Yatra",
    region: "Ngari, Tibet · Overland",
    category: "kailash",
    days: 14,
    difficulty: "Challenging",
    maxAltitude: "5,630 m",
    priceFrom: 2450,
    image: "/images/trips/kailash.webp",
    highlight: "Sacred journey",
  },
  {
    slug: "kathmandu-heritage-tour",
    title: "Kathmandu Valley Heritage Tour",
    region: "Kathmandu · Bhaktapur · Patan",
    category: "tours",
    days: 4,
    difficulty: "Easy",
    priceFrom: 390,
    image: "/images/trips/kathmandu.webp",
  },
  {
    slug: "gokyo-lakes-trek",
    title: "Gokyo Lakes & Gokyo Ri Trek",
    region: "Khumbu, Everest Region",
    category: "trekking",
    days: 12,
    difficulty: "Challenging",
    maxAltitude: "5,357 m",
    priceFrom: 1250,
    image: "/images/trips/gokyo.webp",
  },
  {
    slug: "kailash-helicopter-tour",
    title: "Kailash Yatra by Helicopter",
    region: "Via Nepalgunj & Simikot",
    category: "kailash",
    days: 11,
    difficulty: "Moderate",
    maxAltitude: "5,630 m",
    priceFrom: 3650,
    image: "/images/trips/mansarovar.webp",
  },
  {
    slug: "chitwan-jungle-safari",
    title: "Chitwan Jungle Safari",
    region: "Chitwan National Park",
    category: "tours",
    days: 3,
    difficulty: "Easy",
    priceFrom: 290,
    image: "/images/trips/chitwan.webp",
  },
  {
    slug: "manaslu-circuit-trek",
    title: "Manaslu Circuit Trek",
    region: "Gorkha, Manaslu Region",
    category: "trekking",
    days: 14,
    difficulty: "Challenging",
    maxAltitude: "5,106 m",
    priceFrom: 1450,
    image: "/images/trips/manaslu.webp",
  },
  {
    slug: "langtang-valley-trek",
    title: "Langtang Valley Trek",
    region: "Langtang National Park",
    category: "trekking",
    days: 9,
    difficulty: "Moderate",
    maxAltitude: "4,984 m",
    priceFrom: 690,
    image: "/images/trips/langtang.webp",
  },
  {
    slug: "pokhara-lakeside-escape",
    title: "Pokhara Lakeside Escape",
    region: "Pokhara · Sarangkot",
    category: "tours",
    days: 5,
    difficulty: "Easy",
    priceFrom: 450,
    image: "/images/trips/pokhara.webp",
  },
  {
    slug: "nepal-highlights-tour",
    title: "Nepal Highlights Tour",
    region: "Kathmandu · Pokhara · Chitwan",
    category: "tours",
    days: 9,
    difficulty: "Easy",
    priceFrom: 980,
    image: "/images/trips/bhaktapur.webp",
  },
];

export const tripTabs: { key: "all" | TripCategory; label: string }[] = [
  { key: "all", label: "Popular" },
  { key: "trekking", label: "Trekking" },
  { key: "tours", label: "Nepal Tours" },
  { key: "kailash", label: "Kailash Yatra" },
];

export const kailashStops = [
  { name: "Kathmandu", note: "Briefing, permits & puja", alt: "1,400 m" },
  { name: "Kerung", note: "Cross into Tibet at Rasuwagadhi", alt: "2,700 m" },
  { name: "Saga", note: "Across the Tibetan plateau", alt: "4,640 m" },
  { name: "Lake Mansarovar", note: "Holy dip & sunrise puja", alt: "4,590 m" },
  { name: "Darchen", note: "Gateway to the parikrama", alt: "4,575 m" },
  { name: "Dolma La Pass", note: "Highest point of the kora", alt: "5,630 m" },
] as const;

export const regions = [
  { name: "Everest", sub: "Khumbu & Gokyo", image: "/images/trips/amadablam.webp", trips: 8 },
  { name: "Annapurna", sub: "Base camp, circuit & Poon Hill", image: "/images/trips/annapurna.webp", trips: 7 },
  { name: "Tibet", sub: "Kailash & Mansarovar", image: "/images/trips/mansarovar.webp", trips: 3 },
  { name: "Kathmandu Valley", sub: "Seven UNESCO sites", image: "/images/trips/bhaktapur.webp", trips: 5 },
  { name: "Langtang", sub: "Closest Himalaya to Kathmandu", image: "/images/trips/langtang.webp", trips: 4 },
  { name: "Chitwan", sub: "Rhinos, tigers & jungle", image: "/images/trips/chitwan.webp", trips: 2 },
] as const;

export const stats = [
  { value: 12, suffix: "+", label: "Years guiding" },
  { value: 4800, suffix: "+", label: "Happy travellers" },
  { value: 60, suffix: "+", label: "Countries served" },
  { value: 98, suffix: "%", label: "Would travel again" },
] as const;

export const steps = [
  {
    title: "Tell us your dream",
    text: "Share your dates, fitness and wishes, by form, WhatsApp or a quick call.",
  },
  {
    title: "Get a tailor-made plan",
    text: "Within 24 hours, a day-by-day itinerary with a clear, all-inclusive price.",
  },
  {
    title: "We handle the paperwork",
    text: "Visa support, flights, permits, hotels and transfers, all sorted.",
  },
  {
    title: "Journey with your guardian",
    text: "From airport pickup to farewell dinner, we're with you every step.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "From the visa letter to the last teahouse, everything was handled. Our guide read the mountain, and us, perfectly. Standing at Base Camp felt unreal.",
    name: "Sarah M.",
    from: "United Kingdom",
    trip: "Everest Base Camp Trek",
  },
  {
    quote:
      "The Kailash Yatra was the journey of a lifetime for my parents. Oxygen, warm meals and a patient team at every step. We felt truly guarded.",
    name: "Rajesh K.",
    from: "India",
    trip: "Kailash Mansarovar Yatra",
  },
  {
    quote:
      "They booked our flights from Sydney, met us at the airport and built a trip around our kids. Chitwan and Pokhara were the highlight of our year.",
    name: "Daniel & Emma T.",
    from: "Australia",
    trip: "Nepal Highlights Tour",
  },
] as const;

export const marqueeWords = [
  "Everest Base Camp",
  "Kailash Mansarovar",
  "Annapurna",
  "Langtang",
  "Manaslu Circuit",
  "Gokyo Lakes",
  "Pokhara",
  "Chitwan Safari",
  "Kathmandu Heritage",
  "Upper Mustang",
] as const;
