import { FaFacebookF, FaInstagram, FaTiktok, FaWhatsapp } from "react-icons/fa6";
import { waLink } from "@/lib/site";
import { getSiteSettings } from "@/lib/public-data";

export async function FloatingContact() {
  const site = await getSiteSettings();
  const socials = [
    { href: site.socials.facebook, icon: FaFacebookF, label: "Facebook", color: "bg-[#1877F2]" },
    {
      href: site.socials.instagram,
      icon: FaInstagram,
      label: "Instagram",
      color: "bg-[radial-gradient(circle_at_30%_110%,#fdf497_0%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]",
    },
    { href: site.socials.tiktok, icon: FaTiktok, label: "TikTok", color: "bg-black" },
  ].filter(({ href }) => href && href !== "#");

  return (
    <>
      {/* Social links, fixed at the right edge, vertically centred */}
      {socials.length > 0 && (
        <nav
          aria-label="Social media"
          className="fixed bottom-24 right-5 z-40 flex flex-col gap-2 sm:bottom-auto sm:right-4 sm:top-1/2 sm:-translate-y-1/2"
        >
          {socials.map(({ href, icon: Icon, label, color }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener"
              aria-label={label}
              title={label}
              className={`grid h-9 w-9 place-items-center rounded-full text-[0.95rem] text-white shadow-lg shadow-black/25 ring-2 ring-white/80 transition-transform hover:scale-110 sm:h-10 sm:w-10 ${color}`}
            >
              <Icon />
            </a>
          ))}
        </nav>
      )}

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
    </>
  );
}
