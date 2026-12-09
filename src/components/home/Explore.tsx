"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { LuArrowLeft, LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

type Card = { title: string; sub: string; image: string; href: string };

const groups: { key: string; label: string; href: string; cards: Card[] }[] = [
  {
    key: "trekking",
    label: "Trekking",
    href: "/trekking",
    cards: [
      { title: "Annapurna Region", sub: "Poon Hill, Base Camp & Circuit", image: "/images/trips/annapurna.webp", href: "/trekking/annapurna" },
      { title: "Everest Region", sub: "Base camp, Kala Patthar & Gokyo", image: "/images/trips/everest.webp", href: "/trekking/everest" },
      { title: "Langtang Region", sub: "The Himalaya closest to Kathmandu", image: "/images/trips/langtang.webp", href: "/trekking/langtang" },
      { title: "Manaslu Region", sub: "A wild circuit off the beaten path", image: "/images/trips/manaslu.webp", href: "/trekking/manaslu" },
      { title: "Gokyo Lakes", sub: "Turquoise lakes below Cho Oyu", image: "/images/trips/gokyo.webp", href: "/trekking/gokyo" },
    ],
  },
  {
    key: "tours",
    label: "Nepal Tours",
    href: "/nepal-tours",
    cards: [
      { title: "Kathmandu Valley", sub: "Seven UNESCO heritage sites", image: "/images/trips/kathmandu.webp", href: "/nepal-tours/kathmandu" },
      { title: "Bhaktapur & Patan", sub: "Old royal cities and craft", image: "/images/trips/bhaktapur.webp", href: "/nepal-tours/bhaktapur-patan" },
      { title: "Pokhara", sub: "Lakes, paragliding & sunrise views", image: "/images/trips/pokhara.webp", href: "/nepal-tours/pokhara" },
      { title: "Chitwan Safari", sub: "Rhinos, elephants & jungle walks", image: "/images/trips/chitwan.webp", href: "/nepal-tours/chitwan" },
      { title: "Family Holidays", sub: "Comfort multi-city itineraries", image: "/images/trips/prayerflags.webp", href: "/nepal-tours/family" },
    ],
  },
  {
    key: "kailash",
    label: "Kailash Yatra",
    href: "/kailash-yatra",
    cards: [
      { title: "Overland Yatra", sub: "By road from Kathmandu via Kerung", image: "/images/trips/kailash.webp", href: "/kailash-yatra/overland" },
      { title: "Helicopter Yatra", sub: "Fly via Nepalgunj & Simikot", image: "/images/trips/mansarovar.webp", href: "/kailash-yatra/helicopter" },
    ],
  },
];

/** "Travel Nepal your way": one swipeable card row per journey type, linking to dedicated region/tour pages. */
export function Explore() {
  return (
    <section id="explore" className="relative overflow-hidden bg-brand-mist pb-24 pt-14 sm:pb-28 sm:pt-16">
      <div className="pointer-events-none absolute -right-40 top-0 h-[26rem] w-[26rem] rounded-full bg-brand-purple/10 blur-3xl" />

      <div className="relative mx-auto max-w-[88rem] px-5 sm:px-10">
        <SectionHeading
          eyebrow="Explore"
          title={
            <>
              Travel Nepal <span className="italic text-brand-purple">your way</span>
            </>
          }
        />

        <div className="mt-12 flex flex-col gap-16 sm:gap-20">
          {groups.map((g) => (
            <CardRow key={g.key} label={g.label} href={g.href} cards={g.cards} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CardRow({ label, href, cards }: { label: string; href: string; cards: Card[] }) {
  const [edges, setEdges] = useState({ start: true, end: false });
  const track = useRef<HTMLDivElement>(null);

  const updateEdges = () => {
    const el = track.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  };

  useEffect(() => {
    updateEdges();
    window.addEventListener("resize", updateEdges);
    return () => window.removeEventListener("resize", updateEdges);
  }, []);

  const scrollBy = (dir: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const card = el.querySelector<HTMLElement>("[data-card]");
    const step = card ? card.offsetWidth + 24 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * step, behavior: "smooth" });
  };

  return (
    <Reveal>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap items-baseline gap-4">
          <h3 className="flex items-center gap-4 font-display text-3xl font-semibold text-brand-ink sm:text-4xl">
            <span className="h-0.5 w-10 bg-gradient-to-r from-brand-gold-light to-brand-gold" />
            {label}
          </h3>
          <Link
            href={href}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase tracking-[0.14em] text-brand-purple transition-colors hover:text-brand-purple-dark"
          >
            View all <LuArrowUpRight className="text-sm" />
          </Link>
        </div>
        <div className="flex gap-3">
          {([-1, 1] as const).map((dir) => {
            const disabled = dir === -1 ? edges.start : edges.end;
            const Icon = dir === -1 ? LuArrowLeft : LuArrowRight;
            return (
              <button
                key={dir}
                onClick={() => scrollBy(dir)}
                disabled={disabled}
                aria-label={`${dir === -1 ? "Previous" : "Next"} ${label}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-brand-purple/20 bg-white text-brand-ink transition-all hover:border-brand-purple hover:bg-brand-purple hover:text-white disabled:pointer-events-none disabled:opacity-35"
              >
                <Icon />
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={track}
        onScroll={updateEdges}
        className="-mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-6 overflow-x-auto scroll-smooth px-5 pb-4 [scrollbar-width:none] sm:-mx-10 sm:scroll-px-10 sm:px-10 [&::-webkit-scrollbar]:hidden"
      >
        {cards.map((c) => (
          <Link
            key={c.title}
            data-card
            href={c.href}
            className="group relative aspect-[4/3] w-[78%] shrink-0 snap-start overflow-hidden rounded-[1.75rem] bg-brand-ink sm:w-[calc((100%-1.5rem)/2)] lg:w-[calc((100%-4.5rem)/4)]"
          >
            <Image
              src={c.image}
              alt={c.title}
              fill
              sizes="(min-width:1024px) 22vw, (min-width:640px) 45vw, 78vw"
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-brand-ink/90 via-brand-ink/10 to-transparent" />
            <span className="absolute right-4 top-4 grid h-9 w-9 -translate-y-2 place-items-center rounded-full bg-white text-brand-ink opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
              <LuArrowUpRight />
            </span>
            <span className="absolute inset-x-0 bottom-0 p-5">
              <span className="block font-display text-2xl font-bold leading-tight text-white">{c.title}</span>
              <span className="mt-1 block text-sm text-white/75">{c.sub}</span>
            </span>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}
