// SAMPLE admin data so the dashboard can be built before the database exists.
// Every export here will be replaced by database queries later.

export type EnquiryStatus = "new" | "contacted" | "quoted" | "booked" | "closed";
export type Enquiry = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  country: string;
  interests: string[];
  trip?: string;
  dates?: string;
  travellers?: number;
  message?: string;
  source: "Website form" | "WhatsApp" | "Email" | "Phone";
  status: EnquiryStatus;
  createdAt: string; // ISO date
};

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled";
export type PaymentStatus = "unpaid" | "deposit" | "paid" | "refunded";
export type Booking = {
  id: string;
  customer: string;
  email: string;
  country: string;
  trip: string;
  tripSlug: string;
  startDate: string;
  travellers: number;
  total: number; // USD
  paid: number; // USD
  status: BookingStatus;
  payment: PaymentStatus;
};

export type Review = {
  id: string;
  name: string;
  from: string;
  trip: string;
  rating: number;
  quote: string;
  published: boolean;
};

export const enquiries: Enquiry[] = [
  { id: "ENQ-1042", name: "Sarah Mitchell", email: "sarah.m@example.com", phone: "+44 7700 900123", country: "United Kingdom", interests: ["Trekking"], trip: "Everest Base Camp Trek", dates: "April 2027", travellers: 2, message: "We are reasonably fit, have done Kilimanjaro. Would like a private guide.", source: "Website form", status: "new", createdAt: "2026-12-11" },
  { id: "ENQ-1041", name: "Rajesh Kumar", email: "rajesh.k@example.com", phone: "+91 98100 12345", country: "India", interests: ["Kailash Yatra", "Visa Help"], trip: "Kailash Mansarovar Overland Yatra", dates: "June 2027", travellers: 4, message: "Travelling with my parents (62 and 65). Need pure veg food and pony option.", source: "WhatsApp", status: "new", createdAt: "2026-12-11" },
  { id: "ENQ-1040", name: "Lukas Weber", email: "lukas.w@example.com", country: "Germany", interests: ["Trekking"], trip: "Annapurna Circuit Trek", dates: "October 2027", travellers: 1, source: "Website form", status: "contacted", createdAt: "2026-12-10" },
  { id: "ENQ-1039", name: "Emma Thompson", email: "emma.t@example.com", phone: "+61 412 345 678", country: "Australia", interests: ["Nepal Tour", "Air Tickets"], trip: "Family Holidays", dates: "Dec 2027", travellers: 4, message: "Two kids aged 8 and 11. Flights from Sydney please.", source: "Email", status: "quoted", createdAt: "2026-12-09" },
  { id: "ENQ-1038", name: "Kenji Sato", email: "kenji.s@example.com", country: "Japan", interests: ["Trekking"], trip: "Langtang Valley Trek", dates: "March 2027", travellers: 2, source: "Website form", status: "booked", createdAt: "2026-12-08" },
  { id: "ENQ-1037", name: "Maria Gonzalez", email: "maria.g@example.com", country: "Spain", interests: ["Nepal Tour"], trip: "Chitwan Jungle Safari", travellers: 3, source: "WhatsApp", status: "contacted", createdAt: "2026-12-07" },
  { id: "ENQ-1036", name: "David Chen", email: "david.c@example.com", country: "United States", interests: ["Trekking", "Visa Help"], trip: "Everest Three Passes Trek", dates: "May 2027", travellers: 1, message: "Solo trekker, experienced at altitude.", source: "Website form", status: "quoted", createdAt: "2026-12-05" },
  { id: "ENQ-1035", name: "Priya Sharma", email: "priya.s@example.com", country: "India", interests: ["Kailash Yatra"], trip: "Kailash Helicopter Yatra", travellers: 2, source: "Phone", status: "closed", createdAt: "2026-12-03" },
  { id: "ENQ-1034", name: "Olivia Brown", email: "olivia.b@example.com", country: "Canada", interests: ["Trekking"], trip: "Ghorepani Poon Hill Trek", dates: "Feb 2027", travellers: 2, source: "Website form", status: "booked", createdAt: "2026-12-01" },
];

