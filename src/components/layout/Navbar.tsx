"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuUserRound } from "react-icons/lu";
import { LuLayoutDashboard } from "react-icons/lu";
import { LuArrowUpRight, LuMenu, LuX } from "react-icons/lu";
import { Logo } from "@/components/Logo";
import { navLinks } from "@/data/home";
import { waLink } from "@/lib/site";
import { useSite } from "@/components/SiteProvider";

export function Navbar() {
  const site = useSite();
  const [scrolled, setScrolled] = useState(false);
  // Admin shortcut next to the logo, shown only to a signed-in admin.
  const [isAdmin, setIsAdmin] = useState(false);
  useEffect(() => {
    let alive = true;
    fetch("/api/admin/auth/me", { cache: "no-store" })
      .then((r) => alive && setIsAdmin(r.ok))
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const solid = scrolled || open;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={`transition-all duration-500 ${
          solid ? "bg-white/85 shadow-[0_1px_0_rgba(20,11,36,0.06),0_12px_40px_-20px_rgba(20,11,36,0.3)] backdrop-blur-xl" : ""
        }`}
      >
        <nav
          aria-label="Main"
          className={`mx-auto flex max-w-[88rem] items-center justify-between px-5 transition-all duration-500 sm:px-10 ${
            scrolled ? "h-[4.5rem]" : "h-24"
          }`}
        >
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="flex items-center gap-2 sm:gap-3">
            <Logo light={!solid} />
            {/* Admin: /admin shows the dashboard when signed in, otherwise the login page. */}
            <Link
              href="/admin"
              aria-label="Admin login"
              title="Admin login / dashboard"
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                solid
                  ? "border-brand-purple/20 bg-brand-purple/5 text-brand-purple hover:bg-brand-purple hover:text-white"
                  : "border-white/40 bg-white/10 text-white hover:bg-white hover:text-brand-purple"
              }`}
            >
              <LuUserRound className="text-sm" />
            </Link>
          </div>
            {isAdmin && (
              <Link
                href="/admin"
                aria-label="Open admin dashboard"
                title="Admin dashboard"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                  solid
                    ? "border-brand-purple/20 bg-brand-purple/5 text-brand-purple hover:bg-brand-purple hover:text-white"
                    : "border-white/40 bg-white/10 text-white hover:bg-white hover:text-brand-purple"
                }`}
              >
                <LuLayoutDashboard className="text-sm" />
              </Link>
            )}
          </div>

          <div className="flex items-center gap-5 min-[1700px]:gap-8">
            <ul className="hidden items-center gap-5 xl:flex min-[1700px]:gap-7">
              {navLinks.map((link) => (
                <li key={link.label} className="group relative">
                  <Link
                    href={link.href}
                    className={`relative whitespace-nowrap py-2 text-[0.74rem] font-bold uppercase tracking-[0.1em] transition-colors ${
                      solid ? "text-brand-ink hover:text-brand-purple" : "text-white drop-shadow-[0_1px_8px_rgba(0,0,0,0.4)] hover:text-brand-gold-light"
                    }`}
                  >
                    {link.label}
                    <span className="absolute -bottom-0.5 left-0 h-px w-0 bg-brand-gold-light transition-all duration-300 group-hover:w-full" />
                  </Link>
                  {"children" in link && (
                    <div className="invisible absolute left-1/2 top-full w-56 -translate-x-1/2 translate-y-2 pt-5 opacity-0 transition-all duration-300 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100">
                      <ul className="overflow-hidden rounded-2xl bg-white p-2 shadow-2xl ring-1 ring-black/5">
                        {link.children.map((c) => (
                          <li key={c.label}>
                            <Link
                              href={c.href}
                              className="block rounded-xl px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-brand-mist hover:text-brand-purple"
                            >
                              {c.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-3">
              <Link
                href="/plan-my-trip"
                className={`hidden items-center gap-2 rounded-full px-6 py-3 text-[0.8rem] font-bold uppercase tracking-[0.14em] transition-all duration-300 sm:inline-flex ${
                  solid
                    ? "bg-brand-purple text-white hover:bg-brand-purple-dark"
                    : "border border-white/40 text-white backdrop-blur-sm hover:border-white hover:bg-white hover:text-brand-ink"
                }`}
              >
                Plan my trip <LuArrowUpRight className="text-base" />
              </Link>
              <button
                type="button"
                onClick={() => setOpen((o) => !o)}
                aria-expanded={open}
                aria-controls="mobile-menu"
                aria-label={open ? "Close menu" : "Open menu"}
                className={`grid h-11 w-11 place-items-center rounded-full text-2xl xl:hidden ${
                  solid ? "bg-brand-mist text-brand-ink" : "border border-white/30 text-white backdrop-blur"
                }`}
              >
                {open ? <LuX /> : <LuMenu />}
              </button>
            </div>
          </div>
        </nav>
      </div>

      {/* Mobile / tablet drawer */}
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-white transition-all duration-500 xl:hidden ${
          open ? "visible opacity-100" : "invisible -translate-y-4 opacity-0"
        }`}
      >
        <ul className="px-5 py-6">
          {navLinks.map((link, i) => (
            <li key={link.label} className="border-b border-slate-100 py-4">
              <Link
                href={link.href}
                onClick={() => setOpen(false)}
                className="flex items-baseline gap-4 font-display text-3xl font-semibold text-brand-ink"
              >
                <span className="font-sans text-xs font-bold text-brand-gold">0{i + 1}</span>
                {link.label}
              </Link>
              {"children" in link && (
                <div className="mt-2.5 flex flex-wrap gap-2 pl-8">
                  {link.children.slice(1).map((c) => (
                    <Link
                      key={c.label}
                      href={c.href}
                      onClick={() => setOpen(false)}
                      className="rounded-full bg-brand-mist px-3 py-1 text-xs font-semibold text-brand-slate hover:bg-brand-purple hover:text-white"
                    >
                      {c.label}
                    </Link>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="space-y-3 px-5 pb-10">
          <Link
            href="/plan-my-trip"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-brand-purple py-4 text-center font-bold text-white"
          >
            Plan My Trip
          </Link>
          <Link
            href="/trekking"
            onClick={() => setOpen(false)}
            className="block rounded-full bg-brand-ink py-4 text-center font-bold text-white"
          >
            Browse All Trips
          </Link>
          <a
            href={waLink(site.whatsapp, "Hi Yaksha Journeys! I'd like to plan a trip.")}
            className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-4 font-bold text-white"
          >
            <FaWhatsapp className="text-xl" /> Chat on WhatsApp
          </a>
          <p className="pt-4 text-center text-sm text-slate-500">
            {site.phone} · {site.email}
          </p>
        </div>
      </div>
    </header>
  );
}
