import Link from "next/link";
import Image from "next/image";
import { Suspense } from "react";
import { NavLink } from "./nav-link";
import { CartPill, CartPillSkeleton } from "./cart-pill";
import { MobileNav } from "./mobile-nav";
import { HeaderIconLink } from "./header-icon-link";
import { brand } from "@/lib/brand";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-background">
      <nav className="border-b border-border">
        <div className="container-full">
          <div className="flex h-20 items-center justify-between">
            <div className="lg:hidden">
              <MobileNav />
            </div>

            <Link href="/" className="lg:flex-shrink-0" aria-label={brand.name}>
              <Image
                src={brand.assets.logo.src}
                alt={brand.assets.logo.alt}
                width={180}
                height={50}
                priority
                className="h-10 w-auto lg:h-12"
              />
            </Link>

            <div className="flex items-center gap-3 lg:gap-5">
              <HeaderIconLink href="/search" label="Search">
                <path d="m21 21-4.34-4.34" />
                <circle cx="11" cy="11" r="8" />
              </HeaderIconLink>
              <HeaderIconLink href="/account" label="Sign in">
                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </HeaderIconLink>
              <Suspense fallback={<CartPillSkeleton />}>
                <CartPill />
              </Suspense>
            </div>
          </div>
        </div>

        <div className="hidden lg:block">
          <div className="container-full">
            <nav className="flex h-12 items-center justify-center gap-12" aria-label="Primary navigation">
              {brand.header.nav.map((link) => (
                <Suspense key={link.href} fallback={<NavLinkFallback>{link.label}</NavLinkFallback>}>
                  <NavLink href={link.href}>{link.label}</NavLink>
                </Suspense>
              ))}
            </nav>
          </div>
        </div>
      </nav>
    </header>
  );
}

function NavLinkFallback({ children }: { children: React.ReactNode }) {
  return (
    <span className="wg-link text-muted-foreground">
      {children}
    </span>
  );
}
