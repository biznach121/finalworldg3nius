import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: `Lookbook — ${brand.name}`,
  description: "Editorial photography and campaign imagery from WORLDG3NIUS.",
};

interface LookbookEntry {
  drop: string;
  title: string;
  hero: string;
  tiles: string[];
  byline: string;
  date: string;
}

const ENTRIES: LookbookEntry[] = [
  {
    drop: "New World",
    title: "Born in Ghana.",
    date: "2026",
    byline: "WORLDG3NIUS campaign imagery.",
    hero: brand.assets.hero.src,
    tiles: brand.home.categories.slice(0, 3).map((image) => image.src),
  },
  {
    drop: "Be A G3nius",
    title: "Made for the World.",
    date: "2026",
    byline: "A global community of bold creative nonconformists.",
    hero: brand.home.newWorld.image.src,
    tiles: brand.home.social.images.slice(0, 3).map((image) => image.src),
  },
  {
    drop: "World In Our Eyes",
    title: "Culture in motion.",
    date: "2026",
    byline: "African fashion with a global point of view.",
    hero: brand.home.story.image.src,
    tiles: [
      brand.home.categories[3].src,
      brand.home.categories[4].src,
      brand.home.social.images[3].src,
    ],
  },
];

export default function LookbookPage() {
  return (
    <article>
      <section className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 py-14">
          <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-primary mb-3">
            Lookbook
          </p>
          <h1 className="font-display text-5xl uppercase mb-4 leading-none md:text-7xl">
            The world, in full.
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl leading-relaxed">
            Campaign imagery, product stories, and the visual language behind
            WORLDG3NIUS.
          </p>
        </div>
      </section>

      {ENTRIES.map((entry, i) => (
        <section key={entry.drop} className="border-b border-border">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 py-16">
            <div className="flex items-end justify-between gap-6 mb-8">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-[0.2em] text-muted-foreground mb-2">
                  {entry.drop} · {entry.date}
                </p>
                <h2 className="font-display text-4xl uppercase m-0 leading-none md:text-5xl">
                  {entry.title}
                </h2>
                <p className="text-sm text-muted-foreground mt-2">{entry.byline}</p>
              </div>
              <Link
                href="/shop"
                className="hidden sm:inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wider text-foreground hover:text-primary transition-colors whitespace-nowrap"
              >
                Shop {entry.drop}
              </Link>
            </div>

            <div className="relative w-full aspect-[16/9] overflow-hidden bg-muted mb-3">
              <Image
                src={entry.hero}
                alt={`${entry.drop} hero - ${entry.title}`}
                fill
                sizes="(min-width: 1280px) 1280px, 100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {entry.tiles.map((src, ti) => (
                <div
                  key={src}
                  className="relative aspect-[3/4] overflow-hidden bg-muted"
                >
                  <Image
                    src={src}
                    alt={`${entry.drop} editorial ${ti + 1}`}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}
    </article>
  );
}
