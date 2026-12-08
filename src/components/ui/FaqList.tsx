import { LuPlus } from "react-icons/lu";
import type { Faq } from "@/data/faqs";

/** Accordion built on <details>, so it needs no client JavaScript. */
export function FaqList({ items }: { items: readonly Faq[] }) {
  return (
    <div className="space-y-3">
      {items.map((f) => (
        <details
          key={f.q}
          className="group rounded-2xl border border-brand-purple/10 bg-white p-5 shadow-sm open:border-brand-purple/30"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-bold text-brand-purple-dark [&::-webkit-details-marker]:hidden">
            {f.q}
            <LuPlus className="mt-1 shrink-0 text-brand-purple transition-transform duration-300 group-open:rotate-45" />
          </summary>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
