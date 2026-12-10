import type { Metadata } from "next";
import Link from "next/link";
import credits from "../../../public/images/trips/credits.json";

export const metadata: Metadata = { title: "Photo credits" };

type Credit = { title: string; author: string; license: string; source: string };

export default function CreditsPage() {
  const entries = Object.entries(credits as Record<string, Credit>);
  return (
    <main className="mx-auto max-w-3xl px-5 py-20">
      <Link href="/" className="text-sm font-bold text-brand-purple">
        ← Back home
      </Link>
      <h1 className="mt-6 font-display text-4xl font-bold text-brand-ink">Photo credits</h1>
      <p className="mt-3 text-slate-600">
        Photos on this site come from Wikimedia Commons and are used under the licences listed below.
      </p>
      <ul className="mt-10 divide-y divide-slate-100">
        {entries.map(([key, c]) => (
          <li key={key} className="py-4 text-sm">
            <a href={c.source} className="font-semibold text-brand-blue hover:underline" target="_blank" rel="noopener">
              {c.title.replace(/^File:/, "")}
            </a>
            <p className="text-slate-600">
              {c.author || "Unknown author"} · {c.license}
            </p>
          </li>
        ))}
      </ul>
    </main>
  );
}
