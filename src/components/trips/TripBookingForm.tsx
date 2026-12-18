"use client";

import { useState, type FormEvent } from "react";
import { LuCalendarCheck, LuCircleCheck, LuX } from "react-icons/lu";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-brand-ink outline-none transition-all placeholder:text-slate-400 focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10";

/** Book / enquire form on a trip page. Saves to Admin → Enquiries via POST /api/enquiries. */
export function TripBookingForm({ tripTitle, interest }: { tripTitle: string; interest: string }) {
  const [open, setOpen] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [refCode, setRefCode] = useState<string | null>(null);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) ?? "").trim();

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: get("name"),
          email: get("email"),
          phone: get("phone") || undefined,
          country: get("country") || undefined,
          trip: tripTitle,
          interests: [interest],
          dates: get("dates") || undefined,
          travellers: get("travellers") || undefined,
          message: get("message") || undefined,
          source: "Trip page booking",
        }),
      });
      const data = (await res.json().catch(() => ({}))) as { enquiry?: { code: string }; error?: string };
      if (!res.ok) {
        setError(data.error || "Could not send your request. Please try again.");
      } else {
        setRefCode(data.enquiry?.code ?? "");
      }
    } catch {
      setError("Network error. Please try again or message us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

  if (refCode !== null) {
    return (
      <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-800">
        <p className="flex items-center gap-2 font-bold">
          <LuCircleCheck className="text-lg" /> Booking request received
        </p>
        <p className="mt-1">
          Reference <span className="font-semibold">{refCode}</span>. Our team will confirm availability and price
          within 24 hours.
        </p>
      </div>
    );
  }

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-brand-purple to-brand-purple-light px-5 py-3.5 text-sm font-bold text-white shadow-md transition-all hover:from-brand-purple-dark hover:to-brand-purple"
      >
        <LuCalendarCheck className="text-base" /> Book this trip
      </button>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-2.5 rounded-2xl border border-brand-purple/15 bg-brand-mist/60 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-bold text-brand-purple-dark">Book this trip</p>
        <button type="button" onClick={() => setOpen(false)} aria-label="Close form" className="text-slate-400 hover:text-brand-ink">
          <LuX />
        </button>
      </div>
      <input name="name" required placeholder="Full name *" className={inputClass} />
      <input name="email" type="email" required placeholder="Email *" className={inputClass} />
      <input name="phone" type="tel" placeholder="Phone / WhatsApp" className={inputClass} />
      <div className="grid grid-cols-2 gap-2.5">
        <input name="dates" placeholder="Travel dates" className={inputClass} />
        <input name="travellers" type="number" min={1} max={100} placeholder="Travellers" className={inputClass} />
      </div>
      <input name="country" placeholder="Country" className={inputClass} />
      <textarea name="message" rows={2} placeholder="Anything else?" className={inputClass} />
      {error && <p className="text-xs font-semibold text-red-600">{error}</p>}
      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-xl bg-brand-purple px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-brand-purple-dark disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Send booking request"}
      </button>
    </form>
  );
}
