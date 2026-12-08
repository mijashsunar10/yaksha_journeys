import { FloatingContact } from "@/components/layout/FloatingContact";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { PageHero } from "@/components/layout/PageHero";

export type LegalSection = { title: string; body: string[] };

/** Layout for policy pages (privacy, terms). */
export function LegalPage({
  title,
  crumb,
  updated,
  sections,
}: {
  title: string;
  crumb: string;
  updated: string;
  sections: LegalSection[];
}) {
  return (
    <>
      <Navbar />
      <main className="bg-brand-mist">
        <PageHero title={title} crumb={crumb} text={`Last updated: ${updated}`} />
        <article className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
          <div className="space-y-10 rounded-3xl bg-white p-7 shadow-sm sm:p-12">
            {sections.map((s, i) => (
              <section key={s.title}>
                <h2 className="font-display text-2xl font-bold text-brand-ink">
                  {i + 1}. {s.title}
                </h2>
                {s.body.map((p) => (
                  <p key={p} className="mt-3 leading-relaxed text-slate-600">
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </article>
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
