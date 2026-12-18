import { FaWhatsapp } from "react-icons/fa6";
import { waLink } from "@/lib/site";
import { getSiteSettings } from "@/lib/public-data";

export async function FloatingContact() {
  const site = await getSiteSettings();
  return (
    <a
      href={waLink(site.whatsapp, "Hi Yaksha Journeys! I'd like to know more about your trips.")}
      target="_blank"
      rel="noopener"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 sm:bottom-8 sm:right-8"
    >
      <span className="hidden translate-x-2 rounded-full bg-white px-4 py-2 text-sm font-bold text-brand-ink opacity-0 shadow-xl transition-all group-hover:translate-x-0 group-hover:opacity-100 sm:block">
        Chat with an expert
      </span>
      <span className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-3xl text-white shadow-xl shadow-black/20">
        <span className="absolute inset-0 animate-ping-slow rounded-full bg-[#25D366]/60" />
        <FaWhatsapp className="relative" />
      </span>
    </a>
  );
}
