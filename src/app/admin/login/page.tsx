import type { Metadata } from "next";
import Image from "next/image";
import { LoginForm } from "@/components/admin/LoginForm";

export const metadata: Metadata = { title: "Sign in" };

export default function AdminLoginPage() {
  return (
    <main className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-brand-ink lg:block">
        <Image src="/images/trips/amadablam.webp" alt="" fill priority sizes="50vw" className="object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-brand-ink/40 to-brand-purple-dark/40" />
        <div className="absolute inset-x-0 bottom-0 p-12 text-white">
          <p className="font-display text-4xl font-bold leading-tight">Guardian of your next journey</p>
          <p className="mt-3 text-white/70">Manage packages, enquiries and bookings for Yaksha Journeys.</p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-slate-50 px-5 py-12">
        <div className="w-full max-w-sm">
          <Image src="/logo-emblem.png" alt="" width={468} height={390} className="h-14 w-auto" />
          <h1 className="mt-6 text-2xl font-bold text-slate-900">Sign in to Admin</h1>
          <p className="mt-1 text-sm text-slate-500">Enter your details to access the dashboard.</p>
          <LoginForm />
        </div>
      </div>
    </main>
  );
}
