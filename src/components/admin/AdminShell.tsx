"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Suspense, useEffect, useState, type ReactNode } from "react";
import {
  LuCalendarCheck,
  LuExternalLink,
  LuFolderTree,
  LuInbox,
  LuLayoutDashboard,
  LuLogOut,
  LuMenu,
  LuMessageSquareQuote,
  LuMountainSnow,
  LuSettings,
  LuX,
} from "react-icons/lu";

const nav = [
  { href: "/admin", label: "Overview", icon: LuLayoutDashboard },
  { href: "/admin/enquiries", label: "Enquiries", icon: LuInbox, showNewBadge: true },
  { href: "/admin/bookings", label: "Bookings", icon: LuCalendarCheck },
  { href: "/admin/packages", label: "Packages", icon: LuMountainSnow },
  { href: "/admin/collections", label: "Collections", icon: LuFolderTree },
  { href: "/admin/reviews", label: "Reviews", icon: LuMessageSquareQuote },
  { href: "/admin/settings", label: "Settings", icon: LuSettings },
];

function NavLinks({
  onNavigate,
  newEnquiriesCount,
}: {
  onNavigate?: () => void;
  newEnquiriesCount: number;
}) {
  const pathname = usePathname();
  return (
    <ul className="space-y-1">
      {nav.map(({ href, label, icon: Icon, showNewBadge }) => {
        const active = href === "/admin" ? pathname === "/admin" : pathname.startsWith(href);
        const badge = showNewBadge ? newEnquiriesCount : 0;
        return (
          <li key={href}>
            <Link
              href={href}
              onClick={onNavigate}
              className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition ${
                active ? "bg-white/10 text-white" : "text-white/60 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon className={`text-lg ${active ? "text-brand-gold-light" : ""}`} />
              <span className="flex-1">{label}</span>
              {badge > 0 ? (
                <span className="rounded-full bg-brand-gold-light px-2 py-0.5 text-[0.65rem] font-bold text-brand-ink">{badge}</span>
              ) : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** Static fallback while the active link is resolved (needed for unknown dynamic routes). */
function NavFallback() {
  return (
    <ul className="space-y-1">
      {nav.map(({ href, label, icon: Icon }) => (
        <li key={href} className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-white/60">
          <Icon className="text-lg" /> {label}
        </li>
      ))}
    </ul>
  );
}

function Sidebar({
  onNavigate,
  onLogout,
  loggingOut,
  newEnquiriesCount,
}: {
  onNavigate?: () => void;
  onLogout: () => void;
  loggingOut: boolean;
  newEnquiriesCount: number;
}) {
  return (
    <div className="flex h-full flex-col bg-brand-ink px-4 py-5">
      <Link href="/admin" className="flex items-center gap-3 px-2">
        <Image src="/logo-emblem.png" alt="" width={468} height={390} className="h-9 w-auto" />
        <span className="leading-tight">
          <span className="block font-display text-xl font-semibold text-white">Yaksha Journeys</span>
          <span className="block text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-brand-gold-light">Admin</span>
        </span>
      </Link>
      <nav aria-label="Admin" className="mt-8 flex-1">
        <Suspense fallback={<NavFallback />}>
          <NavLinks onNavigate={onNavigate} newEnquiriesCount={newEnquiriesCount} />
        </Suspense>
      </nav>
      <div className="space-y-1 border-t border-white/10 pt-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white"
        >
          <LuExternalLink className="text-lg" /> View website
        </Link>
        <button
          type="button"
          onClick={onLogout}
          disabled={loggingOut}
          className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium text-white/60 hover:bg-white/5 hover:text-white disabled:opacity-50"
        >
          <LuLogOut className="text-lg" /> {loggingOut ? "Logging out…" : "Log out"}
        </button>
      </div>
    </div>
  );
}

export function AdminShell({
  children,
  admin,
  newEnquiriesCount,
}: {
  children: ReactNode;
  admin: { name: string; email: string; role: string };
  newEnquiriesCount: number;
}) {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } finally {
      setOpen(false);
      router.push("/admin/login");
      router.refresh();
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const initial = (admin.name || admin.email || "A").charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">
        <Sidebar onLogout={handleLogout} loggingOut={loggingOut} newEnquiriesCount={newEnquiriesCount} />
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" aria-label="Close menu" className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72">
            <Sidebar
              onNavigate={() => setOpen(false)}
              onLogout={handleLogout}
              loggingOut={loggingOut}
              newEnquiriesCount={newEnquiriesCount}
            />
          </aside>
        </div>
      )}

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200/80 bg-white/90 px-4 backdrop-blur sm:px-6">
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-label={open ? "Close menu" : "Open menu"}
            className="grid h-10 w-10 place-items-center rounded-xl border border-slate-200 text-xl text-slate-700 lg:hidden"
          >
            {open ? <LuX /> : <LuMenu />}
          </button>
          <p className="hidden text-sm text-slate-500 lg:block">Welcome back, {admin.name} 👋</p>
          <div className="flex items-center gap-3">
            <span className="hidden text-right text-sm sm:block">
              <span className="block font-semibold text-slate-800">{admin.name}</span>
              <span className="block text-xs text-slate-500">{admin.email}</span>
            </span>
            <span className="grid h-10 w-10 place-items-center rounded-full bg-brand-purple font-bold text-white">{initial}</span>
          </div>
        </header>
        <main className="mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
