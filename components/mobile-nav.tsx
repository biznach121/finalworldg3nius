"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { brand } from "@/lib/brand";

/**
 * Hamburger button + slide-in drawer for narrow viewports. Header hides
 * its inline nav links below `sm` and renders this in their place; the
 * cart pill stays in the header chrome.
 */
export function MobileNav() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="mobile-nav-drawer"
        className="grid h-10 w-10 place-items-center text-foreground transition-opacity hover:opacity-70"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <line x1="3" y1="6" x2="21" y2="6" />
          <line x1="3" y1="12" x2="21" y2="12" />
          <line x1="3" y1="18" x2="21" y2="18" />
        </svg>
      </button>

      {open ? (
        <div className="fixed inset-0 z-50 lg:hidden">
          <nav
            id="mobile-nav-drawer"
            aria-label="Mobile navigation"
            className="absolute inset-y-0 left-0 flex w-full flex-col bg-background"
          >
            <div className="flex h-20 items-center justify-between border-b border-border px-6">
              <Link href="/" onClick={() => setOpen(false)} aria-label={brand.name}>
                <Image
                  src={brand.assets.logo.src}
                  alt={brand.assets.logo.alt}
                  width={150}
                  height={42}
                  className="h-10 w-auto"
                />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid h-10 w-10 place-items-center text-foreground transition-opacity hover:opacity-70"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            <ul className="flex flex-col gap-5 px-6 py-8">
              {brand.header.nav.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block font-display text-3xl uppercase leading-none text-foreground transition-opacity hover:opacity-70"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-auto border-t border-border px-6 py-8">
              <div className="space-y-4">
                <Link
                  href="/account"
                  onClick={() => setOpen(false)}
                  className="block text-sm uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
                >
                  Sign In
                </Link>
                <Link
                  href="/signup"
                  onClick={() => setOpen(false)}
                  className="block text-sm uppercase tracking-[0.12em] transition-opacity hover:opacity-70"
                >
                  Create Account
                </Link>
              </div>
            </div>
          </nav>
        </div>
      ) : null}
    </>
  );
}
