"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function HeaderIconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const active = pathname === href;

  return (
    <Link
      href={href}
      aria-label={label}
      aria-current={active ? "page" : undefined}
      className="grid h-10 w-10 place-items-center text-foreground transition-opacity hover:opacity-70"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={active ? "h-8 w-8" : "h-5 w-5"}
        aria-hidden="true"
      >
        {children}
      </svg>
    </Link>
  );
}
