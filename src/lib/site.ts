// Company details used across the site.
// TODO: replace the placeholder phone, WhatsApp, email, address and social links
// with the company's real details before going live.
export const site = {
  name: "Yaksha Journeys",
  tagline: "Guardian of your next journey",
  phone: "+977 1-4XXXXXX",
  whatsapp: "9779800000000", // digits only, country code first (used for wa.me links)
  email: "info@yakshajourneys.com",
  address: "Thamel, Kathmandu, Nepal",
  hours: "Open 7 days · 8am–8pm NPT",
  socials: {
    facebook: "#",
    instagram: "#",
    youtube: "#",
  },
} as const;

export function whatsappLink(message?: string) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${site.whatsapp}${text}`;
}
