export type SearchItem = {
  href: string;
  title: string;
  subtitle: string;
  meta?: string;
  keywords?: string;
  kind: "Trip" | "Section" | "Page";
};

/** Fixed pages the search can jump to (sections and packages come from the database). */
export const SEARCH_PAGES: SearchItem[] = [
  { kind: "Page", href: "/nepal-tours/heli-tours", title: "Heli Tours", subtitle: "Helicopter tours in Nepal", keywords: "helicopter heli chopper" },
  { kind: "Page", href: "/visa-flights#plan", title: "Air Tickets", subtitle: "Book international & domestic flights", keywords: "air ticket flight flights airline booking" },
  { kind: "Page", href: "/visa-flights", title: "Visa & Permits", subtitle: "Nepal visa, Tibet permit, China group visa", keywords: "visa permit tibet china" },
  { kind: "Page", href: "/trekking", title: "Trekking in Nepal", subtitle: "All trekking packages", keywords: "trek trekking hiking" },
  { kind: "Page", href: "/nepal-tours", title: "Nepal Tours", subtitle: "All tours & holidays", keywords: "tour tours holiday" },
  { kind: "Page", href: "/kailash-yatra", title: "Kailash Mansarovar Yatra", subtitle: "All Kailash packages", keywords: "kailash mansarovar yatra tibet" },
  { kind: "Page", href: "/plan-my-trip", title: "Plan My Trip", subtitle: "Get a free tailor-made itinerary", keywords: "plan custom quote" },
  { kind: "Page", href: "/contact", title: "Contact Us", subtitle: "Phone, WhatsApp, email & office", keywords: "contact phone whatsapp email office" },
  { kind: "Page", href: "/about", title: "About Us", subtitle: "Who we are", keywords: "about company team" },
  { kind: "Page", href: "/faq", title: "FAQ", subtitle: "Common questions", keywords: "faq questions help" },
];
