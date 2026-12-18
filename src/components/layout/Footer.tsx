import Link from "next/link";
import { FaFacebookF, FaInstagram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { Logo } from "@/components/Logo";
import { getSiteSettings } from "@/lib/public-data";

const columns = [
  {
    title: "Trekking",
    links: [
      { label: "Annapurna Region", href: "/trekking/annapurna" },
      { label: "Everest Region", href: "/trekking/everest" },
      { label: "Langtang Region", href: "/trekking/langtang" },
      { label: "Manaslu Region", href: "/trekking/manaslu" },
      { label: "Gokyo Lakes", href: "/trekking/gokyo" },
      { label: "Short Treks", href: "/trekking/short-treks" },
    ],
  },
  {
    title: "Nepal Tours",
    links: [
      { label: "Kathmandu Heritage", href: "/nepal-tours/kathmandu" },
      { label: "Bhaktapur & Patan", href: "/nepal-tours/bhaktapur-patan" },
      { label: "Pokhara Getaways", href: "/nepal-tours/pokhara" },
      { label: "Chitwan Jungle Safari", href: "/nepal-tours/chitwan" },
      { label: "Family Holidays", href: "/nepal-tours/family" },
    ],
  },
  {
    title: "Company & Yatra",
    links: [
      { label: "Kailash Mansarovar Yatra", href: "/kailash-yatra" },
      { label: "Kailash Overland", href: "/kailash-yatra/overland" },
      { label: "Kailash Helicopter", href: "/kailash-yatra/helicopter" },
      { label: "Plan My Trip", href: "/plan-my-trip" },
      { label: "Visa & Air Tickets", href: "/visa-flights" },
      { label: "About Us", href: "/about" },
      { label: "FAQ", href: "/faq" },
      { label: "Contact Us", href: "/contact" },
    ],
  },
];

// Static so the footer stays fully prerendered (update yearly or move to a client component).
const YEAR = 2026;

export async function Footer() {
  const site = await getSiteSettings();
  return (
    <footer className="relative overflow-hidden bg-[#0d0718] text-white">
      <div className="h-1 bg-gradient-to-r from-brand-purple via-brand-gold-light to-brand-blue" />
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo light />
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/60">
              A Kathmandu-based inbound travel company crafting treks, tours and the Kailash Mansarovar Yatra for
              travellers from every corner of the world.
            </p>
            <div className="mt-6 flex gap-3">
              {[
                { href: site.socials.facebook, icon: FaFacebookF, label: "Facebook" },
                { href: site.socials.instagram, icon: FaInstagram, label: "Instagram" },
                { href: site.socials.youtube, icon: FaYoutube, label: "YouTube" },
                { href: site.socials.tiktok, icon: FaTiktok, label: "TikTok" },
              ]
                .filter(({ href }) => href !== "#") // hidden until real links are added in site.ts
                .map(({ href, icon: Icon, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="grid h-11 w-11 place-items-center rounded-full bg-white/5 text-white/80 ring-1 ring-white/10 transition-all hover:bg-brand-gold-light hover:text-brand-ink"
                >
                  <Icon />
                </a>
              ))}
            </div>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="font-display text-lg font-bold">{col.title}</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/60">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="transition-colors hover:text-brand-gold-light">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div id="contact" className="mt-16 grid gap-6 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:grid-cols-3 sm:p-8">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Call / WhatsApp</p>
            <p className="mt-1 font-semibold">{site.phone}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Email</p>
            <p className="mt-1 font-semibold">{site.email}</p>
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-white/40">Office</p>
            <p className="mt-1 font-semibold">{site.address}</p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 sm:flex-row">
          <p>
            © {YEAR} {site.name}. All rights reserved.
          </p>
          <p className="flex gap-5">
            <Link href="/privacy" className="hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white">
              Terms
            </Link>
            <Link href="/credits" className="hover:text-white">
              Photo credits
            </Link>
            <span className="italic">{site.tagline}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
