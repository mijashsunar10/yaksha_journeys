import { getCollections, getPackages } from "@/lib/public-data";
import { SEARCH_PAGES, type SearchItem } from "@/lib/search-pages";
import { HeroSearch } from "./HeroSearch";
import { HeroSlideshow } from "./HeroSlideshow";
import { HeroVideo } from "./HeroVideo";

/**
 * Hero background: "video" = background video (current),
 * "photos" = moving photo slideshow, kept as a backup. Flip this to switch.
 * (HeroFeatured.tsx, the old right-side card, is kept but no longer used.)
 */
const HERO_BACKGROUND = "video" as "photos" | "video";

export async function Hero() {
  const [packages, collections] = await Promise.all([getPackages(), getCollections()]);
  const allItems: SearchItem[] = [
    ...SEARCH_PAGES,
    ...collections.map((c) => ({
      href: `/${c.category}/${c.slug}`,
      title: c.title,
      subtitle: c.subtitle,
      kind: "Section" as const,
    })),
    ...packages.map((p) => ({
      href: `/trips/${p.slug}`,
      title: p.title,
      subtitle: p.regionLabel,
      meta: p.duration,
      keywords: p.category.replace("-", " "),
      kind: "Trip" as const,
    })),
  ];
  // Drop duplicates (e.g. the Heli Tours page is also a collection).
  const searchItems = allItems.filter((item, i) => allItems.findIndex((x) => x.href === item.href) === i);
  return (
    <section className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-brand-ink">
      {HERO_BACKGROUND === "video" ? <HeroVideo /> : <HeroSlideshow />}

      {/* Overlays: darken the centre where the text sits, keep the edges cinematic */}
      <div className="pointer-events-none absolute inset-0 bg-black/25" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(20,11,36,0.45)_0%,transparent_65%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-brand-ink/60 via-transparent to-black/25" />

      <div className="relative z-10 mx-auto flex h-full max-w-5xl flex-col items-center justify-center px-5 pt-16 text-center">
        <h1 className="font-display text-[2.6rem] font-bold leading-[1.02] text-white drop-shadow-[0_4px_24px_rgba(0,0,0,0.45)] sm:text-6xl lg:text-7xl">
          <span className="block overflow-hidden pb-1">
            <span className="block animate-[line-up_1s_0.2s_cubic-bezier(0.22,1,0.36,1)_both]">Where the Himalaya</span>
          </span>
          <span className="block overflow-hidden pb-2">
            <em className="text-gold-gradient block animate-[line-up_1s_0.35s_cubic-bezier(0.22,1,0.36,1)_both] font-semibold">
              becomes your story
            </em>
          </span>
        </h1>

        <div className="mt-9 w-full max-w-2xl animate-[fade-up_1s_0.6s_ease-out_both]">
          <HeroSearch packages={searchItems} />
        </div>
      </div>
    </section>
  );
}