export const bookings: Booking[] = [
  { id: "BK-2031", customer: "Kenji Sato", email: "kenji.s@example.com", country: "Japan", trip: "Langtang Valley Trek", tripSlug: "langtang-valley-trek", startDate: "2027-03-14", travellers: 2, total: 1580, paid: 316, status: "confirmed", payment: "deposit" },
  { id: "BK-2030", customer: "Olivia Brown", email: "olivia.b@example.com", country: "Canada", trip: "Ghorepani Poon Hill Trek", tripSlug: "ghorepani-poon-hill-trek", startDate: "2027-02-08", travellers: 2, total: 980, paid: 196, status: "confirmed", payment: "deposit" },
  { id: "BK-2029", customer: "Anil Mehta", email: "anil.m@example.com", country: "India", trip: "Kailash Mansarovar Overland Yatra", tripSlug: "kailash-mansarovar-overland-yatra", startDate: "2027-06-02", travellers: 6, total: 13740, paid: 2748, status: "pending", payment: "unpaid" },
  { id: "BK-2028", customer: "Tom Harris", email: "tom.h@example.com", country: "United Kingdom", trip: "Everest Base Camp Trek", tripSlug: "everest-base-camp-trek", startDate: "2026-11-02", travellers: 2, total: 2780, paid: 2780, status: "completed", payment: "paid" },
  { id: "BK-2027", customer: "Sophie Martin", email: "sophie.m@example.com", country: "France", trip: "Annapurna Base Camp Trek", tripSlug: "annapurna-base-camp-trek", startDate: "2026-10-18", travellers: 3, total: 2670, paid: 2670, status: "completed", payment: "paid" },
  { id: "BK-2026", customer: "Liam O'Connor", email: "liam.o@example.com", country: "Ireland", trip: "Mardi Himal Trek", tripSlug: "mardi-himal-trek", startDate: "2026-10-05", travellers: 1, total: 590, paid: 0, status: "cancelled", payment: "refunded" },
  { id: "BK-2025", customer: "Hannah Lee", email: "hannah.l@example.com", country: "South Korea", trip: "Gokyo Lakes Trek", tripSlug: "gokyo-lakes-trek", startDate: "2026-09-28", travellers: 2, total: 2500, paid: 2500, status: "completed", payment: "paid" },
];

export const reviews: Review[] = [
  { id: "RV-1", name: "Sarah M.", from: "United Kingdom", trip: "Everest Base Camp Trek", rating: 5, published: true, quote: "From the visa letter to the last teahouse, everything was handled. Our guide read the mountain, and us, perfectly. Standing at Base Camp felt unreal." },
  { id: "RV-2", name: "Rajesh K.", from: "India", trip: "Kailash Mansarovar Yatra", rating: 5, published: true, quote: "The Kailash Yatra was the journey of a lifetime for my parents. Oxygen, warm meals and a patient team at every step. We felt truly guarded." },
  { id: "RV-3", name: "Daniel & Emma T.", from: "Australia", trip: "Nepal Highlights Tour", rating: 5, published: true, quote: "They booked our flights from Sydney, met us at the airport and built a trip around our kids. Chitwan and Pokhara were the highlight of our year." },
  { id: "RV-4", name: "Tom H.", from: "United Kingdom", trip: "Everest Base Camp Trek", rating: 4, published: false, quote: "Great guide and well organised. The Lukla flight was delayed a day but the team rearranged everything quickly." },
];

/** Revenue (USD) for the last 6 months, for the overview chart. */
export const monthlyRevenue = [
  { month: "Jul", value: 4200 },
  { month: "Aug", value: 3100 },
  { month: "Sep", value: 8900 },
  { month: "Oct", value: 15400 },
  { month: "Nov", value: 12800 },
  { month: "Dec", value: 6300 },
];

export const enquiryStatusLabels: Record<EnquiryStatus, string> = {
  new: "New",
  contacted: "Contacted",
  quoted: "Quoted",
  booked: "Booked",
  closed: "Closed",
};

export function formatUsd(n: number) {
  return `$${n.toLocaleString("en-US")}`;
}

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** "2026-12-11" → "11 Dec 2026" without depending on the server's locale or timezone. */
export function formatDate(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}
