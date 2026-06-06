import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getServerClient, tags, type Product } from "@cimplify/sdk/server";
import { StoreProductCard } from "@/components/store-product-card";
import { brand } from "@/lib/brand";

export const metadata: Metadata = {
  title: brand.hero.title,
  description: brand.description,
};

export const revalidate = 3600;

async function getHomeData() {
  const productsRes = await getServerClient().catalogue.getProducts(
    { limit: 12 },
    { cacheOptions: { revalidate: 3600, tags: [tags.products()] } },
  );
  const products = productsRes.ok ? productsRes.value.items : [];
  return {
    featured: products.slice(0, 8),
    newArrivals: products.slice(0, 4),
  };
}

export default async function HomePage() {
  const { featured, newArrivals } = await getHomeData();

  return (
    <div className="overflow-x-hidden bg-background">
      <Hero />
      <CategorySection />
      <ProductSection
        background="white"
        eyebrow="Curated"
        title="Featured Pieces"
        products={featured}
        link={{ label: "View All", href: "/shop" }}
      />
      <NewWorldBanner />
      <ProductSection
        eyebrow="Just Dropped"
        title="New Arrivals"
        products={newArrivals}
        link={{ label: "View All", href: "/collections/new-arrivals" }}
      />
      <StorySection />
      <SocialSection />
    </div>
  );
}

function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px]">
      <Image
        src={brand.assets.hero.src}
        alt={brand.assets.hero.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative flex h-full items-end">
        <div className="container-full pb-16 lg:pb-24">
          <div className="max-w-2xl text-white">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/80">
              {brand.hero.badge}
            </p>
            <h1 className="mb-6 whitespace-pre-line text-5xl leading-none md:text-7xl">
              {brand.hero.title}
            </h1>
            <p className="mb-8 max-w-xl text-base leading-7 text-white/80 md:text-lg">
              {brand.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <Cta href="/shop" tone="light">
                {brand.hero.primaryCtaLabel}
              </Cta>
              {brand.hero.secondaryCtaLabel && brand.hero.secondaryCtaHref && (
                <Cta href={brand.hero.secondaryCtaHref} tone="outline-light">
                  {brand.hero.secondaryCtaLabel}
                </Cta>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function CategorySection() {
  return (
    <section className="container-full py-20 lg:py-32">
      <div className="mb-16 text-center">
        <h2 className="text-4xl leading-none md:text-5xl">Shop by Category</h2>
      </div>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {brand.home.categories.map((category) => (
          <Link
            key={category.label}
            href={category.href}
            className="group relative aspect-[3/4] overflow-hidden bg-muted wg-image-zoom"
          >
            <Image
              src={category.src}
              alt={category.alt}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/20 transition-colors group-hover:bg-black/35" />
            <div className="absolute inset-x-0 bottom-0 p-6 text-white">
              <p className="wg-link">{category.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

function ProductSection({
  eyebrow,
  title,
  products,
  link,
  background = "cream",
}: {
  eyebrow: string;
  title: string;
  products: Product[];
  link: { label: string; href: string };
  background?: "cream" | "white";
}) {
  const bgClass = background === "white" ? "bg-white" : "bg-background";

  return (
    <section className={`${bgClass} py-20 lg:py-32`}>
      <div className="container-full">
        <div className="mb-12 flex items-end justify-between gap-6">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              {eyebrow}
            </p>
            <h2 className="text-4xl leading-none md:text-5xl">{title}</h2>
          </div>
          <Link
            href={link.href}
            className="wg-link hidden items-center gap-2 transition-opacity hover:opacity-70 md:flex"
          >
            {link.label}
            <ArrowIcon />
          </Link>
        </div>

        {products.length > 0 ? (
          <div className="grid grid-cols-1 gap-y-14 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
            {products.map((product) => (
              <StoreProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-1 gap-y-14 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8"
            aria-hidden
          >
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index}>
                <div className="mb-10 aspect-[3/4] bg-muted" />
                <div className="mb-[18px] h-6 w-20 bg-muted" />
                <div className="mb-6 h-8 w-full bg-muted" />
                <div className="h-7 w-28 bg-muted" />
              </div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center md:hidden">
          <Link href={link.href} className="wg-link inline-flex items-center gap-2">
            {link.label}
            <ArrowIcon />
          </Link>
        </div>
      </div>
    </section>
  );
}

function NewWorldBanner() {
  return (
    <section className="relative h-[70vh] min-h-[500px]">
      <Image
        src={brand.home.newWorld.image.src}
        alt={brand.home.newWorld.image.alt}
        fill
        sizes="100vw"
        className="object-cover"
      />
      <div className="absolute inset-0 bg-black/40" />
      <div className="relative flex h-full items-center justify-center text-center">
        <div className="max-w-2xl px-6 text-white">
          <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/80">
            {brand.home.newWorld.eyebrow}
          </p>
          <h2 className="mb-6 text-4xl leading-none md:text-6xl">
            {brand.home.newWorld.title}
          </h2>
          <Cta href={brand.home.newWorld.ctaHref} tone="outline-light">
            {brand.home.newWorld.ctaLabel}
          </Cta>
        </div>
      </div>
    </section>
  );
}

function StorySection() {
  return (
    <section className="bg-primary text-primary-foreground">
      <div className="container-full py-20 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-white/60">
              {brand.home.story.eyebrow}
            </p>
            <h2 className="mb-6 whitespace-pre-line text-4xl leading-none md:text-5xl">
              {brand.home.story.title}
            </h2>
            <p className="mb-8 max-w-md text-lg leading-8 text-white/70">
              {brand.home.story.body}
            </p>
            <Cta href={brand.home.story.ctaHref} tone="outline-light">
              {brand.home.story.ctaLabel}
            </Cta>
          </div>
          <div className="relative aspect-square overflow-hidden lg:aspect-[4/3]">
            <Image
              src={brand.home.story.image.src}
              alt={brand.home.story.image.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function SocialSection() {
  return (
    <section className="container-full py-20 lg:py-32">
      <div className="mb-12 text-center">
        <div className="mb-3 flex flex-wrap items-center justify-center gap-3 text-center text-xs uppercase tracking-[0.3em] text-muted-foreground sm:gap-4">
          {brand.home.social.eyebrowLinks.map((link) => (
            <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
              {link.label}
            </a>
          ))}
        </div>
        <h2 className="text-4xl leading-none md:text-5xl">{brand.home.social.title}</h2>
      </div>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {brand.home.social.images.map((image) => (
          <a
            key={image.src}
            href="https://instagram.com/worldg3nius"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative aspect-square overflow-hidden bg-muted wg-image-zoom"
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="(min-width: 768px) 25vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-black/0 transition-colors group-hover:bg-black/20" />
          </a>
        ))}
      </div>
    </section>
  );
}

function Cta({
  href,
  tone,
  children,
}: {
  href: string;
  tone: "light" | "outline-light";
  children: React.ReactNode;
}) {
  const className =
    tone === "light"
      ? "border-white bg-white text-primary hover:bg-white/90"
      : "border-white text-white hover:bg-white hover:text-primary";

  return (
    <Link
      href={href}
      className={`${className} inline-flex items-center gap-3 border px-8 py-4 text-sm font-medium uppercase tracking-[0.12em] transition-all`}
    >
      {children}
      <ArrowIcon />
    </Link>
  );
}

function ArrowIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-4 w-4"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}
