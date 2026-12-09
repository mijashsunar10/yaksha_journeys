"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import { FaWhatsapp } from "react-icons/fa6";
import { LuCircleCheck, LuMail, LuMapPin, LuPhone, LuSend } from "react-icons/lu";
import { site, whatsappLink } from "@/lib/site";

const interests = ["Trekking", "Nepal Tour", "Kailash Yatra", "Visa Help", "Air Tickets"];

const inputClass =
  "w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-[0.95rem] text-brand-ink outline-none transition-all placeholder:text-slate-400 focus:border-brand-purple focus:ring-4 focus:ring-brand-purple/10";

/**
 * Enquiry form. There is no backend yet, so it opens WhatsApp with the
 * details filled in. TODO: post to /api/enquiry once the backend exists.
 */
export function PlanTrip() {
  const [picked, setPicked] = useState<string[]>(["Trekking"]);
  const [sent, setSent] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const lines = [
      "Hi Yaksha Journeys! I'd like to plan a trip.",
      `Name: ${f.get("name")}`,
      `Email: ${f.get("email")}`,
      f.get("country") && `Country: ${f.get("country")}`,
      picked.length && `Interested in: ${picked.join(", ")}`,
      f.get("dates") && `Travel dates: ${f.get("dates")}`,
      f.get("travellers") && `Travellers: ${f.get("travellers")}`,
      f.get("message") && `Message: ${f.get("message")}`,
    ].filter(Boolean);
    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener");
    setSent(true);
  };

  return (
    <section id="plan" className="relative isolate overflow-hidden bg-brand-ink py-24 sm:py-32">
      <Image src="/images/trips/amadablam.webp" alt="" fill sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-ink via-brand-ink/85 to-brand-purple-dark/50" />

      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.15fr]">
        <div className="text-white">
          <p className="inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.25em] text-brand-gold-light">
            <span className="h-px w-8 bg-current" /> Start planning
          </p>
          <h2 className="mt-4 font-display text-4xl font-bold leading-[1.05] text-balance sm:text-6xl">
            Your Himalaya story <span className="text-gold-gradient italic">starts here</span>
          </h2>
          <p className="mt-6 max-w-lg text-lg leading-relaxed text-white/75">
            Tell us a little about your dream trip. A travel expert, not a bot, will reply within 24 hours with a free,
            no-obligation itinerary.
          </p>
          <ul className="mt-10 space-y-5">
            {[
              { icon: LuPhone, label: "Call us", value: site.phone, href: `tel:${site.phone.replace(/[^\d+]/g, "")}` },
              { icon: LuMail, label: "Email", value: site.email, href: `mailto:${site.email}` },
              { icon: LuMapPin, label: "Visit", value: site.address },
            ].map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-center gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-2xl bg-white/10 text-xl text-brand-gold-light backdrop-blur">
                  <Icon />
                </span>
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.2em] text-white/50">{label}</span>
                  {href ? (
                    <a href={href} className="font-semibold hover:text-brand-gold-light">
                      {value}
                    </a>
                  ) : (
                    <span className="font-semibold">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {sent ? (
          <div className="rounded-[2rem] bg-white p-7 text-center shadow-2xl sm:p-10" role="status">
            <LuCircleCheck className="mx-auto text-6xl text-emerald-500" />
            <h3 className="mt-4 font-display text-3xl font-bold text-brand-ink">Thank you!</h3>
            <p className="mx-auto mt-3 max-w-sm text-slate-600">
              Your enquiry has opened in WhatsApp. Just press send there and our team will reply within 24 hours.
              WhatsApp didn&apos;t open? Email us at{" "}
              <a href={`mailto:${site.email}`} className="font-semibold text-brand-purple">
                {site.email}
              </a>
              .
            </p>
            <button
              type="button"
              onClick={() => setSent(false)}
              className="mt-6 rounded-full border border-brand-purple px-6 py-3 text-sm font-bold text-brand-purple hover:bg-brand-purple hover:text-white"
            >
              Send another enquiry
            </button>
          </div>
        ) : (
        <form onSubmit={submit} className="rounded-[2rem] bg-white p-7 shadow-2xl sm:p-10">
          <h3 className="font-display text-2xl font-bold text-brand-ink">Get your free itinerary</h3>
          <p className="mt-1 text-sm text-slate-500">Takes under a minute. We never share your details.</p>

          <fieldset className="mt-6">
            <legend className="text-sm font-bold text-brand-ink">I&apos;m interested in</legend>
            <div className="mt-3 flex flex-wrap gap-2">
              {interests.map((it) => {
                const on = picked.includes(it);
                return (
                  <button
                    type="button"
                    key={it}
                    aria-pressed={on}
                    onClick={() => setPicked((p) => (on ? p.filter((x) => x !== it) : [...p, it]))}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all ${
                      on
                        ? "border-brand-purple bg-brand-purple text-white"
                        : "border-slate-200 text-slate-600 hover:border-brand-purple hover:text-brand-purple"
                    }`}
                  >
                    {it}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <input name="name" required placeholder="Full name *" autoComplete="name" className={inputClass} />
            <input name="email" type="email" required placeholder="Email address *" autoComplete="email" className={inputClass} />
            <input name="country" placeholder="Country" autoComplete="country-name" className={inputClass} />
            <input name="travellers" type="number" min={1} placeholder="No. of travellers" className={inputClass} />
            <input name="dates" placeholder="Preferred travel dates" className={`${inputClass} sm:col-span-2`} />
            <textarea
              name="message"
              rows={3}
              placeholder="Anything else? Fitness level, special requests…"
              className={`${inputClass} resize-none sm:col-span-2`}
            />
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-brand-purple to-brand-purple-light px-6 py-4 font-bold text-white shadow-lg shadow-brand-purple/30 transition-all hover:from-brand-purple-dark hover:to-brand-purple"
            >
              <LuSend /> Send enquiry
            </button>
            <a
              href={whatsappLink("Hi Yaksha Journeys! I'd like to plan a trip.")}
              target="_blank"
              rel="noopener"
              className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 py-4 font-bold text-white transition-all hover:brightness-105"
            >
              <FaWhatsapp className="text-xl" /> WhatsApp
            </a>
          </div>
        </form>
        )}
      </div>
    </section>
  );
}
