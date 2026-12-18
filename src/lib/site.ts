// Company details used across the site.
// TODO: replace the placeholder phone, WhatsApp, email, address and social links
// with the company's real details before going live.
export const site = {
  name: "Yaksha Journeys",
  tagline: "Guardian of your next journey",
  phone: "+977 971-8019550",
  whatsapp: "9779718019550", // digits only, country code first (used for wa.me links)
  email: "yakshajourneys@outlook.com",
  address: "Thamel, Kathmandu, Nepal",
  hours: "Open 7 days · 8am–8pm NPT",
  socials: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
    tiktok: "#",
  },
} as const;

export type SiteInfo = {
  name: string;
  tagline: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  hours: string;
  socials: { facebook: string; instagram: string; youtube: string; tiktok: string };
};

/** wa.me link for a WhatsApp number (digits only, country code first). */
export function waLink(number: string, message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number.replace(/\D/g, "")}${text}`;
}

export function whatsappLink(message?: string) {
  return waLink(site.whatsapp, message);
}
